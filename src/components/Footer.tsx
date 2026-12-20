import Link from "next/link";
import { BRAND, CONTRACT_ARTICLES, TRADE_DESK, catalogHref } from "@/lib/catalog";
import { LookbookButton } from "./Lookbook";
import { WhatsAppLink } from "./WhatsAppLink";

/** Same certificates as lib/company.ts CREDENTIALS. DRAFT until confirmed (TODO.md §2). */
const CERTIFICATES = ["SEDEX", "ISO 9001", "REACH"];

const COMPANY = [
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Guides", href: "/guides" },
  { label: "Contact & Quote", href: "/contact" },
];

const HEADING = "text-[12px] font-semibold tracking-eyebrow uppercase text-secondary-container mb-5";
const LINK = "text-left hover:text-secondary-container transition-colors";

export function Footer() {
  return (
    <footer className="w-full bg-primary text-surface pt-16 pb-10">
      <div className="max-w-360 mx-auto px-margin md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-10 pb-12 text-sm">
          <div>
            <h2 className={HEADING}>Products</h2>
            <ul className="space-y-3">
              {CONTRACT_ARTICLES.map((a) => (
                <li key={a.code}>
                  <Link className={LINK} href={catalogHref(a.slug)}>
                    {a.line}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={HEADING}>Company</h2>
            <ul className="space-y-3">
              {COMPANY.map((l) => (
                <li key={l.href}>
                  <Link className={LINK} href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <LookbookButton className={LINK} source="Footer">
                  Catalogue (PDF)
                </LookbookButton>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={HEADING}>Contact</h2>
            <ul className="space-y-3">
              <li className="max-w-64">{TRADE_DESK.address}</li>
              <li>
                <a className={LINK} href={`mailto:${TRADE_DESK.email}`}>
                  {TRADE_DESK.email}
                </a>
              </li>
              <li>
                <a className={LINK} href={TRADE_DESK.tel}>
                  Phone: {TRADE_DESK.phone}
                </a>
              </li>
              <li>
                <WhatsAppLink className={LINK}>WhatsApp: {TRADE_DESK.phone}</WhatsAppLink>
              </li>
            </ul>
          </div>
          <div>
            <h2 className={HEADING}>Certifications</h2>
            <ul className="flex flex-wrap gap-2 mb-4">
              {CERTIFICATES.map((c) => (
                <li
                  key={c}
                  className="whitespace-nowrap border border-secondary-container/70 px-3 py-1 text-[11px] font-semibold tracking-wider uppercase"
                >
                  {c}
                </li>
              ))}
            </ul>
            <p className="text-surface/80 leading-relaxed">
              Audited ethical manufacturing and REACH-compliant, chrome-free tanneries.
            </p>
          </div>
        </div>
        <div className="pt-8 border-t border-surface/15 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-surface/80 text-center md:text-left">
          <p>
            © {new Date().getFullYear()} {BRAND}: Atelier &amp; Manufacture, Islamabad, Pakistan.
          </p>
          <p className="whitespace-nowrap font-semibold tracking-eyebrow uppercase text-secondary-container">
            Trade-only catalogue · No retail sales
          </p>
        </div>
      </div>
    </footer>
  );
}
