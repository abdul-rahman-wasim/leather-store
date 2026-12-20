import type { Metadata } from "next";
import { Icon } from "@/components/Icon";
import { RfqPortal } from "@/components/home/RfqPortal";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { BRAND, TRADE_DESK } from "@/lib/catalog";

const DESCRIPTION = `Request factory costing, samples or a factory visit from the ${BRAND} export desk in Islamabad. We reply within one business day.`;

export const metadata: Metadata = {
  title: "Contact & Quote",
  description: DESCRIPTION,
  openGraph: { title: `Contact the ${BRAND} Export Desk`, description: DESCRIPTION },
};

const CARD = "group border border-outline-variant bg-surface-container-low p-space-lg flex flex-col gap-space-xs hover:border-primary transition-colors";
const LABEL = "font-label-sm text-label-sm uppercase text-secondary flex items-center gap-2";
const VALUE = "font-body-md text-body-md text-primary font-semibold break-words";

export default function ContactPage() {
  return (
    <>
      <section className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl border-b border-outline-variant">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end mb-space-xl">
          <div className="xl:col-span-7">
            <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-xs">Islamabad Export Desk</p>
            <h1 className="font-display-lg-mobile text-display-lg-mobile md:font-display-lg md:text-display-lg text-primary tracking-tight">
              Contact &amp; Quote
            </h1>
          </div>
          <p className="xl:col-span-5 font-body-lg text-body-lg text-on-surface-variant">{DESCRIPTION}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-mobile md:gap-gutter">
          <WhatsAppLink className={CARD}>
            <span className={LABEL}>
              <Icon name="chat" className="text-[18px]" />
              WhatsApp
            </span>
            <span className={VALUE}>{TRADE_DESK.phone}</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Fastest reply, with your RFQ attached</span>
          </WhatsAppLink>
          <a className={CARD} href={`mailto:${TRADE_DESK.email}`}>
            <span className={LABEL}>
              <Icon name="mail" className="text-[18px]" />
              Email
            </span>
            <span className={VALUE}>{TRADE_DESK.email}</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Tech packs and artwork welcome</span>
          </a>
          <a className={CARD} href={TRADE_DESK.tel}>
            <span className={LABEL}>
              <Icon name="call" className="text-[18px]" />
              Phone
            </span>
            <span className={VALUE}>{TRADE_DESK.phone}</span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">Pakistan Standard Time (GMT+5)</span>
          </a>
          <div className={CARD}>
            <span className={LABEL}>
              <Icon name="location_on" className="text-[18px]" />
              Factory
            </span>
            <span className={VALUE}>{TRADE_DESK.address}</span>
          </div>
        </div>
      </section>

      <section id="rfq-portal" className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 py-space-2xl scroll-mt-32">
        <RfqPortal />
      </section>
    </>
  );
}
