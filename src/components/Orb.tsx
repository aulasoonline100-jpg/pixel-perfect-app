import mentor from "@/assets/aestra-mentor.jpg";

/**
 * Aestra mentor — realistic feminine premium portrait.
 * Replaces the previous "orb/crystal" mascot. Same API for compatibility.
 */
export function Orb({ size = 220, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`relative inline-block ${className}`} style={{ width: size, height: size }}>
      <div
        className="absolute inset-0 rounded-full bg-gradient-orb blur-2xl opacity-70"
        style={{ transform: "scale(1.05)" }}
      />
      <div
        className="relative z-10 rounded-full overflow-hidden shadow-glow ring-4 ring-white/70"
        style={{ width: size, height: size }}
      >
        <img
          src={mentor}
          alt="Aestra"
          width={size}
          height={size}
          className="w-full h-full object-cover select-none"
          loading="lazy"
        />
      </div>
      <span className="absolute -top-1 right-1 text-rose-gold text-base animate-pulse pointer-events-none">✦</span>
      <span className="absolute bottom-2 -left-1 text-rose-gold text-sm animate-pulse pointer-events-none">✦</span>
    </div>
  );
}
