"use server";

import { requireUser } from "@/lib/auth";
import { createOrder, keyId, paymentsOpen, validSignature } from "@/lib/razorpay";
import { priceOrder } from "@/lib/utils/order";
import { getAllProducts } from "@/services/catalogue";
import { checkoutSchema, paymentSchema } from "@/validation/checkout";

export async function startCheckout(data: unknown) {
  const user = await requireUser();
  if (!paymentsOpen()) return { error: "Online payment is not open yet." };
  const input = checkoutSchema.safeParse(data);
  if (!input.success) return { error: input.error.issues[0].message };

  const { lines, name, phone, address, city, state, pincode } = input.data;
  const products = await getAllProducts();
  const order = priceOrder(lines, (id) => products.find((p) => p.id === id));
  if (!order) return { error: "Something in your bag is no longer available. Please check your bag." };

  // Razorpay allows 256 characters per note, so long item lists are split.
  const items = Object.fromEntries((order.summary.match(/.{1,256}/g) ?? []).slice(0, 8).map((part, i) => [`items_${i}`, part]));
  try {
    const created = await createOrder(order.amount, {
      user_id: user.id,
      email: user.email ?? "",
      name,
      phone,
      address: `${address}, ${city}, ${state} ${pincode}`,
      ...items,
    });
    return { orderId: created.id, amount: created.amount, keyId: keyId(), prefill: { name, contact: phone, email: user.email } };
  } catch {
    return { error: "Could not start the payment. Please try again." };
  }
}

export async function confirmPayment(data: unknown) {
  await requireUser();
  const input = paymentSchema.safeParse(data);
  const ok = input.success && validSignature(input.data.razorpay_order_id, input.data.razorpay_payment_id, input.data.razorpay_signature);
  return { ok };
}
