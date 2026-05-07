import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Flame, Leaf, Dumbbell, Play, MoreVertical, ChevronRight, Clock, BarChart3 } from "lucide-react";
import squat from "@/assets/exercise-squat.jpg";

export const Route = createFileRoute("/treinos")({
  head: () => ({ meta: [{ title: "Treinos — Aestra" }, { name: "description", content: "Foco, disciplina e consistência no seu plano de treino." }] }),
  component: Treinos,
});

const exercises = [
  { n: "1. Agachamento livre", series: "4 séries • 12 repetições", rest: "60s" },
  { n: "2. Leg press 45°", series: "4 séries • 12 repetições", rest: "60s" },
  { n: "3. Avanço alternado", series: "3 séries • 12 repetições", rest: "45s" },
  { n: "4. Cadeira extensora", series: "3 séries • 15 repetições", rest: "45s" },
  { n: "5. Elevação pélvica", series: "4 séries • 15 repetições", rest: "60s" },
  { n: "6. Mesa flexora", series: "3 séries • 15 repetições", rest: "45s" },
];

function Treinos() {
  return (
    <AppShell>
      <ScreenHeader title="Treinos" subtitle="Foco, disciplina e consistência." back="/" />

      <section className="px-5 grid grid-cols-3 gap-2">
        {[{i:Flame,t:"Emagrecer",s:"Queima",a:true},{i:Leaf,t:"Manter peso",s:"Equilíbrio"},{i:Dumbbell,t:"Ganhar massa",s:"Hipertrofia"}].map(g=>(
          <button key={g.t} className={`p-3 rounded-2xl text-center ${g.a?"bg-secondary border-2 border-primary":"bg-white border border-border"}`}>
            <g.i className={`size-5 mx-auto ${g.a?"text-primary":"text-muted-foreground"}`}/>
            <p className={`text-[11px] mt-1 font-semibold ${g.a?"text-primary":""}`}>{g.t}</p>
            <p className="text-[9px] text-muted-foreground">{g.s}</p>
          </button>
        ))}
      </section>

      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <p className="text-center text-xs font-semibold mb-2">Segunda-feira • Inferior (pernas e glúteos)</p>
          <div className="flex justify-around text-center text-[11px]">
            <div><Clock className="size-4 text-primary mx-auto"/><p className="font-semibold mt-0.5">45 min</p><p className="text-muted-foreground text-[10px]">Duração</p></div>
            <div><BarChart3 className="size-4 text-primary mx-auto"/><p className="font-semibold mt-0.5">Média</p><p className="text-muted-foreground text-[10px]">Intensidade</p></div>
            <div><Flame className="size-4 text-primary mx-auto"/><p className="font-semibold mt-0.5">350 kcal</p><p className="text-muted-foreground text-[10px]">Gasto</p></div>
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">Exercícios do dia</h3>
        <div className="space-y-3">
          {exercises.map((e,i)=>(
            <div key={e.n} className="bg-white rounded-2xl shadow-card p-2 flex items-center gap-3">
              <img src={squat} alt={e.n} className="size-16 rounded-xl object-cover" loading="lazy" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{e.n}</p>
                <p className="text-[11px] text-muted-foreground">{e.series}</p>
                <p className="text-[10px] text-muted-foreground">Descanso: {e.rest}</p>
              </div>
              <MoreVertical className="size-4 text-muted-foreground"/>
              <ChevronRight className="size-4 text-muted-foreground"/>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <button className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2">
          <Play className="size-4 fill-white"/> Iniciar treino
        </button>
      </section>
    </AppShell>
  );
}
