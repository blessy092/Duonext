import type { Product } from "@/types/product";

/** Every word typed must appear somewhere in the product's name, type or colour. */
export function searchProducts(products: Product[], query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return products.filter((p) => {
    const text = `${p.name} ${p.category} ${p.subcategory} ${p.colour.name}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}
