"use client";

import Script from "next/script";
import { useState, type FormEvent } from "react";
import { confirmPayment, startCheckout } from "@/app/actions/checkout";
import { Field } from "@/components/auth/Form";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { useShop } from "@/context/ShopContext";
import { site } from "@/lib/site";
import { formatINR } from "@/lib/utils/money";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
  }
}

export function CheckoutForm({ name, phone }: { name: string; phone: string }) {
  const { cart, clear } = useShop();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [paymentId, setPaymentId] = useState("");

  async function pay(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!window.Razorpay) return setError("The payment window is still loading. Try again in a moment.");
    setBusy(true);
    const lines = cart.items.map(({ productId, size, quantity }) => ({ productId, size, quantity }));
    const order = await startCheckout({ ...Object.fromEntries(new FormData(event.currentTarget)), lines });
    if ("error" in order) {
      setBusy(false);
      return setError(order.error ?? "");
    }
    new window.Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: "INR",
      name: site.name,
      prefill: order.prefill,
      theme: { color: "#95695C" },
      modal: { ondismiss: () => setBusy(false) },
      handler: async (result: { razorpay_payment_id: string }) => {
        const { ok } = await confirmPayment(result);
        setBusy(false);
        if (!ok) return setError(`We could not verify the payment. Contact us with payment ID ${result.razorpay_payment_id}.`);
        setPaymentId(result.razorpay_payment_id);
        clear();
      },
    }).open();
  }

  if (paymentId) {
    return (
      <div role="status" className="mt-8 space-y-4 text-center">
        <h2 className="text-3xl font-semibold">Thank you, your payment was received</h2>
        <p className="text-sm">Payment ID: {paymentId}</p>
        <p className="text-sm">It can take a few minutes for the order to appear in your account.</p>
        <ButtonLink href="/account">View my orders</ButtonLink>
      </div>
    );
  }
  if (cart.items.length === 0) {
    return (
      <div className="mt-8 space-y-4 text-center">
        <p>Your bag is empty.</p>
        <ButtonLink href="/new-arrivals">Shop new arrivals</ButtonLink>
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <form onSubmit={pay} className="space-y-4 rounded-2xl border border-blush bg-white p-7">
        <h2 className="text-2xl font-semibold">Delivery address</h2>
        <Field label="Name" name="name" defaultValue={name} autoComplete="name" required />
        <Field label="Phone" name="phone" type="tel" defaultValue={phone} autoComplete="tel" required />
        <Field label="Address" name="address" autoComplete="street-address" required maxLength={180} />
        <Field label="City" name="city" autoComplete="address-level2" required />
        <Field label="State" name="state" autoComplete="address-level1" required />
        <Field label="PIN code" name="pincode" inputMode="numeric" autoComplete="postal-code" required />
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={busy} className={buttonClass("solid", "w-full")}>
          {busy ? "Please wait…" : `Pay ${formatINR(cart.subtotal)}`}
        </button>
      </form>
      <section className="h-fit rounded-2xl border border-blush bg-white p-7">
        <h2 className="text-2xl font-semibold">Your order</h2>
        <ul className="mt-4 divide-y divide-blush text-sm">
          {cart.items.map(({ product, size, quantity }) => (
            <li key={`${product.id}-${size}`} className="flex justify-between gap-3 py-3">
              <span>{product.name} ({size}) × {quantity}</span>
              <span>{formatINR(product.price * quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex justify-between border-t border-mocha pt-3 text-lg font-medium">
          <span>Total</span>
          <span>{formatINR(cart.subtotal)}</span>
        </p>
      </section>
    </div>
  );
}
