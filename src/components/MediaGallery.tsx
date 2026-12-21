"use client";

import { useState } from "react";
import { sized, type MediaImage } from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";
import { Icon } from "./Icon";

/** A photo, or a video when `video` is set (the photo is its poster and thumbnail). */
export type GalleryItem = MediaImage & { video?: string };

/**
 * Main photo or video with selectable thumbnails underneath (article and product pages).
 * `square` suits product shots; `cutout` shows white-background shots uncropped, blended into the frame.
 */
export function MediaGallery({
  items,
  square = false,
  cutout = false,
}: {
  items: GalleryItem[];
  square?: boolean;
  cutout?: boolean;
}) {
  const [active, setActive] = useState(0);
  const main = items[active];
  const aspect = square ? "aspect-square" : "aspect-4/3";
  const fit = cutout ? "object-contain mix-blend-multiply" : "object-cover";
  const cols = items.length > 4 ? "grid-cols-3 sm:grid-cols-5" : items.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3";

  return (
    <div className="flex flex-col gap-space-md">
      <div className="bg-surface-container-low border border-outline-variant p-space-md md:p-space-lg">
        <div className={`${aspect} w-full overflow-hidden bg-surface-container`}>
          {main.video ? (
            <video
              key={main.video}
              className={`w-full h-full ${fit}`}
              src={main.video}
              poster={sized(main.image, 1080)}
              aria-label={main.imageAlt}
              controls
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img fetchPriority="high" className={`w-full h-full ${fit}`} alt={main.imageAlt} {...responsive(main.image, SIZES.main)} />
          )}
        </div>
      </div>
      {items.length > 1 && (
        <div className={`grid gap-space-md ${cols}`}>
          {items.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.video ?? item.image}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`group border bg-surface-container-low p-space-xs text-left transition-colors duration-200 ${
                  on ? "border-primary-container" : "border-outline-variant hover:border-primary-container"
                }`}
              >
                <div className={`relative ${aspect} w-full overflow-hidden bg-surface-container`}>
                  <img
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${fit} group-hover:scale-105 transition-transform duration-500`}
                    alt=""
                    src={sized(item.image, 480)}
                  />
                  {item.video && (
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-9 h-9 rounded-full bg-primary/75 text-surface flex items-center justify-center shadow">
                        <Icon name="play_arrow" className="text-[22px]" />
                      </span>
                    </span>
                  )}
                </div>
                <p
                  className={`mt-space-xs truncate font-label-sm text-label-sm uppercase ${
                    on ? "text-primary" : "text-on-surface-variant group-hover:text-primary"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} / {item.label}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
