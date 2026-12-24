import { BrandStory, PromoBanner, WhyChoose } from "@/components/home/sections";
import { HeartDivider } from "@/components/ui/decor";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "/about",
  "About Us",
  "Meet DuoNext, a small women’s fashion and jewellery brand founded by Sneha and Swapna.",
);

export default function AboutPage() {
  return (
    <>
      <header className="px-6 pt-12 text-center">
        <h1 className="text-4xl font-semibold sm:text-5xl">About DuoNext</h1>
        <HeartDivider className="mt-3" />
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-mocha-deep">Founded by {site.founders}</p>
      </header>
      <BrandStory showAboutLink={false} />
      <WhyChoose />
      <PromoBanner />
    </>
  );
}
