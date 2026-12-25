import { resolveCart, type CartLine } from "@/lib/utils/cart";
import type { Product } from "@/types/product";

/**
 * Prices a bag from the catalogue. Returns null if anything is unknown, sold out
 * or over stock, so a customer is never charged for something different.
 */
export function priceOrder(lines: CartLine[], find: (id: string) => Product | undefined) {
  const { items, subtotal } = resolveCart(lines, find);
  if (items.length === 0 || items.length !== lines.length) return null;
  const overStock = items.some(
    ({ product }) => items.filter((i) => i.product.id === product.id).reduce((n, i) => n + i.quantity, 0) > product.stock,
  );
  if (overStock) return null;
  const summary = items.map((i) => `${i.product.name} (${i.size}) x${i.quantity}`).join("; ");
  return { amount: subtotal, summary };
}
