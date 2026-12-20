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
import { actions, useStore } from "@/lib/store";
import { toast } from "../Toast";

/** On article pages the branding group reads as tooling. */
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

/** Finish and private-label choices, recorded on the RFQ as a spec line for this article. */
export function ArticleConfigurator({
  code,
  name,
  sample,
  sampleLead,
  leathers = [],
  hardware = [],
  privateLabel,
}: {
  code: string;
  name: string;
  sample: string;
  sampleLead: string;
  leathers?: Finish[];
  hardware?: Finish[];
  privateLabel: CustomizationId[];
}) {
  const { rfqNotes } = useStore();
  const [leather, setLeather] = useState(leathers[0]?.name ?? "");
  const [metal, setMetal] = useState(hardware[0]?.name ?? "");
  const [chosen, setChosen] = useState<CustomizationId[]>([]);
  const [feedback, setFeedback] = useState("");
  // Branding options are per article; packaging applies to every line.
  const options = CUSTOMIZATIONS.filter((c) => privateLabel.includes(c.id) || c.group === "packaging");

  /** Replace this article's spec line in the RFQ notes (one line per article). */
  const writeNote = (line: string, prefix: string) => {
    const kept = rfqNotes.split("\n").filter((l) => l && !l.startsWith(prefix));
    actions.setRfqNotes([...kept, line].join("\n"));
  };

  const addToRfq = () => {
    const picks = [
      leather && `${leather} leather`,
      metal && `${metal} hardware`,
      ...CUSTOMIZATIONS.filter((c) => chosen.includes(c.id)).map((c) => c.label),
    ].filter(Boolean);
    actions.addRfq(code);
    if (picks.length) writeNote(`${code} spec: ${picks.join(", ")}.`, `${code} spec:`);
    setFeedback(`Art # ${code}${picks.length ? ` (${picks.slice(0, 2).join(" / ")})` : ""} added to your B2B RFQ.`);
    toast(`Added to RFQ: ${code} ${name}`);
  };

  const requestSample = () => {
    actions.addRfq(code);
    writeNote(
      `${code} sample: please send a pre-production sample${leather ? ` in ${leather}` : ""} and ${sample} swatches.`,
      `${code} sample:`,
    );
    setFeedback(`Pre-production sample request for Art # ${code} added to your RFQ. Sample lead time: ${sampleLead}.`);
    toast(`Sample request for ${code} added to your RFQ`);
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
        <button
          type="button"
          onClick={addToRfq}
          className="bg-primary-container text-surface px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-tertiary-container transition-colors duration-200 text-center"
        >
          Add to B2B RFQ
        </button>
        <button
          type="button"
          onClick={requestSample}
          className="border border-primary-container text-primary-container px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-primary-container hover:text-surface transition-colors duration-200 text-center"
        >
          Request Pre-Production Sample
        </button>
      </div>
      {feedback && (
        <p role="status" className="font-body-sm text-body-sm text-secondary border-l-2 border-secondary pl-3 py-1">
          {feedback}{" "}
          <Link href="/#rfq-portal" className="underline font-semibold whitespace-nowrap">
            Open RFQ portal
          </Link>
        </p>
      )}
    </div>
  );
}
