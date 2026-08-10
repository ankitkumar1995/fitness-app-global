"use client";

import { useState } from "react";
import Script from "next/script";

interface RazorpayCheckoutProps {
  amount: number; // In INR
  planId: string;
  onSuccess?: () => void;
}

export function RazorpayCheckout({ amount, planId, onSuccess }: RazorpayCheckoutProps) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);
    try {
      // 1. Create Order via our Backend
      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, planId }),
      });
      const order = await res.json();

      if (!order.id) {
        alert("Server failed to create order.");
        return;
      }

      // 2. Open Razorpay Checkout Modal
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder_key", // Need to expose key to public
        amount: order.amount,
        currency: order.currency,
        name: "FitSaaS India",
        description: `Subscription: ${planId}`,
        order_id: order.id,
        handler: function (response: any) {
          // Razorpay returns razorpay_payment_id, razorpay_order_id, razorpay_signature
          // Our webhook handles the actual DB status update securely.
          alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
          if (onSuccess) onSuccess();
        },
        prefill: {
          name: "Gym Owner",
        },
        theme: {
          color: "#09090b",
        },
      };

      const razorpay = new (window as any).Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);
      alert("Payment initiation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <button
        onClick={handlePayment}
        disabled={loading}
        className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg font-medium hover:bg-primary/90 disabled:opacity-50 transition"
      >
        {loading ? "Processing..." : `Pay ₹${amount} Now`}
      </button>
    </>
  );
}
