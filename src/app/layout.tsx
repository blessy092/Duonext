import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Jost } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Panels } from "@/components/layout/Panels";
import { Motion } from "@/components/motion/Motion";
import { ShopProvider } from "@/context/ShopContext";
import { showSamples, site } from "@/lib/site";
import { getAllProducts } from "@/services/catalogue";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["500", "600"] });
const allura = Allura({ variable: "--font-allura", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | ${site.tagline}`,
  description: site.description,
  applicationName: site.name,
  robots: showSamples ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#F9F1ED" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const products = await getAllProducts();
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${jost.variable} ${cormorant.variable} ${allura.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <Motion>
          <ShopProvider products={products}>
            <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
              Skip to content
            </a>
            <p className="bg-mocha px-4 py-2 text-center text-[10px] uppercase tracking-[0.12em] text-white sm:text-[11px] sm:tracking-[0.25em]">
              {site.tagline} · Follow {site.instagram.label}
            </p>
            <Header />
            <main id="main" className="flex-1">{children}</main>
            <Footer />
            <Panels />
          </ShopProvider>
        </Motion>
      </body>
    </html>
  );
}
