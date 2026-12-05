import Image from "next/image";
import type { Metadata } from "next";
import { Camera, Cable, DoorOpen, Siren, Wifi, Wrench, Check } from "lucide-react";
import { CoveragePlanner } from "@/components/CoveragePlanner";
import { PhoneLive } from "@/components/PhoneLive";
import { BrandStrip, CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/lib/data";
import { img, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "CCTV & networking", description: "CCTV cameras, Wi‑Fi, fibre and access control for homes, shops and offices." };

const services = [
  { icon: Camera, t: "CCTV cameras", d: "4 MP and 8 MP IP cameras with colour night vision, two-way audio and person detection." },
  { icon: Wifi, t: "Wi‑Fi for every room", d: "Mesh and ceiling access points so the signal reaches the top floor, the lawn and the garage." },
  { icon: Cable, t: "Fibre and cabling", d: "Structured Cat6 and fibre runs, neat racks and labelled patch panels for offices and shops." },
  { icon: DoorOpen, t: "Access control", d: "Video door phones, fingerprint and card locks, and gate automation." },
  { icon: Siren, t: "Alarms", d: "Door, window and motion sensors with sirens and phone alerts when you are away." },
  { icon: Wrench, t: "Maintenance plans", d: "Yearly checks, lens cleaning, hard-drive health and quick repairs for businesses." },
];

const packs = [
  { name: "Home", cams: 4, items: ["4 × 4 MP colour night-vision cameras", "4‑channel NVR with 1 TB", "Phone app set-up", "Cabling up to 120 ft"], from: 85000 },
  { name: "Home Plus", cams: 8, items: ["8 × 4 MP cameras, 2 with audio", "8‑channel NVR with 2 TB", "Mesh Wi‑Fi for 2 floors", "UPS for the recorder"], from: 165000, featured: true },
  { name: "Business", cams: 16, items: ["16 cameras incl. 1 PTZ", "16‑channel NVR with 4 TB", "Monitoring screen", "Rack and managed switch"], from: 340000 },
];

export default function SecurityPage() {
  return (
    <>
      <PageHero
        accent="signal"
        photo={photos.camPtz}
        title="See every corner of home, from anywhere."
        body="Cameras, Wi‑Fi and access control installed neatly, explained properly and backed up by a team that picks up the phone."
      />

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead title="Security and networking, under one roof" />
        <div className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.t} delay={(i % 3) * 0.08}>
              <s.icon className="h-8 w-8 text-signal" strokeWidth={1.6} />
              <h3 className="font-display h-3 mt-5 font-semibold">{s.t}</h3>
              <p className="mt-2 text-slate">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <SectionHead title="Plan your cameras" body="This is a typical 1 kanal house. Add or remove cameras and watch the blind spots disappear. We do the same on your real plot during the survey." />
        <div className="mt-12"><CoveragePlanner /></div>
      </section>

      <section className="relative overflow-hidden border-y border-white/8 bg-dusk/60 py-24 sm:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <h2 className="font-display h-1 font-bold text-balance">Your gate, your shop, your parents' home. On your phone.</h2>
            <p className="measure mt-5 text-lg text-slate">
              Live view and playback from Lahore, Dubai or London. Get an alert when someone is at the gate, talk through the camera, and save clips to share with the police if you ever need to.
            </p>
            <ul className="mt-8 space-y-3">
              {["Works on mobile data and Wi‑Fi", "Up to 30 days of recording", "Keeps recording through loadshedding with UPS or solar"].map((x) => (
                <li key={x} className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-signal/15 text-signal"><Check className="h-4 w-4" /></span>{x}</li>
              ))}
            </ul>
          </div>
          <PhoneLive />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead title="Ready-made packages" body="Installed and tested, with cabling, app set-up and a one-year workmanship warranty." />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {packs.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div className={`flex h-full flex-col rounded-[1.75rem] p-8 ${p.featured ? "bg-signal text-ink" : "border border-white/10 bg-dusk"}`}>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-3xl font-bold">{p.name}</h3>
                  <span className={`text-sm ${p.featured ? "text-ink/70" : "text-slate"}`}>{p.cams} cameras</span>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {p.items.map((x) => (
                    <li key={x} className="flex gap-2.5"><Check className={`mt-0.5 h-5 w-5 shrink-0 ${p.featured ? "" : "text-signal"}`} />{x}</li>
                  ))}
                </ul>
                <p className="font-display mt-auto pt-8 text-2xl font-bold">from Rs {p.from.toLocaleString()}</p>
                <a href={waLink(`Assalam o Alaikum. I'm interested in the ${p.name} CCTV package.`)} target="_blank" rel="noreferrer" className={`mt-5 rounded-full px-5 py-3 text-center font-semibold ${p.featured ? "bg-ink text-chalk" : "bg-white/8 hover:bg-white/12"}`}>
                  Ask about {p.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-24 sm:px-8 md:grid-cols-3">
        {[photos.rack, photos.fiber, photos.camDome].map((p, i) => (
          <div key={p} className={`relative overflow-hidden rounded-[1.75rem] ${i === 1 ? "aspect-[3/4] md:-mt-10" : "aspect-[3/4]"}`}>
            <Image src={img(p, 900)} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
          </div>
        ))}
      </section>

      <BrandStrip which="security" />
      <div className="pt-24"><CtaBand /></div>
    </>
  );
}
