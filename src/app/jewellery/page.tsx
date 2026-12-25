import { CollectionPage } from "@/components/product/CollectionPage";
import { pageMetadata } from "@/lib/seo/metadata";
import { getByCategory } from "@/services/catalogue";

export const metadata = pageMetadata(
  "/jewellery",
  "Jewellery & Accessories",
  "Discover DuoNext earrings, necklaces, bracelets, rings, jewellery sets and accessories to finish every look.",
);

export default async function JewelleryPage() {
  return <CollectionPage title="Jewellery" intro="Earrings, necklaces, bracelets, rings, sets and little extras." products={await getByCategory("jewellery")} />;
}
