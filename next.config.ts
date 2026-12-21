import type { NextConfig } from "next";

/** Old URLs from before the trade-only restructure, kept working with permanent redirects. */
const MOVED: [from: string, to: string][] = [
  ["/shop", "/products"],
  ["/shop/shoes", "/catalog/footwear"],
  ["/shop/canine", "/catalog/dog-harnesses"],
  ["/shop/jackets", "/catalog/jackets"],
  ["/shop/preview", "/products"],
  ["/categories", "/products"],
  // Lines taken off the catalogue for now.
  ["/catalog/belts-straps", "/products"],
  ["/catalog/brass-hardware", "/products"],
  ["/workshop", "/manufacturing"],
  ["/articles/ch-101", "/catalog/footwear"],
  ["/articles/ch-204", "/catalog/dog-harnesses"],
  ["/articles/ch-308", "/catalog/jackets"],
  ["/articles/ch-412", "/products"],
  ["/articles/ch-515", "/catalog/bags"],
  ["/articles/ch-620", "/products"],
  ["/cart", "/contact"],
  ["/products/highlands-ergonomic-harness", "/catalog/dog-harnesses"],
  // AI-pictured dog products, replaced by the real range.
  ["/products/highlands-harness", "/catalog/dog-harnesses"],
  ["/products/edinburgh-field-set", "/catalog/dog-harnesses"],
  ["/products/city-minimalist", "/catalog/dog-harnesses"],
];

/** Extra dev-server origins, e.g. a phone on the LAN: ALLOWED_DEV_ORIGINS=192.168.1.13 in .env.local. */
const devOrigins = process.env.ALLOWED_DEV_ORIGINS?.split(",").map((o) => o.trim()).filter(Boolean);

const nextConfig: NextConfig = {
  ...(devOrigins?.length && { allowedDevOrigins: devOrigins }),
  redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
