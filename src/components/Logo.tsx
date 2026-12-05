// Placeholder mark: a sun whose centre is a camera aperture.
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  const blades = Array.from({ length: 6 }, (_, i) => i * 60);
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <g stroke="#ffb020" strokeWidth="3" strokeLinecap="round">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i * 30 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={24 + Math.cos(a) * 17}
              y1={24 + Math.sin(a) * 17}
              x2={24 + Math.cos(a) * 22}
              y2={24 + Math.sin(a) * 22}
            />
          );
        })}
      </g>
      <circle cx="24" cy="24" r="13" fill="#ffb020" />
      <g fill="#12243a">
        {blades.map((deg) => (
          <path key={deg} d="M24 24 L24 13.5 A10.5 10.5 0 0 1 33.1 18.75 Z" transform={`rotate(${deg} 24 24)`} opacity={0.18 + deg / 600} />
        ))}
      </g>
      <circle cx="24" cy="24" r="4.2" fill="#35d0e0" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark />
      <span className={`font-display text-xl font-bold leading-none ${light ? "text-white" : "text-fg"}`}>
        Suncrest
        <span className={`block text-[0.62rem] font-medium tracking-[0.08em] ${light ? "text-white/75" : "text-muted"}`}>Energy &amp; Security</span>
      </span>
    </span>
  );
}
