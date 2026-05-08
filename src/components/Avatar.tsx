import { Link } from "@tanstack/react-router";

export function Avatar({ url, name, size = 40, ring = false, to }: { url?: string | null; name?: string | null; size?: number; ring?: boolean; to?: string }) {
  const initial = (name || "?").trim().charAt(0).toUpperCase();
  const inner = (
    <div
      className="rounded-full bg-secondary overflow-hidden flex items-center justify-center font-serif text-primary"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {url ? <img src={url} alt={name ?? ""} className="w-full h-full object-cover" /> : initial}
    </div>
  );
  const wrapped = ring ? (
    <div className="rounded-full p-[2px] bg-gradient-primary" style={{ width: size + 4, height: size + 4 }}>
      {inner}
    </div>
  ) : inner;
  if (to) return <Link to={to as any}>{wrapped}</Link>;
  return wrapped;
}
