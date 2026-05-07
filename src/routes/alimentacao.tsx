import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Flame, Leaf, Dumbbell, Sun, Moon, Cloud, ChevronRight, Heart, Check, X, Sparkles } from "lucide-react";
import { useState } from "react";
import breakfast from "@/assets/meal-breakfast.jpg";
import lunch from "@/assets/meal-lunch.jpg";
import snack from "@/assets/meal-snack.jpg";
import dinner from "@/assets/meal-dinner.jpg";

export const Route = createFileRoute("/alimentacao")({
  head: () => ({ meta: [{ title: "Alimentação — Aestra" }, { name: "description", content: "Plano alimentar personalizado por objetivo." }] }),
  component: Alimentacao,
});

const goals = [
  { key: "emagrecer", i: Flame, t: "Emagrecer", s: "Déficit", kcal: 1450 },
  { key: "manter", i: Leaf, t: "Manter peso", s: "Equilíbrio", kcal: 1850 },
  { key: "massa", i: Dumbbell, t: "Ganhar massa", s: "Superávit", kcal: 2500 },
] as const;

type Meal = { i: any; name: string; title: string; desc: string; time: string; kcal: number; img: string; ingredients: string[] };

const plans: Record<string, Meal[][]> = {
  emagrecer: [
    [
      { i: Sun, name: "Café da manhã", title: "Iogurte natural com frutas vermelhas", desc: "Light e nutritivo", time: "07:30", kcal: 220, img: breakfast, ingredients: ["1 pote iogurte natural", "100g frutas vermelhas", "1 colher chia"] },
      { i: Sun, name: "Almoço", title: "Frango grelhado, salada e arroz integral", desc: "Proteína magra", time: "12:30", kcal: 380, img: lunch, ingredients: ["120g frango", "Salada verde", "3 col arroz integral"] },
      { i: Cloud, name: "Lanche da tarde", title: "Maçã com 10 castanhas", desc: "Energia limpa", time: "16:30", kcal: 150, img: snack, ingredients: ["1 maçã", "10 castanhas"] },
      { i: Moon, name: "Jantar", title: "Peixe grelhado e brócolis no vapor", desc: "Leve para a noite", time: "19:30", kcal: 280, img: dinner, ingredients: ["150g peixe branco", "Brócolis no vapor", "Limão"] },
    ],
    [ // ter
      { i: Sun, name: "Café da manhã", title: "Vitamina de banana com aveia", desc: "Saciedade", time: "07:30", kcal: 240, img: breakfast, ingredients: ["1 banana", "2 col aveia", "Leite desnatado"] },
      { i: Sun, name: "Almoço", title: "Salada completa com atum", desc: "Frescor", time: "12:30", kcal: 360, img: lunch, ingredients: ["Atum em água", "Folhas verdes", "Tomate", "Azeite"] },
      { i: Cloud, name: "Lanche da tarde", title: "Iogurte com 1 fruta", desc: "Cremoso", time: "16:30", kcal: 130, img: snack, ingredients: ["Iogurte", "Pera"] },
      { i: Moon, name: "Jantar", title: "Omelete de claras com tomate", desc: "Proteína leve", time: "19:30", kcal: 250, img: dinner, ingredients: ["3 claras + 1 ovo", "Tomate", "Cebolinha"] },
    ],
  ],
  manter: [
    [
      { i: Sun, name: "Café da manhã", title: "Ovos mexidos, pão integral e fruta", desc: "Completo", time: "07:30", kcal: 350, img: breakfast, ingredients: ["2 ovos", "2 fatias pão", "1 fruta"] },
      { i: Sun, name: "Almoço", title: "Frango, arroz, feijão e salada", desc: "Prato brasileiro", time: "12:30", kcal: 520, img: lunch, ingredients: ["150g frango", "Arroz", "Feijão", "Salada"] },
      { i: Cloud, name: "Lanche da tarde", title: "Vitamina de frutas com aveia", desc: "Energia", time: "16:30", kcal: 280, img: snack, ingredients: ["Banana", "Mamão", "Aveia", "Leite"] },
      { i: Moon, name: "Jantar", title: "Salmão, batata doce e brócolis", desc: "Equilibrado", time: "19:30", kcal: 420, img: dinner, ingredients: ["180g salmão", "Batata doce", "Brócolis"] },
    ],
    [
      { i: Sun, name: "Café da manhã", title: "Tapioca com queijo e fruta", desc: "Brasileiro", time: "07:30", kcal: 340, img: breakfast, ingredients: ["Tapioca", "Queijo branco", "Fruta"] },
      { i: Sun, name: "Almoço", title: "Macarrão integral com frango", desc: "Prática", time: "12:30", kcal: 510, img: lunch, ingredients: ["Macarrão integral", "Frango", "Molho tomate"] },
      { i: Cloud, name: "Lanche da tarde", title: "Sanduíche natural", desc: "Sustento", time: "16:30", kcal: 290, img: snack, ingredients: ["Pão integral", "Frango desfiado", "Alface"] },
      { i: Moon, name: "Jantar", title: "Wrap de tilápia", desc: "Diferente", time: "19:30", kcal: 410, img: dinner, ingredients: ["Wrap integral", "Tilápia", "Vegetais"] },
    ],
  ],
  massa: [
    [
      { i: Sun, name: "Café da manhã", title: "Omelete 4 ovos com queijo e pão", desc: "Energia densa", time: "07:30", kcal: 600, img: breakfast, ingredients: ["4 ovos", "Queijo", "Presunto", "Pão integral"] },
      { i: Sun, name: "Almoço", title: "Frango 200g, arroz, feijão e batata", desc: "Volume", time: "12:30", kcal: 780, img: lunch, ingredients: ["200g frango", "Arroz", "Feijão", "Batata doce", "Salada"] },
      { i: Cloud, name: "Lanche da tarde", title: "Vitamina com whey e aveia", desc: "Hipercalórica", time: "16:30", kcal: 450, img: snack, ingredients: ["Whey protein", "Aveia", "Banana", "Leite integral"] },
      { i: Moon, name: "Jantar", title: "Salmão 200g, batata doce grande", desc: "Recuperação", time: "19:30", kcal: 620, img: dinner, ingredients: ["200g salmão", "Batata doce grande", "Salada com azeite"] },
    ],
    [
      { i: Sun, name: "Café da manhã", title: "Panquecas proteicas com mel", desc: "Carboidrato", time: "07:30", kcal: 580, img: breakfast, ingredients: ["Aveia", "Whey", "Banana", "Mel"] },
      { i: Sun, name: "Almoço", title: "Carne vermelha com batata", desc: "Ferro e proteína", time: "12:30", kcal: 760, img: lunch, ingredients: ["180g patinho", "Batata", "Arroz", "Salada"] },
      { i: Cloud, name: "Lanche da tarde", title: "Sanduíche reforçado", desc: "Densidade", time: "16:30", kcal: 470, img: snack, ingredients: ["Pão integral 4 fatias", "Frango", "Queijo", "Abacate"] },
      { i: Moon, name: "Jantar", title: "Bife com macarrão integral", desc: "Volume", time: "19:30", kcal: 640, img: dinner, ingredients: ["Bife", "Macarrão integral", "Molho", "Queijo ralado"] },
    ],
  ],
};

