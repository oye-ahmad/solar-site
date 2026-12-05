"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { HouseScene } from "./three/Scene";
import { site, waLink } from "@/lib/site";

const copy = {
  day: {
    title: "Your roof can pay the electricity bill.",
    body: "Solar systems sized for how your family actually uses power, with batteries that carry you through loadshedding and the evening.",
    cta: { href: "/solar", label: "See solar systems" },
  },
  night: {
    title: "And keep watch after the sun goes down.",
    body: "Colour night-vision cameras, solid Wi‑Fi and alarms, all on your phone and all powered through the night by the same system.",
    cta: { href: "/security", label: "See CCTV & networking" },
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

  return (
    <section className="grain relative isolate min-h-[100svh] overflow-hidden">
      {/* sky */}
      <div className="absolute inset-0 -z-20 bg-[linear-gradient(180deg,#2e5d8f_0%,#6b8fb5_45%,#f2b463_100%)]" />
      <div
        className={`absolute inset-0 -z-20 bg-[radial-gradient(120%_80%_at_70%_100%,#22385a_0%,#0f1b2d_60%)] transition-opacity duration-[1600ms] ${
          night ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* readability scrim on the text side */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,27,45,.88)_0%,rgba(15,27,45,.55)_38%,rgba(15,27,45,0)_65%)] max-lg:bg-[linear-gradient(180deg,rgba(15,27,45,.85)_0%,rgba(15,27,45,.35)_55%,rgba(15,27,45,.1)_100%)]" />

      <div className="absolute inset-0 -z-10 max-lg:top-[52%] lg:left-[34%] [mask-image:linear-gradient(90deg,transparent_0%,#000_18%)] max-lg:[mask-image:linear-gradient(180deg,transparent_0%,#000_18%)]">
        <HouseScene night={night ? 1 : 0} panels={15} />
      </div>

      <div className="pointer-events-none mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-start px-5 pt-28 sm:px-8 lg:justify-center lg:pt-24">
        <div className="pointer-events-auto max-w-xl">
          <div
            role="tablist"
            aria-label="Show the house by day or by night"
            className="relative inline-flex rounded-full border border-white/15 bg-ink/50 p-1 backdrop-blur-md"
          >
            {(["day", "night"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => pick(m)}
                className={`relative z-10 flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  mode === m ? "text-ink" : "text-chalk/80 hover:text-chalk"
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

          <div className="relative mt-7 min-h-[12.5rem] sm:min-h-[15rem] lg:min-h-[19rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1 className="font-display h-hero font-extrabold text-balance">{c.title}</h1>
                <p className="measure mt-5 text-lg text-chalk/80 max-sm:hidden">{c.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-[#ffc24f]">
              Book a free site survey
            </Link>
            <Link
              href={c.cta.href}
              className="rounded-full border border-white/20 bg-ink/40 px-6 py-3.5 font-semibold backdrop-blur transition hover:border-white/40"
            >
              {c.cta.label}
            </Link>
          </div>

          <p className="mt-8 text-sm text-chalk/70 max-sm:hidden">
            {site.stats.solarKw.toLocaleString()} kW of solar and {site.stats.cameras.toLocaleString()} cameras installed across Punjab and Islamabad since {site.founded}.{" "}
            <a href={waLink()} target="_blank" rel="noreferrer" className="underline decoration-sun underline-offset-4 hover:text-chalk">
              Ask us anything on WhatsApp
            </a>
          </p>
        </div>
      </div>

    </section>
  );
}
