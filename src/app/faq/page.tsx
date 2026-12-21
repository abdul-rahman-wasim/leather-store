import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { FAQ } from "@/lib/faq";
import { jsonLd } from "@/lib/site";

const DESCRIPTION =
  "Custom orders, samples, pricing, private-label packaging, shipping and compliance: answers for brands and buyers working with our Islamabad factory.";

export const metadata: Metadata = {
  title: "FAQ",
  description: DESCRIPTION,
  openGraph: { title: "Contract Manufacturing FAQ", description: DESCRIPTION },
};

const FAQ_LD = jsonLd({
  "@type": "FAQPage",
  mainEntity: FAQ.flatMap((s) =>
    s.items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  ),
});

export default function FaqPage() {
  return (
    <div className="w-full max-w-360 mx-auto px-margin-mobile md:px-12 pt-space-xl pb-space-2xl">
      <script type="application/ld+json" dangerouslySetInnerHTML={FAQ_LD} />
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
            <li className="text-primary font-semibold">FAQ</li>
          </ol>
        </nav>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter items-end">
          <div className="xl:col-span-8">
            <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-sm">Export Desk Answers</p>
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary">
              Contract Manufacturing FAQ
            </h1>
          </div>
          <p className="xl:col-span-4 xl:text-right font-body-md text-body-md text-on-surface-variant">{DESCRIPTION}</p>
        </div>
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter pt-space-xl">
        <nav aria-label="FAQ sections" className="xl:col-span-3">
          <ul className="xl:sticky xl:top-36 flex flex-wrap xl:flex-col gap-space-sm">
            {FAQ.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-block whitespace-nowrap px-3 py-2 border border-outline-variant font-label-sm text-label-sm uppercase text-on-surface-variant hover:border-primary-container hover:text-primary transition-colors xl:border-0 xl:border-l-2 xl:px-4"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="xl:col-span-9 flex flex-col gap-space-xl">
          {FAQ.map((s) => (
            <section key={s.id} id={s.id} className="scroll-mt-36">
              <h2 className="font-headline-md text-headline-md text-primary mb-space-md">{s.title}</h2>
              <div className="border-t border-outline-variant divide-y divide-outline-variant">
                {s.items.map((i) => (
                  <details key={i.q} className="group py-space-md">
                    <summary className="flex items-start justify-between gap-space-md cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                      <span className="font-headline-sm text-headline-sm text-primary">{i.q}</span>
                      <Icon
                        name="expand_more"
                        className="text-[24px] text-secondary shrink-0 mt-0.5 transition-transform duration-200 group-open:rotate-180"
                      />
                    </summary>
                    <p className="mt-space-sm max-w-3xl font-body-md text-body-md text-on-surface-variant">{i.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <section className="mt-space-2xl bg-surface-container-low border border-outline-variant p-space-lg md:p-space-xl flex flex-col xl:flex-row xl:items-center justify-between gap-space-lg">
        <div className="max-w-2xl">
          <p className="font-label-sm text-label-sm uppercase text-secondary mb-space-xs">Still have a question?</p>
          <h2 className="font-headline-md text-headline-md text-primary mb-space-sm">Ask the Islamabad Export Desk</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Capacity planning, materials, compliance paperwork or anything else: we reply within one business day.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-space-sm shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center whitespace-nowrap bg-primary-container text-surface px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-tertiary-container transition-colors duration-200"
          >
            Request a Quote
          </Link>
          <WhatsAppLink className="inline-flex items-center justify-center whitespace-nowrap border border-primary-container text-primary px-7 py-3.5 font-label-md text-label-md uppercase hover:bg-primary-container hover:text-surface transition-colors duration-200">
            WhatsApp the Desk
          </WhatsAppLink>
        </div>
      </section>
    </div>
  );
}
