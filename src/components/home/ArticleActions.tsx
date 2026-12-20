"use client";

import type { ContractArticle } from "@/lib/catalog";
import { actions, inQuote, useStore } from "@/lib/store";
import { toast } from "../Toast";

/** Add a contract line (at MOQ) or a swatch request to the quote list from a home card. */
export function ArticleActions({ article }: { article: ContractArticle }) {
  const { quote } = useStore();
  const added = inQuote(quote, article.code);
  const unit = article.unit.toLowerCase();

  return (
    <div className="p-6 pt-0 flex gap-2">
      <button
        className={`flex-1 whitespace-nowrap text-[11px] font-semibold tracking-wider uppercase py-2.5 rounded border transition-colors ${
          added ? "bg-primary border-primary text-surface" : "border-primary text-primary hover:bg-primary hover:text-surface"
        }`}
        type="button"
        aria-pressed={added}
        onClick={() => {
          if (added) {
            actions.removeRef(article.code);
            toast(`Removed from quote: ${article.code}`);
          } else {
            actions.addQuote({ kind: "line", ref: article.code, qty: article.moq, details: [] });
            toast(`Added to quote: ${article.code} × ${article.moq} ${unit}`);
          }
        }}
      >
        {added ? "Added to Quote" : "Add to Quote"}
      </button>
      <button
        className="whitespace-nowrap border border-outline-variant/60 hover:border-primary text-primary px-3 py-2.5 rounded text-[11px] font-semibold transition-colors"
        title="Request swatches"
        type="button"
        onClick={() => {
          actions.addQuote({
            kind: "line",
            ref: article.code,
            qty: 1,
            details: [{ label: "Request", value: `${article.sample} swatch kit` }],
          });
          toast(`Swatch kit for ${article.code} added to your quote list`);
        }}
      >
        Swatches
      </button>
    </div>
  );
}
