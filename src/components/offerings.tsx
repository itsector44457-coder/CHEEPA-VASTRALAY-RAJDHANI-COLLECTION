import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/business";

const services = [
  {
    title: "Men’s Wear",
    text: "Shirts, trousers and everyday essentials for work, travel and weekends.",
    image: "/images/fabric-1.jpg",
    alt: "Stacks of folded colourful shirts in pink, purple, blue and orange",
  },
  {
    title: "Women’s Wear",
    text: "Comfortable everyday clothing and occasion-ready outfits for every season.",
    image: "/images/fabric-2.jpg",
    alt: "Neatly folded fabrics in soft pastel and bold colours",
  },
  {
    title: "Kids’ Wear",
    text: "Playful, durable clothes that keep up with growing children, from school to play.",
    image: "/images/fabric-3.jpg",
    alt: "Shelves of neatly folded fabrics in a range of patterns",
  },
];

export default function Offerings() {
  return (
    <section id="services" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">Our services</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">Clothing for every member of the family</h2>
          <p className="mt-4 text-muted">Ask us about any category or item, and we will confirm stock on WhatsApp.</p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {services.map((s) => (
            <article key={s.title} className="group flex flex-col overflow-hidden rounded-md border border-navy/10 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-navy/10">
              <div className="relative aspect-[4/3] overflow-hidden bg-navy/5 ring-1 ring-inset ring-gold/40">
                <Image src={s.image} alt={s.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-heading text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted">{s.text}</p>
                <a
                  href={whatsappLink(`Hello, I would like to know about ${s.title} at CHEEPA VASTRALAY RAJDHANI COLLECTION.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-navy transition hover:text-gold-600"
                >
                  Learn More
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  <span className="sr-only"> about {s.title}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
