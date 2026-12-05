"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { photos } from "@/lib/data";
import { img } from "@/lib/site";

const feeds = [
  { name: "Main gate", photo: photos.houseModern },
  { name: "Driveway", photo: photos.houseDusk },
  { name: "Shop floor", photo: photos.controlRoom },
  { name: "Back lane", photo: photos.houseModern2 },
];
const alerts = ["Motion at Main gate", "Car arrived in Driveway", "Doorbell pressed", "Back lane: person detected"];

export function PhoneLive() {
  const [now, setNow] = useState<Date | null>(null);
  const [alert, setAlert] = useState(0);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    const a = setInterval(() => setAlert((x) => (x + 1) % alerts.length), 4200);
    return () => { clearInterval(t); clearInterval(a); };
  }, []);
  const time = now ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "--:--:--";

  return (
    <div className="relative mx-auto w-[290px] rounded-[2.8rem] border border-navy/20 bg-[#05090f] p-3 shadow-[0_40px_120px_-20px_rgba(53,208,224,.35)]">
      <div className="absolute left-1/2 top-4 z-20 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
      <div className="relative overflow-hidden rounded-[2.2rem] bg-navy pb-4 pt-12 text-white">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={alert}
            initial={{ y: -60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -60, opacity: 0 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
            className="absolute inset-x-3 top-2 z-10 rounded-2xl bg-white/95 px-3 py-2 text-navy shadow-lg"
          >
            <p className="text-[0.65rem] font-semibold text-navy/60">Suncrest View · now</p>
            <p className="text-sm font-semibold">{alerts[alert]}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex items-center justify-between px-4 pb-3 text-xs">
          <span className="font-semibold">Home · 4 cameras</span>
          <span className="flex items-center gap-1.5 text-[#ff5d5d]"><span className="h-2 w-2 animate-pulse rounded-full bg-[#ff5d5d]" />REC</span>
        </div>
        <div className="grid grid-cols-2 gap-1 px-1">
          {feeds.map((f) => (
            <div key={f.name} className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <Image src={img(f.photo, 400, 500)} alt="" fill sizes="140px" className="object-cover saturate-[.8]" />
              <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,.12)_0,rgba(0,0,0,.12)_1px,transparent_1px,transparent_3px)]" />
              <span className="absolute bottom-1 left-1.5 text-[0.6rem] font-semibold text-white drop-shadow">{f.name}</span>
              <span className="absolute right-1.5 top-1 font-mono text-[0.55rem] text-white/90 drop-shadow">{time}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 px-4 text-center text-[0.65rem] text-white/80">
          <span className="rounded-xl bg-white/10 py-2">Playback</span>
          <span className="rounded-xl bg-signal py-2 font-semibold text-navy">Live</span>
          <span className="rounded-xl bg-white/10 py-2">Talk</span>
        </div>
      </div>
    </div>
  );
}
