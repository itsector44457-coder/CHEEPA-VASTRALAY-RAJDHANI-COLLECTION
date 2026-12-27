import Image from "next/image";
import { business } from "@/lib/business";

const gallery = [
  { src: "/images/fabric-1.jpg", alt: "Stacks of folded pink, purple, blue and orange garments" },
  { src: "/images/fabric-2.jpg", alt: "Neatly folded fabrics in soft pastel and bold colours" },
  { src: "/images/fabric-3.jpg", alt: "Shelves of folded fabrics in a range of patterns" },
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div className="grid grid-cols-3 gap-4">
          {gallery.map((img, i) => (
            <div
              key={img.src}
              className={`relative overflow-hidden rounded-2xl shadow-md ${i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"}`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 25vw, 45vw" className="object-cover transition duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold-600">About us</p>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            A neighbourhood clothing store for every age and occasion
          </h2>
          <p className="mt-5 leading-relaxed text-muted">
            CHEEPA VASTRALAY RAJDHANI COLLECTION is a general clothing store in Sada Colony, Vijaypur. We stock all types of
            everyday and family clothing, so you can pick up what the whole household needs in one visit.
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            We are located at {business.addressLines[0]}, {business.landmark.toLowerCase()}. Not sure what is in stock? Message
            us on WhatsApp before you come.
          </p>
          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-2 font-semibold text-navy underline decoration-gold decoration-2 underline-offset-8 transition hover:text-navy-600"
          >
            Find our location
          </a>
        </div>
      </div>
    </section>
  );
}
