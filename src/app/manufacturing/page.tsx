import type { Metadata } from "next";
import Link from "next/link";
import { BatchTracker } from "@/components/home/BatchTracker";
import { QuoteEstimator } from "@/components/home/QuoteEstimator";
import { Icon } from "@/components/Icon";
import { LookbookButton } from "@/components/Lookbook";
import { ProcessTimeline, type Stage } from "@/components/workshop/ProcessTimeline";
import {
  BRAND,
  CONTRACT_ARTICLES,
  CUSTOMIZATIONS,
  CUSTOMIZATION_GROUPS,
  STOCK,
  TRANSIT_DAYS,
  catalogHref,
  contractSpec,
  formatDays,
  whatsappLink,
} from "@/lib/catalog";
import { SIZES, responsive } from "@/lib/images";

const DESCRIPTION =
  "Every product is cut, stitched, finished and inspected under one roof in Islamabad, then shipped direct to your warehouse by air or sea.";

export const metadata: Metadata = {
  title: "How We Manufacture",
  description: DESCRIPTION,
  openGraph: { title: "How We Manufacture for Your Brand", description: DESCRIPTION },
};

const OPTION_ICONS: Record<string, string> = {
  deboss: "approval",
  brass: "hardware",
  label: "label",
  lasts: "straighten",
  box: "package_2",
  dustbag: "shopping_bag",
  hangtag: "sell",
  polybag: "inventory_2",
};

const METRICS = [
  ["Facility Footprint", "45,000 SQ FT", "Climate-controlled leather vaults & assembly"],
  ["Artisan Guild", "180+ Masters", "Specialists in Goodyear welting & saddle craft"],
  ["Ethical Audit", "SEDEX SMETA", "4-Pillar certified labour & safety compliance"],
  ["Quality System", "ISO 9001:2015", "Full batch traceability & tensile QC"],
];

const transit = Object.values(TRANSIT_DAYS);

const STAGES: Stage[] = [
  {
    title: "60-Day Mimosa & Chestnut Vegetable Tanning",
    measure: "Duration: 60 Days",
    desc: "Full-grain buffalo and bridle hides undergo slow pit immersion using natural mimosa bark and chestnut wood extracts. This unhurried liquor progression preserves dense collagen fibers, yielding rich patina potential and zero-chrome environmental compliance.",
    standard: "LWG & Chrome-Free Pit Protocol",
    qc: "pH 4.2–4.8 · Moisture 12% ± 1%",
  },
  {
    title: "Pattern Drafting & CNC Clicker Cutting",
    measure: "Tolerance: ±0.2 mm",
    desc: "Master patternmakers grade CAD templates for optimal hide yield, avoiding neck striations and flank stretch. Hydraulic swing-arm clickers and CNC oscillating blades execute clean, repeatable cuts.",
    standard: "CAD Grading & Hide-Zone Mapping",
    qc: "Dimensional Variance ≤ 0.2 mm",
  },
  {
    title: "Two-Needle Saddle Stitching & Goodyear Hand-Welting",
    measure: "Pitch: 7 SPI",
    desc: "Load-bearing seams are hand-stitched using waxed braided linen thread in a figure-eight lock, while heritage footwear receives 360-degree Goodyear storm welting for full resoleability.",
    standard: "BS 5131 Seam & Welt Integrity",
    qc: "Lock-Stitch Continuity 100% Inspected",
  },
  {
    title: "Beeswax Edge Burnishing & French Beveling",
    measure: "Finish: 4-Pass",
    desc: "Raw edges are pared with French edgers, sanded through progressive grits, and friction-burnished with raw beeswax and lignum vitae slickers to seal fibers against moisture ingress.",
    standard: "Multi-Grit & Beeswax Seal",
    qc: "Zero Fiber Lift Under Flex Test",
  },
  {
    title: "Tensile Pull Testing & Blind Deboss Stamping",
    measure: "Load: 250 kg+",
    desc: "Every hardware-bearing batch undergoes calibrated tensile pull testing alongside brass-die blind debossing at controlled platen temperatures for crisp private-label branding.",
    standard: "ISO 9001:2015 Batch Calibration",
    qc: "Hardware Pull ≥ 250 kgf",
  },
  {
    title: "ISB Air Cargo & Port Qasim Export Dispatch",
    measure: `Air Transit: ${formatDays([Math.min(...transit.map((t) => t[0])), Math.max(...transit.map((t) => t[1]))])} Days`,
    desc: "Finished articles are packed in silica-regulated archival dust bags and export-grade double-wall cartons, cleared through Islamabad International Airport (ISB) or Port Qasim sea freight.",
    standard: "Incoterms FOB / CIF / DDP",
    qc: "Humidity-Logged Export Sealing",
  },
];

const photo = (code: string) => CONTRACT_ARTICLES.find((a) => a.code === code)!.workshop;

