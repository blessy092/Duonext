import { Hero } from "@/components/home/Hero";
import { BrandStory, Collections, ProductRail, PromoBanner, Social, Testimonials, WhyChoose } from "@/components/home/sections";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";
import { getBestsellers, getNewArrivals, getTrending } from "@/services/catalogue";

export const metadata = pageMetadata("/", `${site.name} | Women’s Dresses & Jewellery`, site.description);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Collections />
      <ProductRail eyebrow="Just in" title="New Arrivals" products={getNewArrivals()} tinted />
      <ProductRail eyebrow="Loved most" title="Best Sellers" products={getBestsellers()} />
      <ProductRail eyebrow="Right now" title="Trending" products={getTrending()} tinted />
      <PromoBanner />
      <BrandStory />
      <WhyChoose />
      <Testimonials />
      <Social />
    </>
  );
}
