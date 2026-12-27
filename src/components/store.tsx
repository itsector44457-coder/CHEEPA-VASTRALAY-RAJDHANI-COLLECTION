import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { business, whatsappLink } from "@/lib/business";

const facts = [
  { icon: MapPin, label: "Location", value: "Sada Colony, Vijaypur", link: business.mapsUrl, linkText: "Get directions" },
  { icon: Clock, label: "Opening hours", value: "Confirm on WhatsApp", link: whatsappLink("Hello, what are your opening hours?"), linkText: "Ask now" },
  { icon: Phone, label: "Phone / WhatsApp", value: business.phoneDisplay, link: business.phoneHref, linkText: "Call now" },
];

export default function Store() {
  return (
    <section id="store" aria-labelledby="store-heading" className="scroll-mt-20 bg-white py-14 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold-600">Our store</p>
          <h2 id="store-heading" className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Find us on Bhopal Road
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            CHEEPA VASTRALAY RAJDHANI COLLECTION is a clothing store in Sada Colony, Vijaypur, Raghogarh-Vijaypur, Guna district,
            Madhya Pradesh. We are on Bhopal Road (AH-47), next to Reliance Smart Point, and we sell all types of clothes for
            men, women and kids.
          </p>
        </div>

        <div className="relative mt-12 flex aspect-[21/9] min-h-56 flex-col items-center justify-center overflow-hidden rounded-md bg-navy px-6 text-center text-white shadow-xl before:pointer-events-none before:absolute before:inset-3 before:rounded-sm before:border before:border-gold/60 after:pointer-events-none after:absolute after:inset-5 after:rounded-sm after:border after:border-gold/25">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(201,162,39,0.35),transparent_55%)]" aria-hidden="true" />
          <p className="relative text-sm font-bold uppercase tracking-[0.3em] text-white">Sada Colony · Bhopal Road (AH-47)</p>
          <p className="relative mt-3 font-heading text-2xl font-bold sm:text-4xl">{business.name}</p>
          <p className="relative mt-3 text-sm text-white/70">Store photo coming soon</p>
        </div>

        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {facts.map(({ icon: Icon, label, value, link, linkText }) => (
            <li key={label} className="flex flex-col rounded-md bg-navy p-8 text-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/30">
              <Icon className="size-8 text-white" aria-hidden="true" />
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.15em] text-white/60">{label}</p>
              <p className="mt-2 font-heading text-xl font-semibold">{value}</p>
              <a
                href={link}
                target={link.startsWith("tel:") ? undefined : "_blank"}
                rel={link.startsWith("tel:") ? undefined : "noopener noreferrer"}
                className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
              >
                {linkText}
                {link.startsWith("https://wa.me") && <MessageCircle className="size-4" aria-hidden="true" />}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-heading text-xl font-semibold text-navy">Store address</h3>
            <address className="mt-3 not-italic leading-relaxed text-muted">
              {business.addressLines.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
              <span className="mt-2 block text-sm">{business.landmark}</span>
            </address>
          </div>
          <div className="overflow-hidden rounded-md border border-navy/10 shadow-md lg:col-span-3">
            <iframe
              src={business.mapEmbedUrl}
              title="Map showing CHEEPA VASTRALAY RAJDHANI COLLECTION in Sada Colony, Vijaypur"
              className="h-72 w-full md:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
