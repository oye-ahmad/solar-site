import Image from "next/image";

// The Skyhawk Vision eagle mark (public/logo-mark.png).
export function LogoMark({ className = "h-11 w-11", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`relative block shrink-0 ${light ? "rounded-full bg-white p-0.5" : ""} ${className}`}>
      <Image src="/logo-mark.png" alt="" width={96} height={96} className="h-full w-full object-contain" priority />
    </span>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark light={light} />
      <span className={`font-display text-lg font-bold uppercase leading-none tracking-wide sm:text-xl ${light ? "text-white" : "text-[#c8202a]"}`}>
        The Skyhawk Vision
        <span className={`mt-1 block text-[0.62rem] font-medium normal-case tracking-[0.08em] ${light ? "text-white/75" : "text-muted"}`}>IT &amp; Solar Solutions Provider</span>
      </span>
    </span>
  );
}
