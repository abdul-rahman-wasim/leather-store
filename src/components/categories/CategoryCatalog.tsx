"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTRACT_ARTICLES, articleHref, contractSpec } from "@/lib/catalog";
import { actions, useStore } from "@/lib/store";
import { toast } from "../Toast";
import { SIZES, responsive } from "@/lib/images";

const LINES = [...new Set(CONTRACT_ARTICLES.map((a) => a.line))];

/** Filterable grid of contract lines with add/remove-from-RFQ toggles. */
export function CategoryCatalog() {
  const { rfq } = useStore();
  const [line, setLine] = useState<string | null>(null);
  const shown = line ? CONTRACT_ARTICLES.filter((a) => a.line === line) : CONTRACT_ARTICLES;
  const queued = CONTRACT_ARTICLES.filter((a) => rfq.includes(a.code)).length;

  const tab = (active: boolean) =>
    `whitespace-nowrap px-4 py-2.5 border font-label-sm text-label-sm uppercase transition-colors duration-200 ${
      active
        ? "border-primary-container bg-primary-container text-surface"
        : "border-outline-variant bg-surface text-on-surface-variant hover:border-primary-container hover:text-primary"
    }`;

  return (
    <>
      <section aria-label="Category filters" className="py-space-lg border-b border-outline-variant">
        <div className="flex flex-wrap items-center justify-between gap-space-md">
          <div className="flex flex-wrap items-center gap-space-sm">
            <button type="button" className={tab(line === null)} aria-pressed={line === null} onClick={() => setLine(null)}>
              All {CONTRACT_ARTICLES.length} Lines
            </button>
            {LINES.map((l) => (
              <button key={l} type="button" className={tab(line === l)} aria-pressed={line === l} onClick={() => setLine(l)}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-space-sm whitespace-nowrap font-label-sm text-label-sm uppercase text-on-surface-variant">
            <span>RFQ Queue:</span>
            <Link
              href="/#rfq-portal"
              className="px-2.5 py-1 border border-secondary text-secondary font-semibold hover:bg-secondary hover:text-on-secondary transition-colors"
            >
              {queued} Selected
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="Contract category catalog" className="py-space-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
          {shown.map((a) => {
            const added = rfq.includes(a.code);
            return (
              <article
                key={a.code}
                className="bg-surface-container-low border border-outline-variant flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-4/3 bg-surface-container overflow-hidden border-b border-outline-variant">
                    <img
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                      alt={a.workshop.imageAlt}
                      {...responsive(a.workshop.image, SIZES.card)}
                    />
                    <span className="absolute top-4 left-4 whitespace-nowrap bg-surface/95 border border-outline-variant px-2.5 py-1 font-label-sm text-label-sm uppercase text-primary">
                      Art # {a.code}
                    </span>
                  </div>
                  <div className="p-space-lg">
                    <div className="flex items-center justify-between gap-space-sm mb-space-xs">
                      <span className="font-label-sm text-label-sm uppercase text-secondary">{a.line}</span>
                      <span className="shrink-0 whitespace-nowrap font-label-sm text-label-sm uppercase text-primary border border-secondary px-2 py-0.5">
                        MOQ {a.moq} {a.unit}
                      </span>
                    </div>
                    <h2 className="font-headline-sm text-headline-sm text-primary mb-space-md">{a.name}</h2>
                    <dl className="space-y-space-sm border-t border-outline-variant pt-space-md font-body-sm text-body-sm">
                      {[
                        ["Sample Lead Time", contractSpec(a.specs, /sample/i)],
                        ["Production Lead Time", contractSpec(a.specs, /production/i)],
                        a.options,
                      ].map(([label, value]) => (
                        <div key={label} className="flex justify-between gap-space-sm">
                          <dt className="shrink-0 text-on-surface-variant">{label}</dt>
                          <dd className="text-primary font-medium text-right">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
                <div className="px-space-lg pb-space-lg pt-space-sm grid grid-cols-2 gap-space-sm">
                  <Link
                    href={articleHref(a.code)}
                    className="inline-flex items-center justify-center whitespace-nowrap border border-primary-container text-primary px-4 py-3 font-label-sm text-label-sm uppercase hover:bg-primary-container hover:text-surface transition-colors duration-200"
                  >
                    View Article
                  </Link>
                  <button
                    type="button"
                    aria-pressed={added}
                    onClick={() => {
                      if (added) {
                        actions.removeRfq(a.code);
                        toast(`Removed from RFQ: ${a.code}`);
                      } else {
                        actions.addRfq(a.code);
                        toast(`Added to RFQ: ${a.code} ${a.name}`);
                      }
                    }}
                    className={`inline-flex items-center justify-center whitespace-nowrap px-4 py-3 font-label-sm text-label-sm uppercase transition-colors duration-200 ${
                      added
                        ? "bg-secondary text-on-secondary hover:bg-secondary/90"
                        : "bg-primary-container text-surface hover:bg-tertiary-container"
                    }`}
                  >
                    {added ? "Added to RFQ" : "Add to RFQ"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
