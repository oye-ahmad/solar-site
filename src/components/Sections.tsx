import Image from "next/image";
import Link from "next/link";
import { brands, faqs, projects, testimonials } from "@/lib/data";
import { ProjectCard } from "./ProjectCard";
import { img, site, waLink } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Faq } from "./Faq";
import { Parallax, ParallaxBg, WordsReveal } from "./Motion";

export function SectionHead({ title, body, align = "left" }: { title: string; body?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 className="font-display t-1 font-bold text-balance text-fg"><WordsReveal text={title} /></h2>
      {body && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-lg text-muted ${align === "center" ? "mx-auto" : ""} measure`}>{body}</p>
        </Reveal>
      )}
    </div>
  );
}

export function PageHero({ title, body, photo, accent = "sun", ur }: { title: string; body: string; photo: string; accent?: "sun" | "signal"; ur?: string }) {
  return (
    <section className="grain relative isolate flex min-h-[64svh] items-end overflow-hidden pb-14 pt-36 text-white sm:min-h-[72svh] sm:pb-16">
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <ParallaxBg amount={14}>
          <Image src={img(photo, 2000)} alt="" fill priority className="object-cover" sizes="100vw" />
        </ParallaxBg>
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(18,36,58,.35)_0%,rgba(18,36,58,.6)_55%,rgba(18,36,58,.88)_100%)]" />
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className={`mb-6 h-1.5 w-16 rounded-full ${accent === "sun" ? "bg-sun" : "bg-signal"}`} />
        <h1 className="font-display h-hero max-w-4xl font-extrabold text-balance"><WordsReveal text={title} /></h1>
        {ur && <p lang="ur" className={`urdu mt-3 text-xl ${accent === "sun" ? "text-sun" : "text-signal"}`}>{ur}</p>}
        <Reveal delay={0.2}><p className="measure mt-5 text-lg text-white/90 sm:text-xl">{body}</p></Reveal>
      </div>
    </section>
  );
}

export function FeaturedProjects() {
  const pick = [projects[0], projects[1], projects[2], projects[3]];
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHead title="Recent work near you" body="Schools, rooftops, gates and offices across Jhang Bahtar, Attock, Fateh Jang, Wah Cantt and Rawalpindi." />
        <Link href="/projects" className="rounded-full border border-line bg-white px-5 py-3 font-semibold text-fg shadow-sm transition hover:-translate-y-0.5">All projects</Link>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {pick.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className={i % 2 ? "lg:mt-10" : ""}>
            <Parallax speed={i % 2 ? -0.08 : 0.04} className="h-full">
              <ProjectCard p={p} tall />
            </Parallax>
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
    <section aria-label="Brands we install" className="overflow-hidden border-y border-line bg-white py-8">
      <div className="marquee flex w-max gap-14 whitespace-nowrap">
        {row.map((b, i) => (
          <span key={i} className="font-display text-2xl font-semibold text-muted/70">{b}</span>
        ))}
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="bg-warm py-24 text-navy sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 className="font-display t-1 max-w-3xl font-bold text-balance"><WordsReveal text="What families and business owners tell us afterwards" /></h2>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <Parallax speed={i === 1 ? -0.1 : 0} className="h-full">
              <figure className={`card-lift flex h-full flex-col justify-between rounded-[1.75rem] p-8 ${i === 1 ? "bg-navy text-white" : "bg-white"}`}>
                <blockquote className="font-display text-xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className={`grid h-11 w-11 place-items-center rounded-full font-bold ${i === 1 ? "bg-signal text-navy" : "bg-sun text-navy"}`}>{t.name[0]}</span>
                  <span>
                    <span className="block font-semibold">{t.name}</span>
                    <span className={`text-sm ${i === 1 ? "text-white/80" : "text-muted"}`}>{t.service}, {t.place}</span>
                  </span>
                </figcaption>
              </figure>
              </Parallax>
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
        <h2 className="font-display t-1 font-bold"><WordsReveal text="Questions we hear every week" /></h2>
        <p className="measure mt-5 text-lg text-muted">
          Still unsure? Send us a photo of your bill and your roof on WhatsApp and we will reply with a rough plan.
        </p>
        <a href={waLink()} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-navy shadow-[0_10px_24px_-10px_rgba(37,211,102,.9)] transition hover:-translate-y-0.5">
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
      <div className="grain relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-sun px-6 py-16 text-navy sm:px-14 sm:py-20">
        <Parallax speed={0.25} className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem]">
        <svg className="absolute inset-0 h-[28rem] w-[28rem] animate-[spin_60s_linear_infinite] opacity-20 motion-reduce:animate-none" viewBox="0 0 100 100" aria-hidden>
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1="50" y1="50" x2={50 + Math.cos((i * 15 * Math.PI) / 180) * 50} y2={50 + Math.sin((i * 15 * Math.PI) / 180) * 50} stroke="#12243a" strokeWidth="0.6" />
          ))}
          <circle cx="50" cy="50" r="18" fill="#12243a" />
        </svg>
        </Parallax>
        <div className="relative max-w-2xl">
          <h2 className="font-display t-1 font-extrabold text-balance"><WordsReveal text="Book a free survey. We will come to you." /></h2>
          <p lang="ur" className="urdu mt-2 text-xl">مفت سروے کے لیے ابھی رابطہ کریں</p>
          <p className="mt-4 text-lg text-navy/85">
            An engineer visits, checks your roof, your load and your boundary, and gives you a written plan and price. No charge, no pressure.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/contact" className="rounded-full bg-navy px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5">Book my survey</Link>
            <a href={site.phoneHref} className="rounded-full border-2 border-navy/30 px-6 py-3.5 font-semibold transition hover:border-navy">Call {site.phone}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
