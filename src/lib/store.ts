import { useSyncExternalStore } from "react";

/** A choice recorded on a quote line, e.g. { label: "Colour", value: "Espresso Brown" }. */
export type QuoteDetail = { label: string; value: string };

/** One line of the trade quote list: a catalogue product, or a whole contract line (by article code). */
export type QuoteItem = {
  key: string;
  kind: "product" | "line";
  /** Product id, or contract article code for a line. */
  ref: string;
  qty: number;
  details: QuoteDetail[];
};

export type QuoteItemInput = Omit<QuoteItem, "key">;

type StoreState = {
  quote: QuoteItem[];
  /** Free-text notes sent with the quote request (the estimator and configurators prefill them). */
  quoteNotes: string;
};

const STORAGE_KEY = "chamra-quote-v1";
const INITIAL: StoreState = { quote: [], quoteNotes: "" };

let state = INITIAL;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) state = { ...INITIAL, ...JSON.parse(raw) };
  } catch {}
}

function setState(update: (s: StoreState) => StoreState) {
  load();
  state = update(state);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  load();
  return state;
}

function getServerSnapshot() {
  return INITIAL;
}

const signature = (i: QuoteItemInput) => `${i.kind}:${i.ref}:${JSON.stringify(i.details)}`;

export const actions = {
  /** Adds a line, or raises the quantity of an identical one (same item and details). */
  addQuote(item: QuoteItemInput) {
    setState((s) => {
      const sig = signature(item);
      const existing = s.quote.find((q) => signature(q) === sig);
      if (existing) return { ...s, quote: s.quote.map((q) => (q === existing ? { ...q, qty: q.qty + item.qty } : q)) };
      const key = `${item.ref}-${Date.now().toString(36)}`;
      return { ...s, quote: [...s.quote, { ...item, key }] };
    });
  },
  setQuoteQty(key: string, qty: number) {
    setState((s) => ({ ...s, quote: s.quote.map((q) => (q.key === key ? { ...q, qty: Math.max(1, Math.round(qty) || 1) } : q)) }));
  },
  removeQuote(key: string) {
    setState((s) => ({ ...s, quote: s.quote.filter((q) => q.key !== key) }));
  },
  /** Removes every line for a product or contract line (the card "Added" toggle). */
  removeRef(ref: string) {
    setState((s) => ({ ...s, quote: s.quote.filter((q) => q.ref !== ref) }));
  },
  setQuoteNotes(quoteNotes: string) {
    setState((s) => ({ ...s, quoteNotes }));
  },
  clearQuote() {
    setState(() => INITIAL);
  },
};

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** True when any quote line is for this product id or article code. */
export const inQuote = (quote: QuoteItem[], ref: string) => quote.some((q) => q.ref === ref);
