import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import { requireAdmin } from "@/lib/auth";
import { readProducts } from "@/services/product-store";

export const metadata: Metadata = { title: "Product | DuoNext", robots: { index: false } };

export default function ProductPage({ searchParams }: PageProps<"/admin/products">) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/admin" className="text-sm underline">Back to dashboard</Link>
      <Suspense fallback={<p className="mt-6">Loading…</p>}>
        <Editor searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Editor({ searchParams }: Pick<PageProps<"/admin/products">, "searchParams">) {
  await requireAdmin();
  const { edit } = await searchParams;
  const product = edit ? (await readProducts()).find((p) => p.id === edit) : undefined;
  return (
    <>
      <h1 className="mt-4 text-4xl font-semibold">{product ? "Edit product" : "Add product"}</h1>
      <div className="mt-8 rounded-2xl border border-blush bg-white p-7">
        <ProductForm key={product?.id ?? "new"} product={product} />
      </div>
    </>
  );
}
