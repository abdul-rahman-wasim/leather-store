"use client";

import { useState } from "react";
import { Icon } from "../Icon";

export type Stage = { title: string; measure: string; desc: string; standard: string; qc: string };

/** Stage list on the left, details of the selected stage on the right. */
export function ProcessTimeline({ stages }: { stages: Stage[] }) {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  const n = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 border border-outline-variant">
      <div className="xl:col-span-5 border-b xl:border-b-0 xl:border-r border-outline-variant divide-y divide-outline-variant bg-surface-container-low">
        {stages.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.title}
              type="button"
              aria-pressed={on}
              aria-controls="stage-detail"
              onClick={() => setActive(i)}
              className={`w-full text-left p-space-lg flex items-start justify-between gap-space-md transition-colors duration-200 ${
                on ? "bg-primary-container text-on-primary" : "bg-surface-container-low text-on-surface hover:bg-surface-container"
              }`}
            >
              <span>
                <span
                  className={`font-label-sm text-label-sm uppercase block mb-1 ${on ? "text-secondary-fixed" : "text-secondary"}`}
                >
                  Stage {n(i)}
                </span>
                <span className="font-headline-sm text-headline-sm block">{s.title}</span>
              </span>
              <Icon name="arrow_forward" className={`text-[20px] mt-1 shrink-0 ${on ? "" : "text-on-surface-variant"}`} />
            </button>
          );
        })}
      </div>
      <div
        id="stage-detail"
        aria-live="polite"
        className="xl:col-span-7 p-space-lg md:p-space-xl bg-surface flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-space-md border-b border-outline-variant pb-space-md mb-space-lg">
            <span className="whitespace-nowrap font-label-md text-label-md uppercase text-secondary">
              Stage {n(active)} / {n(stages.length - 1)}
            </span>
            <span className="whitespace-nowrap font-label-sm text-label-sm uppercase border border-outline-variant px-2.5 py-1 text-on-surface-variant">
              {stage.measure}
            </span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-space-md">{stage.title}</h3>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-space-xl">{stage.desc}</p>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-space-md border-t border-outline-variant pt-space-lg">
          <div>
            <dt className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">Primary Standard</dt>
            <dd className="font-body-md text-body-md text-primary font-medium">{stage.standard}</dd>
          </div>
          <div>
            <dt className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-1">Tolerance / QC Gate</dt>
            <dd className="font-body-md text-body-md text-primary font-medium">{stage.qc}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
