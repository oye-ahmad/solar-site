"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, waLink } from "@/lib/site";

const services = ["Solar system", "CCTV cameras", "Wi‑Fi / networking", "Solar + CCTV", "Repair or maintenance"];

export function QuoteForm() {
  const [service, setService] = useState(services[0]);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    if (!name || phone.replace(/\D/g, "").length < 10) {
      setError("Add your name and a phone number with at least 10 digits so we can call you back.");
      return;
    }
    setError("");
    const msg = [
      `Assalam o Alaikum, I'd like a free survey.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `City / area: ${f.get("city") || "-"}`,
      `Service: ${service}`,
      f.get("bill") ? `Monthly bill: Rs ${f.get("bill")}` : "",
      f.get("details") ? `Details: ${f.get("details")}` : "",
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    setSent(true);
  }

  const field = "w-full rounded-2xl border border-white/12 bg-ink px-4 py-3.5 text-chalk placeholder:text-slate/60 outline-none transition focus:border-sun";

  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-dusk p-6 sm:p-10">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sun text-3xl text-ink">✓</div>
            <h3 className="font-display h-2 mt-6 font-bold">Request ready in WhatsApp</h3>
            <p className="mx-auto mt-3 max-w-sm text-slate">Press send in WhatsApp and we'll reply within working hours. If WhatsApp didn't open, call us on {site.phone}.</p>
            <button onClick={() => setSent(false)} className="mt-8 rounded-full border border-white/20 px-5 py-3 font-semibold hover:border-white/40">Start a new request</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid gap-5" noValidate>
            <fieldset>
              <legend className="mb-3 text-sm text-slate">What do you need?</legend>
              <div className="flex flex-wrap gap-2">
                {services.map((s) => (
                  <button type="button" key={s} onClick={() => setService(s)} aria-pressed={service === s} className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${service === s ? "border-sun bg-sun text-ink" : "border-white/15 hover:border-white/35"}`}>
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="grid gap-2 text-sm text-slate">Your name<input name="name" autoComplete="name" className={field} placeholder="Ali Khan" /></label>
              <label className="grid gap-2 text-sm text-slate">Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" className={field} placeholder="0300 1234567" /></label>
              <label className="grid gap-2 text-sm text-slate">City and area<input name="city" className={field} placeholder="DHA Phase 5, Lahore" /></label>
              <label className="grid gap-2 text-sm text-slate">Monthly bill (optional)<input name="bill" inputMode="numeric" className={field} placeholder="35,000" /></label>
            </div>
            <label className="grid gap-2 text-sm text-slate">Anything else we should know?<textarea name="details" rows={4} className={field} placeholder="Roof type, number of ACs, how many cameras you think you need…" /></label>
            {error && <p role="alert" className="rounded-2xl bg-[#ff5d5d]/12 px-4 py-3 text-sm text-[#ffb3b3]">{error}</p>}
            <button className="rounded-full bg-sun px-6 py-4 font-semibold text-ink transition hover:bg-[#ffc24f]">Send request on WhatsApp</button>
            <p className="text-xs text-slate">Opens WhatsApp with your details filled in. Nothing is sent until you press send there.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
