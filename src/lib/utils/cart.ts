/*
 * Pure cart logic. Totals here are for display only; from Phase 5 the database
 * calculates the amounts that are actually charged.
 */
import type { Product } from "@/types/product";

export interface CartLine {
  productId: string;
  size: string;
  quantity: number;
}

export const MAX_PER_LINE = 10;

type Lookup = (id: string) => Product | undefined;

const sameLine = (a: CartLine, id: string, size: string) => a.productId === id && a.size === size;

/** Stock is per product in the samples, so sizes of one product share it. */
function allowed(lines: CartLine[], product: Product, size: string, wanted: number) {
  const otherSizes = lines
    .filter((l) => l.productId === product.id && l.size !== size)
    .reduce((n, l) => n + l.quantity, 0);
  return Math.max(0, Math.min(wanted, MAX_PER_LINE, product.stock - otherSizes));
}

export function setQuantity(lines: CartLine[], product: Product, size: string, wanted: number): CartLine[] {
  if (!product.sizes.includes(size)) return lines;
  const quantity = allowed(lines, product, size, Math.trunc(wanted));
  const exists = lines.some((l) => sameLine(l, product.id, size));
  if (quantity === 0) return lines.filter((l) => !sameLine(l, product.id, size));
  if (!exists) return [...lines, { productId: product.id, size, quantity }];
  return lines.map((l) => (sameLine(l, product.id, size) ? { ...l, quantity } : l));
}

export function addToCart(lines: CartLine[], product: Product, size: string): CartLine[] {
  const current = lines.find((l) => sameLine(l, product.id, size))?.quantity ?? 0;
  return setQuantity(lines, product, size, current + 1);
}

export const removeLine = (lines: CartLine[], id: string, size: string) =>
  lines.filter((l) => !sameLine(l, id, size));

/** Joins stored lines with current product data and drops anything no longer sold. */
export function resolveCart(lines: CartLine[], find: Lookup) {
  const items = lines.flatMap((line) => {
    const product = find(line.productId);
    return product && product.sizes.includes(line.size) && product.stock > 0 ? [{ ...line, product }] : [];
  });
  return {
    items,
    count: items.reduce((n, i) => n + i.quantity, 0),
    subtotal: items.reduce((n, i) => n + i.quantity * i.product.price, 0),
  };
}
