"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { PRODUCTS_TAG } from "@/services/catalogue";
import { readProducts, removePhoto, removeProduct, uploadPhoto, writeProduct } from "@/services/product-store";
import { MAX_PHOTO_BYTES, PHOTO_TYPES, productIdSchema, productSchema } from "@/validation/product";
import type { FormState } from "./auth";

export async function saveProduct(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const input = productSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message };

  const file = form.get("photo");
  const photo = file instanceof File && file.size > 0 ? file : null;
  if (photo && !PHOTO_TYPES.includes(photo.type)) return { error: "The photo must be a JPG, PNG or WebP image." };
  if (photo && photo.size > MAX_PHOTO_BYTES) return { error: "The photo must be 4 MB or smaller." };

  const editId = String(form.get("id") ?? "");
  const existing = editId ? (await readProducts()).find((p) => p.id === editId) : undefined;
  if (editId && !existing) return { error: "That product no longer exists." };

  const { colourName, colourHex, ...fields } = input.data;
  const id = existing?.id ?? `p-${crypto.randomUUID()}`;
  try {
    const image = photo ? await uploadPhoto(id, photo) : existing?.image;
    await writeProduct({
      ...fields,
      id,
      slug: `${fields.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${id.slice(2, 8)}`,
      colour: { name: colourName, hex: colourHex },
      art: fields.category === "dresses" ? "a-line" : "set",
      image,
      createdAt: existing?.createdAt ?? new Date().toISOString(),
    });
    if (photo) await removePhoto(existing?.image);
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save the product." };
  }
  updateTag(PRODUCTS_TAG);
  redirect("/admin");
}

export async function deleteProduct(form: FormData) {
  await requireAdmin();
  const id = productIdSchema.parse(form.get("id"));
  const existing = (await readProducts()).find((p) => p.id === id);
  await removeProduct(id);
  await removePhoto(existing?.image);
  updateTag(PRODUCTS_TAG);
}
