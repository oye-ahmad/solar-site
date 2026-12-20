"use client";
import { useRef, type ReactNode } from "react";
import { gsap, MQ, useGSAP } from "@/lib/gsap";

// Used sparingly: for blocks that should arrive as the visitor reaches them.
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.to(ref.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          delay,
          clearProps: "transform,willChange",
          scrollTrigger: { trigger: ref.current, start: "top bottom-=80", once: true },
        });
      });
      mm.add(MQ.reduce, () => gsap.set(ref.current, { opacity: 1, y: 0 }));
    },
    { dependencies: [delay] },
  );
  return (
    <div ref={ref} className={className} style={{ opacity: 0, transform: "translateY(28px)", willChange: "transform, opacity" }}>
      {children}
    </div>
  );
}
