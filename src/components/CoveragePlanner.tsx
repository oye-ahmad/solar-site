"use client";
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { waLink } from "@/lib/site";

type Cam = { id: string; label: string; x: number; y: number; angle: number; fov: number; range: number };

// A typical 1 kanal plot, seen from above. Units are SVG pixels.
const PLOT = { x: 20, y: 20, w: 560, h: 380 };
const HOUSE = { x: 160, y: 90, w: 280, h: 190 };
const GATE = { x1: 380, x2: 470, y: 400 };

const CAMS: Cam[] = [
  { id: "gate", label: "Main gate", x: 470, y: 392, angle: -125, fov: 80, range: 230 },
  { id: "drive", label: "Driveway", x: 440, y: 280, angle: 55, fov: 95, range: 190 },
  { id: "lawn", label: "Front lawn", x: 160, y: 280, angle: 125, fov: 95, range: 210 },
  { id: "back", label: "Back lane", x: 160, y: 90, angle: -135, fov: 95, range: 190 },
  { id: "kitchen", label: "Kitchen side", x: 440, y: 90, angle: -45, fov: 95, range: 190 },
  { id: "left", label: "Left passage", x: 160, y: 185, angle: 180, fov: 100, range: 150 },
  { id: "right", label: "Right passage", x: 440, y: 185, angle: 0, fov: 100, range: 150 },
  { id: "roof", label: "Rooftop", x: 300, y: 90, angle: -90, fov: 120, range: 120 },
];

const PRESETS: { name: string; ids: string[] }[] = [
  { name: "4 cameras", ids: ["gate", "drive", "lawn", "back"] },
  { name: "6 cameras", ids: ["gate", "drive", "lawn", "back", "kitchen", "left"] },
  { name: "8 cameras", ids: CAMS.map((c) => c.id) },
];

const rad = (d: number) => (d * Math.PI) / 180;
const inHouse = (x: number, y: number) => x > HOUSE.x && x < HOUSE.x + HOUSE.w && y > HOUSE.y && y < HOUSE.y + HOUSE.h;

function sees(c: Cam, px: number, py: number) {
  const dx = px - c.x, dy = py - c.y;
  const d = Math.hypot(dx, dy);
  if (d > c.range || d < 1) return false;
  let diff = (Math.atan2(dy, dx) * 180) / Math.PI - c.angle;
  diff = ((diff + 540) % 360) - 180;
  if (Math.abs(diff) > c.fov / 2) return false;
  // the house blocks the view
  for (let t = 0.08; t < 1; t += 0.06) if (inHouse(c.x + dx * t, c.y + dy * t)) return false;
  return true;
}

function wedge(c: Cam) {
  const a1 = rad(c.angle - c.fov / 2), a2 = rad(c.angle + c.fov / 2);
  const x1 = c.x + Math.cos(a1) * c.range, y1 = c.y + Math.sin(a1) * c.range;
  const x2 = c.x + Math.cos(a2) * c.range, y2 = c.y + Math.sin(a2) * c.range;
  return `M${c.x},${c.y} L${x1},${y1} A${c.range},${c.range} 0 0 1 ${x2},${y2} Z`;
}

const SAMPLES = (() => {
  const pts: [number, number][] = [];
  for (let x = PLOT.x + 10; x < PLOT.x + PLOT.w; x += 20)
    for (let y = PLOT.y + 10; y < PLOT.y + PLOT.h; y += 20) if (!inHouse(x, y)) pts.push([x, y]);
  return pts;
})();