const BENCHES = [
  {
    eyebrow: "Bench 01 · Footwear",
    title: "Goodyear Welted Footwear Bench",
    text: "Hand-lasted cognac hides paired with waxed linen thread, solid brass tacks, and cork-filled midsoles for resoleable longevity.",
    photo: photo("CH-101"),
  },
  {
    eyebrow: "Bench 02 · Saddlery & Tack",
    title: "Saddle-Stitching Pony & Canine Tack Bench",
    text: "Heavy bridle leather Y-harnesses clamped in hardwood stitching ponies, joined with two-needle saddle stitching and sand-cast brass D-rings.",
    photo: photo("CH-204"),
  },
  {
    eyebrow: "Bench 03 · Outerwear",
    title: "Pattern Cutting Table & Aviator Outerwear",
    text: "Full-grain lambskin and shearling hides graded with heavy brass pattern weights and precision shears prior to lockstitch assembly.",
    photo: photo("CH-308"),
  },
  {
    eyebrow: "Bench 04 · Finishing",
    title: "Edge Burnishing & Brass Hardware Tray",
    text: "Vegetable-tanned belts and watch straps finished with lignum vitae slickers, pure beeswax, and solid brass hardware.",
    photo: photo("CH-412"),
  },
];

const SECTION = "w-full max-w-360 mx-auto px-margin-mobile md:px-12 border-b border-outline-variant";
const EYEBROW = "font-label-sm text-label-sm uppercase text-secondary mb-space-xs";
const H2 = "font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary";

