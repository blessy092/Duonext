import Link from "next/link";
import { HeartDivider } from "@/components/ui/decor";
import { Logo } from "@/components/ui/Logo";
import { navLinks, site } from "@/lib/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./SocialIcons";

const contacts = [
  { ...site.whatsapp, name: "WhatsApp", Icon: WhatsAppIcon },
  { ...site.instagram, name: "Instagram", Icon: InstagramIcon },
  { ...site.facebook, name: "Facebook", Icon: FacebookIcon },
];

export function Footer() {
  return (
    <footer className="border-t border-rose bg-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 text-center md:grid-cols-3 md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <Logo size={140} />
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-mocha-deep">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-xl font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:underline">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="text-xl font-semibold">Say hello</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {contacts.map(({ name, label, href, Icon }) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline">
                  <Icon />
                  <span className="sr-only">{name}: </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-blush px-6 py-5 text-center text-xs">
        <HeartDivider className="mb-2" />
        <p className="font-script text-2xl">Thank you for supporting our small business.</p>
        <p className="mt-1">© 2026 {site.name} · Founded by {site.founders}</p>
      </div>
    </footer>
  );
}
