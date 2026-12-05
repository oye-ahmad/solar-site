import Image from "next/image";
import type { Project } from "@/lib/data";
import { img } from "@/lib/site";

export function ProjectCard({ p, tall = false }: { p: Project; tall?: boolean }) {
  const tone = p.kind === "Solar" ? "bg-sun text-ink" : p.kind === "CCTV" ? "bg-signal text-ink" : "bg-chalk text-ink";
  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] bg-dusk">
      <div className={`relative ${tall ? "aspect-[4/5]" : "aspect-[4/3]"} overflow-hidden`}>
        <Image src={img(p.photo, 900)} alt={p.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgba(15,27,45,.92)_100%)]" />
        <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold ${tone}`}>{p.kind}</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-xl font-semibold">{p.title}</h3>
        <p className="mt-1 text-sm text-chalk/70">{p.place}, {p.year}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.spec.split(" · ").map((s) => (
            <li key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-chalk/85 backdrop-blur">{s}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

