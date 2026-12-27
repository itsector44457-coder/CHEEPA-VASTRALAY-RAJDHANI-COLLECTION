import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";
import { business, whatsappLink } from "@/lib/business";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 opacity-25" aria-hidden="true">
        <Image src="/images/hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/40" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 md:py-32 lg:px-8">
        <div className="max-w-3xl">
          <p className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.25em] text-gold"><span className="h-px w-10 bg-gold" aria-hidden="true" />Sada Colony · Vijaypur · Bhopal Road</p>
          <h1 className="mt-5 font-heading text-4xl font-normal leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            All Types of Clothes for <span className="italic text-gold">the Whole Family</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            Men’s, women’s and kids’ wear under one roof. Everyday essentials and festive outfits, all in one trusted store in Raghogarh-Vijaypur.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink("Hello, I would like to know more about CHEEPA VASTRALAY RAJDHANI COLLECTION.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-gold-600"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href="#store"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/80 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-navy"
            >
              Find Our Store
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 text-sm text-white/65">{business.hoursNote}</p>
        </div>
      </div>
    </section>
  );
}
