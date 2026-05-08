import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Bell, ChevronRight, Check, Flame } from "lucide-react";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { AppShell } from "@/components/AppShell";
import { Orb } from "@/components/Orb";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import rotinaImg from "@/assets/card-rotina.jpg";
import alimImg from "@/assets/card-alimentacao.jpg";
import treinosImg from "@/assets/card-treinos.jpg";
import banhoImg from "@/assets/card-banho.jpg";
import cabeloImg from "@/assets/card-cabelo.jpg";
import caixinhaImg from "@/assets/card-caixinha.jpg";
import comunidadeImg from "@/assets/card-comunidade.jpg";
import leituraImg from "@/assets/leitura-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aestra — Sua evolução. Sua melhor versão." },
      { name: "description", content: "App premium feminino de bem-estar, rotina, treinos, alimentação e autocuidado." },
    ],
  }),
  component: HomePage,
});

type CardItem = { to: string; img: string | null; title: string; sub: string; progress?: number; done?: boolean; badge?: number; orb?: boolean };
const cards: CardItem[] = [
  { to: "/rotina", img: rotinaImg, title: "Rotina", sub: "5 / 7 tarefas", progress: 0.71 },
  { to: "/alimentacao", img: alimImg, title: "Alimentação", sub: "2 / 4 refeições", progress: 0.5 },
  { to: "/treinos", img: treinosImg, title: "Treinos", sub: "1 / 1 concluído", done: true },
  { to: "/banho", img: banhoImg, title: "Banho premium", sub: "Não iniciado" },
  { to: "/cabelo", img: cabeloImg, title: "Cabelo", sub: "Em andamento", progress: 0.4 },
  { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", sub: "Disponível", badge: 1 },
  { to: "/leitura", img: leituraImg, title: "Leitura", sub: "Livro da semana" },
  { to: "/comunidade", img: comunidadeImg, title: "Comunidade", sub: "Novas publicações", badge: 7 },
  { to: "/chat", img: null, title: "Chat com Aestra", sub: "Fale agora", orb: true },
];

function HomePage() {
  const { user, loading } = useAuth();
  const nav = useNavigate();
  useEffect(() => { if (!loading && !user) nav({ to: "/login" }); }, [loading, user, nav]);

  const notif = useQuery({
    queryKey: ["home-notif", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { count } = await supabase.from("notifications").select("*", { count: "exact", head: true }).eq("user_id", user!.id).eq("read", false);
      return count ?? 0;
    },
  });
  const unread = notif.data ?? 0;

  return (
    <AppShell>
      <div className="px-5 pt-6 pb-4 flex items-start justify-between">
        <div>
          <h1 className="font-serif text-3xl tracking-[0.2em] text-foreground">AESTRA</h1>
          <p className="text-[10px] tracking-[0.4em] text-muted-foreground -mt-1">BEAUTY</p>
          <p className="text-xs text-muted-foreground mt-2">
            Sua <span className="text-primary font-medium">evolução</span>. Sua melhor versão.
          </p>
        </div>
        <Link to="/notifications" aria-label="Notificações" className="relative size-10 rounded-full bg-white shadow-card flex items-center justify-center">
          <Bell className="size-5 text-foreground" />
          {unread > 0 && (
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-primary text-white text-[10px] flex items-center justify-center font-bold">{unread}</span>
          )}
        </Link>
      </div>

      <section className="px-5 mt-2 grid grid-cols-5 gap-3 items-center">
        <div className="col-span-3">
          <h2 className="font-serif text-[26px] leading-[1.15] text-foreground">
            Disciplina cria<br />o que motivação<br />
            <span className="text-primary italic">não sustenta.</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-3 flex items-center gap-1">
            <span className="text-rose-gold">✦</span> Eu te guio. Você executa.
          </p>
          <Link
            to="/rotina"
            className="mt-4 inline-flex items-center gap-2 bg-gradient-primary text-white px-5 py-3 rounded-full shadow-glow text-sm font-medium"
          >
            Começar minha rotina <ChevronRight className="size-4" />
          </Link>
        </div>
        <div className="col-span-2 flex justify-center">
          <Orb size={140} />
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="bg-white rounded-3xl p-4 shadow-card flex items-center gap-4">
          <ProgressRing value={72} />
          <div className="flex-1">
            <p className="text-xs font-semibold text-foreground">Seu progresso de hoje</p>
            <p className="text-[11px] text-muted-foreground mt-1 flex items-center gap-1.5">
              <Check className="size-3 text-success" /> 5 / 7 hábitos feitos
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1.5">
              <Flame className="size-3 text-primary" /> Dia de foco ativado
            </p>
            <div className="mt-2 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-gradient-primary rounded-full" style={{ width: "72%" }} />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 mt-4 grid grid-cols-2 gap-3">
        {cards.map((c) => (
          <Link
            key={c.to}
            to={c.to}
            className="bg-white rounded-2xl overflow-hidden shadow-card relative"
          >
            <div className="aspect-square bg-secondary relative">
              {c.img ? (
                <img src={c.img} alt={c.title} className="w-full h-full object-cover" loading="lazy" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-blush">
                  <Orb size={110} />
                </div>
              )}
              {c.badge && (
                <span className="absolute top-2 right-2 size-6 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center shadow-glow">
                  {c.badge}
                </span>
              )}
            </div>
            <div className="p-3">
              <p className="text-sm font-semibold text-foreground">{c.title}</p>
              <div className="flex items-center justify-between mt-0.5">
                <p className="text-[11px] text-muted-foreground">{c.sub}</p>
                {c.done ? <Check className="size-3.5 text-success" /> : <ChevronRight className="size-3.5 text-muted-foreground" />}
              </div>
              {c.progress !== undefined && (
                <div className="mt-2 h-1 rounded-full bg-secondary overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: `${(c.progress as number) * 100}%` }} />
                </div>
              )}
            </div>
          </Link>
        ))}
      </section>

      <section className="px-5 mt-5">
        <div className="rounded-3xl bg-gradient-blush border border-border p-5 flex items-center gap-3">
          <span className="font-serif text-3xl text-primary">"</span>
          <p className="font-serif italic text-sm text-foreground flex-1 leading-snug">
            Consistência é o que separa intenção de <span className="text-primary">resultado.</span>
          </p>
          <span className="font-serif text-4xl text-rose-gold/40">A</span>
        </div>
      </section>
    </AppShell>
  );
}

function ProgressRing({ value }: { value: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative size-20">
      <svg viewBox="0 0 70 70" className="-rotate-90 size-20">
        <circle cx="35" cy="35" r={r} stroke="oklch(0.96 0.025 15)" strokeWidth="6" fill="none" />
        <circle
          cx="35" cy="35" r={r}
          stroke="url(#g)" strokeWidth="6" fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={offset}
        />
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.78 0.13 10)" />
            <stop offset="100%" stopColor="oklch(0.68 0.16 12)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-xl text-primary leading-none">{value}%</span>
        <span className="text-[9px] text-muted-foreground">concluído</span>
      </div>
    </div>
  );
}
