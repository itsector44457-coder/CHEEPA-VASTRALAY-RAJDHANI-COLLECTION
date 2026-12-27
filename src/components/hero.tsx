"use client";

import { slides, SlideshowImages, useSlideshow } from "@/components/slideshow";

// Full-width photo slideshow with a centred Welcome button and dot controls.
export default function Hero() {
  const { current, setCurrent } = useSlideshow();

  return (
    <section id="home" aria-label="Welcome" className="relative h-[calc(100svh-7.5rem)] min-h-[480px] overflow-hidden bg-navy">
      <SlideshowImages sizes="100vw" priority />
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
