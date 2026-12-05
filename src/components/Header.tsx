"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-ink/85 py-3 shadow-[0_1px_0_rgba(255,255,255,.06)] backdrop-blur-xl" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label={`${site.fullName} home`}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((n) => {
            const active = path.startsWith(n.href);
            return (
              <Link
                key={n.href}
                href={n.href}
                className={`relative rounded-full px-4 py-2 text-[0.95rem] transition-colors ${
                  active ? "text-chalk" : "text-slate hover:text-chalk"
                }`}
              >
                {active && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-white/8" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.phoneHref} className="flex items-center gap-2 text-sm text-slate hover:text-chalk">
            <Phone className="h-4 w-4" /> {site.phone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-sun px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-[#ffc24f]"
          >
            Get a free survey
          </Link>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-full bg-white/8 lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-4 mt-3 rounded-3xl border border-white/10 bg-dusk/95 p-3 backdrop-blur-xl lg:hidden"
          >
            {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-2xl px-4 py-3.5 font-display text-xl hover:bg-white/5">
                {n.label}
              </Link>
            ))}
            <Link href="/contact" className="mt-2 block rounded-2xl bg-sun px-4 py-3.5 text-center font-semibold text-ink">
              Get a free survey
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
