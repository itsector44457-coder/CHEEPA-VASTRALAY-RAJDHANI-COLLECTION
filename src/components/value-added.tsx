import { Gift, ShoppingBag, Store } from "lucide-react";

const items = [
  {
    icon: ShoppingBag,
    title: "One-Stop Family Shopping",
    text: "Pick up clothes for the whole household in a single visit, saving time on every trip.",
  },
  {
    icon: Gift,
    title: "Festive & Occasion Wear",
    text: "Outfits for celebrations, functions and special days, for all ages.",
  },
  {
    icon: Store,
    title: "Stock Check on WhatsApp",
    text: "Message us before you visit to confirm sizes and availability for what you need.",
  },
];

export default function ValueAdded() {
  return (
    <section aria-labelledby="value-heading" className="bg-cream py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">Value added services</p>
          <h2 id="value-heading" className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Shopping made simple for your family
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-md border-t-4 border-gold bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <span className="flex size-12 items-center justify-center rounded-xl bg-navy text-white">
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 font-heading text-lg font-semibold text-navy">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
