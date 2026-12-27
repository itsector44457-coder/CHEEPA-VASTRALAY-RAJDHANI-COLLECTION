import { faqs } from "@/lib/site";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-20 bg-cream py-14 md:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">Frequently asked questions</p>
          <h2 id="faq-heading" className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Visiting CHEEPA VASTRALAY
          </h2>
        </div>
        <dl className="mt-10 divide-y divide-navy/10 rounded-md border border-navy/10 bg-white">
          {faqs.map((f) => (
            <div key={f.q} className="p-6">
              <dt className="font-heading text-lg font-semibold text-navy">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
