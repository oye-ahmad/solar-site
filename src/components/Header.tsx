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
      className={`fixed inset-x-0 top-0 z-50 transition-[padding,background-color,box-shadow] duration-500 ${
        scrolled ? "bg-white/90 py-3 shadow-[0_1px_0_#dbe4ed,0_10px_30px_-20px_rgba(18,36,58,.35)] backdrop-blur-xl" : "bg-white/70 py-4 backdrop-blur-md"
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
                  active ? "text-fg" : "text-fg/75 hover:text-fg"
                }`}
              >
                {active && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-sun/20" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                <span className="relative">{n.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.phoneHref} className="flex items-center gap-2 text-sm font-semibold text-fg hover:text-sun-deep">
            <Phone className="h-4 w-4" /> {site.phone}
          </a>
          <Link
            href="/contact"
            className="rounded-full bg-sun px-5 py-2.5 text-sm font-semibold text-navy shadow-[0_8px_20px_-8px_rgba(247,169,40,.8)] transition hover:-translate-y-0.5"
          >
            Get a free survey
          </Link>
        </div>

        <button
          className="grid h-11 w-11 place-items-center rounded-full bg-fg/5 text-fg lg:hidden"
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
            className="mx-4 mt-3 rounded-3xl border border-line bg-white p-3 shadow-xl lg:hidden"
          >
            {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((n) => (
              <Link key={n.href} href={n.href} className="block rounded-2xl px-4 py-3.5 font-display text-xl text-fg hover:bg-tint">
                {n.label}
              </Link>
            ))}
            <a href={site.phoneHref} className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-tint px-4 py-3.5 font-semibold text-fg">
              <Phone className="h-4 w-4" /> {site.phone}
            </a>
            <Link href="/contact" className="mt-2 block rounded-2xl bg-sun px-4 py-3.5 text-center font-semibold text-navy">
              Get a free survey
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
