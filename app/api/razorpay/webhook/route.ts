import { NextResponse } from "next";
import crypto from "crypto";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();
    const signature = request.headers.get("x-razorpay-signature");

    if (!signature) {
      return new NextResponse("Missing signature", { status: 400 });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET || "rzp_test_placeholder_secret";
    const expectedSignature = crypto
      .createHmac("sha256", secret)
      .update(rawBody)
      .digest("hex");

    if (expectedSignature !== signature) {
      return new NextResponse("Invalid signature", { status: 400 });
    }

    const event = JSON.parse(rawBody);

    if (event.event === "payment.captured") {
      const paymentData = event.payload.payment.entity;
      const notes = paymentData.notes;
      const gymId = notes?.gymId;

      if (gymId) {
        // Update the Gym's Subscription status to ACTIVE
        // In a real scenario, map the amount to a specific subscription plan tier duration
        
        // Use an upsert since GymSubscription might not exist yet
        await prisma.gymSubscription.upsert({
          where: { gymId },
          update: {
            status: "ACTIVE",
            currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Add 30 days
          },
          create: {
            gymId,
            status: "ACTIVE",
            currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // Add 30 days
            plan: "BASIC"
          }
        });
      }
    }

    return NextResponse.json({ status: "ok" });
  } catch (error: any) {
    console.error("[RAZORPAY_WEBHOOK_ERROR]", error);
    return new NextResponse("Webhook handler failed", { status: 500 });
  }
}
