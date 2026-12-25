import { productSchema } from "@/validation/product";
import { priceOrder } from "@/lib/utils/order";
import { describe, expect, it } from "vitest";
import { sampleProducts } from "../../data/samples/products";
import { addToCart, MAX_PER_LINE, removeLine, resolveCart, setQuantity, type CartLine } from "./cart";
import { discountPercent, formatINR } from "./money";
import { searchProducts } from "./search";

const find = (id: string) => sampleProducts.find((p) => p.id === id);
const dress = find("d1")!; // stock 8
const soldOut = find("d4")!;
const hairClip = find("j6")!; // stock 20

describe("cart", () => {
  it("merges the same size and keeps different sizes apart", () => {
    let cart = addToCart([], dress, "M");
    cart = addToCart(cart, dress, "M");
    cart = addToCart(cart, dress, "L");
    expect(cart).toEqual([
      { productId: "d1", size: "M", quantity: 2 },
      { productId: "d1", size: "L", quantity: 1 },
    ]);
  });

  it("never exceeds stock across sizes, or the per-line limit", () => {
    let cart = setQuantity([], dress, "M", 6);
    cart = setQuantity(cart, dress, "L", 6);
    expect(cart.map((l) => l.quantity)).toEqual([6, 2]);
    expect(setQuantity([], hairClip, "One size", 99)[0].quantity).toBe(MAX_PER_LINE);
  });

  it("refuses sold-out products and unknown sizes", () => {
    expect(addToCart([], soldOut, "M")).toEqual([]);
    expect(addToCart([], dress, "XXXL")).toEqual([]);
  });

  it("removes a line when quantity drops to zero or on request", () => {
    const cart = addToCart([], dress, "M");
    expect(setQuantity(cart, dress, "M", 0)).toEqual([]);
    expect(removeLine(cart, "d1", "M")).toEqual([]);
  });

  it("totals from current product data and drops stale lines", () => {
    const stored: CartLine[] = [
      { productId: "d1", size: "M", quantity: 2 },
      { productId: "gone", size: "M", quantity: 1 },
      { productId: "d4", size: "M", quantity: 1 },
    ];
    const { items, count, subtotal } = resolveCart(stored, find);
    expect(items).toHaveLength(1);
    expect(count).toBe(2);
    expect(subtotal).toBe(2 * dress.price);
  });
});

describe("money", () => {
  it("formats paise as rupees with Indian grouping", () => {
    expect(formatINR(12345600)).toBe("₹1,23,456");
    expect(formatINR(19950)).toBe("₹199.5");
  });

  it("calculates discounts only when the old price is higher", () => {
    expect(discountPercent(75000, 100000)).toBe(25);
    expect(discountPercent(100000, 90000)).toBe(0);
    expect(discountPercent(100000)).toBe(0);
  });
});

describe("search", () => {
  it("requires every word and ignores case", () => {
    expect(searchProducts(sampleProducts, "ROSE earrings").map((p) => p.id)).toEqual(["j1"]);
    expect(searchProducts(sampleProducts, "   ")).toEqual([]);
  });
});

describe("priceOrder", () => {
  const catalogue = (id: string) => sampleProducts.find((p) => p.id === id);

  it("charges the catalogue price", () => {
    expect(priceOrder([{ productId: "d1", size: "M", quantity: 2 }], catalogue)?.amount).toBe(259800);
  });

  it("rejects unknown items, sold out items and more than stock", () => {
    expect(priceOrder([{ productId: "nope", size: "M", quantity: 1 }], catalogue)).toBeNull();
    expect(priceOrder([{ productId: "d4", size: "M", quantity: 1 }], catalogue)).toBeNull();
    expect(priceOrder([{ productId: "j5", size: "One size", quantity: 4 }], catalogue)).toBeNull();
    expect(priceOrder([], catalogue)).toBeNull();
  });
});

describe("productSchema", () => {
  const form = { name: "Teal Maxi", category: "dresses", subcategory: "Maxi", description: "", price: "999.50", compareAtPrice: "", colourName: "Teal", colourHex: "#008080", sizes: "S, M, S", stock: "3" };

  it("accepts unticked boxes and converts rupees to paise", () => {
    expect(productSchema.parse(form)).toMatchObject({ price: 99950, sizes: ["S", "M"], stock: 3, isNew: false, isTrending: false });
  });

  it("rejects an original price below the price and a blank stock", () => {
    expect(productSchema.safeParse({ ...form, compareAtPrice: "500" }).success).toBe(false);
    expect(productSchema.safeParse({ ...form, stock: "" }).success).toBe(false);
  });
});
