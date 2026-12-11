import crypto from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";

const verifySchema = z.object({
  mode: z.enum(["razorpay", "sandbox"]),
  orderId: z.string().min(1),
  method: z.enum(["upi", "card", "netbanking"]),
  razorpayPaymentId: z.string().optional(),
  razorpaySignature: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = verifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid verification payload" },
        { status: 400 }
      );
    }

    const { mode, orderId, method, razorpayPaymentId, razorpaySignature } =
      parsed.data;

    if (mode === "razorpay") {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (!secret || !razorpayPaymentId || !razorpaySignature) {
        return NextResponse.json(
          { error: "Missing Razorpay signature details" },
          { status: 400 }
        );
      }
      const expected = crypto
        .createHmac("sha256", secret)
        .update(`${orderId}|${razorpayPaymentId}`)
        .digest("hex");

      if (expected !== razorpaySignature) {
        return NextResponse.json(
          { error: "Payment signature verification failed" },
          { status: 400 }
        );
      }

      return NextResponse.json({
        verified: true,
        transactionId: razorpayPaymentId,
        method,
        paidAt: new Date().toISOString(),
      });
    }

    // Sandbox verification
    const suffix = Math.floor(100000 + Math.random() * 899999);
    return NextResponse.json({
      verified: true,
      transactionId: `TXN_MC_${suffix}`,
      method,
      paidAt: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ error: "Verification failed" }, { status: 500 });
  }
}
