import type { SectionId } from "@/content/wedding";
import { sectionOrder } from "@/content/wedding";

/** Inline SVG markup as a CSS background-image value. */
export function svgUrl(svg: string): string {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function isSectionId(value: string): value is SectionId {
  return (sectionOrder as string[]).includes(value);
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Scrolls to a section; instant when the visitor prefers reduced motion. */
export function scrollToSection(id: SectionId): void {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "start",
  });
}

/** Faint ogee lattice printed on the paper. */
export const paperPattern = svgUrl(
  `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="140" viewBox="0 0 80 140">` +
    `<g fill="none" stroke="#B89F6E" stroke-opacity=".2" stroke-width="1">` +
    `<path d="M40 0C40 25 0 45 0 70C0 95 40 115 40 140M40 0C40 25 80 45 80 70C80 95 40 115 40 140"/></g>` +
    `<g fill="#B89F6E" fill-opacity=".16">` +
    `<path d="M40 61c-4.5 5-4.5 10 0 14c4.5-4 4.5-9 0-14zM33 76c3 0 5 1 7 3c2-2 4-3 7-3c-1 3-4 5-7 5s-6-2-7-5z"/>` +
    `<path d="M0-9c-4.5 5-4.5 10 0 14c4.5-4 4.5-9 0-14zM80-9c-4.5 5-4.5 10 0 14c4.5-4 4.5-9 0-14zM0 131c-4.5 5-4.5 10 0 14c4.5-4 4.5-9 0-14zM80 131c-4.5 5-4.5 10 0 14c4.5-4 4.5-9 0-14z"/>` +
    `</g></svg>`,
);
