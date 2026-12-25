"use client";

import { motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { useShop } from "@/context/ShopContext";
import { navLinks, site } from "@/lib/site";

function IconButton({ label, onClick, count, children, className = "" }: { label: string; onClick: () => void; count?: number; children: ReactNode; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={count ? `${label}, ${count} item${count === 1 ? "" : "s"}` : label}
      className={`relative grid size-11 place-items-center ${className}`}
    >
      {children}
      {!!count && (
        <motion.span
          key={count}
          aria-hidden
          initial={{ scale: 1.7 }}
          animate={{ scale: 1 }}
          className="absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-mocha px-1 text-[10px] text-white"
        >
          {count}
        </motion.span>
      )}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const { setPanel, cart, wishlist } = useShop();

  return (
    <header className="sticky top-0 z-30 border-b border-blush bg-cream/95 backdrop-blur">
      <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-2 sm:px-6 lg:flex lg:justify-between">
        <div className="flex lg:hidden">
          <IconButton label="Open menu" onClick={() => setPanel("menu")}>
            <Menu size={22} />
          </IconButton>
          <IconButton label="Search" onClick={() => setPanel("search")}>
            <Search size={20} />
          </IconButton>
        </div>

        <Link href="/" className="flex items-center gap-2" aria-label={`${site.name} home`}>
          <Logo size={60} priority />
          <span className="hidden font-display text-xl font-semibold uppercase tracking-wide min-[350px]:block sm:text-2xl">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-5 xl:gap-8">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className="whitespace-nowrap border-b border-transparent py-2 text-xs uppercase tracking-[0.18em] hover:border-mocha aria-[current=page]:border-mocha aria-[current=page]:text-mocha-deep"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex justify-end">
          <IconButton label="Search" onClick={() => setPanel("search")} className="hidden lg:grid">
            <Search size={20} />
          </IconButton>
          <Link href="/account" aria-label="My account" className="hidden size-11 place-items-center min-[400px]:grid">
            <User size={20} />
          </Link>
          <IconButton label="Wishlist" count={wishlist.length} onClick={() => setPanel("wishlist")}>
            <Heart size={20} />
          </IconButton>
          <IconButton label="Shopping bag" count={cart.count} onClick={() => setPanel("cart")}>
            <ShoppingBag size={20} />
          </IconButton>
        </div>
      </div>
    </header>
  );
}
