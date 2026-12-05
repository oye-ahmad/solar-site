"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect } from "react";
import { solarPricing as P, waLink } from "@/lib/site";
import { HouseScene } from "./three/Scene";

type Kind = "ongrid" | "hybrid" | "offgrid";
const kinds: { id: Kind; label: string; note: string }[] = [
  { id: "hybrid", label: "Hybrid", note: "Solar + battery + grid. Best for most homes now." },
  { id: "ongrid", label: "On-grid", note: "Lowest cost. No backup during loadshedding." },
  { id: "offgrid", label: "Off-grid", note: "Fully independent. For farms and remote sites." },
];

function Num({ value, prefix = "", suffix = "", decimals = 0 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const mv = useMotionValue(value);
  const text = useTransform(mv, (v) => `${prefix}${v.toLocaleString("en-PK", { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}${suffix}`);
  useEffect(() => {
    const c = animate(mv, value, { duration: 0.6, ease: [0.16, 1, 0.3, 1] });
    return c.stop;
  }, [value, mv]);
  return <motion.span>{text}</motion.span>;
}

export function useSolarEstimate(bill: number, kind: Kind) {
  return useMemo(() => {
    const units = bill / P.tariffPerUnit;
    const kwRaw = units / 30 / P.unitsPerKwPerDay;
    const kw = Math.max(3, Math.ceil(kwRaw));
    const panels = Math.ceil((kw * 1000) / P.panelWatts);
    const battery = kind === "ongrid" ? 0 : kind === "hybrid" ? P.batteryCost : P.batteryCost * 2;
    const cost = kw * P.costPerKw[kind] + battery;
    const genUnits = kw * P.unitsPerKwPerDay * 30;
    const selfUse = kind === "ongrid" ? 0.7 : 0.92;
    const monthly = Math.min(units, genUnits) * P.tariffPerUnit * selfUse;
    const payback = cost / (monthly * 12);
    return { units, kw, panels, cost, monthly, payback, roof: panels * P.panelAreaSqft };
  }, [bill, kind]);
}

export function SolarCalculator({ compact = false }: { compact?: boolean }) {
  const [bill, setBill] = useState(35000);
  const [kind, setKind] = useState<Kind>("hybrid");
  const e = useSolarEstimate(bill, kind);
  const min = 8000, max = 250000;
  const fill = ((bill - min) / (max - min)) * 100;

  const msg = `Assalam o Alaikum. My monthly bill is about Rs ${bill.toLocaleString()}. Your calculator suggests a ${e.kw} kW ${kind} system. Can you send me a quote?`;

  return (
    <div className={`grid overflow-hidden rounded-[2rem] border border-white/10 bg-dusk ${compact ? "" : "lg:grid-cols-[1fr_1.1fr]"}`}>
      <div className="p-6 sm:p-10">
        <label htmlFor="bill" className="font-display t-3 block">What is your average monthly electricity bill?</label>
        <div className="mt-6 flex items-baseline gap-2">
          <span className="text-slate">Rs</span>
          <span className="font-display text-5xl font-bold tabular-nums sm:text-6xl">{bill.toLocaleString()}</span>
        </div>
        <input
          id="bill"
          type="range"
          min={min}
          max={max}
          step={1000}
          value={bill}
          onChange={(ev) => setBill(Number(ev.target.value))}
          className="range mt-6 w-full"
          style={{ ["--fill" as string]: `${fill}%` }}
        />
        <div className="mt-2 flex justify-between text-xs text-slate">
          <span>Rs 8,000</span>
          <span>Rs 250,000</span>
        </div>

        <fieldset className="mt-8">
          <legend className="text-sm text-slate">System type</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {kinds.map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKind(k.id)}
                aria-pressed={kind === k.id}
                className={`rounded-2xl border px-3 py-3 text-sm font-semibold transition ${
                  kind === k.id ? "border-sun bg-sun/10 text-sun" : "border-white/10 text-chalk/80 hover:border-white/30"
                }`}
              >
                {k.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate">{kinds.find((k) => k.id === kind)?.note}</p>
        </fieldset>

        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8">
          <div>
            <dt className="text-sm text-slate">Recommended size</dt>
            <dd className="font-display mt-1 text-3xl font-bold text-sun"><Num value={e.kw} suffix=" kW" /></dd>
          </div>
          <div>
            <dt className="text-sm text-slate">You could save</dt>
            <dd className="font-display mt-1 text-3xl font-bold"><Num value={Math.round(e.monthly / 100) * 100} prefix="Rs " /><span className="text-base font-normal text-slate"> /month</span></dd>
          </div>
          <div>
            <dt className="text-sm text-slate">Panels ({P.panelWatts} W)</dt>
            <dd className="font-display mt-1 text-2xl font-semibold"><Num value={e.panels} /></dd>
          </div>
          <div>
            <dt className="text-sm text-slate">Pays for itself in</dt>
            <dd className="font-display mt-1 text-2xl font-semibold"><Num value={e.payback} decimals={1} suffix=" years" /></dd>
          </div>
          {!compact && (
            <>
              <div>
                <dt className="text-sm text-slate">Estimated cost</dt>
                <dd className="font-display mt-1 text-2xl font-semibold"><Num value={Math.round(e.cost / 10000) * 10000} prefix="Rs " /></dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Roof space needed</dt>
                <dd className="font-display mt-1 text-2xl font-semibold"><Num value={e.roof} suffix=" sq ft" /></dd>
              </div>
            </>
          )}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href={waLink(msg)} target="_blank" rel="noreferrer" className="rounded-full bg-sun px-6 py-3.5 font-semibold text-ink transition hover:bg-[#ffc24f]">
            Send this estimate on WhatsApp
          </a>
          {compact && (
            <Link href="/solar#calculator" className="rounded-full border border-white/20 px-6 py-3.5 font-semibold hover:border-white/40">
              Open the full calculator
            </Link>
          )}
        </div>
        <p className="mt-4 text-xs text-slate">A rough estimate based on Rs {P.tariffPerUnit}/unit and typical Punjab sunshine. Your exact quote comes after a free site survey.</p>
      </div>

      {!compact && (
        <div className="relative min-h-[380px] bg-[linear-gradient(180deg,#2e5d8f_0%,#6b8fb5_55%,#f2b463_100%)]">
          <HouseScene night={0} panels={e.panels} spin={false} parallax />
          <div className="pointer-events-none absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-2 text-sm backdrop-blur">
            {e.panels} panels on your roof{e.panels > 35 ? " (showing 35)" : ""}
          </div>
        </div>
      )}
    </div>
  );
}
