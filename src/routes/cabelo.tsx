import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Droplet, Sparkles, Shield, Wind, Check, ChevronRight } from "lucide-react";
import cabelo from "@/assets/card-cabelo.jpg";

export const Route = createFileRoute("/cabelo")({
  head: () => ({ meta: [{ title: "Cabelo — Aestra" }, { name: "description", content: "Rotinas premium para cabelos saudáveis e com brilho." }] }),
  component: Cabelo,
});

const focos = [
  { i: Sparkles, label: "Crescimento", sub: "Estimula o crescimento", active: true },
  { i: Droplet, label: "Hidratação", sub: "Repõe água" },
  { i: Wind, label: "Redução de frizz", sub: "Mais alinhamento" },
  { i: Shield, label: "Reconstrução", sub: "Fortalece" },
];

const passos = [
  { n: 1, t: "Lavar os fios", d: "Lave com shampoo suave em movimentos circulares.", time: "5 min" },
  { n: 2, t: "Aplicar máscara hidratante", d: "Aplique do comprimento às pontas, envolvendo os fios.", time: "10 min" },
  { n: 3, t: "Tempo de pausa", d: "Deixe agir para que os ativos penetrem nos fios.", time: "15 min" },
  { n: 4, t: "Enxaguar", d: "Enxágue bem removendo todo o produto com água morna.", time: "3 min" },
  { n: 5, t: "Finalizar", d: "Aplique seu leave-in e finalize como preferir.", time: "2 min" },
];

function Cabelo() {
  return (
    <AppShell>
      <ScreenHeader title="Cabelo premium" subtitle="Seu cabelo. Sua coroa. Sua força." back="/" />

      <section className="px-5">
        <div className="rounded-3xl overflow-hidden shadow-card mb-4">
          <img src={cabelo} alt="Cabelo" className="w-full h-44 object-cover" />
        </div>
        <p className="text-xs font-semibold mb-2">Qual é o seu foco agora?</p>
        <div className="grid grid-cols-2 gap-2">
          {focos.map((f) => (
            <button key={f.label} className={`p-3 rounded-2xl text-left ${f.active ? "bg-secondary border-2 border-primary" : "bg-white border border-border"}`}>
              <f.i className={`size-5 ${f.active ? "text-primary" : "text-muted-foreground"}`} />
              <p className="text-xs mt-1 font-semibold">{f.label}</p>
              <p className="text-[10px] text-muted-foreground">{f.sub}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-card flex items-center gap-4">
          <div className="relative size-16">
            <svg viewBox="0 0 70 70" className="-rotate-90 size-16">
              <circle cx="35" cy="35" r="28" stroke="oklch(0.96 0.025 15)" strokeWidth="6" fill="none" />
              <circle cx="35" cy="35" r="28" stroke="oklch(0.68 0.16 12)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={176} strokeDashoffset={56} />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-serif text-base text-primary">68%</span>
          </div>
          <div className="flex-1 text-[11px] space-y-1">
            <p className="flex items-center gap-1.5"><Check className="size-3 text-success" /> 5 dias de cuidados concluídos</p>
            <p className="flex items-center gap-1.5"><Check className="size-3 text-success" /> Fios mais fortes e hidratados</p>
            <p className="flex items-center gap-1.5"><Check className="size-3 text-success" /> Você está arrasando ✨</p>
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">Rotina de hoje • Hidratação profunda</h3>
        <div className="space-y-3">
          {passos.map((p) => (
            <div key={p.n} className="bg-white rounded-2xl shadow-card p-3 flex items-center gap-3">
              <div className="size-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">{p.n}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{p.t}</p>
                <p className="text-[11px] text-muted-foreground line-clamp-2">{p.d}</p>
                <p className="text-[10px] text-primary mt-0.5">⏱ {p.time}</p>
              </div>
              <ChevronRight className="size-4 text-muted-foreground" />
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <button className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2">
          <Check className="size-4"/> Marcar como concluído
        </button>
      </section>
    </AppShell>
  );
}
