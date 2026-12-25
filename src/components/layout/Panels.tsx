"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Drawer } from "@/components/ui/Drawer";
import { ProductArt } from "@/components/ui/ProductArt";
import { useShop } from "@/context/ShopContext";
import { navLinks } from "@/lib/site";
import { MAX_PER_LINE } from "@/lib/utils/cart";
import { formatINR } from "@/lib/utils/money";
import { searchProducts } from "@/lib/utils/search";
import { findProduct, getAllProducts } from "@/services/catalogue";
import type { Product } from "@/types/product";

const productHref = (p: Product) => `/${p.category}#product-${p.slug}`;

function Thumb({ product }: { product: Product }) {
  return (
    <ProductArt kind={product.art} hex={product.colour.hex} label="" className="h-20 w-16 shrink-0 rounded-lg bg-white" />
  );
}

function Empty({ text, close }: { text: string; close: () => void }) {
  return (
    <div className="py-10 text-center">
      <p>{text}</p>
      <Link href="/new-arrivals" onClick={close} className="mt-3 inline-block underline underline-offset-4">
        See new arrivals
      </Link>
    </div>
  );
}

function CartContents({ close }: { close: () => void }) {
  const { cart, setQty, remove } = useShop();
  if (cart.items.length === 0) return <Empty text="Your bag is empty." close={close} />;
  const step = "grid size-9 place-items-center disabled:opacity-30";

  return (
    <>
      <ul className="divide-y divide-blush">
        {cart.items.map(({ product, size, quantity }) => {
          const ofProduct = cart.items.filter((i) => i.productId === product.id).reduce((n, i) => n + i.quantity, 0);
          return (
            <li key={`${product.id}-${size}`} className="flex gap-3 py-3">
              <Thumb product={product} />
              <div className="flex-1">
                <p className="font-medium">{product.name}</p>
                <p className="text-xs">Size: {size} · {formatINR(product.price)}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center rounded-full border border-blush">
                    <button type="button" className={step} aria-label={`Decrease quantity of ${product.name}`} disabled={quantity <= 1} onClick={() => setQty(product, size, quantity - 1)}>
                      <Minus size={14} />
                    </button>
                    <span className="w-6 text-center text-sm" aria-live="polite">{quantity}</span>
                    <button type="button" className={step} aria-label={`Increase quantity of ${product.name}`} disabled={quantity >= MAX_PER_LINE || ofProduct >= product.stock} onClick={() => setQty(product, size, quantity + 1)}>
                      <Plus size={14} />
                    </button>
                  </div>
                  <button type="button" className={step} aria-label={`Remove ${product.name}`} onClick={() => remove(product.id, size)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-4 border-t border-mocha pt-4">
        <p className="flex justify-between text-lg font-medium">
          <span>Subtotal</span>
          <span>{formatINR(cart.subtotal)}</span>
        </p>
        <ButtonLink href="/checkout" onClick={close} className="mt-4 w-full">Checkout</ButtonLink>
        <p className="mt-2 text-xs">These are sample items. Payment is in test mode.</p>
      </div>
    </>
  );
}

function WishlistContents({ close }: { close: () => void }) {
  const { wishlist, toggleWish, add, cart } = useShop();
  const products = wishlist.flatMap((id) => findProduct(id) ?? []);
  if (products.length === 0) return <Empty text="Tap the heart on anything you love." close={close} />;

  return (
    <ul className="divide-y divide-blush">
      {products.map((p) => {
        const inBag = cart.items.filter((i) => i.productId === p.id).reduce((n, i) => n + i.quantity, 0);
        return (
          <li key={p.id} className="flex gap-3 py-3">
            <Thumb product={p} />
            <div className="flex-1">
              <p className="font-medium">{p.name}</p>
              <p className="text-xs">{formatINR(p.price)}</p>
              <div className="mt-2 flex flex-wrap gap-4 text-sm underline underline-offset-4">
                {p.sizes.length === 1 && p.stock > 0 ? (
                  <button type="button" disabled={inBag >= Math.min(p.stock, MAX_PER_LINE)} onClick={() => add(p, p.sizes[0])} className="disabled:opacity-40">
                    {inBag ? `In bag (${inBag}), add one` : "Add to bag"}
                  </button>
                ) : (
                  <Link href={productHref(p)} onClick={close}>{p.stock ? "Choose size" : "View (sold out)"}</Link>
                )}
                <button type="button" onClick={() => toggleWish(p.id)}>Remove</button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function SearchContents({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const results = searchProducts(getAllProducts(), query);

  return (
    <div className="mx-auto max-w-2xl">
      <label htmlFor="site-search" className="sr-only">Search products</label>
      <input
        id="site-search"
        type="search"
        autoFocus
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Try “earrings” or “blush”"
        className="h-12 w-full rounded-full border border-mocha bg-white px-5"
      />
      <p role="status" className="mt-3 text-sm">
        {query.trim() ? `${results.length} result${results.length === 1 ? "" : "s"}` : ""}
      </p>
      <ul className="divide-y divide-blush">
        {results.map((p) => (
          <li key={p.id}>
            <Link href={productHref(p)} onClick={close} className="flex items-center gap-3 py-2">
              <Thumb product={p} />
              <span>
                <span className="block font-medium">{p.name}</span>
                <span className="text-xs">{p.subcategory} · {formatINR(p.price)}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Panels() {
  const { panel, setPanel, cart, wishlist } = useShop();
  const close = () => setPanel(null);

  return (
    <>
      <Drawer open={panel === "menu"} onClose={close} title="Menu" side="left">
        <nav aria-label="Mobile">
          <ul>
            {[...navLinks, { href: "/account", label: "My account" }].map((l) => (
              <li key={l.href} className="border-b border-blush">
                <Link href={l.href} onClick={close} className="block py-4 text-sm uppercase tracking-[0.2em]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Drawer>
      <Drawer open={panel === "search"} onClose={close} title="Search" side="top">
        <SearchContents close={close} />
      </Drawer>
      <Drawer open={panel === "wishlist"} onClose={close} title={`Wishlist (${wishlist.length})`}>
        <WishlistContents close={close} />
      </Drawer>
      <Drawer open={panel === "cart"} onClose={close} title={`Your bag (${cart.count})`}>
        <CartContents close={close} />
      </Drawer>
    </>
  );
}
