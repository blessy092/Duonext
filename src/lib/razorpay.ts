import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { showSamples } from "@/lib/site";

export const keyId = () => process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "";

/** Sample products must never be charged for with real money. */
export const paymentsOpen = () =>
  !!keyId() && !!process.env.RAZORPAY_KEY_SECRET && !(showSamples && keyId().startsWith("rzp_live_"));

async function api<T>(path: string, body?: unknown): Promise<T> {
  const auth = Buffer.from(`${keyId()}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: body ? "POST" : "GET",
    headers: { authorization: `Basic ${auth}`, "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Razorpay request failed (${res.status}).`);
  return res.json() as Promise<T>;
}

export interface Order {
  id: string;
  amount: number;
  status: "created" | "attempted" | "paid";
  created_at: number;
  notes: Record<string, string>;
}

export const createOrder = (amount: number, notes: Record<string, string>) =>
  api<Order>("/orders", { amount, currency: "INR", payment_capture: 1, notes });

/** Paid orders among the latest 100. A user id limits the list to that customer. */
export async function paidOrders(userId?: string) {
  const { items } = await api<{ items: Order[] }>("/orders?count=100");
  return items.filter((o) => o.status === "paid" && (!userId || o.notes.user_id === userId));
}

/** Confirms that Razorpay, not the browser, produced this payment result. */
export function validSignature(orderId: string, paymentId: string, signature: string, secret = process.env.RAZORPAY_KEY_SECRET!) {
  const expected = Buffer.from(createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex"));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}
