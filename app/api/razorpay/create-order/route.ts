import { NextResponse } from "next";
import { auth } from "@/auth";
import Razorpay from "razorpay";
import crypto from "crypto";
import { prisma } from "@/lib/db";

// Use fallback dummy keys so build doesn't crash if envs are missing
const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder_key",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "rzp_test_placeholder_secret",
});

export async function POST(request: Request) {
  try {
    const session = await auth();
    const gymId = session?.user?.gymId;

    if (!session || (!gymId && session.user.role !== "ADMIN" && session.user.role !== "GYM_OWNER")) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { amount, planId } = await request.json();

    if (!amount || amount <= 0) {
      return new NextResponse("Invalid amount", { status: 400 });
    }

    // Amount must be in subunits (Paise for INR)
    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `rcpt_${gymId}_${Date.now()}`,
      notes: {
        gymId: gymId,
        planId: planId || "BASIC",
      },
    };

    const order = await instance.orders.create(options);

    return NextResponse.json(order);
  } catch (error: any) {
    console.error("[RAZORPAY_CREATE_ORDER]", error);
    return new NextResponse(error.message || "Internal Server Error", { status: 500 });
  }
}
