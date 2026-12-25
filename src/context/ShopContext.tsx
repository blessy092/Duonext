"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { createPersistentStore } from "@/hooks/persistentStore";
import { addToCart, removeLine, resolveCart, setQuantity, type CartLine } from "@/lib/utils/cart";
import type { Product } from "@/types/product";
import { cartSchema, wishlistSchema } from "@/validation/storage";

const cartStore = createPersistentStore<CartLine[]>("duonext.cart", (v) => cartSchema.parse(v), []);
const wishStore = createPersistentStore<string[]>("duonext.wishlist", (v) => wishlistSchema.parse(v), []);

export type Panel = "menu" | "search" | "wishlist" | "cart" | null;

function useShopValue(products: Product[]) {
  const lines = cartStore.useValue();
  const wishlist = wishStore.useValue();
  const [panel, setPanel] = useState<Panel>(null);

  return useMemo(() => {
    const findProduct = (id: string) => products.find((p) => p.id === id);
    return {
      panel,
      setPanel,
      products,
      findProduct,
      cart: resolveCart(lines, findProduct),
      wishlist,
      add: (product: Product, size: string) => cartStore.update((c) => addToCart(c, product, size)),
      setQty: (product: Product, size: string, quantity: number) =>
        cartStore.update((c) => setQuantity(c, product, size, quantity)),
      remove: (id: string, size: string) => cartStore.update((c) => removeLine(c, id, size)),
      clear: () => cartStore.update(() => []),
      toggleWish: (id: string) =>
        wishStore.update((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])),
    };
  }, [products, lines, wishlist, panel]);
}

const ShopContext = createContext<ReturnType<typeof useShopValue> | null>(null);

export function ShopProvider({ products, children }: { products: Product[]; children: ReactNode }) {
  return <ShopContext.Provider value={useShopValue(products)}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("useShop must be used inside ShopProvider");
  return shop;
}