const dayLabels = ["SEG","TER","QUA","QUI","SEX","SÁB","DOM"];

function Alimentacao() {
  const [goal, setGoal] = useState<keyof typeof plans>("emagrecer");
  const [day, setDay] = useState(0);
  const [swap, setSwap] = useState<number | null>(null);
  const [detail, setDetail] = useState<Meal | null>(null);

  const goalCfg = goals.find((g) => g.key === goal)!;
  const meals = plans[goal][day % plans[goal].length];
  const consumed = Math.round(goalCfg.kcal * 0.72);
  const isWeekend = day >= 5;

  return (
    <AppShell>
      <ScreenHeader title="Alimentação" subtitle="Nutrir é escolher sua evolução." back="/" />

      {/* GOAL */}
      <section className="px-5">
        <p className="text-[10px] tracking-[0.2em] text-muted-foreground mb-2">SEU OBJETIVO</p>
        <div className="grid grid-cols-3 gap-2">
          {goals.map((g) => (
            <button
              key={g.key}
              onClick={() => setGoal(g.key as any)}
              className={`p-3 rounded-2xl text-center transition ${goal === g.key ? "bg-gradient-primary text-white shadow-glow" : "bg-white border border-border"}`}
            >
              <g.i className={`size-5 mx-auto ${goal === g.key ? "text-white" : "text-primary"}`}/>
              <p className="text-[11px] mt-1 font-semibold">{g.t}</p>
              <p className={`text-[9px] ${goal === g.key ? "text-white/80" : "text-muted-foreground"}`}>{g.s}</p>
            </button>
          ))}
        </div>
      </section>

      {/* WEEK */}
      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-3 shadow-card">
          <div className="flex items-center justify-between text-xs mb-2">
            <span className="text-muted-foreground text-[10px] tracking-[0.2em]">PLANO DA SEMANA</span>
            {isWeekend && <span className="text-[10px] text-rose-gold font-semibold">✨ Fim de semana flexível</span>}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {dayLabels.map((d, i) => (
              <button
                key={d}
                onClick={() => setDay(i)}
                className={`py-2 rounded-xl text-center text-[10px] font-semibold ${
                  i === day ? "bg-gradient-primary text-white shadow-glow" : "bg-secondary text-muted-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* MACROS */}
      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground tracking-wide">CALORIAS</p>
              <p className="font-serif text-2xl text-primary flex items-center gap-1">
                <Flame className="size-5"/> {consumed.toLocaleString("pt-BR")}
                <span className="text-xs text-muted-foreground font-sans">/ {goalCfg.kcal.toLocaleString("pt-BR")}</span>
              </p>
            </div>
            <div className="text-right text-[10px] text-muted-foreground">
              <p>Restam</p>
              <p className="font-bold text-foreground text-sm">{(goalCfg.kcal - consumed).toLocaleString("pt-BR")} kcal</p>
            </div>
          </div>
          <div className="mt-3 h-2 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-primary rounded-full" style={{ width: "72%" }}/>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-[10px] text-center">
            {[["Proteínas", goal === "massa" ? "180g" : goal === "manter" ? "120g" : "100g"], ["Carbs", goal === "massa" ? "280g" : goal === "manter" ? "180g" : "120g"], ["Gorduras", goal === "massa" ? "85g" : goal === "manter" ? "60g" : "45g"]].map(([k,v])=>(
              <div key={k} className="bg-blush rounded-lg py-1.5">
                <p className="font-bold text-primary">{v}</p>
                <p className="text-muted-foreground">{k}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEALS */}
      <section className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg">Suas refeições do dia</h3>
          <span className="text-[10px] text-muted-foreground">{dayLabels[day]} • {goalCfg.t}</span>
        </div>
        <div className="space-y-3">
          {meals.map((m, i) => (
            <article key={i} className="bg-white rounded-2xl shadow-card overflow-hidden">
              <button onClick={() => setDetail(m)} className="w-full flex items-center gap-3 p-2 text-left">
                <img src={m.img} alt={m.title} className="size-20 rounded-xl object-cover" loading="lazy"/>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <m.i className="size-3 text-primary"/> {m.name} • {m.time}
                    {isWeekend && i === 1 && <span className="text-rose-gold">• 🎁 Flexível</span>}
                  </div>
                  <p className="text-sm font-semibold mt-0.5 truncate">{m.title}</p>
                  <p className="text-[11px] text-muted-foreground line-clamp-1">{m.desc}</p>
                </div>
                <div className="text-right pr-2">
                  <p className="font-serif text-lg text-primary leading-none">{m.kcal}</p>
                  <p className="text-[10px] text-muted-foreground">kcal</p>
                </div>
              </button>
              <div className="border-t border-border px-3 py-2 flex items-center justify-between">
                <button onClick={() => setSwap(i)} className="text-[11px] text-primary font-semibold flex items-center gap-1">
                  ↻ Trocar refeição
                </button>
                <button className="text-[11px] text-muted-foreground flex items-center gap-1">
                  <Check className="size-3"/> Marcar feita
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SWAP MODAL */}
      {swap !== null && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-end" onClick={() => setSwap(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[440px] mx-auto bg-blush rounded-t-3xl max-h-[85vh] overflow-y-auto">
            <div className="sticky top-0 bg-blush px-5 pt-4 pb-3 flex items-center justify-between border-b border-border">
              <button onClick={() => setSwap(null)}><X className="size-5"/></button>
              <p className="font-semibold">Trocar refeição</p>
              <span className="text-[10px] text-primary font-bold">{meals[swap].name}</span>
            </div>
            <div className="px-5 py-3 flex gap-2 text-[11px]">
              {["Todas opções", "⭐ Favoritas", "🕐 Mais usadas"].map((t, i) => (
                <button key={t} className={`px-3 py-1.5 rounded-full ${i === 0 ? "bg-gradient-primary text-white" : "bg-white border border-border"}`}>{t}</button>
              ))}
            </div>
            <div className="px-5 pb-6 space-y-2">
              {plans[goal].flat().filter((m) => m.name === meals[swap].name).slice(0, 8).map((m, idx) => (
                <button key={idx} onClick={() => setSwap(null)} className={`w-full bg-white rounded-2xl p-2 shadow-card flex items-center gap-3 ${idx === 0 ? "border-2 border-primary" : ""}`}>
                  <img src={m.img} alt="" className="size-16 rounded-xl object-cover"/>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold">{m.title}</p>
                    <p className="text-[11px] text-muted-foreground line-clamp-1">{m.ingredients.join(" • ")}</p>
                    <p className="text-[10px] text-primary mt-0.5">{m.kcal} kcal</p>
                  </div>
                  <Heart className="size-4 text-muted-foreground"/>
                </button>
              ))}
              <p className="text-[10px] text-center text-muted-foreground pt-2">A alteração será aplicada apenas para hoje.</p>
            </div>
          </div>
        </div>
      )}

      {/* DETAIL MODAL */}
      {detail && (
        <div className="fixed inset-0 z-[60] bg-black/40 flex items-end" onClick={() => setDetail(null)}>
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[440px] mx-auto bg-blush rounded-t-3xl max-h-[85vh] overflow-y-auto">
            <div className="relative">
              <img src={detail.img} alt="" className="w-full h-56 object-cover"/>
              <button onClick={() => setDetail(null)} className="absolute top-4 right-4 size-10 rounded-full bg-white/90 backdrop-blur shadow-card flex items-center justify-center"><X className="size-5"/></button>
            </div>
            <div className="px-5 py-5">
              <p className="text-[10px] text-muted-foreground tracking-wide">{detail.name} • {detail.time}</p>
              <h2 className="font-serif text-2xl mt-1">{detail.title}</h2>
              <div className="grid grid-cols-4 gap-2 mt-4 text-center text-[11px]">
                {[[detail.kcal, "kcal"], ["35g", "Prot"], ["40g", "Carb"], ["12g", "Gord"]].map(([v,l]) => (
                  <div key={l} className="bg-white rounded-xl py-2 shadow-card">
                    <p className="font-bold text-primary">{v}</p>
                    <p className="text-muted-foreground text-[10px]">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <p className="text-xs font-bold mb-2">Ingredientes</p>
                <div className="space-y-1.5">
                  {detail.ingredients.map((ing) => (
                    <div key={ing} className="flex items-center gap-2 text-xs">
                      <Check className="size-3.5 text-primary"/> {ing}
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-5 bg-white rounded-2xl p-4 flex items-start gap-3 border border-primary/10">
                <Sparkles className="size-4 text-primary shrink-0 mt-0.5"/>
                <p className="text-xs">Coma com calma. Mastigue 20x. Sua digestão começa na boca.</p>
              </div>
              <button onClick={() => setDetail(null)} className="mt-5 w-full bg-gradient-primary text-white py-3.5 rounded-full font-semibold shadow-glow">Marcar como feita</button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
