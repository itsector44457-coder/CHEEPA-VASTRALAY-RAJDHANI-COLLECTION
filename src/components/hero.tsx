"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/hero.jpg", alt: "Interior of CHEEPA VASTRALAY RAJDHANI COLLECTION with racks of clothing" },
  { src: "/images/fabric-1.jpg", alt: "Stacks of folded colourful shirts in pink, purple, blue and orange" },
  { src: "/images/fabric-2.jpg", alt: "Neatly folded fabrics in soft pastel and bold colours" },
  { src: "/images/fabric-3.jpg", alt: "Shelves of neatly folded fabrics in a range of patterns" },
];

const INTERVAL_MS = 5000;

// Full-width photo slideshow that advances every 5 seconds, with a centred Welcome button.
export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % slides.length);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" aria-roledescription="carousel" aria-label="Welcome" className="relative h-[calc(100svh-7.5rem)] min-h-[480px] overflow-hidden bg-navy">
      {slides.map((slide, index) => (
        <div
          key={slide.src}
          aria-hidden={index !== current}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={slide.src}
            alt={index === current ? slide.alt : ""}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-navy/20" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <a
          href="#services"
          className="pointer-events-auto bg-gold px-10 py-4 text-sm font-bold uppercase tracking-[0.2em] text-navy shadow-xl transition hover:-translate-y-0.5 hover:bg-gold-600 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/70 sm:px-14 sm:py-5 sm:text-base"
        >
          Welcome
        </a>
      </div>

      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2.5">
        {slides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show photo ${index + 1}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all ${index === current ? "w-8 bg-gold" : "w-2.5 bg-white/70 hover:bg-white"}`}
          />
        ))}
      </div>
    </section>
  );
}
