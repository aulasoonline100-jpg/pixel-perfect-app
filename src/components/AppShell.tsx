import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Calendar, Users, User, Plus } from "lucide-react";
import type { ReactNode } from "react";

const tabs = [
  { to: "/", label: "Início", icon: Home },
  { to: "/rotina", label: "Rotina", icon: Calendar },
  { to: "/comunidade", label: "Comunidade", icon: Users },
  { to: "/perfil", label: "Perfil", icon: User },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen bg-blush">
      <div className="mx-auto max-w-[440px] min-h-screen bg-blush relative pb-28">
        {children}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[440px] z-50">
          <div className="mx-3 mb-3 rounded-3xl bg-white shadow-soft border border-border px-2 py-2 flex items-center justify-between">
            {tabs.slice(0, 2).map((t) => (
              <TabBtn key={t.to} to={t.to} active={path === t.to} Icon={t.icon} label={t.label} />
            ))}
            <Link
              to="/chat"
              className="-mt-8 size-14 rounded-full bg-gradient-primary text-white flex items-center justify-center shadow-glow ring-4 ring-white"
              aria-label="Aestra"
            >
              <Plus className="size-7" />
            </Link>
            {tabs.slice(2).map((t) => (
              <TabBtn key={t.to} to={t.to} active={path === t.to} Icon={t.icon} label={t.label} />
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}

function TabBtn({ to, active, Icon, label }: { to: string; active: boolean; Icon: any; label: string }) {
  return (
    <Link
      to={to}
      className={`flex-1 flex flex-col items-center gap-0.5 py-1.5 ${active ? "text-primary" : "text-muted-foreground"}`}
    >
      <Icon className="size-5" strokeWidth={active ? 2.4 : 1.8} />
      <span className={`text-[11px] ${active ? "font-semibold" : ""}`}>{label}</span>
      {active && <span className="size-1 rounded-full bg-primary mt-0.5" />}
    </Link>
  );
}

export function ScreenHeader({
  title,
  subtitle,
  back,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: string;
  right?: ReactNode;
}) {
  return (
    <header className="px-5 pt-6 pb-4 flex items-start gap-3">
      {back && (
        <Link
          to={back}
          className="size-10 rounded-full bg-white shadow-card flex items-center justify-center text-foreground"
          aria-label="Voltar"
        >
          ←
        </Link>
      )}
      <div className="flex-1">
        <h1 className="font-serif text-3xl text-foreground leading-tight">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}
