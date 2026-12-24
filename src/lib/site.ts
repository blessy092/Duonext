export const site = {
  name: "DuoNext",
  tagline: "Where Style Finds You",
  description:
    "DuoNext brings thoughtfully curated dresses and jewellery that blend comfort, quality and style, made for every you.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  founders: "Sneha & Swapna",
  whatsapp: { label: "+91 96336 64162", href: "https://wa.me/919633664162" },
  instagram: { label: "@theduo.next", href: "https://www.instagram.com/theduo.next/" },
  facebook: { label: "DuoNext", href: "https://www.facebook.com/profile.php?id=61565902914494" },
} as const;

/** While true, sample products are displayed and search engines are told not to index. */
export const showSamples = process.env.NEXT_PUBLIC_SHOW_SAMPLES !== "false";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/dresses", label: "Dresses" },
  { href: "/jewellery", label: "Jewellery" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;
