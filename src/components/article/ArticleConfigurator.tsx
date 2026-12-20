"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CUSTOMIZATIONS,
  CUSTOMIZATION_GROUPS,
  customizationCost,
  type CustomizationId,
  type Finish,
} from "@/lib/catalog";
import { actions } from "@/lib/store";
import { toast } from "../Toast";

/** On category pages the branding group reads as tooling. */
const GROUPS = CUSTOMIZATION_GROUPS.map((g) =>
  g.id === "branding" ? { ...g, label: "Private-Label & Bespoke Tooling" } : g,
);

function FinishPicker({
  label,
  options,
  value,
  onChange,
  cols,
}: {
  label: string;
  options: Finish[];
  value: string;
  onChange: (name: string) => void;
  cols: string;
}) {
  return (
    <fieldset>
      <legend className="w-full flex items-center justify-between gap-space-sm mb-space-sm">
        <span className="font-label-md text-label-md uppercase text-primary">{label}</span>
        <span className="font-body-sm text-body-sm text-on-surface-variant">{value}</span>
      </legend>
      <div className={`grid ${cols} gap-space-sm`}>
        {options.map((o) => {
          const on = o.name === value;
          return (
            <button
              key={o.name}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(o.name)}
              className={`border bg-surface-container-low p-2.5 flex items-center gap-2.5 text-left transition-colors duration-200 ${
                on ? "border-primary-container" : "border-outline-variant hover:border-primary-container"
              }`}
            >
              <span className={`w-5 h-5 shrink-0 border border-outline-variant ${o.swatch}`} />
              <span className={`font-body-sm text-body-sm ${on ? "font-medium text-primary" : "text-on-surface-variant"}`}>
                {o.name}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Finish, private-label and quantity choices for a whole contract line, added to the quote list. */
export function ArticleConfigurator({
  code,
  name,
  moq,
  unit,
  sample,
  sampleLead,
  leathers = [],
  hardware = [],
  privateLabel,
}: {
  code: string;
  name: string;
  moq: number;
  unit: string;
  sample: string;
  sampleLead: string;
  leathers?: Finish[];
  hardware?: Finish[];
  privateLabel: CustomizationId[];
}) {
  const [leather, setLeather] = useState(leathers[0]?.name ?? "");
  const [metal, setMetal] = useState(hardware[0]?.name ?? "");
  const [chosen, setChosen] = useState<CustomizationId[]>([]);
  const [qty, setQty] = useState(moq);
  const [feedback, setFeedback] = useState("");
  // Branding options are per article; packaging applies to every line.
  const options = CUSTOMIZATIONS.filter((c) => privateLabel.includes(c.id) || c.group === "packaging");
  const finishes = [
    ...(leather ? [{ label: "Leather", value: leather }] : []),
    ...(metal ? [{ label: "Hardware", value: metal }] : []),
  ];

  const addToQuote = () => {
    const picked = CUSTOMIZATIONS.filter((c) => chosen.includes(c.id)).map((c) => c.label);
    actions.addQuote({
      kind: "line",
      ref: code,
      qty,
      details: [...finishes, ...(picked.length ? [{ label: "Options", value: picked.join("; ") }] : [])],
    });
    setFeedback(`Art # ${code} × ${qty} ${unit} added to your quote list.`);
    toast(`Added to quote: ${code} ${name}`);
  };

  const requestSample = () => {
    actions.addQuote({
      kind: "line",
      ref: code,
      qty: 1,
      details: [...finishes, { label: "Request", value: `Pre-production sample + ${sample} swatches` }],
    });
    setFeedback(`Sample request for Art # ${code} added to your quote list. Sample lead time: ${sampleLead}.`);
    toast(`Sample request for ${code} added to your quote list`);
  };

  return (
    <div className="flex flex-col gap-space-lg">
      {leathers.length > 0 && (
        <FinishPicker label="Leather Finish" options={leathers} value={leather} onChange={setLeather} cols="grid-cols-3" />
      )}
      {hardware.length > 0 && (
        <FinishPicker label="Hardware Finish" options={hardware} value={metal} onChange={setMetal} cols="grid-cols-2" />
      )}

      {GROUPS.map((g) => {
        const group = options.filter((c) => c.group === g.id);
        if (!group.length) return null;
        return (
        <fieldset key={g.id}>
          <legend className="block font-label-md text-label-md uppercase text-primary mb-space-sm">{g.label}</legend>
          <div className="space-y-2.5">
            {group.map((c) => (
              <label
                key={c.id}
                className="flex items-center justify-between gap-space-md border border-outline-variant bg-surface-container-low px-space-md py-3 cursor-pointer hover:border-primary-container transition-colors"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    className="w-4 h-4 shrink-0 accent-primary-container"
                    checked={chosen.includes(c.id)}
                    onChange={(e) =>
                      setChosen((cur) => (e.target.checked ? [...cur, c.id] : cur.filter((id) => id !== c.id)))
                    }
                  />
                  <span className="font-body-md text-body-md text-primary">{c.label}</span>
                </span>
                <span className="shrink-0 text-right font-label-sm text-label-sm uppercase text-on-surface-variant">
                  {customizationCost(c)
                    .split(" · ")
                    .map((part) => (
                      <span key={part} className="block whitespace-nowrap">
                        {part}
                      </span>
                    ))}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        );
      })}

      <div className="flex flex-col gap-space-sm pt-space-sm">
        <label className="font-label-md text-label-md uppercase text-primary" htmlFor={`qty-${code}`}>
          Quantity ({unit}, MOQ {moq})
        </label>
        <div className="flex flex-col sm:flex-row items-stretch gap-space-sm">
          <input
            id={`qty-${code}`}
            type="number"
            inputMode="numeric"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
            className="sm:w-28 border border-outline-variant bg-surface-container-lowest px-3 py-3 font-body-md text-body-md text-on-surface focus:outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={addToQuote}
            className="flex-1 whitespace-nowrap bg-primary text-on-primary px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-primary-container transition-colors duration-200 text-center"
          >
            Add to Quote List
          </button>
        </div>
        <button
          type="button"
          onClick={requestSample}
          className="border border-primary text-primary px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-primary hover:text-on-primary transition-colors duration-200 text-center"
        >
          Request a Sample
        </button>
      </div>
      {feedback && (
        <p role="status" className="font-body-sm text-body-sm text-secondary border-l-2 border-secondary pl-3 py-1">
          {feedback}{" "}
          <Link href="/contact" className="underline font-semibold whitespace-nowrap">
            View quote list
          </Link>
        </p>
      )}
    </div>
  );
}
