import { ProductArt } from "@/components/ui/ProductArt";
import type { Product } from "@/types/product";

/** The product photo, or a line drawing when there is none. */
export function ProductImage({ product, label, className = "" }: { product: Product; label: string; className?: string }) {
  if (product.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={product.image} alt={label} loading="lazy" className={`object-cover ${className}`} />;
  }
  return <ProductArt kind={product.art} hex={product.colour.hex} label={label} className={className} />;
}
