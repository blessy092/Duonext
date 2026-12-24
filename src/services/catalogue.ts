/* The only place pages read products from. Phase 3 swaps the body for Supabase queries. */
import { sampleProducts } from "@/data/samples/products";
import { showSamples } from "@/lib/site";
import type { Category, Product } from "@/types/product";

const all: Product[] = showSamples ? sampleProducts : [];

export const getAllProducts = () => all;
export const getByCategory = (category: Category) => all.filter((p) => p.category === category);
export const getNewArrivals = () => all.filter((p) => p.isNew);
export const getBestsellers = () => all.filter((p) => p.isBestseller);
export const getTrending = () => all.filter((p) => p.isTrending);
export const findProduct = (id: string) => all.find((p) => p.id === id);
