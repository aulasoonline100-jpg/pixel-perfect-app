import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Flame, Leaf, Dumbbell, Sun, Moon, Cloud, ChevronRight } from "lucide-react";
import breakfast from "@/assets/meal-breakfast.jpg";
import lunch from "@/assets/meal-lunch.jpg";
import snack from "@/assets/meal-snack.jpg";
import dinner from "@/assets/meal-dinner.jpg";

export const Route = createFileRoute("/alimentacao")({
  head: () => ({ meta: [{ title: "Alimentação — Aestra" }, { name: "description", content: "Plano alimentar personalizado e refeições do dia." }] }),
  component: Alimentacao,
});

const goals = [
  { i: Flame, label: "Emagrecer", sub: "Déficit calórico", active: true },
  { i: Leaf, label: "Manter peso", sub: "Equilíbrio" },
  { i: Dumbbell, label: "Ganhar massa", sub: "Superávit calórico" },
];

const meals = [
  { i: Sun, name: "Café da manhã", title: "Aveia com frutas", time: "07:30", kcal: 350, img: breakfast },
  { i: Sun, name: "Almoço", title: "Frango grelhado, arroz integral e legumes", time: "12:30", kcal: 420, img: lunch },
  { i: Cloud, name: "Lanche da tarde", title: "Iogurte natural com frutas", time: "16:30", kcal: 180, img: snack },
  { i: Moon, name: "Jantar", title: "Salmão grelhado, batata doce e brócolis", time: "19:30", kcal: 310, img: dinner },
];

const days = ["SEG","TER","QUA","QUI","SEX","SÁB","DOM"];

function Alimentacao() {
  return (
    <AppShell>
      <ScreenHeader title="Alimentação" subtitle="Nutrir é escolher sua evolução." back="/" />

      <section className="px-5">
        <p className="text-xs font-semibold mb-2">Qual é o seu objetivo?</p>
        <div className="grid grid-cols-3 gap-2">
          {goals.map((g) => (
            <button key={g.label} className={`p-3 rounded-2xl text-center ${g.active ? "bg-secondary border-2 border-primary" : "bg-white border border-border"}`}>
              <g.i className={`size-5 mx-auto ${g.active ? "text-primary" : "text-muted-foreground"}`} />
              <p className={`text-[11px] mt-1 font-semibold ${g.active ? "text-primary" : ""}`}>{g.label}</p>
              <p className="text-[9px] text-muted-foreground">{g.sub}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-3 shadow-card">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-muted-foreground">Plano da semana</span>
            <span className="font-medium">Segunda-feira ▾</span>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((d, i) => (
              <div key={d} className={`py-2 rounded-xl text-center text-[10px] ${i===0 ? "bg-primary text-white font-semibold" : "bg-secondary text-muted-foreground"}`}>
                <div>{d}</div><div className="text-[10px]">{20+i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 mt-4 bg-white rounded-2xl p-4 shadow-card">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1"><Flame className="size-4 text-primary"/><span className="font-serif text-lg text-primary">1.450</span></span>
          <span><b>120g</b> <span className="text-muted-foreground">Proteínas</span></span>
          <span><b>135g</b> <span className="text-muted-foreground">Carbs</span></span>
          <span><b>45g</b> <span className="text-muted-foreground">Gorduras</span></span>
        </div>
        <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
          <div className="h-full bg-gradient-primary rounded-full" style={{ width: "72%" }} />
        </div>
        <div className="flex justify-between mt-1 text-[10px] text-muted-foreground">
          <span>1.045 / 1.450 kcal consumidas</span>
          <span className="text-primary font-medium">72% da meta</span>
        </div>
      </section>

      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">Suas refeições do dia</h3>
        <div className="space-y-3">
          {meals.map((m) => (
            <div key={m.name} className="bg-white rounded-2xl shadow-card p-2 flex items-center gap-3">
              <div className="size-10 rounded-xl bg-secondary flex items-center justify-center">
                <m.i className="size-4 text-primary" />
              </div>
              <img src={m.img} alt={m.title} className="size-16 rounded-xl object-cover" loading="lazy" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{m.name}</p>
                <p className="text-[11px] text-muted-foreground line-clamp-2">{m.title}</p>
                <button className="text-[10px] mt-1 text-primary border border-primary/30 rounded-full px-2 py-0.5">↻ Trocar refeição</button>
              </div>
              <div className="text-right">
                <p className="font-serif text-base text-primary leading-none">{m.kcal}</p>
                <p className="text-[10px] text-muted-foreground">kcal</p>
                <ChevronRight className="size-3.5 text-muted-foreground ml-auto mt-1" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
