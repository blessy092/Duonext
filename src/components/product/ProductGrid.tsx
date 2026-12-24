import { Reveal } from "@/components/motion/Reveal";
import type { Product } from "@/types/product";
import { ProductCard } from "./ProductCard";

export function ProductGrid({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return <p className="py-10 text-center">Our new collection is on its way.</p>;
  }
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
      {products.map((p, i) => (
        <li key={p.id} id={`product-${p.slug}`} className="scroll-mt-28">
          <Reveal delay={(i % 4) * 0.08} className="h-full">
            <ProductCard product={p} />
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
