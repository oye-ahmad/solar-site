import Link from "next/link";
import { Logo } from "./Logo";
import { nav, site, waLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-[#0b1524]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-slate">{site.description}</p>
        </div>
        <div>
          <h3 className="font-display text-lg">Services</h3>
          <ul className="mt-4 space-y-2.5 text-slate">
            {nav.map((n) => (
              <li key={n.href}><Link className="hover:text-chalk" href={n.href}>{n.label}</Link></li>
            ))}
            <li><Link className="hover:text-chalk" href="/contact">Book a survey</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg">We cover</h3>
          <ul className="mt-4 space-y-2.5 text-slate">
            {site.serviceAreas.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg">Talk to us</h3>
          <ul className="mt-4 space-y-2.5 text-slate">
            <li><a className="hover:text-chalk" href={site.phoneHref}>{site.phone}</a></li>
            <li><a className="hover:text-chalk" href={waLink()} target="_blank" rel="noreferrer">WhatsApp us</a></li>
            <li><a className="hover:text-chalk" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.address}</li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/8 px-5 py-6 text-sm text-slate sm:flex-row sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {site.fullName}. All rights reserved.</p>
        <div className="flex gap-5">
          <a href={site.socials.facebook} className="hover:text-chalk">Facebook</a>
          <a href={site.socials.instagram} className="hover:text-chalk">Instagram</a>
          <a href={site.socials.youtube} className="hover:text-chalk">YouTube</a>
        </div>
      </div>
    </footer>
  );
}
