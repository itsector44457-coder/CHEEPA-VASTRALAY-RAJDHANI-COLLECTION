import { ArrowRight, Baby, Shirt, Sparkles, type LucideIcon } from "lucide-react";
import { whatsappLink } from "@/lib/business";

type Offering = { icon: LucideIcon; title: string; text: string; items: string };

const offerings: Offering[] = [
  {
    icon: Shirt,
    title: "Men’s Wear",
    text: "Shirts, trousers and everyday essentials for work, travel and weekends.",
    items: "Shirts · Trousers · Casual wear",
  },
  {
    icon: Sparkles,
    title: "Women’s Wear",
    text: "Comfortable everyday clothing and occasion-ready outfits for every season.",
    items: "Kurtas · Tops · Everyday wear",
  },
  {
    icon: Baby,
    title: "Kids’ Wear",
    text: "Playful, durable clothes that keep up with growing children.",
    items: "School wear · Play clothes · Festive outfits",
  },
];

export default function Offerings() {
  return (
    <section id="offerings" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-600">What we offer</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Clothing for every member of the family
          </h2>
          <p className="mt-4 text-muted">
            Ask us about a category or a specific item and we will confirm stock on WhatsApp.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {offerings.map(({ icon: Icon, title, text, items }) => (
            <article
              key={title}
              className="group flex flex-col rounded-3xl border border-navy/10 bg-cream p-8 transition duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-xl hover:shadow-navy/10"
            >
              <span className="flex size-14 items-center justify-center rounded-2xl bg-navy text-gold transition group-hover:scale-110">
                <Icon className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-heading text-xl font-semibold text-navy">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">{text}</p>
              <p className="mt-5 text-sm font-medium text-navy/80">{items}</p>
              <a
                href={whatsappLink(`Hello, I would like to know about ${title} at CHEEPA VASTRALAY RAJDHANI COLLECTION.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-navy transition hover:text-gold-600"
              >
                Learn More
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                <span className="sr-only"> about {title}</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
