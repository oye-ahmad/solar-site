"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once, in the browser only.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
  gsap.defaults({ ease: "expo.out", duration: 0.9 });
  // Don't recalculate every trigger when the mobile URL bar shows or hides:
  // that resize is what makes pages jump on phones.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Breakpoints shared by every scroll effect, so they all change together. */
export const MQ = {
  desktop: "(min-width: 1024px)",
  tablet: "(min-width: 768px) and (max-width: 1023px)",
  mobile: "(max-width: 767px)",
  motion: "all",
} as const;

/**
 * Many Windows PCs report "reduce motion" just because "Animation effects" is
 * switched off in Settings. Turning every effect off for them made the site
 * look static, so those visitors get the same effects at about a third of the
 * movement instead.
 */
export const calm = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.35 : 1;

export { gsap, ScrollTrigger, useGSAP };
