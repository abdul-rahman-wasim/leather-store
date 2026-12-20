"use client";

import Link from "next/link";
import { useState } from "react";
import { SIZE_RUNS, TONES, contractSpec, productLine, type Product } from "@/lib/catalog";
import { actions } from "@/lib/store";
import { Icon } from "../Icon";
import { toast } from "../Toast";

const LABEL = "font-label-md text-label-md uppercase text-primary";

/** Colour choice, size run, MOQ, quantity and Add to Quote List / Request a Sample for a catalogue product. */
export function ProductQuoteBox({ product }: { product: Product }) {
  const line = productLine(product);
  const unit = line.unit.toLowerCase();
  const run = SIZE_RUNS[product.category];
  const [tone, setTone] = useState(product.swatches[0]);
  const [qty, setQty] = useState(line.moq);
  const belowMoq = qty < line.moq;

  function add(sample: boolean) {
    const details = [{ label: "Colour", value: TONES[tone].name }];
    if (sample) {
      actions.addQuote({ kind: "product", ref: product.id, qty: 1, details: [...details, { label: "Request", value: "Sample" }] });
      toast(`Sample request added: ${product.name}`);
    } else {
      actions.addQuote({ kind: "product", ref: product.id, qty, details });
      toast(`Added to quote: ${product.name} × ${qty} ${unit}`);
    }
  }

  return (
    <div className="flex flex-col gap-space-lg">
      <fieldset>
        <legend className="w-full flex items-center justify-between gap-space-sm mb-space-sm">
          <span className={LABEL}>Colour</span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">{TONES[tone].name}</span>
        </legend>
        <div className="flex flex-wrap gap-space-sm">
          {product.swatches.map((hex) => (
            <button
              key={hex}
              type="button"
              aria-pressed={hex === tone}
              onClick={() => setTone(hex)}
              className={`inline-flex items-center gap-2 whitespace-nowrap border px-3 py-2 font-body-sm text-body-sm transition-colors ${
                hex === tone
                  ? "border-primary bg-primary text-on-primary"
                  : "border-outline-variant bg-surface-container-low text-on-surface hover:border-primary"
              }`}
            >
              <span className="w-4 h-4 rounded-full border border-outline-variant" style={{ backgroundColor: hex }} />
              {TONES[hex].short}
            </button>
          ))}
        </div>
        <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm">
          Other leathers and colours made to your swatch.
        </p>
      </fieldset>

      <div>
        <p className={`${LABEL} mb-space-sm`}>
          Size Run ({run.label} {run.sizes[0]}–{run.sizes.at(-1)})
        </p>
        <ul className="flex flex-wrap gap-space-xs">
          {run.sizes.map((s) => (
            <li
              key={s}
              className="min-w-10 text-center border border-outline-variant bg-surface-container-low px-2 py-1.5 font-body-sm text-body-sm text-on-surface"
            >
              {s}
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-outline-variant bg-surface-container-low p-space-md flex items-start gap-space-sm">
        <Icon name="inventory_2" className="text-secondary shrink-0" />
        <p className="font-body-sm text-body-sm text-on-surface-variant">
          <strong className="text-primary font-semibold">
            Minimum order: {line.moq} {unit} per style
          </strong>
          {run.sizes.length > 1 && ", split across sizes as you need"}. Samples can be ordered singly.
        </p>
      </div>

      <div className="flex flex-col gap-space-sm">
        <label className={LABEL} htmlFor="quote-qty">
          Quantity ({unit})
        </label>
        <div className="flex flex-col sm:flex-row items-stretch gap-space-sm">
          <input
            id="quote-qty"
            type="number"
            inputMode="numeric"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            aria-describedby={belowMoq ? "quote-qty-note" : undefined}
            className="sm:w-28 border border-outline-variant bg-surface-container-lowest px-3 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={() => add(false)}
            className="flex-1 inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary text-on-primary px-6 py-3.5 font-label-md text-label-md uppercase hover:bg-primary-container transition-colors"
          >
            <Icon name="request_quote" className="text-[18px]" />
            Add to Quote List
          </button>
        </div>
        {belowMoq && (
          <p id="quote-qty-note" className="font-body-sm text-body-sm text-secondary">
            Below the {line.moq}-{unit} minimum: we&apos;ll quote it as a trial run.
          </p>
        )}
        <button
          type="button"
          onClick={() => add(true)}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap border border-primary text-primary px-6 py-3 font-label-md text-label-md uppercase hover:bg-primary hover:text-on-primary transition-colors"
        >
          Request a Sample
        </button>
      </div>

      <ul className="border-t border-outline-variant pt-space-md grid grid-cols-1 sm:grid-cols-3 gap-space-md font-body-sm text-body-sm text-on-surface-variant">
        <li className="flex items-start gap-2">
          <Icon name="schedule" className="text-[18px] text-secondary shrink-0" />
          <span>
            <strong className="block text-primary font-semibold">Sample</strong>
            {contractSpec(line.specs, /sample/i)}
          </span>
        </li>
        <li className="flex items-start gap-2">
          <Icon name="factory" className="text-[18px] text-secondary shrink-0" />
          <span>
            <strong className="block text-primary font-semibold">Production</strong>
            {contractSpec(line.specs, /production/i)}
          </span>
        </li>
        <li className="flex items-start gap-2">
          <Icon name="local_shipping" className="text-[18px] text-secondary shrink-0" />
          <span>
            <strong className="block text-primary font-semibold">Shipping</strong>
            DDP air or sea, <Link className="underline" href="/faq#shipping">see FAQ</Link>
          </span>
        </li>
      </ul>
    </div>
  );
}
