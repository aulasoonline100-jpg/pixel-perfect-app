import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Check, ChevronRight, Flame, Sun, Moon, Cloud } from "lucide-react";
import alimImg from "@/assets/card-alimentacao.jpg";
import treinosImg from "@/assets/card-treinos.jpg";
import banhoImg from "@/assets/card-banho.jpg";
import cabeloImg from "@/assets/card-cabelo.jpg";
import caixinhaImg from "@/assets/card-caixinha.jpg";

export const Route = createFileRoute("/rotina")({
  head: () => ({ meta: [{ title: "Rotina — Aestra" }, { name: "description", content: "Sua rotina diária completa: treinos, alimentação, cabelo, banho e mais." }] }),
  component: Rotina,
});

const tasks = [
  { to: "/treinos", img: treinosImg, title: "Treino do dia", desc: "Queima de gordura • Cardio + força", meta: "45 min • 320 kcal", done: false },
  { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Plano alimentar • Déficit calórico", meta: "3 refeições", done: true },
  { to: "/cabelo", img: cabeloImg, title: "Cuidado com o cabelo", desc: "Hidratação e nutrição", meta: "20 min", done: false },
  { to: "/banho", img: banhoImg, title: "Banho premium", desc: "Banho energizante • Ritual revigorante", meta: "15 min", done: false },
  { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Complete suas tarefas e abra sua recompensa", meta: "Disponível", done: false },
];

const week = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];

function Rotina() {
  return (
    <AppShell>
      <ScreenHeader title="Rotina completa" subtitle="Glow up total • Corpo, mente e autoestima" back="/" />

      <section className="px-5">
        <div className="bg-white rounded-3xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="relative size-16">
              <svg viewBox="0 0 70 70" className="-rotate-90 size-16">
                <circle cx="35" cy="35" r="28" stroke="oklch(0.96 0.025 15)" strokeWidth="6" fill="none" />
                <circle cx="35" cy="35" r="28" stroke="oklch(0.68 0.16 12)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={176} strokeDashoffset={49} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-serif text-base text-primary">72%</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold">Seu progresso semanal</p>
              <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1.5"><Check className="size-3 text-success" /> 5 dias concluídos</p>
              <p className="text-[11px] text-muted-foreground flex items-center gap-1.5"><Flame className="size-3 text-primary" /> 2 dias restantes</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {week.map((d, i) => (
              <div key={d} className={`text-center py-2 rounded-xl text-[11px] ${i === 0 ? "bg-gradient-primary text-white font-semibold" : "bg-secondary text-muted-foreground"}`}>
                {d}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg text-foreground">Hoje • Segunda-feira</h3>
          <button className="text-[11px] text-primary font-medium">Ver semana</button>
        </div>
        <div className="space-y-3">
          {tasks.map((t) => (
            <Link key={t.title} to={t.to} className="bg-white rounded-2xl shadow-card overflow-hidden flex items-center gap-3 p-2 pr-4">
              <img src={t.img} alt={t.title} className="size-16 rounded-xl object-cover" loading="lazy" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{t.title}</p>
                <p className="text-[11px] text-muted-foreground truncate">{t.desc}</p>
                <p className="text-[10px] text-primary mt-0.5 flex items-center gap-1">
                  {t.done ? <><Check className="size-3 text-success" /> Concluído</> : <><Flame className="size-3" /> {t.meta}</>}
                </p>
              </div>
              <ChevronRight className="size-4 text-muted-foreground" />
            </Link>
          ))}
        </div>
      </section>

      <section className="px-5 mt-6">
        <div className="rounded-3xl bg-gradient-blush p-5 border border-border">
          <p className="font-serif italic text-sm text-foreground">
            Você está construindo sua melhor versão. <span className="text-primary">Um dia de cada vez.</span> ✨
          </p>
        </div>
      </section>

      <div className="px-5 mt-5 grid grid-cols-3 gap-2">
        {[{ i: Sun, l: "Manhã" }, { i: Cloud, l: "Tarde" }, { i: Moon, l: "Noite" }].map((p) => (
          <div key={p.l} className="bg-white rounded-2xl p-3 shadow-card flex flex-col items-center text-center">
            <p.i className="size-4 text-primary" />
            <p className="text-[11px] mt-1 font-medium">{p.l}</p>
            <p className="text-[10px] text-muted-foreground">2 hábitos</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
