import { CollectionPage } from "@/components/product/CollectionPage";
import { pageMetadata } from "@/lib/seo/metadata";
import { getNewArrivals } from "@/services/catalogue";

export const metadata = pageMetadata(
  "/new-arrivals",
  "New Arrivals",
  "The latest dresses and jewellery to join the DuoNext collection.",
);

export default async function NewArrivalsPage() {
  return <CollectionPage title="New Arrivals" intro="The newest additions to our collection." products={await getNewArrivals()} />;
}
