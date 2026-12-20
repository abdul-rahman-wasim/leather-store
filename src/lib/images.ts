/**
 * Responsive image URLs. Remote hosts resize and re-encode on the fly, and our own media in public/media is
 * pre-rendered at fixed widths, so for every image we ask for a
 * WebP at the exact width needed and let the browser pick from a `srcset` (sharp on retina, small on phones).
 * WebP is ~30% smaller than JPEG at the same quality and supported by every current browser.
 *
 *   <img {...responsive(url, SIZES.card)} alt="…" />
 */

const LH3 = "https://lh3.googleusercontent.com/";
const PEXELS = "https://images.pexels.com/";
const UNSPLASH = "https://images.unsplash.com/";
/** Our own media in public/media, pre-rendered as `<name>-<width>.webp` at these widths (largest is the canonical path). */
const LOCAL = /^\/media\/.+-(\d+)\.webp$/;
const LOCAL_WIDTHS = [480, 800, 1080];

/** Widths offered in every srcset. The AI originals top out near 1,400px; the host caps larger requests. */
const WIDTHS = [480, 800, 1200, 1600, 2000];

/** Does this host resize on request? Local files and others are served as-is. */
export const isResizable = (url: string) => LOCAL.test(url) || [LH3, PEXELS, UNSPLASH].some((h) => url.startsWith(h));

/** The image at `width` px wide, as WebP. Pass the base URL with no size parameters. */
export function imgUrl(url: string, width: number) {
  if (LOCAL.test(url)) {
    const w = LOCAL_WIDTHS.find((lw) => lw >= width) ?? LOCAL_WIDTHS.at(-1)!;
    return url.replace(/-\d+\.webp$/, `-${w}.webp`);
  }
  if (url.startsWith(LH3)) return `${url.split("=")[0]}=w${width}-rw`;
  if (url.startsWith(PEXELS)) return `${url.split("?")[0]}?auto=compress&cs=tinysrgb&fm=webp&w=${width}`;
  if (url.startsWith(UNSPLASH)) return `${url.split("?")[0]}?fm=webp&q=75&w=${width}`;
  return url;
}

/** `sizes` presets: how wide the image renders at each breakpoint (matches the page grids). */
export const SIZES = {
  full: "100vw",
  hero: "100vw",
  /** 3-up grid: 1 col, 2 cols at md, 3 cols from xl inside the 1440px container. */
  card: "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw",
  /** 3-up from md (md:grid-cols-3). */
  third: "(min-width: 768px) 33vw, 100vw",
  /** Shop grid: 1 / 2 (sm) / 3 (lg) / 4 (xl) columns. */
  shop: "(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  /** Cart line thumbnail: full width on mobile, 176px from md. */
  cartLine: "(min-width: 768px) 176px, 100vw",
  /** Two portrait tiles inside a 7/12 column. */
  tile: "(min-width: 1024px) 30vw, 50vw",
  /** 4-up grid: 1 col, 2 cols at sm, 4 cols from xl. */
  quarter: "(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw",
  /** 2-up grid. */
  half: "(min-width: 768px) 50vw, 100vw",
  /** Article / product main photo (7 of 12 columns from xl). */
  main: "(min-width: 1280px) 760px, 100vw",
  /** Long-form article hero, capped at max-w-5xl. */
  article: "(min-width: 1024px) 1024px, 100vw",
} as const;

/** `src`, `srcSet` and `sizes` props for an `<img>`. */
export function responsive(url: string, sizes: string, widths: number[] = WIDTHS) {
  if (!isResizable(url)) return { src: url };
  if (LOCAL.test(url))
    return { src: imgUrl(url, 800), srcSet: LOCAL_WIDTHS.map((w) => `${imgUrl(url, w)} ${w}w`).join(", "), sizes };
  return {
    src: imgUrl(url, 1200),
    srcSet: widths.map((w) => `${imgUrl(url, w)} ${w}w`).join(", "),
    sizes,
  };
}
