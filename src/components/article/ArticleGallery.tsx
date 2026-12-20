"use client";

import { useState } from "react";
import { sized } from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";

export type GalleryImage = { image: string; imageAlt: string; label: string };

/** Main photo with selectable thumbnails underneath. */
export function ArticleGallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const main = images[active];

  return (
    <div className="flex flex-col gap-space-md">
      <div className="bg-surface-container-low border border-outline-variant p-space-md md:p-space-lg">
        <div className="aspect-4/3 w-full overflow-hidden bg-surface-container">
          <img fetchPriority="high" className="w-full h-full object-cover" alt={main.imageAlt} {...responsive(main.image, SIZES.main)} />
        </div>
      </div>
      {images.length > 1 && (
        <div className={`grid gap-space-md ${images.length > 3 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
          {images.map((img, i) => {
            const on = i === active;
            return (
              <button
                key={img.image}
                type="button"
                aria-pressed={on}
                onClick={() => setActive(i)}
                className={`group border bg-surface-container-low p-space-xs text-left transition-colors duration-200 ${
                  on ? "border-primary-container" : "border-outline-variant hover:border-primary-container"
                }`}
              >
                <div className="aspect-4/3 w-full overflow-hidden bg-surface-container">
                  <img
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt=""
                    src={sized(img.image, 320)}
                  />
                </div>
                <p
                  className={`mt-space-xs truncate font-label-sm text-label-sm uppercase ${
                    on ? "text-primary" : "text-on-surface-variant group-hover:text-primary"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")} / {img.label}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
