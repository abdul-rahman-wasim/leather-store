"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { SIZES, responsive } from "@/lib/images";

export type HeroSlide = { src: string; alt: string; caption: string };

const INTERVAL_MS = 6500;
const SWIPE_PX = 50;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const noopSubscribe = () => () => {};

/** Hero section whose background crossfades through `slides`; `children` (overlays + copy) sit on top. */
export function HeroCarousel({
  slides,
  className = "",
  containerClassName = "",
  children,
}: {
  slides: HeroSlide[];
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const touchX = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
  // Slides after the first mount only once hydrated, so they never compete with the LCP image, and only as they
  // come up (current + next), so visitors who never watch the slideshow don't download all of it.
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0, 1]));
  const next = (index + 1) % count;
  if (!seen.has(index) || !seen.has(next)) setSeen(new Set([...seen, index, next]));

  const advancing = !reducedMotion && !held && count > 1;

  useEffect(() => {
    if (!advancing) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL_MS);
    return () => clearTimeout(t);
  }, [advancing, index, count]);

  const go = (i: number) => setIndex((i + count) % count);

  return (
    <section
      className={className}
      aria-roledescription="carousel"
      aria-label="Inside the Islamabad atelier"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > SWIPE_PX) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {slides.map((s, i) =>
        i === 0 || (hydrated && seen.has(i)) ? (
          <img
            key={s.src}
            {...(i === 0 ? { fetchPriority: "high" as const } : { decoding: "async" as const })}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
            alt={s.alt}
            aria-hidden={i !== index}
            {...responsive(s.src, SIZES.hero)}
          />
        ) : null,
      )}

      {children}

      {count > 1 && (
        <div className="absolute inset-x-0 bottom-6 z-20">
          <div
            className={`${containerClassName} flex items-center justify-end gap-3 whitespace-nowrap`}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") go(index - 1);
              if (e.key === "ArrowRight") go(index + 1);
            }}
          >
            <p className="sr-only" aria-live={advancing ? "off" : "polite"}>
              Slide {index + 1} of {count}: {slides[index].caption}
            </p>
            <div className="flex items-center" role="group" aria-label="Choose slide">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className="min-w-6 min-h-6 px-1.5 flex items-center justify-center group"
                  aria-label={`Slide ${i + 1} of ${count}: ${s.caption}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-6 bg-secondary-container" : "w-1.5 bg-surface/50 group-hover:bg-surface"
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              {[
                { key: "prev", icon: "chevron_left", label: "Previous slide", onClick: () => go(index - 1) },
                { key: "next", icon: "chevron_right", label: "Next slide", onClick: () => go(index + 1) },
              ].map((b) => (
                <button
                  key={b.key}
                  type="button"
                  className="w-9 h-9 rounded-full border border-surface/30 bg-primary/40 backdrop-blur-md text-surface hover:bg-surface/15 hover:border-surface transition-colors flex items-center justify-center"
                  aria-label={b.label}
                  onClick={b.onClick}
                >
                  <Icon name={b.icon} className="text-[20px]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
