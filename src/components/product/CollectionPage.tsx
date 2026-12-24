import Link from "next/link";
import { HeartDivider } from "@/components/ui/decor";
import type { Product } from "@/types/product";
import { ProductGrid } from "./ProductGrid";

export function CollectionPage({ title, intro, products }: { title: string; intro: string; products: Product[] }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <nav aria-label="Breadcrumb" className="text-xs">
        <Link href="/" className="underline underline-offset-4">Home</Link>
        <span aria-hidden> / </span>
        <span aria-current="page">{title}</span>
      </nav>
      <header className="py-8 text-center">
        <h1 className="text-4xl font-semibold sm:text-5xl">{title}</h1>
        <HeartDivider className="mt-3" />
        <p className="mx-auto mt-3 max-w-xl">{intro}</p>
      </header>
      <h2 className="sr-only">{title} collection</h2>
      <ProductGrid products={products} />
    </div>
  );
}
