import { Clock3, MapPin, MessageSquareText, Users } from "lucide-react";

export default function WhyUs() {
  return (
    <section id="why-us" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-600">Why choose us</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Shopping that is simple, local and personal
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <article className="group relative overflow-hidden rounded-3xl bg-navy p-8 text-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy/30 md:col-span-2 md:p-10">
            <div className="absolute -right-16 -top-16 size-64 rounded-full bg-gold/20 blur-2xl transition group-hover:scale-125" aria-hidden="true" />
            <Users className="relative size-9 text-gold" aria-hidden="true" />
            <h3 className="relative mt-6 font-heading text-2xl font-semibold">One store for the whole family</h3>
            <p className="relative mt-3 max-w-lg leading-relaxed text-white/80">
              Men, women and children can all find what they need in one visit, so you can save time on every shopping trip.
            </p>
          </article>

          <article className="rounded-3xl border border-navy/10 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
            <MapPin className="size-9 text-gold-600" aria-hidden="true" />
            <h3 className="mt-6 font-heading text-xl font-semibold text-navy">Easy to find</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Right on Bhopal Road (AH-47), next to Reliance Smart Point in Sada Colony.
            </p>
          </article>

          <article className="rounded-3xl border border-navy/10 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10">
            <MessageSquareText className="size-9 text-gold-600" aria-hidden="true" />
            <h3 className="mt-6 font-heading text-xl font-semibold text-navy">Ask before you visit</h3>
            <p className="mt-3 leading-relaxed text-muted">
              Check stock and sizes on WhatsApp so you know what to expect when you arrive.
            </p>
          </article>

          <article className="flex flex-col gap-6 rounded-3xl border border-gold/50 bg-gold/10 p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gold/20 md:col-span-3 md:flex-row md:items-center md:justify-between md:p-10">
            <div className="flex items-start gap-5">
              <Clock3 className="mt-1 size-9 shrink-0 text-navy" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-xl font-semibold text-navy">Clear, direct communication</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-ink/80">
                  No guesswork about timings or availability. Call or WhatsApp us and we will confirm what you need.
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
