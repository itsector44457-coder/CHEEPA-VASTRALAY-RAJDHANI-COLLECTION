"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export const slides = [
  { src: "/images/hero.jpg", alt: "Interior of CHEEPA VASTRALAY RAJDHANI COLLECTION with racks of clothing" },
  { src: "/images/fabric-1.jpg", alt: "Stacks of folded colourful shirts in pink, purple, blue and orange" },
  { src: "/images/fabric-2.jpg", alt: "Neatly folded fabrics in soft pastel and bold colours" },
  { src: "/images/fabric-3.jpg", alt: "Shelves of neatly folded fabrics in a range of patterns" },
];

const INTERVAL_MS = 5000;

type SlideshowContextValue = { current: number; setCurrent: (index: number) => void };

const SlideshowContext = createContext<SlideshowContextValue | null>(null);

// One shared timer drives every slideshow on the page, so the header and hero always show the same photo.
export function SlideshowProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((index) => (index + 1) % slides.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return <SlideshowContext.Provider value={{ current, setCurrent }}>{children}</SlideshowContext.Provider>;
}

export function useSlideshow() {
  const ctx = useContext(SlideshowContext);
  if (!ctx) throw new Error("useSlideshow must be used inside SlideshowProvider");
  return ctx;
}

// Stacked photos that cross-fade; the active one is visible.
export function SlideshowImages({ sizes, priority = false }: { sizes: string; priority?: boolean }) {
  const { current } = useSlideshow();
  return (
    <>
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
            priority={priority && index === 0}
            sizes={sizes}
            className="object-cover"
          />
        </div>
      ))}
    </>
  );
}
