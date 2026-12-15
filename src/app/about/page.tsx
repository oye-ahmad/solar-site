import Image from "next/image";
import type { Metadata } from "next";
import { CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/lib/data";
import { img, site } from "@/lib/site";

export const metadata: Metadata = { title: "About us", description: `The team behind ${site.fullName}.` };

const values = [
  { t: "Our own installers", d: "No sub-contractors. The people on your roof are trained, insured and on our payroll." },
  { t: "One fixed price", d: "The quote you sign is the price you pay. Any change is agreed in writing first." },
  { t: "Done neatly", d: "Cables in trays and conduits, labelled breakers, and a clean site when we leave." },
  { t: "We stay after handover", d: "Monitoring, check-ups and fast WhatsApp support for as long as the system runs." },
];

const team = [
  { n: site.founder, r: site.founderRole },
  { n: "Team Member", r: "Head of solar installations" },
  { n: "Team Member", r: "Security & networking lead" },
  { n: "Team Member", r: "Customer care" },
];

export default function AboutPage() {
  const years = new Date().getFullYear() - site.founded;
  return (
    <>
      <PageHero photo={photos.solarTeam} title={`Engineers from ${site.city}, fixing power and peace of mind.`} ur="بھروسے کا نام، معیار کی پہچان" body={`${site.founder} started the company in ${site.founded} in ${site.city}, wiring CCTV for neighbours' shops. Today our team installs solar, CCTV, electric fencing, networking and PABX across Jhang Bahtar, Attock, Fateh Jang, Wah Cantt and Rawalpindi.`} />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2">
        <div>
          <h2 className="font-display t-1 font-bold">Why we do both</h2>
          <div className="measure mt-6 space-y-5 text-lg text-muted">
            <p>Our customers kept asking the same thing: the cameras go dark during loadshedding, can you help? So we learned solar, and then we learned to do it properly.</p>
            <p>Doing both means one survey, one team and one point of contact. Your recorder sits on solar backup, your Wi‑Fi reaches the inverter, and nothing is left for someone else to finish.</p>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
            <div><dt className="text-sm text-muted">Years</dt><dd className="font-display text-4xl font-bold text-sun-deep">{years}</dd></div>
            <div><dt className="text-sm text-muted">Projects</dt><dd className="font-display text-4xl font-bold">{site.stats.projects.toLocaleString()}+</dd></div>
            <div><dt className="text-sm text-muted">Cities</dt><dd className="font-display text-4xl font-bold text-teal-deep">{site.serviceAreas.length}</dd></div>
          </dl>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem]"><Image src={img(photos.electrician, 800)} alt="" fill sizes="25vw" className="object-cover" /></div>
          <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-[1.75rem]"><Image src={img(photos.solarInstall, 800)} alt="" fill sizes="25vw" className="object-cover" /></div>
        </div>
      </section>

      <section className="border-y border-line bg-tint py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead title="How we work" />
          <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.t} delay={i * 0.08}>
                <div className="h-1 w-10 rounded-full bg-sun" />
                <h3 className="font-display t-3 mt-5 font-semibold">{v.t}</h3>
                <p className="mt-2 text-muted">{v.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead title="The people you'll meet" body={`Led by ${site.founder}, our ${site.founderRole}. Team photos coming soon.`} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <div key={i} className="card-lift rounded-[1.75rem] border border-line bg-surface p-6">
              <div className={`grid aspect-square place-items-center rounded-2xl ${i % 2 ? "bg-signal/15 text-teal-deep" : "bg-sun/15 text-sun-deep"}`}>
                <span className="font-display text-5xl font-bold">{m.n.split(" ").map((w) => w[0]).join("")}</span>
              </div>
              <p className="font-display mt-5 text-lg font-semibold text-fg">{m.n}</p>
              <p className="text-sm text-muted">{m.r}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          {["AEDB certified installer (licence no.)", "PEC registered engineers", "Authorised dealer badges"].map((c) => (
            <span key={c} className="rounded-full border border-dashed border-fg/25 px-4 py-2 text-sm text-muted">{c}</span>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
