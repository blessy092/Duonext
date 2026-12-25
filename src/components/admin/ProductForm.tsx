"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { saveProduct } from "@/app/actions/products";
import { Field, inputClass } from "@/components/auth/Form";
import { buttonClass } from "@/components/ui/Button";
import type { Product } from "@/types/product";
import { MAX_PHOTO_BYTES } from "@/validation/product";

export function ProductForm({ product }: { product?: Product }) {
  const [state, formAction, pending] = useActionState(saveProduct, {});

  // Submitting by hand keeps what was typed if the server reports a problem.
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const photo = data.get("photo") as File;
    if (photo.size > MAX_PHOTO_BYTES) return alert("The photo must be 4 MB or smaller.");
    startTransition(() => formAction(data));
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="id" value={product?.id ?? ""} />
      <Field label="Product name" name="name" defaultValue={product?.name} required maxLength={80} />
      <label className="block text-sm">
        Category
        <select name="category" defaultValue={product?.category ?? "dresses"} className={inputClass}>
          <option value="dresses">Dresses</option>
          <option value="jewellery">Jewellery</option>
        </select>
      </label>
      <Field label="Type (e.g. Maxi dresses, Earrings)" name="subcategory" defaultValue={product?.subcategory} required maxLength={40} />
      <Field label="Sizes, separated by commas" name="sizes" defaultValue={product?.sizes.join(", ") ?? "S, M, L, XL"} required />
      <Field label="Price (₹)" name="price" type="number" min="1" step="0.01" defaultValue={product ? product.price / 100 : ""} required />
      <Field label="Original price (₹, optional, for a discount)" name="compareAtPrice" type="number" min="1" step="0.01" defaultValue={product?.compareAtPrice ? product.compareAtPrice / 100 : ""} />
      <Field label="Colour name" name="colourName" defaultValue={product?.colour.name} required maxLength={30} />
      <Field label="Colour" name="colourHex" type="color" defaultValue={product?.colour.hex ?? "#c98f83"} />
      <Field label="Stock" name="stock" type="number" min="0" step="1" defaultValue={product?.stock ?? 1} required />
      <Field label={product?.image ? "New photo (leave empty to keep the current one)" : "Photo (JPG, PNG or WebP, up to 4 MB)"} name="photo" type="file" accept="image/jpeg,image/png,image/webp" />
      <label className="block text-sm sm:col-span-2">
        Description (optional)
        <textarea name="description" rows={3} maxLength={300} defaultValue={product?.description} className={`${inputClass} py-2`} />
      </label>
      <fieldset className="flex flex-wrap gap-5 text-sm sm:col-span-2">
        <legend className="mb-2">Show on the home page under</legend>
        {(
          [
            ["isNew", "New Arrivals", product ? product.isNew : true],
            ["isBestseller", "Best Sellers", product?.isBestseller],
            ["isTrending", "Trending", product?.isTrending],
          ] as const
        ).map(([name, label, checked]) => (
          <label key={name} className="flex items-center gap-2">
            <input type="checkbox" name={name} value="1" defaultChecked={checked} /> {label}
          </label>
        ))}
      </fieldset>
      {state.error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{state.error}</p>}
      <button type="submit" disabled={pending} className={buttonClass("solid", "sm:col-span-2")}>
        {pending ? "Saving…" : product ? "Save changes" : "Add product"}
      </button>
    </form>
  );
}
