import Image from "next/image";
import type { Project } from "@/lib/data";
import { img } from "@/lib/site";

export function ProjectCard({ p, tall = false }: { p: Project; tall?: boolean }) {
  const tone = p.kind === "Solar" ? "bg-sun text-navy" : p.kind === "CCTV" ? "bg-signal text-navy" : "bg-leaf text-white";
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface">
      <div className={`relative ${tall ? "aspect-[4/4]" : "aspect-[4/3]"} overflow-hidden`}>
        <Image src={img(p.photo, 900)} alt={p.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.06]" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${tone}`}>{p.kind}</span>
        {p.latest && (
          <span className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-fg shadow">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#e5484d]" /> Latest
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-semibold text-fg">{p.title}</h3>
        <p className="mt-1 text-sm text-muted">{p.place}, {p.year}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.spec.split(" · ").map((s) => (
            <li key={s} className="rounded-full bg-tint px-2.5 py-1 text-xs font-medium text-fg">{s}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}
