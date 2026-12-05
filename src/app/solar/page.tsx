import Image from "next/image";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { SolarCalculator } from "@/components/SolarCalculator";
import { BrandStrip, CtaBand, PageHero, SectionHead } from "@/components/Sections";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";
import { ParallaxImage, WordsReveal } from "@/components/Motion";
import { faqs, photos } from "@/lib/data";
import { img, solarPricing as P, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Solar systems", description: "Hybrid, on-grid and off-grid solar systems with batteries, installed and maintained." };

const systems = [
  {
    name: "Hybrid",
    who: "Most homes and offices",
    body: "Panels, a hybrid inverter and a lithium battery working with the grid. You run on sunshine by day, the battery covers evenings and loadshedding, and the grid tops up only when needed. Under net billing this is now where the real savings are.",
    points: ["Backup during loadshedding", "Uses your own solar first", "Battery can be added later"],
    photo: photos.inverters,
  },
  {
    name: "On-grid",
    who: "Daytime businesses on a budget",
    body: "The lowest cost per kW. Ideal when most of your load runs during daylight, like shops, schools and factories. We handle the net billing application with your DISCO.",
    points: ["Lowest upfront price", "Net billing paperwork included", "Fastest payback for daytime loads"],
    photo: photos.solarAerial,
  },
  {
    name: "Off-grid",
    who: "Farms, tubewells, remote sites",
    body: "Completely independent of WAPDA. Sized with a larger battery bank so you have power around the clock, wherever you are.",
    points: ["No grid connection needed", "Solar tubewell pumps", "Generator integration"],
    photo: photos.solarField,
  },
];

const packages = [
  { kw: 5, fits: "Fans, lights, fridge, TV and one 1.5‑ton inverter AC" },
  { kw: 10, fits: "A family home with two ACs running through summer days" },
  { kw: 15, fits: "Large homes with three to four ACs and a water pump" },
  { kw: 20, fits: "Bungalows, clinics and small offices" },
];

const included = [
  "Tier‑1 mono PERC or N‑type panels",
  "Hybrid or on-grid inverter with Wi‑Fi monitoring",
  "Raised, galvanised steel structure",
  "DC and AC breakers, surge protection",
  "Copper earthing and proper cable trays",
  "Net billing application with your DISCO",
  "Mobile app set-up and a handover walkthrough",
  "Free check-up and cleaning in the first year",
];

export default function SolarPage() {
  return (
    <>
      <PageHero
        photo={photos.solarSunset}
        title="Solar that keeps the fans on and the bill down."
        ur="سولر سسٹم، کم بل اور بلا تعطل بجلی"
        body="We design every system around your load, your roof and your budget, then install it in a day or two with our own team."
      />

      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHead title="Three kinds of system. We'll tell you which one fits." />
        <div className="mt-16 space-y-20">
          {systems.map((s, i) => (
            <Reveal key={s.name}>
              <div className={`grid items-center gap-10 lg:grid-cols-2 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <ParallaxImage src={img(s.photo, 1200)} alt={`${s.name} solar system`} sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/3] rounded-[2rem] shadow-xl" />
                <div>
                  <p className="font-semibold text-sun-deep">{s.who}</p>
                  <h3 className="font-display t-1 mt-2 font-bold text-fg">{s.name}</h3>
                  <p className="measure mt-5 text-lg text-muted">{s.body}</p>
                  <ul className="mt-7 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-sun/15 text-sun-deep"><Check className="h-4 w-4" /></span>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 mx-auto max-w-7xl px-5 pb-24 sm:px-8 sm:pb-32">
        <SectionHead title="Size your system" body="Slide to your monthly bill and watch the panels land on the roof. Pick hybrid, on-grid or off-grid to compare." />
        <div className="mt-12"><SolarCalculator /></div>
      </section>

      <section className="bg-warm py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead title="Popular hybrid packages" body="Starting prices for a hybrid system with a 5 kWh lithium battery. Final price depends on your roof, cable runs and the brands you choose." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((p, i) => {
              const price = p.kw * P.costPerKw.hybrid + P.batteryCost;
              const panels = Math.ceil((p.kw * 1000) / P.panelWatts);
              const featured = p.kw === 10;
              return (
                <Reveal key={p.kw} delay={i * 0.08}>
                  <div className={`card-lift flex h-full flex-col rounded-[1.75rem] p-7 ${featured ? "bg-sun text-navy" : "border border-line bg-white text-fg"}`}>
                    {featured && <span className="mb-4 self-start rounded-full bg-page px-3 py-1 text-xs font-bold text-sun-deep">Most chosen</span>}
                    <p className="font-display text-6xl font-extrabold">{p.kw}<span className="text-2xl font-bold"> kW</span></p>
                    <p className={`mt-4 ${featured ? "text-navy/75" : "text-muted"}`}>{p.fits}</p>
                    <p className={`mt-6 text-sm ${featured ? "text-navy/70" : "text-muted"}`}>{panels} panels · about {(p.kw * P.unitsPerKwPerDay * 30).toFixed(0)} units a month</p>
                    <p className="font-display mt-auto pt-6 text-2xl font-bold">from Rs {(Math.round(price / 10000) * 10000).toLocaleString()}</p>
                    <a href={waLink(`Assalam o Alaikum. I'm interested in the ${p.kw} kW hybrid package.`)} target="_blank" rel="noreferrer" className={`mt-5 rounded-full px-5 py-3 text-center font-semibold ${featured ? "bg-page text-fg" : "bg-fg/5 hover:bg-fg/10"}`}>
                      Ask about {p.kw} kW
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2">
        <ParallaxImage src={img(photos.solarWiring, 1200)} alt="Installer wiring a solar panel" sizes="(min-width:1024px) 50vw, 100vw" className="aspect-[4/5] rounded-[2rem] shadow-xl" />
        <div>
          <h2 className="font-display t-1 font-bold text-fg"><WordsReveal text="Everything in the price, done properly" /></h2>
          <p className="measure mt-5 text-lg text-muted">Cheap installs cut corners on structure, earthing and cables. Those are the parts that keep your system safe for 25 years, so we never skip them.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {included.map((x) => (
              <li key={x} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-fg shadow-sm"><Check className="mt-0.5 h-5 w-5 shrink-0 text-sun-deep" />{x}</li>
            ))}
          </ul>
        </div>
      </section>

      <BrandStrip which="solar" />

      <section className="mx-auto max-w-4xl px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="font-display t-1 font-bold text-fg"><WordsReveal text="Solar questions" /></h2>
        <div className="mt-10"><Faq items={faqs.filter((_, i) => i !== 2)} /></div>
      </section>

      <CtaBand />
    </>
  );
}
