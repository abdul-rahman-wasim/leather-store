"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { TONES, artNo, productHref, productLine, type Product } from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";
import { actions, inQuote, useStore } from "@/lib/store";
import { Icon } from "../Icon";
import { toast } from "../Toast";

/** How long each photo stays while the card is hovered before the next one glides in. */
const STEP_MS = 2200;

/** Catalogue card: photo (hover slides through the product's photos), Art #, name, material, tones and an Add to Quote toggle. `priority` = first row. */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { quote } = useStore();
  const added = inQuote(quote, product.id);
  const href = productHref(product);
  const line = productLine(product);
  const media = product.media;
  // Real product shots are square: show them whole (no cropped toes) and blend their backdrop into the card.
  const fit = media ? "object-contain mix-blend-multiply p-2" : "object-cover";

  // Hover (desktop) slides through the gallery one photo at a time with a slow glide, looping: the strip ends with a
  // copy of the first photo, and on reaching it the strip jumps back to the start without animating. Leaving rewinds.
  const photos = media && media.gallery.length > 1 ? media.gallery : [];
  const strip = photos.length ? [...photos, photos[0]] : [];
  const [over, setOver] = useState(false);
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    if (!over || !strip.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const first = setTimeout(() => setIndex((i) => i + 1), 250);
    const timer = setInterval(() => setIndex((i) => i + 1), STEP_MS);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [over, strip.length]);

  // After the unanimated jump back to the first photo, turn the glide back on once that frame has painted.
  useEffect(() => {
    if (animate) return;
    let id = requestAnimationFrame(() => (id = requestAnimationFrame(() => setAnimate(true))));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  const loopBack = (e: React.TransitionEvent) => {
    if (e.target !== e.currentTarget || index < strip.length - 1) return;
    setAnimate(false);
    setIndex(0);
  };
  const leave = () => {
    setOver(false);
    setIndex(0);
  };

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
        onMouseEnter={() => setOver(true)}
        onMouseLeave={leave}
      >
        {strip.length ? (
          <div
            className={`flex h-full ${animate ? "transition-transform duration-900 ease-glide motion-reduce:transition-none" : ""}`}
            style={{ transform: `translateX(-${index * 100}%)` }}
            onTransitionEnd={loopBack}
          >
            {strip.map((photo, i) => (
              <img
                key={i}
                loading={priority && i === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`w-full h-full shrink-0 ${fit}`}
                alt={i === 0 ? product.imageAlt : ""}
                aria-hidden={i === 0 ? undefined : true}
                {...responsive(photo.image, SIZES.shop)}
              />
            ))}
          </div>
        ) : (
          // Cards without real photos (no gallery) keep a gentle zoom.
          <img
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={`w-full h-full ${fit} group-hover:scale-[1.03] transition-transform duration-700 ease-out`}
            alt={product.imageAlt}
            {...responsive(product.image, SIZES.shop)}
          />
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
