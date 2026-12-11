import { NextResponse } from "next/server";
import { z } from "zod";

const orderSchema = z.object({
  appointmentId: z.string().min(1),
  amountInr: z.number().positive(),
  doctorName: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment order request" },
        { status: 400 }
      );
    }

    const { appointmentId, amountInr } = parsed.data;
    const amountPaise = Math.round(amountInr * 100);
    const keyId = process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret) {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: "INR",
          receipt: appointmentId.slice(0, 40),
        }),
      });

      if (rzpRes.ok) {
        const order = await rzpRes.json();
        return NextResponse.json({
          mode: "razorpay",
          keyId,
          orderId: order.id,
          amountPaise: order.amount,
          currency: order.currency,
        });
      }
    }

    // Sandbox order when Razorpay keys are not configured
    return NextResponse.json({
      mode: "sandbox",
      orderId: `order_mc_${Date.now()}`,
      amountPaise,
      currency: "INR",
    });
  } catch {
    return NextResponse.json({ error: "Failed to create payment order" }, { status: 500 });
  }
}
