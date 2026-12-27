import Image from "next/image";
import { ArrowRight, MessageCircle, MapPin } from "lucide-react";
import { business, whatsappLink } from "@/lib/business";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute -top-40 right-0 size-[32rem] rounded-full bg-gold/15 blur-3xl" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="animate-[fade-up_0.6s_ease-out]">
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white px-4 py-1.5 text-sm font-semibold text-navy">
            <MapPin className="size-4 text-gold-600" aria-hidden="true" />
            Sada Colony, Vijaypur · Bhopal Road (AH-47)
          </p>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
            Clothing for the whole family, <span className="text-gold-600">all under one roof.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            From everyday wear to festive favourites, CHEEPA VASTRALAY RAJDHANI COLLECTION brings all types of clothes
            for men, women and children to Raghogarh-Vijaypur and Guna district.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={whatsappLink("Hello, I would like to check stock and prices at CHEEPA VASTRALAY RAJDHANI COLLECTION.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-navy shadow-lg shadow-gold/30 transition hover:-translate-y-0.5 hover:bg-gold-600"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border-2 border-navy px-7 py-3.5 font-semibold text-navy transition hover:-translate-y-0.5 hover:bg-navy hover:text-white"
            >
              Visit the Store
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-6 text-sm text-muted">{business.hoursNote}</p>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-navy shadow-2xl shadow-navy/20">
            <Image
              src="/images/hero.jpg"
              alt="Interior of a clothing store with neatly arranged racks of colourful garments"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-4 shadow-xl sm:flex sm:items-center sm:gap-3">
            <span className="flex size-11 items-center justify-center rounded-full bg-navy text-gold">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span className="text-sm">
              <span className="block font-semibold text-navy">{business.landmark.split(",")[0]}</span>
              <span className="text-muted">Easy to find, easy to park nearby</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
