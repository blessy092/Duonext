import "server-only";
import { cacheLife, cacheTag } from "next/cache";
/* The only place pages read products from. Admin products are stored by product-store.ts. */
import { sampleProducts } from "@/data/samples/products";
import { showSamples } from "@/lib/site";
import { readProducts } from "@/services/product-store";
import type { Category, Product } from "@/types/product";

export const PRODUCTS_TAG = "products";

export async function getAllProducts(): Promise<Product[]> {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  cacheLife("minutes");
  const stored = await readProducts();
  return showSamples ? [...stored, ...sampleProducts] : stored;
}

export const getByCategory = async (category: Category) => (await getAllProducts()).filter((p) => p.category === category);
export const getNewArrivals = async () => (await getAllProducts()).filter((p) => p.isNew);
export const getBestsellers = async () => (await getAllProducts()).filter((p) => p.isBestseller);
export const getTrending = async () => (await getAllProducts()).filter((p) => p.isTrending);
