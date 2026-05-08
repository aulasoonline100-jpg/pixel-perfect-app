import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Droplet, Sparkles, Shield, Wind, Check, ChevronRight, ShoppingBag } from "lucide-react";
import { useState } from "react";
import cabeloHero from "@/assets/card-cabelo.jpg";
import products from "@/assets/cabelo-products.jpg";

export const Route = createFileRoute("/cabelo")({
  head: () => ({ meta: [{ title: "Cabelo — Aestra" }, { name: "description", content: "Cronograma capilar premium adaptado ao seu dia." }] }),
  component: Cabelo,
});

type DayPlan = {
  type: "Hidratação" | "Nutrição" | "Reconstrução" | "Descanso" | "Limpeza profunda";
  desc: string;
  steps: { t: string; d: string; time: string }[];
  tip: string;
};

const WEEK: Record<number, DayPlan> = {
  1: { // Seg
    type: "Hidratação",
    desc: "Repõe água nos fios e devolve maciez.",
    steps: [
      { t: "Lavar com shampoo suave", d: "Massageie o couro cabeludo com a ponta dos dedos.", time: "5 min" },
      { t: "Máscara hidratante", d: "Aplique do meio às pontas, fio a fio.", time: "10 min" },
      { t: "Pausa", d: "Deixe os ativos agirem com touca térmica.", time: "15 min" },
      { t: "Enxaguar com água morna", d: "Remova bem todo o produto.", time: "3 min" },
      { t: "Leave-in finalizador", d: "Pequena quantidade nas pontas.", time: "2 min" },
    ],
    tip: "Beba 2L de água hoje — hidratação começa de dentro ✦",
  },
  2: { // Ter
    type: "Descanso",
    desc: "Nada pesado. Só carinho.",
    steps: [
      { t: "Penteie com carinho", d: "Escova de cerdas naturais, das pontas pra raiz.", time: "3 min" },
      { t: "Óleo nas pontas", d: "1 gota de óleo vegetal — argan ou jojoba.", time: "1 min" },
      { t: "Penteado leve", d: "Coque baixo ou trança solta para proteger.", time: "2 min" },
    ],
    tip: "Hoje seu cabelo só precisa respirar.",
  },
  3: { // Qua
    type: "Nutrição",
    desc: "Repõe lipídios — brilho e elasticidade.",
    steps: [
      { t: "Lavar com shampoo nutritivo", d: "Use água morna, não quente.", time: "5 min" },
      { t: "Máscara nutritiva", d: "Rica em manteigas (karité, cupuaçu).", time: "8 min" },
      { t: "Massagem capilar", d: "Estimula circulação e absorção.", time: "5 min" },
      { t: "Enxaguar com água fria", d: "Sela cutícula — mais brilho.", time: "2 min" },
      { t: "Óleo finalizador", d: "Distribua nos comprimentos.", time: "1 min" },
    ],
    tip: "Brilho não vem de produto — vem de equilíbrio.",
  },
  4: { // Qui
    type: "Descanso",
    desc: "Couro cabeludo agradece a pausa.",
    steps: [
      { t: "Escovação suave", d: "30 segundos de cada lado.", time: "2 min" },
      { t: "Penteado protetor", d: "Trança ou coque baixo.", time: "3 min" },
    ],
    tip: "Repouso também é tratamento.",
  },
  5: { // Sex
    type: "Reconstrução",
    desc: "Devolve massa e força aos fios.",
    steps: [
      { t: "Lavar com shampoo antirresíduos", d: "Limpa bem para os ativos penetrarem.", time: "5 min" },
      { t: "Máscara de reconstrução", d: "Rica em queratina ou proteína vegetal.", time: "10 min" },
      { t: "Pausa com touca térmica", d: "Calor ajuda a abrir cutícula.", time: "15 min" },
      { t: "Enxaguar com água fria", d: "Fecha cutícula e sela tratamento.", time: "3 min" },
      { t: "Hidratação leve depois", d: "Selante para evitar ressecamento.", time: "5 min" },
    ],
    tip: "Reconstrução é potente — não passe de 1x por semana.",
  },
  6: { // Sáb
    type: "Limpeza profunda",
    desc: "Detox para couro cabeludo limpo e leve.",
    steps: [
      { t: "Pré-shampoo (opcional)", d: "Óleo vegetal 30 min antes da lavagem.", time: "30 min" },
      { t: "Shampoo de limpeza profunda", d: "Massagem firme no couro cabeludo.", time: "5 min" },
      { t: "Repetir o shampoo", d: "Segunda lavagem para limpar de verdade.", time: "3 min" },
      { t: "Hidratação leve", d: "Para não ressecar após o detox.", time: "8 min" },
    ],
    tip: "Couro cabeludo limpo é a base de tudo.",
  },
  0: { // Dom
    type: "Hidratação",
    desc: "Prepara a semana com fios renovados.",
    steps: [
      { t: "Lavar com shampoo hidratante", d: "Massagem relaxante.", time: "6 min" },
      { t: "Máscara intensiva", d: "Aplique generosamente.", time: "20 min" },
      { t: "Enxaguar e finalizar", d: "Leave-in + óleo nas pontas.", time: "5 min" },
    ],
    tip: "Domingo é dia de cuidar de você sem pressa ✦",
  },
};

