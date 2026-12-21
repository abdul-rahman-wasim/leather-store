"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { TONES, artNo, productHref, productLine, type Product } from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";
import { actions, inQuote, useStore } from "@/lib/store";
import { Icon } from "../Icon";
import { toast } from "../Toast";

/** Catalogue card: photo (product clip on hover), Art #, name, material, tones and an Add to Quote toggle. `priority` = first row. */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { quote } = useStore();
  const added = inQuote(quote, product.id);
  const href = productHref(product);
  const line = productLine(product);
  const media = product.media;
  // Real product shots are square: show them whole (no cropped toes) and blend their backdrop into the card.
  const fit = media ? "object-contain mix-blend-multiply p-2" : "object-cover";
  // Hover (desktop) plays the product clip, or for products without one shows the second photo. Either loads on first hover.
  const altPhoto = media && !media.video ? media.gallery[1] : undefined;
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playClip = () => {
    if (altPhoto) return setHovered(true);
    if (!media?.video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setHovered(true);
    videoRef.current?.play().catch(() => {});
  };
  const stopClip = () => videoRef.current?.pause();

  function toggle() {
    if (added) {
      actions.removeRef(product.id);
      toast(`Removed from quote: ${product.name}`);
    } else {
      actions.addQuote({ kind: "product", ref: product.id, qty: line.moq, details: [] });
      toast(`Added to quote: ${product.name} × ${line.moq} ${line.unit.toLowerCase()}`);
    }
  }

  return (
    <article className="group flex flex-col bg-surface-container-low border border-outline-variant hover:border-primary transition-colors">
      <Link
        href={href}
        className="relative block w-full aspect-square bg-surface-container-lowest overflow-hidden border-b border-outline-variant"
        onMouseEnter={playClip}
        onMouseLeave={stopClip}
      >
        <img
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`w-full h-full ${fit} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
          alt={product.imageAlt}
          {...responsive(product.image, SIZES.shop)}
        />
        {altPhoto && hovered && (
          // Opaque backdrop so the second photo fully covers the first (both blend into the card background).
          <span className="absolute inset-0 bg-surface-container-lowest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <img
              decoding="async"
              className={`w-full h-full ${fit}`}
              alt=""
              aria-hidden="true"
              {...responsive(altPhoto.image, SIZES.shop)}
            />
          </span>
        )}
        {media?.video && hovered && (
          // Same opaque backdrop: the clip replaces the still instead of blending over it.
          <span className="absolute inset-0 bg-surface-container-lowest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <video
              ref={videoRef}
              className={`w-full h-full ${fit}`}
              src={media.video}
              aria-hidden="true"
              autoPlay
              muted
              loop
              playsInline
            />
          </span>
        )}
      </Link>
      <div className="flex flex-col flex-1 p-space-md gap-space-sm">
        <div className="flex-1">
          <p className="font-label-sm text-label-sm uppercase text-secondary mb-1">Art # {artNo(product)}</p>
          <h3 className="font-headline-sm text-headline-sm text-primary">
            <Link href={href} className="hover:text-secondary transition-colors">
              {product.name}
            </Link>
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
            {product.material === product.tag ? product.material : `${product.material} · ${product.tag}`}
          </p>
        </div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-label-sm text-label-sm uppercase text-on-surface-variant whitespace-nowrap">
            MOQ {line.moq} {line.unit.toLowerCase()}
          </span>
          <span className="flex items-center gap-1.5">
            {product.swatches.map((hex) => (
              <span
                key={hex}
                title={TONES[hex].name}
                className="w-3.5 h-3.5 rounded-full border border-outline-variant"
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
        </div>
        <button
          type="button"
          aria-pressed={added}
          onClick={toggle}
          className={`w-full py-2.5 border font-label-md text-label-md uppercase whitespace-nowrap flex items-center justify-center gap-1.5 transition-colors ${
            added
              ? "bg-primary border-primary text-on-primary hover:bg-primary-container"
              : "border-primary text-primary hover:bg-primary hover:text-on-primary"
          }`}
        >
          <Icon name={added ? "check" : "add"} className="text-[16px]" />
          {added ? "Added to Quote" : "Add to Quote"}
        </button>
      </div>
    </article>
  );
}
