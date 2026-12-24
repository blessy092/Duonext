import type { Metadata } from "next";
import { site } from "@/lib/site";

/** Per-page title, description, canonical URL and social cards. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  const image = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "The DuoNext logo" };
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
