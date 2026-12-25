import "server-only";
import { adminClient } from "@/lib/supabase/server";
import type { Product } from "@/types/product";

/*
 * Admin products live in a Supabase Storage bucket: one JSON file per product plus its
 * photo. No database setup is needed, and two admins editing different products never
 * overwrite each other. The bucket is public because the shop shows all of it.
 */
const BUCKET = "catalogue";
const configured = () => !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.SUPABASE_SERVICE_ROLE_KEY;
const bucket = () => adminClient().storage.from(BUCKET);
const jsonPath = (id: string) => `products/${id}.json`;

export type StoredProduct = Product & { createdAt: string };

export async function readProducts(): Promise<StoredProduct[]> {
  if (!configured()) return [];
  const { data: files, error } = await bucket().list("products", { limit: 1000 });
  if (error) {
    if (/not found/i.test(error.message)) return []; // nothing added yet
    throw new Error("Could not load products.");
  }
  const products = await Promise.all(
    files
      .filter((f) => f.name.endsWith(".json"))
      .map(async (f) => {
        // Without the nonce, Storage keeps serving the old copy after an edit.
        const file = await bucket().download(`products/${f.name}`, { cacheNonce: f.updated_at ?? "" }, { cache: "no-store" });
        if (file.error) throw new Error("Could not load products.");
        return JSON.parse(await file.data.text()) as StoredProduct;
      }),
  );
  return products.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

async function ensureBucket() {
  const { error } = await adminClient().storage.createBucket(BUCKET, { public: true, fileSizeLimit: "5MB" });
  if (error && !/already exists/i.test(error.message)) throw new Error("Could not set up product storage.");
}

export async function uploadPhoto(id: string, photo: File) {
  await ensureBucket();
  const path = `images/${id}-${Date.now()}.${photo.type.split("/")[1]}`;
  const { error } = await bucket().upload(path, photo, { contentType: photo.type });
  if (error) throw new Error("Could not upload the photo.");
  return bucket().getPublicUrl(path).data.publicUrl;
}

export async function removePhoto(url?: string) {
  const path = url?.split(`/public/${BUCKET}/`)[1];
  if (path) await bucket().remove([path]);
}

export async function writeProduct(product: StoredProduct) {
  await ensureBucket();
  const { error } = await bucket().upload(jsonPath(product.id), JSON.stringify(product), {
    contentType: "application/json",
    cacheControl: "0",
    upsert: true,
  });
  if (error) throw new Error("Could not save the product.");
}

export async function removeProduct(id: string) {
  const { error } = await bucket().remove([jsonPath(id)]);
  if (error) throw new Error("Could not delete the product.");
}
