import { CollectionPage } from "@/components/product/CollectionPage";
import { pageMetadata } from "@/lib/seo/metadata";
import { getByCategory } from "@/services/catalogue";

export const metadata = pageMetadata(
  "/dresses",
  "Women’s Dresses",
  "Shop curated women’s dresses at DuoNext: wrap, maxi, day and evening styles chosen for comfort and elegance.",
);

export default async function DressesPage() {
  return <CollectionPage title="Dresses" intro="Comfortable, graceful silhouettes made for every you." products={await getByCategory("dresses")} />;
}
