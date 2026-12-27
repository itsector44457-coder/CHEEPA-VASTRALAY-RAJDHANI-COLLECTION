import Image from "next/image";

// Split-screen hero: two photos side by side with a centred call-to-action.
export default function Hero() {
  return (
    <section id="home" aria-label="Welcome" className="relative grid h-[calc(100svh-7.5rem)] min-h-[480px] grid-cols-1 md:grid-cols-2">
      <div className="relative min-h-[240px] overflow-hidden">
        <Image
          src="/images/fabric-2.jpg"
          alt="Neatly folded colourful fabrics displayed on shelves"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="relative min-h-[240px] overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Interior of CHEEPA VASTRALAY RAJDHANI COLLECTION with racks of clothing"
          fill
          priority
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <a
          href="#services"
          className="pointer-events-auto bg-gold px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] text-navy shadow-xl transition hover:-translate-y-0.5 hover:bg-gold-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:px-14 sm:py-5 sm:text-base"
        >
          Welcome
        </a>
      </div>
    </section>
  );
}
