"use client";
import Image from "next/image";
import { Fragment, useRef, type ReactNode } from "react";
import { calm, gsap, MQ, useGSAP } from "@/lib/gsap";

/** Thin progress bar at the very top of the page, tied to scroll position. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(
      ref.current,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 } },
    );
  });
  return <div ref={ref} style={{ transform: "scaleX(0)" }} className="fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-[linear-gradient(90deg,#f7a928,#3ec4cf)] will-change-transform" />;
}

/** Headline that rises in word by word when it scrolls into view. */
export function WordsReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const words = text.split(" ");
  useGSAP(
    () => {
      const inner = ref.current!.querySelectorAll<HTMLElement>("[data-w]");
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // fromTo resets the server-rendered translateY(105%) to GSAP's own
        // yPercent, so the words land exactly on their baseline.
        gsap.fromTo(inner, { y: 0, yPercent: 105 * calm() }, {
          yPercent: 0,
          duration: 1,
          stagger: 0.06,
          scrollTrigger: { trigger: ref.current, start: "top bottom-=60", once: true },
        });
      });
    },
    { scope: ref },
  );
  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        // The space sits between the word boxes, not inside them: a trailing
        // space inside an inline-block is dropped, which glued words together.
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom" aria-hidden>
            <span data-w className="inline-block" style={{ transform: "translateY(105%)" }}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/** Number that counts up the first time it is seen. */
export function CountUp({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const fmt = (v: number) => `${Math.round(v).toLocaleString()}${suffix}`;
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const o = { v: 0 };
        el.textContent = fmt(0);
        gsap.to(o, {
          v: to,
          duration: 2,
          ease: "expo.out",
          onUpdate: () => (el.textContent = fmt(o.v)),
          scrollTrigger: { trigger: el, start: "top bottom-=40", once: true },
        });
      });
    },
    { dependencies: [to, suffix] },
  );
  // Server renders the final number, so it reads correctly without JavaScript.
  return <span ref={ref} className={`tabular-nums ${className ?? ""}`}>{fmt(to)}</span>;
}

/**
 * Moves its children slower or faster than the page while it is on screen.
 * speed > 0 lags behind the scroll, speed < 0 runs ahead. Phones get half the
 * movement; reduced-motion settings get about a third.
 */
export function Parallax({ children, speed = 0.15, className }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const run = (k: number) => {
        gsap.fromTo(
          ref.current,
          { yPercent: -speed * 100 * k * calm() },
          { yPercent: speed * 100 * k * calm(), ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      };
      mm.add(MQ.desktop, () => run(1));
      mm.add(MQ.tablet, () => run(0.75));
      mm.add(MQ.mobile, () => run(0.5));
    },
    { dependencies: [speed] },
  );
  return (
    <div ref={ref} className={`will-change-transform ${className ?? ""}`}>
      {children}
    </div>
  );
}

/** Photo that drifts inside its frame as you scroll past it. */
export function ParallaxImage({ src, alt, className, sizes = "100vw", amount = 100 }: { src: string; alt: string; className?: string; sizes?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const layer = ref.current!.firstElementChild;
      const mm = gsap.matchMedia();
      const run = (k: number) =>
        gsap.fromTo(
          layer,
          { y: -amount * k * calm() },
          { y: amount * k * calm(), ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
        );
      mm.add(MQ.desktop, () => run(1));
      mm.add(MQ.tablet, () => run(0.75));
      mm.add(MQ.mobile, () => run(0.5));
    },
    { scope: ref, dependencies: [amount] },
  );
  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <div className="absolute inset-x-0 will-change-transform" style={{ top: -amount, bottom: -amount }}>
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </div>
  );
}

/**
 * Background layer that drifts behind its section (for full-bleed hero photos
 * and card images). Put it inside a relative, overflow-hidden parent.
 */
export function ParallaxBg({ children, amount = 12, className }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const run = (k: number) =>
        gsap.fromTo(
          ref.current,
          { yPercent: -amount * k * calm() },
          { yPercent: amount * k * calm(), ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top bottom", end: "bottom top", scrub: true } },
        );
      mm.add(MQ.desktop, () => run(1));
      mm.add(MQ.tablet, () => run(0.75));
      mm.add(MQ.mobile, () => run(0.5));
    },
    { dependencies: [amount] },
  );
  // Taller than its frame by 2 × amount so the edges never show while it moves.
  return (
    <div ref={ref} className={`absolute inset-x-0 will-change-transform ${className ?? ""}`} style={{ top: `-${amount}%`, bottom: `-${amount}%` }}>
      {children}
    </div>
  );
}

/** A line that draws itself left to right as its section scrolls through. */
export function DrawLine({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.motion, () => {
      gsap.fromTo(
        ref.current,
        { scaleX: 0 },
        { scaleX: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom-=120", end: "top center", scrub: 0.6 } },
      );
    });
  });
  return <div ref={ref} aria-hidden className={`origin-left ${className ?? ""}`} />;
}
