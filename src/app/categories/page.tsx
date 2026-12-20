import type { Metadata } from "next";
import Link from "next/link";
import { CategoryCatalog } from "@/components/categories/CategoryCatalog";
import { LookbookButton } from "@/components/Lookbook";

const TITLE = "Contract Manufacturing Categories & MOQ Programs";
const DESCRIPTION =
  "Direct OEM & private-label production lines engineered for heritage footwear, equestrian tack, outerwear, and sand-cast brass hardware.";

export const metadata: Metadata = {
  title: "Contract Categories",
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION },
};

export default function CategoriesPage() {
  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl">
      <section className="pb-space-xl border-b border-outline-variant">
        <nav aria-label="Breadcrumb" className="mb-space-md">
          <ol className="flex items-center gap-space-sm font-label-sm text-label-sm uppercase text-on-surface-variant">
            <li>
              <Link className="hover:text-primary transition-colors duration-200" href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-outline">
              /
            </li>
            <li className="text-primary font-semibold">Contract Categories</li>
          </ol>
        </nav>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end">
          <div className="xl:col-span-8">
            <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-sm">
              Islamabad Atelier &amp; Manufacture
            </p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">
              {TITLE}
            </h1>
          </div>
          <div className="xl:col-span-4 xl:text-right">
            <p className="font-body-md text-body-md text-on-surface-variant">{DESCRIPTION}</p>
          </div>
        </div>
      </section>

      <CategoryCatalog />

      <section className="mt-space-lg bg-surface-container-low border border-outline-variant p-space-lg md:p-space-xl">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-center">
          <div className="xl:col-span-8">
            <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-sm">
              Bespoke OEM &amp; Foundry Capabilities
            </p>
            <h2 className="font-headline-md text-headline-md text-primary mb-space-md">
              Private Label &amp; Custom Mold Capabilities
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              From custom brass buckle tooling and blind-debossed brand crests to proprietary last shapes and
              vegetable-tanning dye lots, our Islamabad atelier supports full-spectrum private label commissions.
            </p>
          </div>
          <div className="xl:col-span-4 flex flex-col sm:flex-row xl:flex-col gap-space-sm">
            <Link
              className="inline-flex items-center justify-center whitespace-nowrap bg-primary-container text-surface px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-tertiary-container transition-colors duration-200"
              href="/#rfq-portal"
            >
              Request Custom RFQ
            </Link>
            <LookbookButton
              source="Categories"
              className="inline-flex items-center justify-center whitespace-nowrap border border-primary-container text-primary px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-primary-container hover:text-surface transition-colors duration-200"
            >
              Request Spec Sheet
            </LookbookButton>
          </div>
        </div>
      </section>
    </div>
  );
}
