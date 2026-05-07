import orb from "@/assets/aestra-orb.png";

export function Orb({ size = 220, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`relative inline-block ${className}`} style={{ width: size, height: size }}>
      <div className="absolute inset-0 rounded-full bg-gradient-orb blur-2xl opacity-80" />
      <img
        src={orb}
        alt="Aestra"
        width={size}
        height={size}
        className="relative z-10 orb-glow select-none pointer-events-none"
      />
      <span className="absolute top-2 right-4 text-rose-gold text-lg animate-pulse">✦</span>
      <span className="absolute bottom-6 left-2 text-rose-gold text-sm animate-pulse">✦</span>
      <span className="absolute top-1/2 -right-2 text-rose-gold text-xs animate-pulse">✧</span>
    </div>
  );
}
