"use client";

import { useEffect, useState } from "react";
import { SlideshowImages } from "@/components/slideshow";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { business, whatsappLink } from "@/lib/business";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#store", label: "Our Store" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

const ctaHref = whatsappLink("Hello, I would like to know more about CHEEPA VASTRALAY RAJDHANI COLLECTION.");

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Transparent at the top of the page; gains a navy background once the user scrolls.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 overflow-hidden bg-navy text-white shadow-lg shadow-navy/20 transition-shadow duration-300">
      {/* Same slideshow photo as the home page, shown behind the header at the top of the page */}
      <div className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${scrolled ? "opacity-0" : "opacity-100"}`} aria-hidden="true">
        <SlideshowImages sizes="100vw" />
        <div className="absolute inset-0 bg-navy/35" />
      </div>
      <nav aria-label="Main" className="relative mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <a href="#home" className="shrink-0" aria-label={`${business.name} home`}>
          <span className="block font-heading text-lg font-bold uppercase tracking-[0.14em] sm:text-2xl sm:tracking-[0.18em]">CHEEPA VASTRALAY</span>
          <span className="block text-[0.55rem] font-semibold tracking-[0.25em] text-white/75 sm:text-[0.6rem] sm:tracking-[0.3em]">RAJDHANI COLLECTION</span>
        </a>

        {/* Desktop: light translucent nav bar + CTA */}
        <div className="hidden items-center gap-2 rounded-md bg-white/90 py-1 pl-6 pr-1 text-ink shadow-md backdrop-blur lg:flex">
          <ul className="flex items-center gap-6 xl:gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="whitespace-nowrap text-[0.95rem] font-medium text-ink transition-colors hover:text-gold-600">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 flex items-center gap-4 rounded-sm bg-gold py-2.5 pl-6 pr-2.5 font-semibold text-white shadow-sm transition hover:bg-gold-600"
          >
            <span className="whitespace-nowrap text-[0.95rem]">Chat on WhatsApp</span>
            <span className="flex size-8 items-center justify-center rounded-sm bg-navy text-white" aria-hidden="true">
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </div>

        {/* Mobile / tablet: menu button */}
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="relative border-t border-white/15 bg-navy/95 backdrop-blur lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setOpen(false)} className="block rounded-sm px-3 py-3 font-medium text-white hover:bg-white/10">
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3 pb-2">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-sm bg-gold py-3 pl-5 pr-2.5 font-semibold text-white"
              >
                Chat on WhatsApp
                <span className="flex size-8 items-center justify-center rounded-sm bg-navy text-white" aria-hidden="true">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
