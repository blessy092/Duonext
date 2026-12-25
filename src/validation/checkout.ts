import { z } from "zod";
import { cartSchema } from "@/validation/storage";

const text = (label: string, max: number) =>
  z.string().trim().min(2, `Enter your ${label}.`).max(max, `The ${label} is too long.`);

export const checkoutSchema = z.object({
  lines: cartSchema.min(1, "Your bag is empty.").max(20, "Too many different items."),
  name: text("name", 80),
  phone: z.string().trim().regex(/^\+?[0-9 ]{10,15}$/, "Enter a valid phone number."),
  address: text("address", 180),
  city: text("city", 40),
  state: text("state", 40),
  pincode: z.string().trim().regex(/^[1-9][0-9]{5}$/, "Enter a 6 digit PIN code."),
});

export const paymentSchema = z.object({
  razorpay_order_id: z.string().max(64),
  razorpay_payment_id: z.string().max(64),
  razorpay_signature: z.string().max(128),
});
