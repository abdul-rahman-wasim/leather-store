"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TONES, productHref, type Product } from "@/lib/catalog";
import { actions, useStore } from "@/lib/store";
import { Icon } from "../Icon";
import { SIZES, responsive } from "@/lib/images";

function MaybeLink({ href, className, children }: { href?: string; className?: string; children: React.ReactNode }) {
  return href ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

/** `priority` = first row, above the fold: load eagerly. */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { wishlist } = useStore();
  const [added, setAdded] = useState(false);
  const wished = wishlist.includes(product.id);
  const href = productHref(product);
  const media = product.media;
  // Real product shots are square: show them whole (no cropped toes) and blend their backdrop into the card.
  const fit = media ? "object-contain mix-blend-multiply p-2" : "object-cover";
  // The clip only loads once the card is hovered (desktop), then plays while the pointer stays.
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playClip = () => {
    if (!media || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setHovered(true);
    videoRef.current?.play().catch(() => {});
  };
  const stopClip = () => videoRef.current?.pause();

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1600);
    return () => clearTimeout(t);
  }, [added]);

  function addToBag() {
    actions.addItem({
      productId: product.id,
      name: product.name,
      collection: product.collection,
      image: product.image,
      imageAlt: product.imageAlt,
      priceUsd: product.priceUsd,
      priceGbp: product.priceGbp,
      material: product.material,
      details: [
        { label: "Color", value: TONES[product.swatches[0]].name },
        { label: product.commission ? "Fit" : "Finish", value: product.commission ? "Bespoke Measurement" : product.tag },
      ],
    });
    setAdded(true);
  }

  return (
    <article className="group flex flex-col bg-surface-container-lowest rounded-xl p-3 border border-outline-variant/30 hover:border-outline transition-all duration-300 hover:shadow-lg">
      <div
        className="relative w-full aspect-4/5 bg-surface-container rounded-lg overflow-hidden"
        onMouseEnter={playClip}
        onMouseLeave={stopClip}
      >
        <MaybeLink href={href} className="block w-full h-full">
          <img
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={`w-full h-full ${fit} group-hover:scale-105 transition-transform duration-700 ease-out`}
            alt={product.imageAlt}
            {...responsive(product.image, SIZES.shop)}
          />
          {media && hovered && (
            <video
              ref={videoRef}
              className={`absolute inset-0 w-full h-full ${fit}`}
              src={media.video}
              aria-hidden="true"
              autoPlay
              muted
              loop
              playsInline
            />
          )}
        </MaybeLink>
        <button
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full bg-surface/85 backdrop-blur-md flex items-center justify-center hover:text-primary transition-all duration-200 shadow-sm ${wished ? "text-secondary" : "text-on-surface"}`}
          type="button"
          onClick={() => actions.toggleWishlist(product.id)}
        >
          <Icon name="favorite" filled={wished} className="text-[18px]" />
        </button>
        <div className="absolute bottom-3 left-3 bg-surface/90 backdrop-blur-md px-2.5 py-1 rounded font-label-sm text-[10px] uppercase tracking-wider text-primary font-medium pointer-events-none">
          {product.stock}
        </div>
      </div>
      <div className="flex flex-col flex-1 pt-3 justify-between">
        <div>
          <div className="flex items-start justify-between gap-3 text-secondary font-label-sm text-label-sm mb-1">
            <span>{product.collection}</span>
            <span className="text-tertiary text-right">{product.tag}</span>
          </div>
          <h3 className="font-headline-sm text-headline-sm text-on-surface group-hover:text-primary transition-colors">
            {href ? <Link href={href}>{product.name}</Link> : product.name}
          </h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant line-clamp-2 mt-1">{product.description}</p>
        </div>
        <div className="pt-4">
          <div className="flex items-baseline justify-between mb-3">
            <div className="flex items-baseline gap-1.5 whitespace-nowrap">
              <span className="font-headline-sm text-headline-sm text-primary">${product.priceUsd}</span>
              <span className="font-label-sm text-label-sm text-secondary">/ £{product.priceGbp}</span>
            </div>
            <div className="flex items-center gap-1.5">
              {product.swatches.map((hex) => (
                <span
                  key={hex}
                  title={TONES[hex].short}
                  className="w-3.5 h-3.5 rounded-full"
                  style={{ backgroundColor: hex }}
                />
              ))}
            </div>
          </div>
          <button
            className={`w-full py-2.5 rounded-lg font-label-md text-label-md uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 ${
              added
                ? "bg-secondary text-on-secondary"
                : product.commission
                  ? "bg-primary hover:bg-primary-container text-on-primary"
                  : "bg-surface-container hover:bg-primary hover:text-on-primary text-on-surface border border-outline-variant/30"
            }`}
            type="button"
            onClick={addToBag}
          >
            <Icon name={added ? "check" : product.commission ? "tune" : "shopping_bag"} className="text-[16px]" />
            {added ? "Added to Satchel" : product.commission ? "Commission Piece" : "Add to Satchel"}
          </button>
        </div>
      </div>
    </article>
  );
}
