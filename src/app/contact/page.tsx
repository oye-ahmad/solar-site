import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Contact & free survey", description: "Book a free site survey for solar, CCTV or networking." };

export default function ContactPage() {
  const rows = [
    { icon: Phone, label: "Call", value: site.phone, href: site.phoneHref },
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
            <h1 className="font-display h-hero font-extrabold text-balance">Book a free survey.</h1>
            <p className="measure mt-6 text-lg text-slate">Tell us a little about your home or business. We'll call back the same day to fix a time for an engineer to visit.</p>
            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#25d366] px-6 py-3.5 font-semibold text-ink">
              Prefer to chat? WhatsApp us now
            </a>
            <ul className="mt-12 space-y-5">
              {rows.map((r) => (
                <li key={r.label} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/6"><r.icon className="h-5 w-5 text-sun" /></span>
                  <span>
                    <span className="block text-sm text-slate">{r.label}</span>
                    {r.href ? <a href={r.href} className="font-semibold hover:text-sun">{r.value}</a> : <span className="font-semibold">{r.value}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm />
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 sm:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-white/10">
          <iframe title="Office location" src={site.mapEmbed} className="h-[380px] w-full grayscale invert-[.9] hue-rotate-180" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <p className="mt-4 text-slate">We cover {site.serviceAreas.join(", ")}.</p>
      </section>
    </>
  );
}
