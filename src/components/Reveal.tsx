"use client";
import { useRef, type ReactNode } from "react";
import { calm, gsap, MQ, useGSAP } from "@/lib/gsap";

// Used sparingly: for blocks that should arrive as the visitor reaches them.
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(ref.current, { opacity: 0, y: 70 * calm(), scale: 1 - 0.04 * calm() }, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          delay,
          clearProps: "transform,willChange",
          scrollTrigger: { trigger: ref.current, start: "top bottom-=80", once: true },
        });
      });
    },
    { dependencies: [delay] },
  );
  return (
    <div ref={ref} className={className} style={{ opacity: 0, transform: "translateY(70px)", willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}
