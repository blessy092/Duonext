import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { requireUser } from "@/lib/auth";
import { paymentsOpen } from "@/lib/razorpay";

export const metadata: Metadata = { title: "Checkout | DuoNext", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-4xl font-semibold">Checkout</h1>
      <Suspense fallback={<p className="mt-6">Loading checkout…</p>}>
        <Checkout />
      </Suspense>
    </div>
  );
}

async function Checkout() {
  const user = await requireUser();
  if (!paymentsOpen()) return <p className="mt-6">Online payment is not open yet. Please message us to order.</p>;
  const { name = "", phone = "" } = user.user_metadata as { name?: string; phone?: string };
  return <CheckoutForm name={name} phone={phone} />;
}
