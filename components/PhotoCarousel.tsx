"use client";

import { useEffect, useRef, useState } from "react";

type Slide = { src: string; alt: string };

const SLIDE_DURATION_MS = 5000;
const DRAG_THRESHOLD_PX = 64;

export default function PhotoCarousel({ slides }: { slides: Slide[] }) {
  const [active, setActive] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [dragPaused, setDragPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const paused = hoverPaused || dragPaused;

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

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    startX.current = e.clientX;
    setDragPaused(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragX(e.clientX - startX.current);
  };

  const endDrag = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragX <= -DRAG_THRESHOLD_PX) {
      setActive((i) => (i + 1) % slides.length);
    } else if (dragX >= DRAG_THRESHOLD_PX) {
      setActive((i) => (i - 1 + slides.length) % slides.length);
    }
    setDragX(0);
    setDragPaused(false);
  };

  const n = slides.length;
  const neighbor = dragX < 0 ? (active + 1) % n : (active - 1 + n) % n;

  return (
    <div
      className="relative h-full w-full touch-pan-y select-none overflow-hidden"
      style={{ cursor: isDragging ? "grabbing" : "grab" }}
      onMouseEnter={() => setHoverPaused(true)}
      onMouseLeave={() => setHoverPaused(false)}
      onFocus={() => setHoverPaused(true)}
      onBlur={() => setHoverPaused(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      {slides.map((slide, i) => {
        const isActive = i === active;
        const isNeighbor = isDragging && dragX !== 0 && i === neighbor;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            draggable={false}
            className={`absolute inset-0 h-full w-full object-cover ${
              isActive || isNeighbor ? "opacity-100" : "opacity-0"
            }`}
            style={{
              zIndex: isActive ? 10 : undefined,
              transform:
                isActive && dragX !== 0 ? `translateX(${dragX}px)` : undefined,
              transition: isDragging
                ? "opacity 150ms"
                : "opacity 700ms, transform 300ms ease-out",
            }}
            loading={i === 0 ? "eager" : "lazy"}
          />
        );
      })}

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
              {isActive && !reducedMotion && !isDragging && (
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
