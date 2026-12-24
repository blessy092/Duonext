/* Above the fold, so the entrance uses CSS: it starts before any JavaScript loads. */
import { ButtonLink } from "@/components/ui/Button";
import { Butterfly, HeartDivider, Sprig } from "@/components/ui/decor";
import { ProductArt } from "@/components/ui/ProductArt";
import { site } from "@/lib/site";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute -left-24 -top-24 size-80 rounded-full bg-blush/50 blur-2xl" />
      <Sprig className="absolute -left-10 top-0 w-20 -scale-y-100 opacity-60 sm:w-28" />
      <Butterfly className="absolute right-[8%] top-10 w-10 animate-float" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:grid-cols-2 md:py-20">
        <div className="text-center md:text-left">
          <p className="animate-rise text-xs uppercase tracking-[0.45em] text-mocha-deep">Dresses &amp; Jewellery</p>
          <h1 className="mt-4 animate-rise" style={delay(0.1)}>
            <span className="block text-6xl font-semibold uppercase tracking-tight sm:text-7xl lg:text-8xl">{site.name}</span>
            <span className="mt-3 flex flex-wrap justify-center gap-x-3 font-sans text-sm uppercase tracking-[0.35em] text-mocha-deep md:justify-start">
              {site.tagline.split(" ").map((word, i) => (
                <span key={word} className="animate-rise" style={delay(0.35 + i * 0.15)}>{word} </span>
              ))}
            </span>
          </h1>
          <HeartDivider className="mt-6 md:justify-start" />
          <p className="mx-auto mt-6 max-w-md animate-rise leading-relaxed md:mx-0" style={delay(0.9)}>
            Thoughtfully curated collections that blend comfort, quality and style, made for every you.
          </p>
          <div className="mt-8 flex animate-rise flex-wrap justify-center gap-3 md:justify-start" style={delay(1)}>
            <ButtonLink href="/dresses">Shop Dresses</ButtonLink>
            <ButtonLink href="/jewellery" variant="outline">Shop Jewellery</ButtonLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm animate-rise" style={delay(0.25)}>
          <div className="rounded-t-[12rem] rounded-b-3xl border border-rose p-3">
            <div className="relative flex aspect-[4/5] items-end justify-center overflow-hidden rounded-t-[11.25rem] rounded-b-2xl bg-blush">
              <ProductArt kind="a-line" hex="#F9F1ED" label="Illustration of a dress on a hanger" className="h-[88%]" />
              <ProductArt kind="earrings" hex="#C98F83" label="Illustration of drop earrings" className="absolute bottom-2 right-1 h-[32%]" />
            </div>
          </div>
          <Sprig className="absolute -bottom-4 -left-8 w-24 animate-float" />
        </div>
      </div>
    </section>
  );
}
