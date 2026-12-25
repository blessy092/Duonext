import { z } from "zod";

export const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

const text = (label: string, max: number) =>
  z.string().trim().min(2, `Enter the ${label}.`).max(max, `The ${label} is too long.`);

/** Rupees as typed, converted to whole paise. */
const rupees = (label: string) =>
  z.coerce
    .number(`Enter a valid ${label}.`)
    .min(1, `Enter a valid ${label}.`)
    .max(1_000_000, `The ${label} is too high.`)
    .transform((n) => Math.round(n * 100));

/** An unticked box is left out of the form data altogether. */
const checkbox = z.string().optional().transform((v) => v !== undefined);

export const productSchema = z
  .object({
    name: text("product name", 80),
    category: z.enum(["dresses", "jewellery"]),
    subcategory: text("type", 40),
    description: z.string().trim().max(300, "The description is too long."),
    price: rupees("price"),
    compareAtPrice: z.union([z.literal("").transform(() => undefined), rupees("original price")]),
    colourName: text("colour", 30),
    colourHex: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Pick a colour."),
    sizes: z
      .string()
      .transform((s) => [...new Set(s.split(",").map((x) => x.trim()).filter(Boolean))])
      .pipe(z.array(z.string().max(12, "A size is too long.")).min(1, "Enter at least one size.").max(12, "Too many sizes.")),
    stock: z.string().trim().min(1, "Enter the stock.").transform(Number).pipe(z.number("Stock must be a number.").int("Stock must be a whole number.").min(0, "Stock cannot be negative.").max(100000)),
    isNew: checkbox,
    isBestseller: checkbox,
    isTrending: checkbox,
  })
  .refine((p) => !p.compareAtPrice || p.compareAtPrice > p.price, { message: "The original price must be higher than the price." });

export const productIdSchema = z.string().regex(/^p-[0-9a-f-]{36}$/);
