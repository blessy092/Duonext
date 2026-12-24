import { Gem, HandHeart, Sparkles } from "lucide-react";
import Link from "next/link";
import { InstagramIcon, WhatsAppIcon } from "@/components/layout/SocialIcons";
import { Reveal } from "@/components/motion/Reveal";
import { ProductGrid } from "@/components/product/ProductGrid";
import { buttonClass, ButtonLink } from "@/components/ui/Button";
import { SectionHeading, Sprig } from "@/components/ui/decor";
import { Logo } from "@/components/ui/Logo";
import { ProductArt } from "@/components/ui/ProductArt";
import { sampleTestimonials } from "@/data/samples/testimonials";
import { showSamples, site } from "@/lib/site";
import type { ArtKind, Product } from "@/types/product";

const wrap = "mx-auto max-w-7xl px-4 py-14 sm:px-6";

export function Collections() {
  const items = [
    { href: "/dresses", title: "Dresses", text: "Easy silhouettes for every day and every occasion.", art: "wrap" as ArtKind, hex: "#C98F83" },
    { href: "/jewellery", title: "Jewellery", text: "Little pieces that finish the look.", art: "necklace" as ArtKind, hex: "#C98F83" },
  ];
  return (
    <section className={wrap}>
      <SectionHeading eyebrow="What we offer" title="Featured Collections" />
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((c, i) => (
          <Reveal key={c.href} delay={i * 0.1}>
            <Link href={c.href} className="group flex items-center justify-between overflow-hidden rounded-3xl border border-blush bg-white p-6 transition-shadow hover:shadow-soft">
              <div>
                <h3 className="text-3xl font-semibold">{c.title}</h3>
                <p className="mt-2 max-w-52 text-sm">{c.text}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-mocha-deep underline underline-offset-4">Shop {c.title}</p>
              </div>
              <ProductArt kind={c.art} hex={c.hex} label="" className="h-52 w-36 shrink-0 transition-transform duration-500 group-hover:scale-110" />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ProductRail({ eyebrow, title, products, tinted }: { eyebrow: string; title: string; products: Product[]; tinted?: boolean }) {
  if (products.length === 0) return null;
  return (
    <section className={tinted ? "bg-blush/35" : undefined}>
      <div className={wrap}>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </section>
  );
}

export function PromoBanner() {
  return (
    <section className={wrap}>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-rose px-6 py-14 text-center">
          <Sprig className="absolute -left-2 bottom-0 w-24 opacity-60" />
          <Sprig className="absolute -right-2 top-0 w-24 -scale-100 opacity-60" />
          <h2 className="text-3xl font-semibold uppercase tracking-wide sm:text-4xl">Together in passion, dedicated to you</h2>
          <p className="mt-3">Bringing you styles that celebrate you, every day.</p>
          <ButtonLink href="/new-arrivals" className="mt-6 !bg-cocoa">Shop New Arrivals</ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

export function BrandStory({ showAboutLink = true }: { showAboutLink?: boolean }) {
  return (
    <section className={`${wrap} grid items-center gap-10 md:grid-cols-2`}>
      <Reveal className="flex justify-center">
        <Logo size={380} />
      </Reveal>
      <Reveal delay={0.1} className="text-center md:text-left">
        <p className="text-xs uppercase tracking-[0.35em] text-mocha-deep">Our story</p>
        <h2 className="mt-2 text-4xl font-semibold">A little dream turned into a brand</h2>
        <p className="mt-4 leading-relaxed">
          DuoNext is built with love, creativity and a strong bond that keeps us going. We bring thoughtfully curated
          collections that blend comfort, quality and style, made for every you.
        </p>
        <p className="mt-4 font-script text-3xl">{site.founders}</p>
        {showAboutLink && <ButtonLink href="/about" variant="outline" className="mt-4">About us</ButtonLink>}
      </Reveal>
    </section>
  );
}

export function WhyChoose() {
  const reasons = [
    { Icon: Gem, title: "Handpicked quality", text: "Every piece is chosen by the two of us before it reaches you." },
    { Icon: HandHeart, title: "Made with care", text: "A small business that looks after each customer." },
    { Icon: Sparkles, title: "Made for every you", text: "Styles that balance comfort with a touch of elegance." },
  ];
  return (
    <section className="bg-blush/35">
      <div className={wrap}>
        <SectionHeading eyebrow="The DuoNext way" title="Why Choose DuoNext" />
        <ul className="grid gap-5 md:grid-cols-3">
          {reasons.map(({ Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.1} className="h-full rounded-2xl border border-blush bg-white p-7 text-center">
                <Icon aria-hidden className="mx-auto text-mocha" size={32} strokeWidth={1.3} />
                <h3 className="mt-3 text-2xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Testimonials() {
  // Real, approved reviews arrive with the database. Never show invented ones on a live site.
  if (!showSamples) return null;
  return (
    <section className={wrap}>
      <SectionHeading eyebrow="Sample layout" title="Customer Love" />
      <ul className="grid gap-5 md:grid-cols-3">
        {sampleTestimonials.map((t, i) => (
          <li key={t.id}>
            <Reveal delay={i * 0.1} className="h-full">
              <figure className="h-full rounded-2xl border border-rose bg-white p-6 text-center">
                <blockquote className="font-display text-xl">“{t.quote}”</blockquote>
                <figcaption className="mt-3 text-xs uppercase tracking-widest text-mocha-deep">{t.name}</figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Social() {
  const tiles: [ArtKind, string][] = [["maxi", "#E8C9C1"], ["earrings", "#C98F83"], ["slip", "#C98F83"], ["set", "#F3E6D8"]];
  return (
    <section className={`${wrap} text-center`}>
      <SectionHeading eyebrow="Follow · Shop · Support" title={`Join us on Instagram`} />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map(([kind, hex]) => (
          <li key={kind}>
            <a href={site.instagram.href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${site.instagram.label} on Instagram`} className="group relative block overflow-hidden rounded-2xl border border-blush bg-white">
              <ProductArt kind={kind} hex={hex} label="" className="aspect-square w-full transition-transform duration-500 group-hover:scale-110" />
              <span className="absolute bottom-3 right-3 text-mocha"><InstagramIcon /></span>
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-10 rounded-3xl bg-blush/50 px-6 py-10">
        <h2 className="text-3xl font-semibold">Be first to see new drops</h2>
        <p className="mt-2 text-sm">Follow along or send us a message. We’d love to hear from you.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <a href={site.instagram.href} target="_blank" rel="noopener noreferrer" className={buttonClass()}>
            <InstagramIcon /> {site.instagram.label}
          </a>
          <a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
            <WhatsAppIcon /> WhatsApp us
          </a>
        </div>
      </div>
    </section>
  );
}
