"use client";

import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

const SLIDE_DURATION_MS = 5000;

export default function PhotoCarousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const t = setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      SLIDE_DURATION_MS
    );
    return () => clearTimeout(t);
  }, [active, paused, reducedMotion, slides.length]);

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {slides.map((slide, i) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
          loading={i === 0 ? "eager" : "lazy"}
        />
      ))}

      {/* Dot pill styled after mouthwash.studio's ssr-carousel-dots */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-4 rounded-[0.6rem] bg-black/10 p-[0.8rem] backdrop-blur-2xl">
        {slides.map((slide, i) => {
          const isActive = i === active;
          return (
            <button
              key={slide.src}
              type="button"
              aria-label={`Go to image ${i + 1}`}
              aria-current={isActive || undefined}
              onClick={() => setActive(i)}
              className={`pointer-events-auto relative h-[0.8rem] overflow-hidden rounded-full transition-all duration-300 ${
                isActive
                  ? "w-[2.5rem] bg-white/40"
                  : "w-[0.8rem] bg-white/90 hover:bg-white"
              }`}
            >
              {isActive && !reducedMotion && (
                <span
                  key={active}
                  className="carousel-fill absolute inset-0 rounded-full bg-white"
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Image {active + 1} of {slides.length}
      </div>
    </div>
  );
}
