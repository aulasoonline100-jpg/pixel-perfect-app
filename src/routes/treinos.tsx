import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Flame, Leaf, Dumbbell, Play, ChevronRight, ChevronLeft, Clock, BarChart3, Pause, Plus, Minus, Sparkles, Heart, X, Check } from "lucide-react";
import { useState, useEffect } from "react";
import squat from "@/assets/exercise-squat.jpg";

export const Route = createFileRoute("/treinos")({
  head: () => ({ meta: [{ title: "Treinos — Aestra" }, { name: "description", content: "Foco, disciplina e consistência no seu plano de treino." }] }),
  component: Treinos,
});

const goals = [
  { key: "emagrecer", i: Flame, t: "Emagrecer", s: "Queima", rest: 35, sets: 3 },
  { key: "manter", i: Leaf, t: "Manter peso", s: "Equilíbrio", rest: 50, sets: 3 },
  { key: "massa", i: Dumbbell, t: "Ganhar massa", s: "Hipertrofia", rest: 75, sets: 4 },
] as const;

const weekPlans: Record<string, { day: string; focus: string; exercises: { n: string; reps: string; tip: string }[] }[]> = {
  emagrecer: [
    { day: "SEG", focus: "Inferior + cardio", exercises: [
      { n: "Agachamento jump", reps: "20 reps", tip: "Aterrissagem suave, joelhos alinhados." },
      { n: "Avanço alternado rápido", reps: "20 reps", tip: "Mantenha o tronco ereto." },
      { n: "Burpee", reps: "15 reps", tip: "Respire forte. Ritmo constante." },
      { n: "Mountain climber", reps: "30s", tip: "Quadril estável, pernas rápidas." },
      { n: "Polichinelo", reps: "40 reps", tip: "Braços completos, leveza." },
      { n: "Prancha lateral", reps: "30s cada lado", tip: "Quadril alto, abs firme." },
    ]},
    { day: "TER", focus: "HIIT total", exercises: [
      { n: "Jumping jack", reps: "45s" , tip: "Coordene braço e perna."},
      { n: "Skipping alto", reps: "30s", tip: "Joelhos na altura do quadril." },
      { n: "Agachamento sumô", reps: "20 reps", tip: "Pés afastados, ponta para fora." },
      { n: "Flexão na parede", reps: "15 reps", tip: "Cotovelos próximos ao corpo." },
      { n: "Abdominal bicicleta", reps: "30 reps", tip: "Cotovelo encontra joelho oposto." },
    ]},
    { day: "QUA", focus: "Cardio leve", exercises: [
      { n: "Caminhada acelerada", reps: "30 min", tip: "Postura ereta, ritmo firme." },
      { n: "Alongamento dinâmico", reps: "10 min", tip: "Movimentos amplos e leves." },
    ]},
    { day: "QUI", focus: "Inferior queima", exercises: [
      { n: "Agachamento livre", reps: "20 reps", tip: "Quadril para trás, joelho alinhado." },
      { n: "Elevação pélvica", reps: "20 reps", tip: "Aperte os glúteos no topo." },
      { n: "Cadeira na parede", reps: "45s", tip: "Coxa paralela ao chão." },
      { n: "Avanço estacionário", reps: "20 reps", tip: "Joelho não passa do pé." },
      { n: "Glute kickback", reps: "20 cada", tip: "Movimento curto e firme." },
    ]},
    { day: "SEX", focus: "Superior queima", exercises: [
      { n: "Flexão de joelhos", reps: "15 reps", tip: "Cotovelos a 45°." },
      { n: "Tríceps no banco", reps: "15 reps", tip: "Cotovelos próximos." },
      { n: "Remada com garrafa", reps: "20 reps", tip: "Aperte as escápulas." },
      { n: "Elevação lateral", reps: "20 reps", tip: "Movimento controlado." },
    ]},
    { day: "SÁB", focus: "Mobilidade", exercises: [
      { n: "Yoga flow", reps: "20 min", tip: "Respiração profunda em cada movimento." },
      { n: "Alongamento total", reps: "15 min", tip: "Mantenha 30s cada postura." },
    ]},
    { day: "DOM", focus: "Descanso ativo", exercises: [
      { n: "Caminhada leve", reps: "20 min", tip: "Apenas respire e relaxe." },
    ]},
  ],
  manter: [
    { day: "SEG", focus: "Pernas e glúteos", exercises: [
      { n: "Agachamento livre", reps: "12 reps", tip: "Desça com controle." },
      { n: "Leg press", reps: "12 reps", tip: "Não estenda totalmente o joelho." },
      { n: "Avanço alternado", reps: "12 reps", tip: "Tronco ereto sempre." },
      { n: "Cadeira extensora", reps: "15 reps", tip: "Pico no topo." },
      { n: "Elevação pélvica", reps: "15 reps", tip: "Aperte os glúteos." },
    ]},
    { day: "TER", focus: "Costas e bíceps", exercises: [
      { n: "Puxada frente", reps: "12 reps", tip: "Escápulas firmes." },
      { n: "Remada baixa", reps: "12 reps", tip: "Cotovelo colado ao corpo." },
      { n: "Rosca direta", reps: "12 reps", tip: "Sem balanço." },
    ]},
    { day: "QUA", focus: "Cardio", exercises: [
      { n: "Esteira", reps: "30 min", tip: "Inclinação leve." },
      { n: "Bike", reps: "15 min", tip: "Cadência constante." },
    ]},
    { day: "QUI", focus: "Pernas variação", exercises: [
      { n: "Stiff", reps: "12 reps", tip: "Costas neutras." },
      { n: "Mesa flexora", reps: "15 reps", tip: "Movimento completo." },
      { n: "Abdução de quadril", reps: "15 reps", tip: "Sem inclinar tronco." },
    ]},
    { day: "SEX", focus: "Peito e tríceps", exercises: [
      { n: "Supino reto", reps: "12 reps", tip: "Cotovelos a 45°." },
      { n: "Crucifixo", reps: "12 reps", tip: "Movimento amplo." },
      { n: "Tríceps corda", reps: "15 reps", tip: "Cotovelo fixo." },
    ]},
    { day: "SÁB", focus: "Cardio leve", exercises: [
      { n: "Caminhada", reps: "40 min", tip: "Ritmo confortável." },
    ]},
    { day: "DOM", focus: "Descanso", exercises: [
      { n: "Alongamento", reps: "20 min", tip: "Foque na respiração." },
    ]},
  ],
  massa: [
    { day: "SEG", focus: "Pernas hipertrofia", exercises: [
      { n: "Agachamento livre pesado", reps: "8 reps", tip: "Carga progressiva." },
      { n: "Leg press 45°", reps: "10 reps", tip: "Amplitude completa." },
      { n: "Avanço com halter", reps: "10 cada", tip: "Carga moderada." },
      { n: "Cadeira extensora", reps: "12 reps", tip: "Pico de contração." },
      { n: "Elevação pélvica com barra", reps: "10 reps", tip: "Quadril alto." },
      { n: "Mesa flexora", reps: "12 reps", tip: "Negativa lenta." },
    ]},
    { day: "TER", focus: "Costas e bíceps", exercises: [
      { n: "Barra fixa", reps: "8 reps", tip: "Pegada firme." },
      { n: "Remada curvada", reps: "10 reps", tip: "Cotovelos próximos." },
      { n: "Pulldown", reps: "10 reps", tip: "Escápulas baixas." },
      { n: "Rosca scott", reps: "10 reps", tip: "Sem impulso." },
      { n: "Rosca martelo", reps: "12 reps", tip: "Cotovelo fixo." },
    ]},
    { day: "QUA", focus: "Recuperação", exercises: [
      { n: "Cardio leve", reps: "20 min", tip: "Frequência baixa." },
      { n: "Mobilidade", reps: "15 min", tip: "Articulações soltas." },
    ]},
    { day: "QUI", focus: "Glúteo e posterior", exercises: [
      { n: "Hip thrust", reps: "10 reps", tip: "Pico forte no topo." },
      { n: "Stiff com halter", reps: "10 reps", tip: "Quadril para trás." },
      { n: "Cadeira abdutora", reps: "15 reps", tip: "Pico de 1s." },
      { n: "Búlgaro", reps: "10 cada", tip: "Tronco ereto." },
    ]},
    { day: "SEX", focus: "Peito ombro tríceps", exercises: [
      { n: "Supino inclinado", reps: "10 reps", tip: "Cotovelos a 45°." },
      { n: "Desenvolvimento", reps: "10 reps", tip: "Não trave o cotovelo." },
      { n: "Crucifixo declinado", reps: "12 reps", tip: "Movimento amplo." },
      { n: "Tríceps testa", reps: "12 reps", tip: "Cotovelos fixos." },
    ]},
    { day: "SÁB", focus: "Full body leve", exercises: [
      { n: "Circuito leve", reps: "30 min", tip: "Foco em forma." },
    ]},
    { day: "DOM", focus: "Descanso", exercises: [
      { n: "Alongamento", reps: "20 min", tip: "Recuperação completa." },
    ]},
  ],
};

