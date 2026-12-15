import Link from "next/link";
import { Phone } from "lucide-react";

const Github = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);
import { Logo } from "./Logo";
import { developer, site, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-white/80">{site.description}</p>
          <p className="urdu mt-4 text-right text-lg text-sun md:text-left" lang="ur">سولر اور سیکیورٹی، ایک ہی ٹیم</p>
        </div>
        <div>
          <h3 className="font-display text-lg text-sun">Services</h3>
          <ul className="mt-4 space-y-2.5 text-white/85">
            {site.services.map((s) => (
              <li key={s}><Link className="hover:text-sun" href={s.startsWith("Solar") ? "/solar" : "/security"}>{s}</Link></li>
            ))}
            <li><Link className="hover:text-sun" href="/contact">Book a survey</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-sun">We cover</h3>
          <ul className="mt-4 space-y-2.5 text-white/85">
            {site.serviceAreas.map((a) => <li key={a}>{a}</li>)}
            <li className="text-white/70">and nearby areas</li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg text-sun">Talk to us</h3>
          <ul className="mt-4 space-y-2.5 text-white/85">
            <li><a className="font-semibold text-white hover:text-sun" href={site.phoneHref}>{site.phone}</a></li>
            <li><a className="font-semibold text-white hover:text-sun" href={site.phone2Href}>{site.phone2}</a></li>
            <li><a className="hover:text-sun" href={waLink()} target="_blank" rel="noreferrer">WhatsApp us on {site.phone2}</a></li>
            <li><a className="hover:text-sun" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-white/80 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <p>© {new Date().getFullYear()} {site.fullName}. {site.founder}, {site.founderRole}.</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>Website by <span className="font-semibold text-white">{developer.name}</span></span>
            <a href={developer.phoneHref} className="inline-flex items-center gap-1.5 hover:text-sun"><Phone className="h-3.5 w-3.5" />{developer.phone}</a>
            <a href={developer.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-sun"><Github className="h-3.5 w-3.5" />oye-ahmad</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
