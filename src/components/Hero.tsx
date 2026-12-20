"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { calm, gsap, MQ, useGSAP } from "@/lib/gsap";
import { Moon, Sun } from "lucide-react";
import { HouseScene } from "./three/Scene";
import { site, waLink } from "@/lib/site";

const copy = {
  day: {
    title: "Your roof can pay the electricity bill.",
    ur: "سورج کی روشنی سے بجلی کا بل کم کریں",
    body: "Solar systems sized for how your family actually uses power, with batteries that carry you through loadshedding and the evening.",
    cta: { href: "/solar", label: "See solar systems" },
  },
  night: {
    title: "And keep watch after the sun goes down.",
    ur: "رات بھر آپ کے گھر کی نگرانی",
    body: "Colour night-vision cameras, solid Wi‑Fi and alarms, all on your phone and all powered through the night by the same system.",
    cta: { href: "/security", label: "See CCTV, fencing & IT" },
  },
};

export function Hero() {
  const [mode, setMode] = useState<"day" | "night">("day");
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setMode((m) => (m === "day" ? "night" : "day")), 7000);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (m: "day" | "night") => {
    setAuto(false);
    setMode(m);
  };
  const c = copy[mode];
  const night = mode === "night";
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Entrance: the 3D house rises in while the controls and buttons follow.
        gsap
          .timeline({ defaults: { duration: 1.1, ease: "expo.out" } })
          .from("[data-hero='scene']", { autoAlpha: 0, y: 120 * calm(), duration: 1.6 }, 0)
          .from("[data-hero='intro'] > *", { autoAlpha: 0, y: 50 * calm(), stagger: 0.12 }, 0.15);
      });
      // Scroll-out parallax: the house sinks slowly while the words rise and fade.
      const scrub = (sceneY: number, textY: number) => {
        const k = calm();
        gsap
          .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } })
          .to("[data-hero='scene-wrap']", { y: sceneY * k }, 0)
          .to("[data-hero='text']", { y: textY * k }, 0)
          .to("[data-hero='text']", { autoAlpha: 0, duration: 0.7 }, 0);
      };
      mm.add(MQ.desktop, () => scrub(280, -180));
      mm.add(MQ.tablet, () => scrub(180, -120));
      mm.add(MQ.mobile, () => scrub(110, -70));
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className={`grain relative isolate min-h-[100svh] overflow-hidden transition-colors duration-1000 ${night ? "text-white" : "text-fg"}`}>
      {/* sky: soft morning by day, deep blue by night */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#cfe7f8_0%,#e6f1f8_45%,#fde3bf_100%)]" />
      <div
        className={`absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_70%_100%,#28456e_0%,#12243a_65%)] transition-opacity duration-[1600ms] ${
          night ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* readability wash on the text side */}
      <div
        className={`absolute inset-0 -z-10 transition-opacity duration-1000 bg-[linear-gradient(90deg,rgba(244,248,251,.92)_0%,rgba(244,248,251,.6)_38%,rgba(244,248,251,0)_62%)] max-lg:bg-[linear-gradient(180deg,rgba(244,248,251,.95)_0%,rgba(244,248,251,.6)_50%,rgba(244,248,251,0)_75%)] ${night ? "opacity-0" : "opacity-100"}`}
      />
      <div
        className={`absolute inset-0 -z-10 transition-opacity duration-1000 bg-[linear-gradient(90deg,rgba(18,36,58,.85)_0%,rgba(18,36,58,.45)_40%,rgba(18,36,58,0)_65%)] max-lg:bg-[linear-gradient(180deg,rgba(18,36,58,.9)_0%,rgba(18,36,58,.5)_50%,rgba(18,36,58,0)_75%)] ${night ? "opacity-100" : "opacity-0"}`}
      />

      <div className="absolute inset-0 -z-10 max-lg:top-[50%] lg:left-[34%] [mask-image:linear-gradient(90deg,transparent_0%,#000_18%)] max-lg:[mask-image:linear-gradient(180deg,transparent_0%,#000_18%)]">
        <div data-hero="scene-wrap" className="h-full w-full will-change-transform">
          <div data-hero="scene" className="h-full w-full">
            <HouseScene night={night ? 1 : 0} panels={15} />
          </div>
        </div>
      </div>

      <div className="pointer-events-none mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-5 pt-28 sm:px-8 lg:justify-center lg:pt-24">
        <div data-hero="text" className="pointer-events-auto max-w-xl will-change-transform">
          <div data-hero="intro">
          <div
            role="tablist"
            aria-label="Show the house by day or by night"
            className="relative inline-flex rounded-full border border-line bg-surface/80 p-1 backdrop-blur-md"
          >
            {(["day", "night"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => pick(m)}
                className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  mode === m ? "text-navy" : night ? "text-white/85 hover:text-white" : "text-fg/80 hover:text-fg"
                }`}
              >
                {mode === m && (
                  <motion.span
                    layoutId="mode-pill"
                    className={`absolute inset-0 -z-10 rounded-full ${m === "day" ? "bg-sun" : "bg-signal"}`}
                    transition={{ type: "spring", bounce: 0.25, duration: 0.55 }}
                  />
                )}
                {m === "day" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                {m === "day" ? "Day: solar" : "Night: security"}
              </button>
            ))}
          </div>

          <div className="relative mt-7 min-h-[12.5rem] sm:min-h-[17rem] lg:min-h-[22rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-display h-hero font-extrabold text-balance">{c.title}</h1>
                <p lang="ur" className={`urdu mt-3 text-right text-xl sm:text-left ${night ? "text-signal" : "text-sun-deep"}`}>{c.ur}</p>
                <p className={`measure mt-5 text-lg max-sm:hidden ${night ? "text-white/85" : "text-muted"}`}>{c.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-sun px-6 py-3.5 font-semibold text-navy shadow-[0_10px_24px_-10px_rgba(247,169,40,.9)] transition hover:-translate-y-0.5">
              Book a free site survey
            </Link>
            <Link
              href={c.cta.href}
              className={`rounded-full border px-6 py-3.5 font-semibold backdrop-blur transition hover:-translate-y-0.5 ${night ? "border-white/30 bg-white/10 text-white" : "border-line bg-white/85 text-fg"}`}
            >
              {c.cta.label}
            </Link>
          </div>

          <p className={`mt-8 text-sm max-sm:hidden ${night ? "text-white/80" : "text-muted"}`}>
            {site.stats.solarKw.toLocaleString()} kW of solar and {site.stats.cameras.toLocaleString()} cameras installed across Jhang Bahtar, Attock, Fateh Jang, Wah Cantt and Rawalpindi since {site.founded}.{" "}
            <a href={waLink()} target="_blank" rel="noreferrer" className="font-semibold underline decoration-sun decoration-2 underline-offset-4">
              Ask us anything on WhatsApp
            </a>
          </p>
          </div>
        </div>
      </div>
    </section>
  );
}
