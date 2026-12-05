"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { projects } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";

const filters = ["All", "Solar", "CCTV", "Networking"] as const;

export function ProjectGrid() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => f === "All" || p.kind === f);
  return (
    <>
      <div role="tablist" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1 shadow-sm">
        {filters.map((x) => (
          <button key={x} role="tab" aria-selected={f === x} onClick={() => setF(x)} className={`relative rounded-full px-5 py-2.5 text-sm font-semibold ${f === x ? "text-white" : "text-fg/80 hover:text-fg"}`}>
            {f === x && <motion.span layoutId="proj-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
            <span className="relative">{x}</span>
          </button>
        ))}
      </div>
      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.div key={p.title} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35 }}>
              <ProjectCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
