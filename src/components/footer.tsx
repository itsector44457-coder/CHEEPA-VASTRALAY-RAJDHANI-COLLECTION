import { MessageCircle, Shirt } from "lucide-react";
import InstagramIcon from "@/components/instagram-icon";
import { business, whatsappLink } from "@/lib/business";

const quickLinks = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#store", label: "Our Store" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gold text-white">
              <Shirt className="size-5" aria-hidden="true" />
            </span>
            <span className="font-heading text-sm font-bold tracking-wide">CHEEPA VASTRALAY RAJDHANI COLLECTION</span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">{business.tagline}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={business.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex size-11 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-gold hover:text-white"
            >
              <InstagramIcon className="size-5" aria-hidden="true" />
            </a>
            <a
              href={whatsappLink("Hello, I would like to know more about CHEEPA VASTRALAY RAJDHANI COLLECTION.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex size-11 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-0.5 hover:bg-gold hover:text-white"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-white">Quick links</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-white/75 transition hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-white">Business hours</h2>
          <p className="mt-5 text-sm leading-relaxed text-white/75">{business.hoursNote}</p>
          <p className="mt-2 text-sm text-white/75">
            Phone / WhatsApp:{" "}
            <a href={business.phoneHref} className="hover:text-white">{business.phoneDisplay}</a>
          </p>
        </div>

        <div>
          <h2 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-white">Address</h2>
          <address className="mt-5 not-italic text-sm leading-relaxed text-white/75">
            {business.addressLines.map((line) => (
              <span key={line} className="block">{line}</span>
            ))}
            <span className="mt-2 block text-white/60">{business.landmark}</span>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-white/60 sm:px-6 lg:px-8">
          © {business.copyrightYear} {business.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
