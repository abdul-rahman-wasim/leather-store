"use client";

import type { ReactNode } from "react";
import { whatsappQuoteLink } from "@/lib/catalog";
import { useStore } from "@/lib/store";

/** WhatsApp link to the export desk, pre-filled with the current quote list. */
export function WhatsAppLink({ className, title, children }: { className?: string; title?: string; children: ReactNode }) {
  const { quote } = useStore();
  return (
    <a className={className} href={whatsappQuoteLink(quote)} target="_blank" rel="noopener noreferrer" title={title}>
      {children}
    </a>
  );
}
