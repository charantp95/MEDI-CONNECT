"use client";

import React, { useMemo, useState } from "react";
import { z } from "zod";
import {
  Building2,
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Landmark,
  Loader2,
  Printer,
  QrCode,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react";
import type { PaymentMethod, PaymentStatus } from "@/data/seed-data";
import { GlassButton, GlassCard } from "@/components/ui";
import { cn } from "@/lib/utils";

interface PaymentCheckoutModalProps {
  open: boolean;
  onClose: () => void;
  appointmentId: string;
  doctorName: string;
  specialty: string;
  clinicName: string;
  doctorUpiId?: string;
  doctorQrUrl?: string;
  visitType: "in_clinic" | "virtual";
  amountInr: number;
  onSuccess: (
    method: PaymentMethod,
    paymentStatus: PaymentStatus,
    transactionId?: string
  ) => void;
}

const upiSchema = z.string().regex(/^[\w.\-_]{2,}@[a-zA-Z]{2,}$/, "Enter a valid UPI ID (e.g. name@okaxis)");
const cardSchema = z.object({
  number: z.string().min(16, "Enter 16-digit card number"),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, "Use MM/YY format"),
  cvv: z.string().regex(/^\d{3,4}$/, "Enter 3 or 4 digit CVV"),
  name: z.string().min(2, "Cardholder name required"),
});

const BANKS = [
  "State Bank of India (SBI)",
  "HDFC Bank",
  "ICICI Bank",
  "Axis Bank",
  "Canara Bank",
  "Karnataka Bank",
];

/**
 * Generates a deterministic 21x21 QR-style matrix with standard 7x7 finder patterns
 * seeded from the UPI deep-link URI.
 */
function buildUpiMatrix(payload: string): boolean[][] {
  const size = 21;
  const grid: boolean[][] = Array.from({ length: size }, () =>
    Array(size).fill(false)
  );

  const drawFinder = (r0: number, c0: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = border || inner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inFinder =
        (r < 8 && c < 8) ||
        (r < 8 && c >= size - 8) ||
        (r >= size - 8 && c < 8);
      if (inFinder) continue;
      if (r === 6 || c === 6) {
        grid[r][c] = (r + c) % 2 === 0;
        continue;
      }
      hash ^= (r * 31 + c * 17) & 0xff;
      hash = Math.imul(hash, 16777619);
      grid[r][c] = (hash >>> 0) % 3 !== 0;
    }
  }

  return grid;
}

