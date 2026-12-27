import { Star } from "lucide-react";

// SAMPLE testimonials: replace these with real customer reviews before going live.
const reviews = [
  {
    name: "Priya S.",
    place: "Sada Colony",
    text: "Found clothes for the whole family in one visit. The staff were patient and helpful, and the range is great for everyday wear.",
  },
  {
    name: "Ramesh K.",
    place: "Vijaypur",
    text: "Very convenient location on Bhopal Road. I messaged on WhatsApp first to check stock, and it saved me a trip.",
  },
  {
    name: "Anita M.",
    place: "Raghogarh",
    text: "Good collection for kids and women. Quick replies on WhatsApp and a friendly welcome when we came in.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="scroll-mt-20 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">Testimonials</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            What our customers say
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex flex-col rounded-md border border-navy/10 bg-cream p-8 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
            >
              <div className="flex gap-1" role="img" aria-label="Rated 5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-5 fill-gold text-gold" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-5 flex-1 leading-relaxed text-ink/85">“{review.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-navy font-heading font-semibold text-gold">
                  {review.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-semibold text-navy">{review.name}</span>
                  <span className="block text-sm text-muted">{review.place}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