const weekDays = ["SEG","TER","QUA","QUI","SEX","SÁB","DOM"];

function Treinos() {
  const [goal, setGoal] = useState<keyof typeof weekPlans>("emagrecer");
  const [day, setDay] = useState(0);
  const [executing, setExecuting] = useState<number | null>(null);

  const goalCfg = goals.find((g) => g.key === goal)!;
  const plan = weekPlans[goal][day];

  if (executing !== null) {
    return <ExecutionMode
      exercise={plan.exercises[executing]}
      total={plan.exercises.length}
      idx={executing}
      sets={goalCfg.sets}
      restSec={goalCfg.rest}
      onClose={() => setExecuting(null)}
      onNext={() => setExecuting((e) => (e !== null && e < plan.exercises.length - 1 ? e + 1 : null))}
    />;
  }

  return (
    <AppShell>
      <ScreenHeader title="Treinos" subtitle="Foco, disciplina, consistência." back="/" />

      {/* GOAL SELECTOR */}
      <section className="px-5 grid grid-cols-3 gap-2">
        {goals.map((g) => (
          <button
            key={g.key}
            onClick={() => { setGoal(g.key as any); setDay(0); }}
            className={`p-3 rounded-2xl text-center transition ${goal === g.key ? "bg-gradient-primary text-white shadow-glow" : "bg-white border border-border"}`}
          >
            <g.i className={`size-5 mx-auto ${goal === g.key ? "text-white" : "text-primary"}`}/>
            <p className="text-[11px] mt-1 font-semibold">{g.t}</p>
            <p className={`text-[9px] ${goal === g.key ? "text-white/80" : "text-muted-foreground"}`}>{g.s}</p>
          </button>
        ))}
      </section>

      {/* WEEK */}
      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-3 shadow-card">
          <p className="text-[10px] tracking-[0.2em] text-muted-foreground mb-2">SUA SEMANA</p>
          <div className="grid grid-cols-7 gap-1">
            {weekDays.map((d, i) => (
              <button
                key={d}
                onClick={() => setDay(i)}
                className={`py-2 rounded-xl text-[10px] font-semibold ${
                  i === day ? "bg-gradient-primary text-white shadow-glow" : "bg-secondary text-muted-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SUMMARY CARD */}
      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-card">
          <p className="text-center text-xs font-semibold mb-3">{weekDays[day]} • {plan.focus}</p>
          <div className="flex justify-around text-center text-[11px]">
            <div><Clock className="size-4 text-primary mx-auto"/><p className="font-semibold mt-0.5">45 min</p><p className="text-muted-foreground text-[10px]">Duração</p></div>
            <div><BarChart3 className="size-4 text-primary mx-auto"/><p className="font-semibold mt-0.5">{goalCfg.s}</p><p className="text-muted-foreground text-[10px]">Foco</p></div>
            <div><Flame className="size-4 text-primary mx-auto"/><p className="font-semibold mt-0.5">{goal === "massa" ? "420" : goal === "manter" ? "350" : "480"} kcal</p><p className="text-muted-foreground text-[10px]">Gasto</p></div>
          </div>
        </div>
      </section>

      {/* EXERCISES */}
      <section className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg">Exercícios do dia</h3>
          <span className="text-[10px] text-muted-foreground">{plan.exercises.length} exercícios</span>
        </div>
        <div className="space-y-3">
          {plan.exercises.map((e, i) => (
            <button
              key={i}
              onClick={() => setExecuting(i)}
              className="w-full bg-white rounded-2xl shadow-card p-2 flex items-center gap-3 text-left"
            >
              <img src={squat} alt={e.n} className="size-16 rounded-xl object-cover" loading="lazy"/>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{i+1}. {e.n}</p>
                <p className="text-[11px] text-muted-foreground">{goalCfg.sets} séries • {e.reps}</p>
                <p className="text-[10px] text-muted-foreground">Descanso: {goalCfg.rest}s</p>
              </div>
              <Heart className="size-4 text-muted-foreground"/>
              <ChevronRight className="size-4 text-muted-foreground"/>
            </button>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 mt-5 mb-3">
        <button
          onClick={() => setExecuting(0)}
          className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2"
        >
          <Play className="size-4 fill-white"/> Iniciar treino
        </button>
        <p className="text-[10px] text-center mt-2 text-muted-foreground">
          Treinos ajustados ao seu objetivo: <span className="text-primary font-semibold">{goalCfg.t}</span>
        </p>
      </section>
    </AppShell>
  );
}

function ExecutionMode({ exercise, total, idx, sets, restSec, onClose, onNext }: {
  exercise: { n: string; reps: string; tip: string };
  total: number; idx: number; sets: number; restSec: number;
  onClose: () => void; onNext: () => void;
}) {
  const [currentSet, setCurrentSet] = useState(1);
  const [reps, setReps] = useState(parseInt(exercise.reps) || 12);
  const [resting, setResting] = useState(false);
  const [restLeft, setRestLeft] = useState(restSec);
  const [paused, setPaused] = useState(false);
  const overallPct = Math.round(((idx + (currentSet - 1) / sets) / total) * 100);

  useEffect(() => {
    if (!resting || paused) return;
    if (restLeft <= 0) {
      setResting(false);
      setRestLeft(restSec);
      if (currentSet < sets) setCurrentSet(currentSet + 1);
      else { setCurrentSet(1); onNext(); }
      return;
    }
    const t = setTimeout(() => setRestLeft((r) => r - 1), 1000);
    return () => clearTimeout(t);
  }, [resting, paused, restLeft, sets, currentSet, restSec, onNext]);

  const completeSet = () => setResting(true);

  return (
    <div className="min-h-screen bg-blush">
      <div className="mx-auto max-w-[440px] min-h-screen relative pb-32">
        {/* Header */}
        <header className="px-5 pt-6 pb-4 flex items-center justify-between">
          <button onClick={onClose} className="size-10 rounded-full bg-white shadow-card flex items-center justify-center">
            <X className="size-5"/>
          </button>
          <div className="text-center">
            <p className="text-[10px] text-muted-foreground tracking-wide">EXERCÍCIO {idx+1}/{total}</p>
            <p className="text-sm font-semibold">{exercise.n}</p>
          </div>
          <div className="size-10"/>
        </header>

        {/* Image */}
        <div className="px-5">
          <div className="relative rounded-3xl overflow-hidden shadow-card">
            <img src={squat} alt={exercise.n} className="w-full h-52 object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"/>
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
              <span className="text-xs bg-white/20 backdrop-blur px-3 py-1 rounded-full">Demonstração</span>
              <span className="text-xs bg-white/20 backdrop-blur px-3 py-1 rounded-full">{exercise.reps}</span>
            </div>
          </div>
        </div>

        {/* SET */}
        <section className="px-5 mt-4">
          <p className="text-center text-sm font-bold">Série {currentSet}/{sets}</p>
          {!resting ? (
            <div className="mt-3 bg-white rounded-3xl p-6 shadow-card text-center">
              <p className="text-[10px] tracking-[0.3em] text-muted-foreground">REPETIÇÕES</p>
              <div className="relative size-44 mx-auto my-3">
                <svg viewBox="0 0 100 100" className="-rotate-90 size-44">
                  <circle cx="50" cy="50" r="44" stroke="oklch(0.96 0.025 15)" strokeWidth="6" fill="none"/>
                  <circle cx="50" cy="50" r="44" stroke="url(#g2)" strokeWidth="6" fill="none" strokeLinecap="round"
                    strokeDasharray={276} strokeDashoffset={276 - (276 * Math.min(reps, 30) / 30)}/>
                  <defs>
                    <linearGradient id="g2" x1="0" x2="1">
                      <stop offset="0%" stopColor="oklch(0.78 0.13 10)"/>
                      <stop offset="100%" stopColor="oklch(0.68 0.16 12)"/>
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif text-6xl text-primary">{reps}</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4 mt-2">
                <button onClick={() => setReps(Math.max(0, reps - 1))} className="size-12 rounded-full bg-secondary flex items-center justify-center"><Minus className="size-5 text-primary"/></button>
                <button onClick={() => setReps(reps + 1)} className="size-12 rounded-full bg-secondary flex items-center justify-center"><Plus className="size-5 text-primary"/></button>
              </div>
              <button onClick={completeSet} className="mt-5 w-full bg-gradient-primary text-white py-3.5 rounded-full font-semibold shadow-glow inline-flex items-center justify-center gap-2">
                <Check className="size-4"/> Completar série
              </button>
            </div>
          ) : (
            <div className="mt-3 bg-gradient-primary text-white rounded-3xl p-6 shadow-glow text-center">
              <p className="text-[10px] tracking-[0.3em] opacity-80">DESCANSO</p>
              <div className="font-serif text-7xl mt-2">00:{String(restLeft).padStart(2, "0")}</div>
              <p className="text-xs opacity-80 mt-2">Respire fundo. Beba água.</p>
              <button onClick={() => { setResting(false); if (currentSet < sets) setCurrentSet(currentSet+1); else { setCurrentSet(1); onNext(); } setRestLeft(restSec); }} className="mt-4 bg-white text-primary px-5 py-2 rounded-full text-xs font-bold">
                Pular descanso
              </button>
            </div>
          )}
        </section>

        {/* AESTRA TIP */}
        <section className="px-5 mt-4">
          <div className="bg-white rounded-2xl p-4 shadow-card flex items-start gap-3 border border-primary/10">
            <div className="size-9 rounded-full bg-gradient-primary flex items-center justify-center shrink-0 shadow-glow">
              <Sparkles className="size-4 text-white"/>
            </div>
            <div>
              <p className="text-[11px] font-bold text-primary">Dica da Aestra ✦</p>
              <p className="text-xs text-foreground mt-0.5">{exercise.tip}</p>
            </div>
          </div>
        </section>

        {/* PROGRESS */}
        <section className="px-5 mt-4">
          <div className="bg-white rounded-2xl p-4 shadow-card">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold">Progresso do treino</span>
              <span className="text-primary font-bold">{overallPct}%</span>
            </div>
            <div className="mt-2 h-1.5 bg-secondary rounded-full overflow-hidden">
              <div className="h-full bg-gradient-primary rounded-full transition-all" style={{ width: `${overallPct}%` }}/>
            </div>
          </div>
        </section>

        {/* CONTROLS */}
        <div className="fixed bottom-6 left-0 right-0 px-5 z-20">
          <div className="mx-auto max-w-[416px] flex gap-2">
            <button onClick={() => setPaused(!paused)} className="flex-1 bg-white border border-border py-3 rounded-full font-semibold text-sm flex items-center justify-center gap-2">
              {paused ? <Play className="size-4"/> : <Pause className="size-4"/>}
              {paused ? "Retomar" : "Pausar"}
            </button>
            <button onClick={onClose} className="px-5 text-xs text-muted-foreground">Encerrar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