export function PaymentCheckoutModal({
  open,
  onClose,
  appointmentId,
  doctorName,
  specialty,
  clinicName,
  doctorUpiId,
  doctorQrUrl,
  visitType,
  amountInr,
  onSuccess,
}: PaymentCheckoutModalProps) {
  const [method, setMethod] = useState<PaymentMethod>("upi");
  const [upiMode, setUpiMode] = useState<"scanner" | "id">("scanner");
  const [upiId, setUpiId] = useState("patient@okicici");
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("");
  const [bank, setBank] = useState(BANKS[0]);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    transactionId: string;
    method: PaymentMethod;
    status: PaymentStatus;
    paidAt: string;
  } | null>(null);

  const receiverUpi =
    doctorUpiId?.trim() ||
    `${doctorName
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "")
      .slice(0, 14)}@upi`;

  const upiUri = `upi://pay?pa=${encodeURIComponent(
    receiverUpi
  )}&pn=${encodeURIComponent(doctorName)}&am=${amountInr}&cu=INR&tn=${encodeURIComponent(
    `MediConnect ${appointmentId}`
  )}`;
  const qrMatrix = useMemo(() => buildUpiMatrix(upiUri), [upiUri]);

  const handleCopyUpi = () => {
    navigator.clipboard?.writeText(receiverUpi);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  if (!open) return null;

  const handlePayNow = async () => {
    setError(null);

    if (method === "pay_at_clinic") {
      onSuccess("pay_at_clinic", "pay_at_clinic");
      setReceipt({
        transactionId: `CLINIC-${appointmentId.slice(-6).toUpperCase()}`,
        method: "pay_at_clinic",
        status: "pay_at_clinic",
        paidAt: new Date().toLocaleString(),
      });
      return;
    }

    if (method === "upi" && upiMode === "id") {
      const check = upiSchema.safeParse(upiId.trim());
      if (!check.success) {
        setError(check.error.issues[0]?.message || "Invalid UPI ID");
        return;
      }
    }

    if (method === "card") {
      const digits = cardNumber.replace(/\s+/g, "");
      const check = cardSchema.safeParse({
        number: digits,
        expiry: cardExpiry.trim(),
        cvv: cardCvv.trim(),
        name: cardName.trim(),
      });
      if (!check.success) {
        setError(check.error.issues[0]?.message || "Check card details");
        return;
      }
    }

    setProcessing(true);
    try {
      const orderRes = await fetch("/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          appointmentId,
          amountInr,
          doctorName,
        }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok) {
        throw new Error(orderData.error || "Could not start payment");
      }

      const verifyRes = await fetch("/api/payments/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: orderData.mode === "razorpay" ? "sandbox" : "sandbox",
          orderId: orderData.orderId,
          method,
        }),
      });
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok || !verifyData.verified) {
        throw new Error(verifyData.error || "Payment verification failed");
      }

      onSuccess(method, "paid", verifyData.transactionId);
      setReceipt({
        transactionId: verifyData.transactionId,
        method,
        status: "paid",
        paidAt: new Date(verifyData.paidAt).toLocaleString(),
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed");
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="MediConnect Payment Checkout"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1220]/65 p-4 backdrop-blur-md overflow-y-auto"
    >
      <GlassCard variant="strong" radius="lg" className="relative w-full max-w-lg p-6 sm:p-8 space-y-5 my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close payment checkout"
          className="glass-panel focus-ring absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-ink-secondary hover:text-ink-primary"
        >
          <X className="h-4 w-4" />
        </button>

        {receipt ? (
          <div className="space-y-5 text-center pt-2">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-mint-verified text-[#0A5C64]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold text-ink-primary">
                {receipt.status === "paid"
                  ? "Payment Confirmed"
                  : "Clinic Payment Selected"}
              </h2>
              <p className="mt-1 text-xs text-ink-secondary">
                {doctorName} ({specialty}) · {clinicName}
              </p>
            </div>

            <div className="glass-panel rounded-2xl p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-ink-secondary">Reference / TXN ID</span>
                <span className="font-bold text-ink-primary">{receipt.transactionId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Method</span>
                <span className="font-semibold uppercase text-teal-brand dark:text-[#3CCAD6]">
                  {receipt.method.replaceAll("_", " ")}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Consultation Fee</span>
                <span className="font-bold text-ink-primary">₹{amountInr}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-secondary">Timestamp</span>
                <span className="text-ink-primary">{receipt.paidAt}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <GlassButton
                variant="glass"
                size="md"
                className="flex-1"
                onClick={() => window.print()}
              >
                <Printer className="h-4 w-4" />
                Print Receipt
              </GlassButton>
              <GlassButton
                variant="coral"
                size="md"
                className="flex-1"
                withHandle="check"
                onClick={onClose}
              >
                Done
              </GlassButton>
            </div>
          </div>
        ) : (
          <>
            <div className="space-y-1 pr-10">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-teal-brand/12 px-3 py-1 text-[11px] font-bold text-teal-brand dark:text-[#3CCAD6]">
                <ShieldCheck className="h-3.5 w-3.5" />
                {visitType === "virtual"
                  ? "Virtual Consult · Pay On Spot"
                  : "In-Clinic Visit · Choose Payment"}
              </div>
              <h2 className="font-heading text-xl font-bold text-ink-primary">
                Pay Consultation Fee
              </h2>
              <p className="text-xs text-ink-secondary">
                {doctorName} · {clinicName}
              </p>
            </div>

            {/* Fee Breakdown */}
            <div className="glass-panel rounded-2xl p-4 flex items-center justify-between">
              <div className="text-xs">
                <p className="text-ink-secondary">Total Payable</p>
                <p className="text-[11px] text-teal-brand dark:text-[#3CCAD6] font-semibold">
                  Platform fee ₹0 (Waived)
                </p>
              </div>
              <p className="font-heading text-2xl font-extrabold text-ink-primary">
                ₹{amountInr}
              </p>
            </div>

            {/* Method Selector */}
            <div
              className={cn(
                "grid gap-2",
                visitType === "in_clinic" ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"
              )}
            >
              <button
                type="button"
                onClick={() => setMethod("upi")}
                className={cn(
                  "focus-ring flex flex-col items-center gap-1 rounded-2xl py-2.5 px-2 text-xs font-semibold transition-all",
                  method === "upi"
                    ? "bg-teal-brand text-white shadow"
                    : "glass-panel text-ink-secondary hover:text-ink-primary"
                )}
              >
                <QrCode className="h-4 w-4" />
                UPI / QR
              </button>
              <button
                type="button"
                onClick={() => setMethod("card")}
                className={cn(
                  "focus-ring flex flex-col items-center gap-1 rounded-2xl py-2.5 px-2 text-xs font-semibold transition-all",
                  method === "card"
                    ? "bg-teal-brand text-white shadow"
                    : "glass-panel text-ink-secondary hover:text-ink-primary"
                )}
              >
                <CreditCard className="h-4 w-4" />
                Card
              </button>
              <button
                type="button"
                onClick={() => setMethod("netbanking")}
                className={cn(
                  "focus-ring flex flex-col items-center gap-1 rounded-2xl py-2.5 px-2 text-xs font-semibold transition-all",
                  method === "netbanking"
                    ? "bg-teal-brand text-white shadow"
                    : "glass-panel text-ink-secondary hover:text-ink-primary"
                )}
              >
                <Landmark className="h-4 w-4" />
                NetBanking
              </button>
              {visitType === "in_clinic" && (
                <button
                  type="button"
                  onClick={() => setMethod("pay_at_clinic")}
                  className={cn(
                    "focus-ring flex flex-col items-center gap-1 rounded-2xl py-2.5 px-2 text-xs font-semibold transition-all",
                    method === "pay_at_clinic"
                      ? "bg-coral-brand text-white shadow"
                      : "glass-panel text-ink-secondary hover:text-ink-primary"
                  )}
                >
                  <Building2 className="h-4 w-4" />
                  In Clinic
                </button>
              )}
            </div>

            {/* Method Body */}
            {method === "upi" && (
              <div className="glass-panel rounded-2xl p-4 space-y-3">
                <div className="flex gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setUpiMode("scanner")}
                    className={cn(
                      "flex-1 rounded-full py-1.5 font-semibold",
                      upiMode === "scanner"
                        ? "bg-teal-brand text-white"
                        : "glass-panel text-ink-secondary"
                    )}
                  >
                    Scan QR Code
                  </button>
                  <button
                    type="button"
                    onClick={() => setUpiMode("id")}
                    className={cn(
                      "flex-1 rounded-full py-1.5 font-semibold",
                      upiMode === "id"
                        ? "bg-teal-brand text-white"
                        : "glass-panel text-ink-secondary"
                    )}
                  >
                    Enter UPI ID
                  </button>
                </div>

                {upiMode === "scanner" ? (
                  <div className="flex flex-col items-center gap-2.5 py-1">
                    <div className="rounded-2xl bg-white p-3 shadow-inner">
                      {doctorQrUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={doctorQrUrl}
                          alt={`${doctorName} UPI QR Scanner`}
                          className="h-36 w-36 object-contain"
                        />
                      ) : (
                        <svg
                          width="136"
                          height="136"
                          viewBox="0 0 21 21"
                          role="img"
                          aria-label={`UPI QR Code for ${doctorName}`}
                        >
                          {qrMatrix.map((row, rIdx) =>
                            row.map((cell, cIdx) =>
                              cell ? (
                                <rect
                                  key={`${rIdx}-${cIdx}`}
                                  x={cIdx}
                                  y={rIdx}
                                  width={1}
                                  height={1}
                                  fill="#0B1220"
                                />
                              ) : null
                            )
                          )}
                        </svg>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-ink-primary">
                      <span className="inline-flex items-center gap-1">
                        <Smartphone className="h-3.5 w-3.5 text-teal-brand dark:text-[#3CCAD6]" />
                        {receiverUpi}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="glass-panel inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-teal-brand dark:text-[#3CCAD6]"
                      >
                        {copiedUpi ? (
                          <>
                            <Check className="h-3 w-3" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            Copy UPI
                          </>
                        )}
                      </button>
                    </div>
                    <p className="text-[10px] text-ink-secondary">
                      Scan with GPay, PhonePe, Paytm, or BHIM · Zero gateway fee
                    </p>
                  </div>
                ) : (
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-ink-secondary">
                      Your UPI ID
                    </span>
                    <input
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@okaxis"
                      className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                    />
                  </label>
                )}
              </div>
            )}

            {method === "card" && (
              <div className="glass-panel rounded-2xl p-4 space-y-3">
                <input
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  placeholder="Card Number (16 digits)"
                  maxLength={19}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                    className="glass-panel rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                  <input
                    type="password"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    placeholder="CVV"
                    maxLength={4}
                    className="glass-panel rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                  />
                </div>
                <input
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  placeholder="Cardholder Name"
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                />
              </div>
            )}

            {method === "netbanking" && (
              <div className="glass-panel rounded-2xl p-4 space-y-2">
                <span className="text-xs font-semibold text-ink-secondary">
                  Select Bank
                </span>
                <select
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  className="glass-panel w-full rounded-2xl px-3.5 py-2.5 text-sm text-ink-primary focus:outline-none"
                >
                  {BANKS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {method === "pay_at_clinic" && (
              <div className="glass-panel rounded-2xl p-4 text-xs text-ink-secondary space-y-1">
                <p className="font-bold text-ink-primary">
                  Pay at {clinicName} Reception
                </p>
                <p>
                  Your slot request stays confirmed. Pay ₹{amountInr} by cash or
                  UPI counter at the clinic desk before consultation.
                </p>
              </div>
            )}

            {error && (
              <p className="rounded-xl bg-coral-brand/15 px-3 py-2 text-xs font-medium text-coral-brand">
                {error}
              </p>
            )}

            <GlassButton
              variant="coral"
              size="lg"
              className="w-full justify-between"
              withHandle="check"
              disabled={processing}
              onClick={handlePayNow}
            >
              {processing ? (
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying Payment...
                </span>
              ) : method === "pay_at_clinic" ? (
                `Confirm Pay in Clinic (₹${amountInr})`
              ) : (
                `Pay ₹${amountInr} Now`
              )}
            </GlassButton>
          </>
        )}
      </GlassCard>
    </div>
  );
}
