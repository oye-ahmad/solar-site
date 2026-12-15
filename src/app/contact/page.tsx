import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact & free survey", description: "Book a free site survey for solar, CCTV, electric fencing, networking or PABX." };

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
    { icon: Phone, label: "Call or WhatsApp", value: site.phone2, href: site.phone2Href },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Office", value: site.address },
    { icon: Clock, label: "Hours", value: site.hours },
  ];
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pt-44">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="mb-6 h-1.5 w-16 rounded-full bg-sun" />
            <h1 className="font-display h-hero font-extrabold text-balance text-fg">Book a free survey.</h1>
            <p lang="ur" className="urdu mt-3 text-2xl text-sun-deep">مفت سروے بُک کریں</p>
            <p className="measure mt-6 text-lg text-muted">Tell us a little about your home or business. We'll call back the same day to fix a time for an engineer to visit.</p>
            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-navy">
              Prefer to chat? WhatsApp us now
            </a>
            <ul className="mt-12 space-y-5">
              {rows.map((r) => (
                <li key={r.label} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sun/20"><r.icon className="h-5 w-5 text-sun-deep" /></span>
                  <span>
                    <span className="block text-sm text-muted">{r.label}</span>
                    {r.href ? <a href={r.href} className="font-semibold hover:text-sun-deep">{r.value}</a> : <span className="font-semibold">{r.value}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-line shadow-sm">
          <iframe title="Office location" src={site.mapEmbed} className="h-[380px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <p className="mt-4 text-muted">We cover {site.serviceAreas.join(", ")} and nearby areas.</p>
      </section>
    </>
  );
}
