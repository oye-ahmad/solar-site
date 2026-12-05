import Image from "next/image";
import Link from "next/link";
import { brands, faqs, projects, testimonials } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { img, site, waLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Faq } from "./Faq";

export function SectionHead({ title, body, align = "left" }: { title: string; body?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="font-display h-1 font-bold text-balance">{title}</h2>
      {body && <p className={`mt-5 text-lg text-slate ${align === "center" ? "mx-auto" : ""} measure`}>{body}</p>}
    </div>
  );
}

export function PageHero({ title, body, photo, accent = "sun" }: { title: string; body: string; photo: string; accent?: "sun" | "signal" }) {
  return (
    <section className="grain relative isolate flex min-h-[72svh] items-end overflow-hidden pb-16 pt-36">
      <Image src={img(photo, 2000)} alt="" fill priority className="-z-20 object-cover" sizes="100vw" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(15,27,45,.55)_0%,rgba(15,27,45,.7)_50%,#0f1b2d_100%)]" />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className={`mb-6 h-1.5 w-16 rounded-full ${accent === "sun" ? "bg-sun" : "bg-signal"}`} />
        <h1 className="font-display h-hero max-w-4xl font-extrabold text-balance">{title}</h1>
        <p className="measure mt-6 text-lg text-chalk/80 sm:text-xl">{body}</p>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const pick = [projects[0], projects[1], projects[2], projects[3]];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead title="Recent work around Punjab" body="Rooftops, gates, factories and offices. A few of the jobs we finished this year." />
        <Link href="/projects" className="rounded-full border border-white/20 px-5 py-3 font-semibold hover:border-white/40">All projects</Link>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {pick.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className={i % 2 ? "lg:mt-12" : ""}>
            <ProjectCard p={p} tall />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function BrandStrip({ which = "both" }: { which?: "solar" | "security" | "both" }) {
  const list = which === "both" ? [...brands.solar, ...brands.security] : brands[which];
  const row = [...list, ...list];
  return (
    <section aria-label="Brands we install" className="overflow-hidden border-y border-white/8 py-8">
      <div className="marquee flex w-max gap-14 whitespace-nowrap">
        {row.map((b, i) => (
          <span key={i} className="font-display text-2xl font-semibold text-chalk/35">{b}</span>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-paper py-24 text-ink sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-display h-1 max-w-3xl font-bold text-balance">What families and business owners tell us afterwards</h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className={`flex h-full flex-col justify-between rounded-[1.75rem] p-8 ${i === 1 ? "bg-ink text-chalk" : "bg-white"}`}>
                <blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-full font-bold ${i === 1 ? "bg-signal text-ink" : "bg-sun text-ink"}`}>{t.name[0]}</span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className={`text-sm ${i === 1 ? "text-slate" : "text-ink/60"}`}>{t.service}, {t.place}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <h2 className="font-display h-1 font-bold">Questions we hear every week</h2>
        <p className="measure mt-5 text-lg text-slate">
          Still unsure? Send us a photo of your bill and your roof on WhatsApp and we will reply with a rough plan.
        </p>
        <a href={waLink()} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-ink">
          Message us on WhatsApp
        </a>
      </div>
      <Faq items={faqs} />
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="px-5 pb-24 sm:px-8">
      <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-sun px-6 py-16 text-ink sm:px-14 sm:py-20">
        <svg className="absolute -right-24 -top-24 h-[28rem] w-[28rem] opacity-25" viewBox="0 0 100 100" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1="50" y1="50" x2={50 + Math.cos((i * 15 * Math.PI) / 180) * 50} y2={50 + Math.sin((i * 15 * Math.PI) / 180) * 50} stroke="#0f1b2d" strokeWidth="0.6" />
          ))}
          <circle cx="50" cy="50" r="18" fill="#0f1b2d" />
        </svg>
        <div className="relative max-w-2xl">
          <h2 className="font-display h-1 font-extrabold text-balance">Book a free survey. We will come to you.</h2>
          <p className="mt-5 text-lg text-ink/75">
            An engineer visits, checks your roof, your load and your boundary, and gives you a written plan and price. No charge, no pressure.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-ink px-6 py-3.5 font-semibold text-chalk hover:bg-dusk">Book my survey</Link>
            <a href={site.phoneHref} className="rounded-full border border-ink/25 px-6 py-3.5 font-semibold hover:border-ink">Call {site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
