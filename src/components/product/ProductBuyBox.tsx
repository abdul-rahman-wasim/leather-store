"use client";

import Link from "next/link";
import { useState } from "react";
import { SIZE_RUNS, TONES, TRANSIT_DAYS, addDays, formatDays, formatPrice, makeDays, type Product } from "@/lib/catalog";
import { actions, useStore } from "@/lib/store";
import { Icon } from "../Icon";
import { toast } from "../Toast";

const REGION_LABEL = { us: "the US", uk: "the UK", scot: "Scotland" } as const;

/** Tone, size and quantity pickers with price, delivery estimate and Add to Satchel. */
export function ProductBuyBox({ product }: { product: Product }) {
  const { currency, region } = useStore();
  const run = SIZE_RUNS[product.category];
  const [tone, setTone] = useState(product.swatches[0]);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [missingSize, setMissingSize] = useState(false);
  const delivery = formatDays(addDays(makeDays(product.id), TRANSIT_DAYS[region]));

  function add() {
    if (!size) {
      setMissingSize(true);
      return;
    }
    actions.addItem(
      {
        productId: product.id,
        name: product.name,
        collection: product.collection,
        image: product.image,
        imageAlt: product.imageAlt,
        priceUsd: product.priceUsd,
        priceGbp: product.priceGbp,
        material: product.material,
        details: [
          { label: "Color", value: TONES[tone].name },
          { label: run.label, value: size },
        ],
      },
      qty,
    );
    toast(`Added to satchel: ${product.name}, ${run.label} ${size}`);
  }

  const label = "font-label-md text-label-md uppercase text-primary";

  return (
    <div className="flex flex-col gap-space-lg">
      <p className="font-headline-md text-headline-md text-primary">
        {formatPrice(product.priceUsd, product.priceGbp, currency)}
      </p>

      <fieldset>
        <legend className="w-full flex items-center justify-between gap-space-sm mb-space-sm">
          <span className={label}>Leather Tone</span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">{TONES[tone].name}</span>
        </legend>
        <div className="flex flex-wrap gap-space-sm">
          {product.swatches.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-pressed={hex === tone}
              aria-label={TONES[hex].name}
              title={TONES[hex].name}
              onClick={() => setTone(hex)}
              className={`w-9 h-9 rounded-full border-2 transition-colors ${
                hex === tone ? "border-primary" : "border-outline-variant hover:border-primary-container"
              }`}
            >
              <span className="block w-full h-full rounded-full border-2 border-surface" style={{ backgroundColor: hex }} />
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="w-full flex items-center justify-between gap-space-sm mb-space-sm">
          <span className={label}>{run.label}</span>
          {missingSize && !size ? (
            <span role="alert" className="font-body-sm text-body-sm text-error">
              Choose a size
            </span>
          ) : (
            <span className="font-body-sm text-body-sm text-on-surface-variant">{size ?? "Select"}</span>
          )}
        </legend>
        <div className="grid grid-cols-5 sm:grid-cols-7 gap-space-xs">
          {run.sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={s === size}
              onClick={() => setSize(s)}
              className={`py-2.5 border font-body-sm text-body-sm transition-colors ${
                s === size
                  ? "border-primary-container bg-primary-container text-surface"
                  : "border-outline-variant bg-surface-container-low text-on-surface hover:border-primary-container"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="flex items-stretch gap-space-sm">
        <div className="flex items-center border border-outline-variant">
          <button
            type="button"
            aria-label="Decrease quantity"
            className="w-10 h-full flex items-center justify-center hover:bg-surface-container"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
          >
            <Icon name="remove" className="text-[18px]" />
          </button>
          <span className="w-8 text-center font-body-md text-body-md" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            className="w-10 h-full flex items-center justify-center hover:bg-surface-container"
            onClick={() => setQty((q) => q + 1)}
          >
            <Icon name="add" className="text-[18px]" />
          </button>
        </div>
        <button
          type="button"
          onClick={add}
          className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary-container text-surface px-6 py-3.5 font-label-md text-label-md uppercase hover:bg-tertiary-container transition-colors duration-200"
        >
          <Icon name="shopping_bag" className="text-[18px]" />
          Add to Satchel
        </button>
      </div>

      <div className="border-t border-outline-variant pt-space-md flex flex-col gap-space-sm font-body-sm text-body-sm text-on-surface-variant">
        <p className="flex items-start gap-2">
          <Icon name="local_shipping" className="text-[18px] text-secondary shrink-0" />
          <span>
            Arrives in {delivery} business days to {REGION_LABEL[region]}, duties pre-paid.{" "}
            <Link href="/cart" className="underline whitespace-nowrap">
              Change region
            </Link>
          </span>
        </p>
        <p className="flex items-start gap-2">
          <Icon name="straighten" className="text-[18px] text-secondary shrink-0" />
          <span>
            Between sizes? Ask the export desk before ordering; we confirm fit by WhatsApp or email.
          </span>
        </p>
      </div>
    </div>
  );
}
