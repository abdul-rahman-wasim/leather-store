import type { Metadata } from "next";
import { QuoteRequest } from "@/components/quote/QuoteRequest";
import { BRAND } from "@/lib/catalog";

const DESCRIPTION = `Send your quote list to the ${BRAND} export desk in Islamabad for factory costing, samples and lead times. We reply within one business day.`;

export const metadata: Metadata = {
  title: "Request a Quote",
  description: DESCRIPTION,
  openGraph: { title: `Request a Quote from ${BRAND}`, description: DESCRIPTION },
};

export default function ContactPage() {
  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl">
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end pb-space-xl mb-space-xl border-b border-outline-variant">
        <div className="xl:col-span-7">
          <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-xs">Islamabad Export Desk</p>
          <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">
            Request a Quote
          </h1>
        </div>
        <p className="xl:col-span-5 font-body-lg text-body-lg text-on-surface-variant">{DESCRIPTION}</p>
      </div>
      <QuoteRequest />
    </div>
  );
}
