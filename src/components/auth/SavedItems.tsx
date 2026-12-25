"use client";

import { buttonClass } from "@/components/ui/Button";
import { useShop } from "@/context/ShopContext";

/** The bag and wishlist are saved in this browser; these open the same panels as the header. */
export function SavedItems() {
  const { setPanel, cart, wishlist } = useShop();
  return (
    <div className="flex flex-wrap gap-3">
      <button type="button" onClick={() => setPanel("wishlist")} className={buttonClass("outline")}>
        Wishlist ({wishlist.length})
      </button>
      <button type="button" onClick={() => setPanel("cart")} className={buttonClass("outline")}>
        Bag ({cart.count})
      </button>
    </div>
  );
}
