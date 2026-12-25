"use client";

import { motion } from "framer-motion";
import { Check, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { useShop } from "@/context/ShopContext";
import { discountPercent, formatINR } from "@/lib/utils/money";
import type { Product } from "@/types/product";

export function ProductCard({ product }: { product: Product }) {
  const { add, cart, wishlist, toggleWish } = useShop();
  const [size, setSize] = useState(product.sizes.length === 1 ? product.sizes[0] : "");
  const [note, setNote] = useState("");

  const wished = wishlist.includes(product.id);
  const off = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock === 0;
  const inBag = cart.items.filter((i) => i.productId === product.id).reduce((n, i) => n + i.quantity, 0);

  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => setNote(""), 2000);
    return () => clearTimeout(timer);
  }, [note]);

  function addOne() {
    if (!size) return setNote("Choose a size first");
    if (inBag >= product.stock) return setNote("No more in stock");
    add(product, size);
    setNote("Added to your bag");
  }

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-blush bg-white p-2 transition-shadow hover:shadow-soft sm:p-3">
      <div className="relative overflow-hidden rounded-xl bg-cream">
        <ProductImage
          product={product}
          label={product.image ? product.name : `Illustration of ${product.name} in ${product.colour.name}`}
          className="aspect-[5/6] w-full transition-transform duration-500 group-hover:scale-110"
        />
        {!product.id.startsWith("p-") && (
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] uppercase tracking-widest">
            Sample
          </span>
        )}
        <motion.button
          type="button"
          whileTap={{ scale: 0.8 }}
          aria-pressed={wished}
          aria-label={`${wished ? "Remove from" : "Add to"} wishlist: ${product.name}`}
          onClick={() => toggleWish(product.id)}
          className="absolute right-2 top-2 grid size-10 place-items-center rounded-full bg-white/90 text-mocha"
        >
          <motion.span key={String(wished)} initial={wished ? { scale: 1.6 } : false} animate={{ scale: 1 }}>
            <Heart size={18} fill={wished ? "currentColor" : "none"} />
          </motion.span>
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-mocha-deep">{product.subcategory}</p>
        <h3 className="mt-1 text-lg font-semibold leading-tight sm:text-xl">{product.name}</h3>
        {product.description && <p className="mt-1 line-clamp-2 text-xs">{product.description}</p>}
        <p className="mt-1 flex flex-wrap items-baseline gap-x-2 text-sm">
          <span className="font-medium">{formatINR(product.price)}</span>
          {off > 0 && (
            <>
              <s className="opacity-70">
                <span className="sr-only">Was </span>
                {formatINR(product.compareAtPrice!)}
              </s>
              <span className="text-mocha-deep">{off}% off</span>
            </>
          )}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-xs">
          <span aria-hidden className="size-3 rounded-full border border-mocha" style={{ background: product.colour.hex }} />
          {product.colour.name}
        </p>

        {product.sizes.length > 1 && (
          <fieldset className="mt-2 flex flex-wrap gap-1">
            <legend className="sr-only">Size for {product.name}</legend>
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                disabled={soldOut}
                onClick={() => setSize(s)}
                className="h-8 min-w-8 rounded-full border border-blush px-2 text-xs aria-pressed:border-cocoa aria-pressed:bg-cocoa aria-pressed:text-white disabled:opacity-50"
              >
                {s}
              </button>
            ))}
          </fieldset>
        )}

        <div className="mt-auto pt-3">
          <button type="button" disabled={soldOut} onClick={addOne} className={buttonClass("solid", "w-full !px-3")}>
            {soldOut ? "Sold out" : note === "Added to your bag" ? <><Check size={14} /> Added</> : "Add to bag"}
          </button>
          <p role="status" className="mt-1 min-h-4 text-center text-xs text-mocha-deep">
            {note === "Added to your bag" ? <span className="sr-only">{note}</span> : note}
          </p>
        </div>
      </div>
    </article>
  );
}