export function CoveragePlanner() {
  const [on, setOn] = useState<string[]>(PRESETS[0].ids);
  const active = CAMS.filter((c) => on.includes(c.id));

  const { covered, blind } = useMemo(() => {
    const blind: [number, number][] = [];
    let covered = 0;
    for (const [x, y] of SAMPLES) {
      if (active.some((c) => sees(c, x, y))) covered++;
      else blind.push([x, y]);
    }
    return { covered: covered / SAMPLES.length, blind };
  }, [active]);

  const toggle = (id: string) => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const pct = Math.round(covered * 100);

  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-line bg-surface lg:grid-cols-[1.35fr_1fr]">
      <div className="relative bg-tint p-3 sm:p-6">
        <svg viewBox="0 0 600 420" className="h-auto w-full" role="img" aria-label={`Plot plan with ${active.length} cameras covering ${pct}% of the outdoor area`}>
          <defs>
            <radialGradient id="cone" r="1">
              <stop offset="0" stopColor="#3ec4cf" stopOpacity=".6" />
              <stop offset="1" stopColor="#3ec4cf" stopOpacity=".25" />
            </radialGradient>
            <clipPath id="plotClip">
              <rect x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} />
            </clipPath>
            <pattern id="grass" width="12" height="12" patternUnits="userSpaceOnUse">
              <rect width="12" height="12" fill="#dcefd9" />
              <circle cx="3" cy="3" r=".9" fill="#c4e2bf" />
            </pattern>
          </defs>
          {/* street */}
          <rect x="0" y="404" width="600" height="16" fill="#b9c4cf" />
          {/* plot + boundary wall */}
          <rect x={PLOT.x} y={PLOT.y} width={PLOT.w} height={PLOT.h} fill="url(#grass)" stroke="#4a5d73" strokeWidth="4" />
          <line x1={GATE.x1} y1={GATE.y} x2={GATE.x2} y2={GATE.y} stroke="#eaf3f8" strokeWidth="6" />
          <line x1={GATE.x1} y1={GATE.y} x2={GATE.x2} y2={GATE.y} stroke="#a85a00" strokeWidth="2.5" strokeDasharray="6 5" />
          <text x={(GATE.x1 + GATE.x2) / 2} y="417" textAnchor="middle" fill="#12243a" fontSize="11" fontWeight="600">gate</text>
          {/* driveway */}
          <rect x="370" y="280" width="110" height="120" fill="#d5dde5" />
          {/* coverage */}
          <g clipPath="url(#plotClip)">
          {active.map((c) => (
            <motion.path
              key={c.id}
              d={wedge(c)}
              fill="url(#cone)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45 }}
            />
          ))}
          </g>
          {/* house */}
          <rect x={HOUSE.x} y={HOUSE.y} width={HOUSE.w} height={HOUSE.h} rx="4" fill="#12243a" />
          <text x={HOUSE.x + HOUSE.w / 2} y={HOUSE.y + HOUSE.h / 2 + 6} textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700">House</text>
          {/* blind spots */}
          {blind.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#e5484d" opacity=".75" />
          ))}
          {/* cameras */}
          {CAMS.map((c) => {
            const isOn = on.includes(c.id);
            return (
              <g key={c.id} onClick={() => toggle(c.id)} className="cursor-pointer" role="button" aria-label={`${isOn ? "Remove" : "Add"} ${c.label} camera`}>
                <circle cx={c.x} cy={c.y} r="16" fill="transparent" />
                <circle cx={c.x} cy={c.y} r="9" fill={isOn ? "#3ec4cf" : "#ffffff"} stroke={isOn ? "#12243a" : "#4a5d73"} strokeWidth="2.5" strokeDasharray={isOn ? undefined : "3 3"} />
                {isOn && <circle cx={c.x} cy={c.y} r="3" fill="#12243a" />}
              </g>
            );
          })}
        </svg>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-signal" /> camera</span>
          <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#e5484d]" /> blind spot</span>
          <span>Tap a dot on the plan to add or remove a camera</span>
        </p>
      </div>

      <div className="flex flex-col p-6 sm:p-10">
        <p className="text-muted">Outdoor area covered</p>
        <p className="font-display mt-1 text-6xl font-extrabold tabular-nums text-teal-deep sm:text-7xl">{pct}%</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-tint">
          <motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#3ec4cf,#2f9e6e)]" animate={{ width: `${pct}%` }} transition={{ type: "spring", bounce: 0.15 }} />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const same = p.ids.length === on.length && p.ids.every((i) => on.includes(i));
            return (
              <button key={p.name} onClick={() => setOn(p.ids)} aria-pressed={same} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${same ? "border-teal-deep bg-teal-deep text-white" : "border-line text-fg hover:border-teal-deep"}`}>
                {p.name}
              </button>
            );
          })}
        </div>

        <ul className="mt-6 grid grid-cols-2 gap-2 text-sm">
          {CAMS.map((c) => (
            <li key={c.id}>
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl px-2 py-1.5 text-fg hover:bg-tint">
                <input type="checkbox" checked={on.includes(c.id)} onChange={() => toggle(c.id)} className="h-4 w-4 accent-[#0b6f7d]" />
                {c.label}
              </label>
            </li>
          ))}
        </ul>

        <a
          href={waLink(`Assalam o Alaikum. I'd like a quote for a ${active.length}-camera system covering: ${active.map((c) => c.label).join(", ")}.`)}
          target="_blank"
          rel="noreferrer"
          className="mt-auto rounded-full bg-signal px-6 py-3.5 text-center font-semibold text-navy transition hover:brightness-110 max-lg:mt-8"
        >
          Get a quote for {active.length} camera{active.length === 1 ? "" : "s"}
        </a>
      </div>
    </div>
  );
}