const PRODUCTS = [
  { name: "Shampoo hidratante", brand: "Use diariamente", price: "Suave • Sem sulfato" },
  { name: "Máscara nutritiva", brand: "1-2x por semana", price: "Manteigas vegetais" },
  { name: "Leave-in finalizador", brand: "Após cada lavagem", price: "Proteção térmica" },
  { name: "Óleo capilar", brand: "Pontas secas", price: "Argan ou jojoba" },
];

const FOCUS = [
  { i: Sparkles, label: "Crescimento" },
  { i: Droplet, label: "Hidratação", active: true },
  { i: Wind, label: "Antifrizz" },
  { i: Shield, label: "Reconstrução" },
];

const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function Cabelo() {
  const todayIdx = new Date().getDay();
  const [day, setDay] = useState(todayIdx);
  const plan = WEEK[day];
  const [done, setDone] = useState<Set<number>>(new Set());

  const toggle = (i: number) => {
    setDone((p) => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; });
  };

  const progress = Math.round((done.size / plan.steps.length) * 100);

  return (
    <AppShell>
      <ScreenHeader title="Cuidado capilar" subtitle="Seu cronograma premium da semana" back="/" />

      <section className="px-5">
        <div className="rounded-3xl overflow-hidden shadow-card mb-4 relative">
          <img src={cabeloHero} alt="Cabelo" className="w-full h-44 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"/>
          <div className="absolute bottom-3 left-4 text-white">
            <p className="text-[10px] tracking-[0.3em] opacity-80">HOJE</p>
            <p className="font-serif text-2xl">{plan.type}</p>
            <p className="text-[11px] opacity-90">{plan.desc}</p>
          </div>
        </div>

        {/* week tabs */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar mb-4">
          {DAYS.map((d, i) => (
            <button key={i} onClick={() => { setDay(i); setDone(new Set()); }}
              className={`shrink-0 flex flex-col items-center px-3 py-2 rounded-2xl min-w-[52px] transition-all ${
                day === i ? "bg-gradient-primary text-white shadow-glow" : "bg-white border border-border text-foreground"}`}>
              <span className="text-[10px] opacity-80">{d}</span>
              <span className="text-[10px] mt-0.5 font-semibold">{WEEK[i].type.split(" ")[0]}</span>
            </button>
          ))}
        </div>

        <p className="text-xs font-semibold mb-2">Foco do mês</p>
        <div className="grid grid-cols-4 gap-2">
          {FOCUS.map((f) => (
            <button key={f.label} className={`p-2.5 rounded-2xl text-center ${f.active ? "bg-secondary border-2 border-primary" : "bg-white border border-border"}`}>
              <f.i className={`size-5 mx-auto ${f.active ? "text-primary" : "text-muted-foreground"}`} />
              <p className="text-[10px] mt-1 font-semibold">{f.label}</p>
            </button>
          ))}
        </div>
      </section>

      {/* progress */}
      <section className="px-5 mt-5">
        <div className="bg-white rounded-2xl p-4 shadow-card flex items-center gap-4">
          <div className="relative size-16">
            <svg viewBox="0 0 70 70" className="-rotate-90 size-16">
              <circle cx="35" cy="35" r="28" stroke="oklch(0.96 0.025 15)" strokeWidth="6" fill="none" />
              <circle cx="35" cy="35" r="28" stroke="oklch(0.68 0.16 12)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={176} strokeDashoffset={176 - (176 * progress) / 100} />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center font-serif text-base text-primary">{progress}%</span>
          </div>
          <div className="flex-1 text-[11px] space-y-1">
            <p className="font-semibold text-sm text-foreground">Rotina de hoje • {plan.type}</p>
            <p className="text-muted-foreground">{done.size} de {plan.steps.length} etapas concluídas</p>
            <p className="flex items-center gap-1.5 text-rose-gold"><Sparkles className="size-3"/> {plan.tip}</p>
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">Passo a passo</h3>
        <div className="space-y-3">
          {plan.steps.map((s, i) => {
            const isDone = done.has(i);
            return (
              <button key={i} onClick={() => toggle(i)} className="w-full bg-white rounded-2xl shadow-card p-3 flex items-center gap-3 text-left transition-all">
                <div className={`size-9 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isDone ? "bg-success text-white" : "bg-primary text-white"}`}>
                  {isDone ? <Check className="size-4"/> : i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-semibold ${isDone ? "line-through text-muted-foreground" : ""}`}>{s.t}</p>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">{s.d}</p>
                  <p className="text-[10px] text-primary mt-0.5">⏱ {s.time}</p>
                </div>
                <ChevronRight className="size-4 text-muted-foreground"/>
              </button>
            );
          })}
        </div>
      </section>

      {/* products */}
      <section className="px-5 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg flex items-center gap-2"><ShoppingBag className="size-4 text-primary"/> Produtos sugeridos</h3>
          <span className="text-[10px] text-muted-foreground">Para sua rotina</span>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-card mb-3">
          <img src={products} alt="Produtos" className="w-full h-32 object-cover" loading="lazy" width={1024} height={768} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {PRODUCTS.map((p) => (
            <div key={p.name} className="bg-white rounded-2xl p-3 shadow-card">
              <p className="text-sm font-semibold leading-tight">{p.name}</p>
              <p className="text-[10px] text-rose-gold mt-0.5">{p.brand}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{p.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-6">
        <button onClick={() => setDone(new Set(plan.steps.map((_, i) => i)))}
          className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2">
          <Check className="size-4"/> Marcar rotina completa
        </button>
      </section>
    </AppShell>
  );
}
