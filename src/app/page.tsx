import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { SolarCalculator } from "@/components/SolarCalculator";
import { BrandStrip, CtaBand, FaqSection, FeaturedProjects, SectionHead, Testimonials } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { photos, urduCards } from "@/lib/data";
import { CountUp, DrawLine, ParallaxBg, WordsReveal } from "@/components/Motion";
import { WorkVideos } from "@/components/WorkVideos";
import { site } from "@/lib/site";
import { img } from "@/lib/site";

const trades = [
  {
    href: "/solar",
    title: "Solar power",
    photo: photos.solarRoofer,
    accent: "bg-sun",
    items: ["Hybrid systems with lithium batteries", "On-grid and net billing paperwork", "Off-grid for farms and tubewells", "Cleaning, repairs and upgrades"],
  },
  {
    href: "/security",
    title: "CCTV, fencing & IT",
    photo: photos.camSky,
    accent: "bg-signal",
    items: ["Colour night-vision IP cameras", "Electric fencing for homes and farms", "Networking and IT products", "PABX, intercom and automation"],
  },
];

const steps = [
  { t: "Free site survey", d: "An engineer visits, checks your roof, wiring, load and the corners that need watching." },
  { t: "Design and fixed quote", d: "You get a written plan with equipment, layout and one price. No surprises later." },
  { t: "Installation in 1–2 days", d: "Our own trained team installs, tests everything and shows you the app." },
  { t: "After-care", d: "Remote monitoring, a free check-up in the first year and quick help on WhatsApp." },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead
          title="Two trades, one team on your roof"
          body="Most homes need both: power that doesn't depend on the grid, and eyes on the gate. We plan them together so your cameras keep recording through every outage."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {trades.map((t, i) => (
            <Reveal key={t.href} delay={i * 0.1}>
              <Link href={t.href} className="card-lift group relative block overflow-hidden rounded-[2rem] text-white">
                <div className="relative aspect-[5/4] overflow-hidden sm:aspect-[16/11]">
                  <ParallaxBg amount={16}>
                    <Image src={img(t.photo, 1400)} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-[1200ms] group-hover:scale-[1.05]" />
                  </ParallaxBg>
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,36,58,.05)_15%,rgba(18,36,58,.92)_100%)]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                  <div className={`mb-5 h-1.5 w-14 rounded-full ${t.accent}`} />
                  <h3 className="font-display t-2 font-bold">{t.title}</h3>
                  <ul className="mt-5 grid gap-2 text-white/90 sm:grid-cols-2">
                    {t.items.map((x) => (
                      <li key={x} className="flex gap-2"><span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${t.accent}`} />{x}</li>
                    ))}
                  </ul>
                  <span className="mt-7 inline-flex items-center gap-2 font-semibold">
                    Explore {t.title.toLowerCase()}
                    <span className="inline-block transition-transform group-hover:translate-x-1">›</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-mint py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display t-1 max-w-2xl font-bold text-fg"><WordsReveal text="Why families in Jhang Bahtar choose us" /></h2>
            <p lang="ur" className="urdu text-2xl text-teal-deep">آپ کا اعتماد، ہماری ذمہ داری</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {urduCards.map((c, i) => (
              <Reveal key={c.en} delay={i * 0.08}>
                <div className="card-lift flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7">
                  <p lang="ur" className={`urdu text-right text-2xl font-bold ${i % 2 ? "text-teal-deep" : "text-sun-deep"}`}>{c.ur}</p>
                  <div className={`my-5 h-1 w-10 rounded-full ${i % 2 ? "bg-signal" : "bg-sun"}`} />
                  <h3 className="font-display text-xl font-semibold text-fg">{c.en}</h3>
                  <p className="mt-2 text-muted">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 border-t border-line pt-12 lg:grid-cols-4">
            {[
              { n: site.stats.projects, s: "+", l: "projects completed" },
              { n: site.stats.solarKw, s: " kW", l: "of solar installed" },
              { n: site.stats.cameras, s: "+", l: "cameras watching homes" },
              { n: new Date().getFullYear() - site.founded, s: " years", l: "serving the area" },
            ].map((x) => (
              <div key={x.l}>
                <p className="font-display text-3xl font-extrabold text-fg sm:text-5xl"><CountUp to={x.n} suffix={x.s} /></p>
                <p className="mt-1 text-muted">{x.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-28">
            <SectionHead
              title="How much would solar save you?"
              body="Move the slider to your usual monthly bill. We'll size a system and show what it could save, using current tariffs and local sunshine."
            />
          </div>
          <SolarCalculator compact />
        </div>
      </section>

      <section className="bg-tint py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead title="From first call to first sunny day" />
          <div role="list" className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <DrawLine className="absolute left-0 right-0 top-6 hidden h-px bg-[linear-gradient(90deg,#ffb020,#35d0e0)] md:block" />
            {steps.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.12}>
                <div role="listitem" className="relative">
                  <span className="relative grid h-12 w-12 place-items-center rounded-full bg-navy font-display text-lg font-bold text-sun shadow-lg">{i + 1}</span>
                  <h3 className="font-display t-3 mt-6 font-semibold text-fg">{s.t}</h3>
                  <p className="mt-2 text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WorkVideos />
      <FeaturedProjects />
      <BrandStrip />
      <Testimonials />
      <FaqSection />
      <CtaBand />
    </>
  );
}
