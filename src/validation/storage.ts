/* Browser storage can be edited or stale, so it is validated like any other input. */
import { z } from "zod";
import { MAX_PER_LINE } from "@/lib/utils/cart";

export const cartSchema = z.array(
  z.object({
    productId: z.string(),
    size: z.string(),
    quantity: z.number().int().min(1).max(MAX_PER_LINE),
  }),
);

export const wishlistSchema = z.array(z.string());
