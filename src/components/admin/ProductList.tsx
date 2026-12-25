import Link from "next/link";
import { deleteProduct } from "@/app/actions/products";
import { ButtonLink } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { formatINR } from "@/lib/utils/money";
import { readProducts } from "@/services/product-store";
import { DeleteButton } from "./DeleteButton";

export async function ProductList() {
  const products = await readProducts().catch(() => null);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">Products{products && ` (${products.length})`}</h2>
        <ButtonLink href="/admin/products">Add product</ButtonLink>
      </div>
      {!products && <p className="mt-4 text-sm">Products could not be loaded just now.</p>}
      {products?.length === 0 && <p className="mt-4 text-sm">You have not added any products yet.</p>}
      <ul className="mt-4 divide-y divide-blush">
        {products?.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-4 py-4">
            <ProductImage product={p} label="" className="h-24 w-20 shrink-0 rounded-lg bg-cream" />
            <div className="min-w-0 flex-1 text-sm">
              <p className="font-medium">{p.name}</p>
              <p>{p.category === "dresses" ? "Dresses" : "Jewellery"} · {p.subcategory} · {p.colour.name}</p>
              <p>{formatINR(p.price)} · Stock: {p.stock} · Sizes: {p.sizes.join(", ")}</p>
              {p.description && <p className="mt-1 text-xs">{p.description}</p>}
            </div>
            <div className="flex items-center gap-4 text-sm">
              <Link href={`/admin/products?edit=${p.id}`} className="underline">Edit</Link>
              <form action={deleteProduct}>
                <input type="hidden" name="id" value={p.id} />
                <DeleteButton name={p.name} />
              </form>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
