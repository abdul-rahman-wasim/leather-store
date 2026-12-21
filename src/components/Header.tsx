"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND, CONTRACT_ARTICLES, LOGO_SRC, TRADE_DESK, catalogHref } from "@/lib/catalog";
import { useStore } from "@/lib/store";
import { Icon } from "./Icon";
import { WhatsAppLink } from "./WhatsAppLink";

const NAV = [
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const CATEGORIES = CONTRACT_ARTICLES.map((a) => ({ label: a.line, href: catalogHref(a.slug) }));

const NAV_TEXT = "text-[12px] uppercase font-semibold tracking-wider";

export function Header() {
  const { quote } = useStore();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const inProducts = isCurrent("/products") || isCurrent("/catalog");

  // Close the Products menu on outside click or Escape.
  useEffect(() => {
    if (!productsOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!productsRef.current?.contains(e.target as Node)) setProductsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setProductsOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [productsOpen]);

  const closeAll = () => {
    setProductsOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface border-b border-outline-variant">
      <div className="h-8 bg-primary px-margin md:px-12">
        <div className="h-full max-w-360 mx-auto flex items-center justify-between gap-4 whitespace-nowrap text-[11px] font-semibold tracking-wider">
          <span className="truncate uppercase text-secondary-container">
            Trade-only<span className="hidden sm:inline"> private label manufacturer</span>
          </span>
          <span className="flex items-center gap-2 shrink-0 text-surface">
            <span className="hidden lg:inline">Islamabad, Pakistan</span>
            <span aria-hidden="true" className="hidden lg:inline opacity-50">
              ·
            </span>
            <a className="hover:text-secondary-container transition-colors" href={`mailto:${TRADE_DESK.email}`}>
              {TRADE_DESK.email}
            </a>
            <span aria-hidden="true" className="hidden md:inline opacity-50">
              ·
            </span>
            <WhatsAppLink className="hidden md:inline hover:text-secondary-container transition-colors">
              WhatsApp {TRADE_DESK.phone}
            </WhatsAppLink>
          </span>
        </div>
      </div>

      <div className="h-20 max-w-360 mx-auto px-margin md:px-12 flex items-center justify-between gap-6">
        <Link className="flex items-center shrink-0 group" href="/" onClick={closeAll}>
          <img
            alt={`${BRAND} Atelier & Manufacture`}
            className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            src={LOGO_SRC}
          />
        </Link>

        <nav aria-label="Main" className={`hidden xl:flex items-center gap-8 whitespace-nowrap ${NAV_TEXT} text-on-surface`}>
          <div
            ref={productsRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className={`nav-link inline-flex items-center gap-1 uppercase hover:text-secondary transition-colors ${
                inProducts ? "text-secondary" : ""
              }`}
              aria-expanded={productsOpen}
              aria-controls="products-menu"
              aria-current={inProducts ? "page" : undefined}
              onClick={() => setProductsOpen((o) => !o)}
            >
              Products
              <Icon
                name="expand_more"
                className={`text-[18px] transition-transform ${productsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {productsOpen && (
              <div id="products-menu" className="absolute left-1/2 -translate-x-1/2 top-full pt-4">
                <ul className="w-64 bg-surface border border-outline-variant shadow-lg py-2 normal-case tracking-normal">
                  {CATEGORIES.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        onClick={closeAll}
                        aria-current={isCurrent(c.href) ? "page" : undefined}
                        className="block px-5 py-2.5 text-[14px] font-medium text-on-surface hover:bg-surface-container-low hover:text-secondary aria-[current=page]:text-secondary"
                      >
                        {c.label}
                      </Link>
                    </li>
                  ))}
                  <li className="border-t border-outline-variant mt-2 pt-2">
                    <Link
                      href="/products"
                      onClick={closeAll}
                      className="flex items-center justify-between px-5 py-2.5 text-[12px] uppercase font-semibold tracking-wider text-secondary hover:bg-surface-container-low"
                    >
                      All products
                      <Icon name="arrow_forward" className="text-[16px]" />
                    </Link>
                  </li>
                </ul>
              </div>
            )}
          </div>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className="nav-link hover:text-secondary aria-[current=page]:text-secondary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0 whitespace-nowrap">
          <Link
            className={`inline-flex items-center bg-primary text-on-primary hover:bg-primary-container px-4 sm:px-6 py-3 ${NAV_TEXT} transition-colors`}
            href="/contact"
            onClick={closeAll}
          >
            <span className="hidden sm:inline">Get a&nbsp;</span>Quote ({quote.length})
          </Link>
          <button
            type="button"
            className="xl:hidden p-2 border border-outline-variant text-on-surface hover:border-primary"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="text-[22px]" />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="xl:hidden max-h-[calc(100vh-7rem)] overflow-y-auto border-t border-outline-variant bg-surface px-margin md:px-12 py-4"
        >
          <p className={`${NAV_TEXT} text-on-surface-variant py-2`}>Products</p>
          <ul className="border-l border-outline-variant ml-1 mb-2">
            {CATEGORIES.map((c) => (
              <li key={c.href}>
                <Link
                  href={c.href}
                  onClick={closeAll}
                  aria-current={isCurrent(c.href) ? "page" : undefined}
                  className="block pl-4 py-2 text-[15px] text-on-surface hover:text-secondary aria-[current=page]:text-secondary"
                >
                  {c.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" onClick={closeAll} className={`block pl-4 py-2 ${NAV_TEXT} text-secondary`}>
                All products
              </Link>
            </li>
          </ul>
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeAll}
              aria-current={isCurrent(item.href) ? "page" : undefined}
              className={`block py-2.5 border-t border-outline-variant ${NAV_TEXT} text-on-surface hover:text-secondary aria-[current=page]:text-secondary`}
            >
              {item.label}
            </Link>
          ))}
          <WhatsAppLink className={`flex items-center gap-2 py-2.5 border-t border-outline-variant ${NAV_TEXT} text-primary`}>
            <Icon name="chat" className="text-[18px] text-secondary" />
            WhatsApp {TRADE_DESK.phone}
          </WhatsAppLink>
        </nav>
      )}
    </header>
  );
}