export default function ManufacturingPage() {
  return (
    <>
      <section className={`${SECTION} pt-space-xl pb-space-2xl`}>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end">
          <div className="xl:col-span-8">
            <div className="inline-flex items-center gap-space-sm border border-secondary px-2.5 py-1 mb-space-lg">
              <span className="font-label-sm text-label-sm uppercase text-secondary">
                Sector I-9/2 Industrial Area, Islamabad
              </span>
            </div>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">
              How We Manufacture for Your Brand
            </h1>
          </div>
          <div className="xl:col-span-4 xl:pb-2">
            <p className="font-body-lg text-body-lg text-on-surface-variant">{DESCRIPTION}</p>
          </div>
        </div>
        <dl className="grid grid-cols-2 xl:grid-cols-4 border border-outline-variant mt-space-xl bg-surface-container-low">
          {METRICS.map(([label, value, note], i) => (
            <div
              key={label}
              className={`p-space-lg border-outline-variant ${i < 2 ? "border-b xl:border-b-0" : ""} ${
                i % 2 === 0 ? "border-r" : "xl:border-r"
              } ${i === 3 ? "xl:border-r-0" : ""}`}
            >
              <dt className="font-label-sm text-label-sm uppercase text-on-surface-variant mb-space-xs">{label}</dt>
              <dd>
                <span className="block font-headline-md text-headline-md text-primary">{value}</span>
                <span className="block font-body-sm text-body-sm text-on-surface-variant mt-1">{note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={`${SECTION} py-space-2xl`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <p className={EYEBROW}>Production Workflow</p>
            <h2 className={H2}>From Idea to Delivery</h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            Select any stage below to inspect technical tolerances, tooling, and quality gates across our Islamabad
            production floor.
          </p>
        </div>
        <ProcessTimeline stages={STAGES} />
      </section>

      <section id="lead-times" className={`${SECTION} py-space-2xl scroll-mt-32`}>
        <p className={EYEBROW}>Production Planning</p>
        <h2 className={`${H2} mb-space-xl`}>Minimums &amp; Lead Times</h2>
        <div className="border border-outline-variant overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container font-label-sm text-label-sm uppercase text-on-surface-variant">
                {["Category", "MOQ", "Sample Time", "Production Time"].map((h) => (
                  <th key={h} className="px-space-md py-3.5 font-medium whitespace-nowrap">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body-md text-body-md text-primary bg-surface-container-low">
              {CONTRACT_ARTICLES.map((a) => (
                <tr key={a.code}>
                  <td className="px-space-md py-3.5 font-semibold whitespace-nowrap">
                    <Link className="hover:text-secondary transition-colors" href={catalogHref(a.slug)}>
                      {a.line}
                    </Link>
                  </td>
                  <td className="px-space-md py-3.5 whitespace-nowrap">
                    {a.moq} {a.unit.toLowerCase()} per style
                  </td>
                  <td className="px-space-md py-3.5 whitespace-nowrap">{contractSpec(a.specs, /sample/i)}</td>
                  <td className="px-space-md py-3.5 whitespace-nowrap">{contractSpec(a.specs, /production/i)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="quote-estimator" className={`${SECTION} py-space-2xl scroll-mt-32`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <p className={EYEBROW}>Trade Planning Tool</p>
            <h2 className={H2}>Instant Estimate</h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            Choose a line, volume and branding options for an indicative FOB Islamabad price, then send it to the
            export desk for confirmed costing.
          </p>
        </div>
        <QuoteEstimator />
      </section>

      <section id="branding" className={`${SECTION} py-space-2xl scroll-mt-32`}>
        <p className={EYEBROW}>Private Label Finishing</p>
        <h2 className={`${H2} mb-space-xl`}>Branding &amp; Packaging Options</h2>
        <div className="flex flex-col gap-space-xl">
          {CUSTOMIZATION_GROUPS.map((g) => (
            <div key={g.id}>
              <h3 className="font-label-md text-label-md uppercase text-primary mb-space-md">{g.label}</h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-mobile md:gap-gutter">
                {CUSTOMIZATIONS.filter((c) => c.group === g.id).map((c) => (
                  <li key={c.id} className="border border-outline-variant bg-surface-container-low p-space-lg">
                    <Icon name={OPTION_ICONS[c.id]} className="text-secondary mb-space-sm" />
                    <p className="font-body-md text-body-md text-primary font-semibold">{c.label}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="production-tracker" className={`${SECTION} py-space-2xl scroll-mt-32`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <p className={EYEBROW}>Client Visibility</p>
            <h2 className={H2}>Track Your Order</h2>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
            Every batch gets stage sign-offs as it moves from cutting through stitching, inspection and dispatch.
          </p>
        </div>
        <BatchTracker />
      </section>

      <section className={`${SECTION} py-space-2xl`}>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-center">
          <div className="xl:col-span-4">
            <p className={EYEBROW}>At the Bench</p>
            <h2 className={`${H2} mb-space-md`}>Hand Finishing, Piece by Piece</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Machines cut and close the seams; hands do the rest. Every strap, welt and edge is shaped, skived and
              finished at a workbench before it reaches inspection.
            </p>
          </div>
          <div className="xl:col-span-8 border border-outline-variant bg-surface-container overflow-hidden">
            <video
              className="w-full aspect-video object-cover"
              src={STOCK.benchVideo.src}
              poster={STOCK.benchVideo.poster}
              aria-label={STOCK.benchVideo.label}
              controls
              muted
              loop
              playsInline
              preload="none"
            />
          </div>
        </div>
      </section>

      <section className={`${SECTION} py-space-2xl`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <p className={EYEBROW}>Inside the Atelier</p>
            <h2 className={H2}>Islamabad Workshop Floor</h2>
          </div>
          <LookbookButton
            source="Manufacturing"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap bg-primary text-on-primary px-6 py-3 font-label-md text-label-md uppercase hover:bg-primary-container transition-colors"
          >
            <Icon name="description" className="text-[18px]" />
            Download Catalogue (PDF)
          </LookbookButton>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {BENCHES.map((b) => (
            <article key={b.title} className="border border-outline-variant bg-surface-container-low flex flex-col">
              <div className="aspect-4/3 w-full overflow-hidden bg-surface-container border-b border-outline-variant">
                <img
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                  alt={b.photo.imageAlt}
                  {...responsive(b.photo.image, SIZES.half)}
                />
              </div>
              <div className="p-space-lg flex-1">
                <span className="font-label-sm text-label-sm uppercase text-secondary block mb-space-xs">{b.eyebrow}</span>
                <h3 className="font-headline-sm text-headline-sm text-primary mb-space-sm">{b.title}</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">{b.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="audit-cta" className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 py-space-2xl">
        <div className="border border-outline-variant bg-surface-container p-space-lg md:p-space-xl flex flex-col xl:flex-row items-start xl:items-center justify-between gap-space-lg">
          <div className="max-w-2xl">
            <p className={EYEBROW}>B2B Compliance &amp; Inspection</p>
            <h2 className="font-headline-md text-headline-md text-primary mb-space-sm">
              Schedule a Factory Audit or Live Virtual Atelier Tour
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Inspect our Sector I-9/2 Islamabad facility in person or via live 4K floor walkthrough with our Lead
              Quality &amp; Export Director.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md shrink-0 w-full xl:w-auto">
            <a
              className="inline-flex items-center justify-center whitespace-nowrap bg-primary-container text-on-primary font-label-md text-label-md uppercase px-7 py-3.5 hover:bg-tertiary-container transition-colors duration-200"
              href={whatsappLink(`Hello ${BRAND} export desk, I'd like to book an in-person factory audit in Islamabad.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book Factory Audit
            </a>
            <a
              className="inline-flex items-center justify-center whitespace-nowrap border border-primary-container text-primary-container font-label-md text-label-md uppercase px-7 py-3.5 hover:bg-primary-container hover:text-on-primary transition-colors duration-200"
              href={whatsappLink(`Hello ${BRAND} export desk, I'd like to schedule a live virtual atelier tour.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Virtual Tour
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
