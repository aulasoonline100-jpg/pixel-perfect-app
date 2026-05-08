import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { Lock } from "lucide-react";
import type { ReactNode } from "react";

export function AuthGate({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-[60vh] flex items-center justify-center text-sm text-muted-foreground">Carregando…</div>;
  if (!user)
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-8 text-center gap-4">
        <div className="size-16 rounded-full bg-gradient-primary flex items-center justify-center text-white shadow-glow">
          <Lock className="size-6" />
        </div>
        <div>
          <p className="font-serif text-2xl">Entre para participar ✦</p>
          <p className="text-xs text-muted-foreground mt-1">Acesse a comunidade Aestra com sua conta.</p>
        </div>
        <Link to="/login" className="bg-gradient-primary text-white px-8 py-3 rounded-full font-semibold shadow-glow text-sm">Entrar / Criar conta</Link>
      </div>
    );
  return <>{children}</>;
}
