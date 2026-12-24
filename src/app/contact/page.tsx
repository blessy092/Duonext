import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/layout/SocialIcons";
import { HeartDivider } from "@/components/ui/decor";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata(
  "/contact",
  "Contact Us",
  "Reach DuoNext on WhatsApp, Instagram or Facebook for questions about dresses and jewellery.",
);

export default function ContactPage() {
  const channels = [
    { ...site.whatsapp, name: "WhatsApp", Icon: WhatsAppIcon },
    { ...site.instagram, name: "Instagram", Icon: InstagramIcon },
    { ...site.facebook, name: "Facebook", Icon: FacebookIcon },
  ];
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 text-center">
      <h1 className="text-4xl font-semibold sm:text-5xl">Contact Us</h1>
      <HeartDivider className="mt-3" />
      <p className="mt-3">Have a question about a piece, a size or a gift? Send us a message.</p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-3">
        {channels.map(({ name, label, href, Icon }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col items-center gap-2 rounded-2xl border border-blush bg-white p-7 transition-shadow hover:shadow-soft">
              <span className="text-mocha"><Icon /></span>
              <h2 className="text-2xl font-semibold">{name}</h2>
              <span className="text-sm">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
