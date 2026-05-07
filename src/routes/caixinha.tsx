import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Flame, Gift, Heart, Star, ChevronRight, Sparkles } from "lucide-react";
import caixinha from "@/assets/card-caixinha.jpg";

export const Route = createFileRoute("/caixinha")({
  head: () => ({ meta: [{ title: "Caixinha do dia — Aestra" }, { name: "description", content: "Pequenas recompensas criam grandes transformações." }] }),
  component: Caixinha,
});

const days = ["S","T","Q","Q","S","S","D"];
const recent = [
  { i: Heart, t: "Mensagem especial", d: "Ontem" },
  { i: Star, t: "+10 pontos", d: "2 dias" },
  { i: Sparkles, t: "Dica autocuidado", d: "3 dias" },
  { i: Gift, t: "Desafio exclusivo", d: "4 dias" },
];

function Caixinha() {
  return (
    <AppShell>
      <ScreenHeader title="Caixinha do dia ✨" subtitle="Pequenas recompensas criam grandes transformações." back="/" />

      <section className="px-5">
        <div className="bg-white rounded-3xl p-4 shadow-card flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground">Seu streak</p>
            <p className="font-serif text-2xl text-primary flex items-center gap-1"><Flame className="size-5"/> 12 <span className="text-xs text-muted-foreground font-sans">dias</span></p>
            <div className="flex gap-1 mt-2">
              {days.map((d, i) => (
                <div key={i} className="text-center">
                  <p className="text-[9px] text-muted-foreground">{d}</p>
                  <div className={`size-5 rounded-full flex items-center justify-center text-[9px] mt-0.5 ${i<6?"bg-primary text-white":"border border-border"}`}>
                    {i<6?"✓":""}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground">Próxima recompensa</p>
            <Gift className="size-8 text-primary mx-auto mt-1"/>
            <p className="text-xs font-semibold mt-1">3 dias</p>
          </div>
        </div>
      </section>

      <section className="px-5 mt-4">
        <div className="rounded-3xl bg-secondary p-4 shadow-card relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="font-serif text-xl">Sua caixinha está esperando! 💝</h3>
              <p className="text-xs text-muted-foreground mt-1">Abra agora e descubra sua surpresa de hoje.</p>
              <button className="mt-3 bg-gradient-primary text-white px-4 py-2 rounded-full text-xs font-semibold shadow-glow inline-flex items-center gap-1">
                Abrir caixinha <ChevronRight className="size-3"/>
              </button>
            </div>
            <img src={caixinha} alt="Caixinha" className="size-28 rounded-2xl object-cover" loading="lazy"/>
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-serif text-lg">Suas recompensas recentes</h3>
          <button className="text-xs text-primary">Ver todas</button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {recent.map((r) => (
            <div key={r.t} className="bg-white rounded-2xl p-3 shadow-card text-center">
              <div className="size-10 rounded-full bg-secondary mx-auto flex items-center justify-center"><r.i className="size-5 text-primary"/></div>
              <p className="text-[10px] font-semibold mt-2 leading-tight">{r.t}</p>
              <p className="text-[9px] text-muted-foreground">{r.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">Como funciona</h3>
        <div className="space-y-2">
          {[
            "Abra sua caixinha todos os dias",
            "Complete suas rotinas",
            "Ganhe recompensas exclusivas",
            "Evolua cada dia mais",
          ].map((t, i) => (
            <div key={t} className="bg-white rounded-2xl p-3 shadow-card flex items-center gap-3">
              <span className="size-7 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center">{i+1}</span>
              <p className="text-xs flex-1">{t}</p>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
