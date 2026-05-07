import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { ChevronRight, Sparkles, Bath, Heart, Zap, Leaf, Flower } from "lucide-react";
import banhoHero from "@/assets/banho-hero.jpg";

export const Route = createFileRoute("/banho")({
  head: () => ({ meta: [{ title: "Banho Premium — Aestra" }, { name: "description", content: "Seu momento de autocuidado e renovação." }] }),
  component: Banho,
});

const modes = [
  { i: Bath, label: "Banho Premium", sub: "Rotina completa", active: true },
  { i: Flower, label: "Relaxante", sub: "Acalma a mente" },
  { i: Zap, label: "Energizante", sub: "Mais energia" },
  { i: Heart, label: "Autoestima", sub: "Eleve sua confiança" },
  { i: Leaf, label: "Limpeza", sub: "Renove energias" },
];

function Banho() {
  return (
    <AppShell>
      <ScreenHeader
        title="Banho Premium"
        subtitle="Seu momento de autocuidado e renovação"
        back="/"
        right={<span className="text-[10px] bg-secondary text-primary px-3 py-1 rounded-full font-semibold flex items-center gap-1"><Sparkles className="size-3"/> Premium</span>}
      />

      <section className="px-5">
        <p className="text-xs font-semibold mb-2">Escolha o seu momento</p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-2">
          {modes.map((m) => (
            <button key={m.label} className={`shrink-0 w-24 p-3 rounded-2xl text-center ${m.active ? "bg-secondary border-2 border-primary" : "bg-white border border-border"}`}>
              <m.i className={`size-5 mx-auto ${m.active ? "text-primary" : "text-muted-foreground"}`} />
              <p className="text-[11px] mt-1 font-semibold">{m.label}</p>
              <p className="text-[9px] text-muted-foreground leading-tight mt-0.5">{m.sub}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 mt-3">
        <div className="rounded-3xl overflow-hidden shadow-card relative">
          <img src={banhoHero} alt="Banho Premium" className="w-full h-56 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="font-serif text-2xl">Banho Premium</h3>
            <p className="text-xs opacity-90">Rotina completa para cuidar de você dos cabelos aos pés.</p>
          </div>
        </div>
      </section>

      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-card grid grid-cols-4 text-center text-[11px] gap-2">
          <div><p className="text-muted-foreground text-[10px]">Duração</p><p className="font-semibold">30 min</p></div>
          <div><p className="text-muted-foreground text-[10px]">Nível</p><p className="font-semibold">Todos</p></div>
          <div><p className="text-muted-foreground text-[10px]">Foco</p><p className="font-semibold">Cuidado</p></div>
          <div><p className="text-muted-foreground text-[10px]">Experiência</p><p className="font-semibold">Luxo</p></div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <p className="text-xs font-semibold mb-3">O que está incluso</p>
        <div className="grid grid-cols-5 gap-2">
          {["Cabelo brilhante","Pele radiante","Corpo macio","Aromas","Relaxamento"].map((x)=>(
            <div key={x} className="bg-white rounded-2xl p-2 shadow-card text-center">
              <div className="size-8 rounded-full bg-secondary mx-auto flex items-center justify-center"><Sparkles className="size-4 text-primary"/></div>
              <p className="text-[9px] mt-1 leading-tight">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <button className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2">
          Começar meu banho premium <ChevronRight className="size-4"/>
        </button>
      </section>

      <section className="px-5 mt-5 space-y-3">
        {[1,2,3,6].map((step,i)=>(
          <div key={step} className="bg-white rounded-2xl p-3 shadow-card">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold">{step}. {["Preparar o ambiente","Limpeza dos cabelos","Cuidado com a pele","Finalização"][i]}</span>
              <span className="text-[10px] text-muted-foreground">Etapa {step} de 6</span>
            </div>
            <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{width:`${(step/6)*100}%`}}/>
            </div>
          </div>
        ))}
      </section>
    </AppShell>
  );
}
