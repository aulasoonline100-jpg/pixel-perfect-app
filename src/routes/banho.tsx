import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { ChevronRight, Sparkles, Bath, Heart, Zap, Leaf, Flower, Check, Music, Flame, Thermometer, ArrowLeft, Pause, Play, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AmbientPlayer, pickTrack } from "@/lib/ambient-audio";
import banhoPremium from "@/assets/banho-premium.jpg";
import banhoRelax from "@/assets/banho-relaxante.jpg";
import banhoEnergy from "@/assets/banho-energizante.jpg";
import banhoAuto from "@/assets/banho-autoestima.jpg";
import banhoEnerg from "@/assets/banho-energetica.jpg";

export const Route = createFileRoute("/banho")({
  head: () => ({ meta: [{ title: "Banho Premium — Aestra" }, { name: "description", content: "Cinco rituais imersivos para cuidar de você." }] }),
  component: Banho,
});

type Mode = {
  key: string; label: string; sub: string; icon: any;
  hero: string; tone: string; music: string;
  duration: string; level: string; focus: string; experience: string;
  desc: string;
  inclusions: string[];
  steps: { title: string; desc: string; checks: string[] }[];
};

const modes: Mode[] = [
  {
    key: "premium", label: "Banho Premium", sub: "Rotina completa", icon: Bath, hero: banhoPremium,
    tone: "Luxuoso e completo", music: "Piano relaxante",
    duration: "30 min", level: "Todos", focus: "Cuidado total", experience: "Luxo",
    desc: "Rotina completa para cuidar de você dos cabelos aos pés.",
    inclusions: ["Cabelo brilhante", "Pele radiante", "Corpo macio", "Aromas", "Relaxamento"],
    steps: [
      { title: "Preparar o ambiente", desc: "Acenda velas, baixe a luz e prepare seus produtos favoritos.", checks: ["Velas acesas", "Toalha quente", "Música suave", "Óleo essencial"] },
      { title: "Limpeza dos cabelos", desc: "Shampoo de massagem capilar e condicionador rico em nutrientes.", checks: ["Massagem no couro cabeludo", "Enxágue completo", "Condicionador nas pontas"] },
      { title: "Cuidado com a pele", desc: "Esfoliação corporal seguida de limpeza com sabonete hidratante.", checks: ["Esfoliação suave", "Sabonete hidratante", "Atenção a cotovelos e joelhos"] },
      { title: "Momento de relaxamento", desc: "Pause sob a água morna por 3 minutos. Respire fundo.", checks: ["Respiração 4-7-8", "Olhos fechados", "Presença plena"] },
      { title: "Máscara e tratamento", desc: "Aplique máscara facial e capilar enquanto a pele descansa.", checks: ["Máscara facial", "Máscara capilar", "5 minutos de pausa"] },
      { title: "Finalização", desc: "Hidratante corporal, óleo nos cabelos e perfume aveludado.", checks: ["Hidratante corporal", "Óleo capilar", "Perfume favorito"] },
    ],
  },
  {
    key: "relax", label: "Relaxante", sub: "Acalma a mente e o corpo", icon: Flower, hero: banhoRelax,
    tone: "Lento e meditativo", music: "Sons da natureza, chuva",
    duration: "25 min", level: "Todos", focus: "Acalmar", experience: "Meditativa",
    desc: "Um santuário de silêncio para desacelerar e respirar.",
    inclusions: ["Silêncio mental", "Corpo solto", "Respiração", "Aromas calmantes", "Leveza"],
    steps: [
      { title: "Criar santuário", desc: "Apague as luzes, acenda incenso e ligue sons da natureza.", checks: ["Luz baixa", "Incenso/lavanda", "Sons calmantes"] },
      { title: "Respiração de entrada", desc: "Fique 1 minuto na porta do banho respirando profundamente.", checks: ["Inspire 4s", "Segure 4s", "Expire 6s"] },
      { title: "Banho suave", desc: "Água morna, movimentos lentos, sem pressa.", checks: ["Sem pressa", "Movimentos circulares", "Atenção ao toque"] },
      { title: "Hidratação especial", desc: "Máscara capilar de lavanda + óleo corporal aquecido.", checks: ["Máscara capilar", "Óleo aquecido"] },
      { title: "Momento de silêncio", desc: "3 minutos parada, sentindo a água. Sem pensamentos.", checks: ["Olhos fechados", "Mente quieta"] },
      { title: "Encerramento com gratidão", desc: "Agradeça por esse momento que você ofereceu a si.", checks: ["3 gratidões", "Sorria", "Saia devagar"] },
    ],
  },
  {
    key: "energy", label: "Energizante", sub: "Mais energia e disposição", icon: Zap, hero: banhoEnergy,
    tone: "Refrescante", music: "Pop suave, beats positivos",
    duration: "15 min", level: "Todos", focus: "Energia", experience: "Vibrante",
    desc: "Acorde o corpo. Acorde a mulher poderosa que você é.",
    inclusions: ["Energia", "Foco", "Pele acordada", "Cabelo leve", "Frescor"],
    steps: [
      { title: "Ativar o ambiente", desc: "Abra a janela, ligue música motivadora, água em temperatura média.", checks: ["Janela aberta", "Música ON", "Citrus na água"] },
      { title: "Esfoliação ativadora", desc: "Esfoliante de café ou menta para acordar a circulação.", checks: ["Esfoliante de café", "Massagem firme"] },
      { title: "Banho com propósito", desc: "Sabonete cítrico, movimentos rápidos, respiração firme.", checks: ["Sabonete cítrico", "Movimentos rápidos"] },
      { title: "Choque de água fria", desc: "Termine com 30 segundos de água gelada. Coragem!", checks: ["30s água fria", "Respire fundo"] },
      { title: "Ativação corporal", desc: "Alongamento dinâmico ainda no chuveiro.", checks: ["Pescoço", "Ombros", "Quadril"] },
      { title: "Declaração de intenção", desc: "Diga em voz alta: hoje vai ser meu dia.", checks: ["Em voz alta", "Sorrindo", "Sentindo"] },
    ],
  },
  {
    key: "auto", label: "Autoestima", sub: "Eleve sua confiança", icon: Heart, hero: banhoAuto,
    tone: "Emocional e amoroso", music: "Afirmações cantadas",
    duration: "30 min", level: "Todos", focus: "Amor próprio", experience: "Amorosa",
    desc: "Um banho para se reapaixonar por você mesma.",
    inclusions: ["Confiança", "Amor próprio", "Brilho", "Presença", "Beleza"],
    steps: [
      { title: "Preparar com intenção", desc: "Vista um robe que ama. Acenda velas. Olhe-se no espelho.", checks: ["Robe favorito", "Velas rosas", "Olhar no espelho"] },
      { title: "Limpeza com afirmação", desc: "A cada parte do corpo, repita: eu sou amor.", checks: ["Eu sou bonita", "Eu sou capaz", "Eu sou amor"] },
      { title: "Máscara de cuidado", desc: "Máscara facial feita com carinho. Você merece.", checks: ["Máscara aplicada", "5 min descanso"] },
      { title: "Momento de escuta", desc: "Ouça uma música que te emociona. Deixe sentir.", checks: ["Música escolhida", "Permita sentir"] },
      { title: "Hidratação com amor", desc: "Hidratante aplicado com massagem amorosa em todo corpo.", checks: ["Massagem demorada", "Cada parte importa"] },
      { title: "Afirmação final", desc: "Frente ao espelho: hoje, eu escolhi me amar.", checks: ["Olhar fixo", "Voz firme", "Sorria"] },
    ],
  },
  {
    key: "energ", label: "Limpeza Energética", sub: "Renove suas energias", icon: Leaf, hero: banhoEnerg,
    tone: "Simbólico e espiritual", music: "Tigelas tibetanas",
    duration: "35 min", level: "Avançado", focus: "Limpeza", experience: "Sagrada",
    desc: "Um ritual ancestral para limpar o que não é seu.",
    inclusions: ["Renovação", "Limpeza", "Proteção", "Equilíbrio", "Paz"],
    steps: [
      { title: "Preparar espaço sagrado", desc: "Cristais, sálvia, sal grosso, vela branca.", checks: ["Cristal escolhido", "Sálvia/Palo Santo", "Vela branca"] },
      { title: "Banho de ervas ou sal", desc: "Prepare uma infusão de alecrim, arruda e sal grosso.", checks: ["Infusão pronta", "Sal grosso adicionado"] },
      { title: "Limpeza descendente", desc: "Despeje a água da cabeça aos pés. Pesa sai pelos pés.", checks: ["Da cabeça aos pés", "Visualize saindo", "Pés firmes no chão"] },
      { title: "Pausa no silêncio", desc: "Fique parada 2 minutos sentindo a leveza chegar.", checks: ["Silêncio", "Sentindo o corpo"] },
      { title: "Enxágue final com intenção", desc: "Água limpa, dizendo: tudo que não me serve, vai embora.", checks: ["Água limpa", "Intenção firme"] },
      { title: "Selamento energético", desc: "Vista branco. Acenda vela. Agradeça em voz alta.", checks: ["Roupa branca", "Vela acesa", "Gratidão dita"] },
    ],
  },
];

function Banho() {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const mode = modes[active];

  if (done) return <Completion mode={mode} onClose={() => { setDone(false); setRunning(false); setStep(0); }} />;
  if (running) return (
    <Immersive
      mode={mode} step={step}
      onBack={() => setRunning(false)}
      onNext={() => {
        if (step < mode.steps.length - 1) setStep(step + 1);
        else setDone(true);
      }}
    />
  );

  return (
    <AppShell>
      <ScreenHeader
        title="Banho Premium"
        subtitle="Cinco rituais para cuidar de você"
        back="/"
        right={<span className="text-[10px] bg-secondary text-primary px-3 py-1 rounded-full font-semibold flex items-center gap-1"><Sparkles className="size-3"/> Premium</span>}
      />

      <section className="px-5">
        <p className="text-xs font-semibold mb-2 text-muted-foreground tracking-wide">ESCOLHA O SEU MOMENTO</p>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-1 px-1 pb-2">
          {modes.map((m, i) => (
            <button
              key={m.key}
              onClick={() => { setActive(i); setStep(0); }}
              className={`shrink-0 w-[88px] p-3 rounded-2xl text-center transition ${i === active ? "bg-gradient-primary text-white shadow-glow scale-105" : "bg-white border border-border"}`}
            >
              <m.icon className={`size-5 mx-auto ${i === active ? "text-white" : "text-primary"}`} />
              <p className="text-[11px] mt-1 font-semibold leading-tight">{m.label}</p>
              <p className={`text-[9px] leading-tight mt-0.5 ${i === active ? "text-white/80" : "text-muted-foreground"}`}>{m.sub}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 mt-3">
        <div className="rounded-3xl overflow-hidden shadow-card relative">
          <img src={mode.hero} alt={mode.label} className="w-full h-72 object-cover" width={1024} height={1280} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span className="text-[10px] bg-white/90 text-primary px-3 py-1 rounded-full font-semibold flex items-center gap-1">
              <mode.icon className="size-3"/> {mode.label}
            </span>
            <span className="text-[10px] bg-white/90 text-foreground px-3 py-1 rounded-full font-medium">{mode.tone}</span>
          </div>
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <h3 className="font-serif text-3xl leading-tight">{mode.label}</h3>
            <p className="text-sm opacity-90 mt-1">{mode.desc}</p>
          </div>
        </div>
      </section>

      <section className="px-5 mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-card grid grid-cols-4 text-center text-[11px] gap-2">
          {[["Duração", mode.duration],["Nível", mode.level],["Foco", mode.focus],["Experiência", mode.experience]].map(([k,v])=>(
            <div key={k}><p className="text-muted-foreground text-[10px]">{k}</p><p className="font-semibold mt-0.5">{v}</p></div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <p className="text-xs font-semibold mb-3 text-muted-foreground tracking-wide">O QUE ESTÁ INCLUSO</p>
        <div className="grid grid-cols-5 gap-2">
          {mode.inclusions.map((x) => (
            <div key={x} className="bg-white rounded-2xl p-2 shadow-card text-center">
              <div className="size-8 rounded-full bg-gradient-blush mx-auto flex items-center justify-center"><Sparkles className="size-3.5 text-primary"/></div>
              <p className="text-[9px] mt-1 leading-tight font-medium">{x}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5">
        <p className="text-xs font-semibold mb-3 text-muted-foreground tracking-wide">SUAS 6 ETAPAS</p>
        <div className="space-y-2">
          {mode.steps.map((s, i) => (
            <div key={s.title} className="bg-white rounded-2xl p-3 shadow-card flex items-center gap-3">
              <span className="size-8 rounded-full bg-gradient-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i+1}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{s.title}</p>
                <p className="text-[11px] text-muted-foreground line-clamp-1">{s.desc}</p>
              </div>
              <ChevronRight className="size-4 text-muted-foreground"/>
            </div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-5 mb-3 sticky bottom-24 z-10">
        <button
          onClick={() => { setRunning(true); setStep(0); }}
          className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2"
        >
          Iniciar ritual <ChevronRight className="size-4"/>
        </button>
      </section>
    </AppShell>
  );
}

function Immersive({ mode, step, onBack, onNext }: { mode: Mode; step: number; onBack: () => void; onNext: () => void }) {
  const s = mode.steps[step];
  const pct = Math.round(((step + 1) / mode.steps.length) * 100);
  const isLast = step === mode.steps.length - 1;

  return (
    <div className="min-h-screen bg-blush">
      <div className="mx-auto max-w-[440px] min-h-screen relative">
        <div className="relative h-[55vh]">
          <img src={mode.hero} alt={mode.label} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-blush" />
          <button onClick={onBack} className="absolute top-5 left-5 size-10 rounded-full bg-white/90 backdrop-blur shadow-card flex items-center justify-center">
            <ArrowLeft className="size-5"/>
          </button>
          <span className="absolute top-5 right-5 text-[10px] bg-white/90 text-primary px-3 py-1 rounded-full font-semibold flex items-center gap-1">
            <mode.icon className="size-3"/> {mode.label}
          </span>
          <div className="absolute bottom-8 left-5 right-5 text-white">
            <p className="font-serif text-2xl">Seu momento é agora 🤍</p>
            <p className="text-xs opacity-90 mt-1">Siga cada etapa com presença e aproveite cada detalhe.</p>
          </div>
        </div>

        <div className="-mt-10 mx-3 bg-white rounded-3xl p-5 shadow-card relative pb-32">
          <div className="flex items-center justify-between text-[11px] mb-2">
            <span className="font-semibold">Etapa {step + 1} de {mode.steps.length}</span>
            <span className="text-primary font-bold">{pct}%</span>
          </div>
          <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-primary rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>

          <h2 className="font-serif text-2xl text-center mt-6 leading-tight">{s.title}</h2>
          <p className="text-sm text-center text-muted-foreground mt-2 px-2">{s.desc}</p>

          <div className="grid grid-cols-3 gap-2 mt-5">
            {[{i:Flame,l:"Luz baixa"},{i:Thermometer,l:"Temperatura"},{i:Music,l:mode.music.split(",")[0]}].map((a)=>(
              <div key={a.l} className="bg-gradient-blush rounded-2xl p-2 text-center">
                <a.i className="size-4 text-primary mx-auto"/>
                <p className="text-[10px] mt-1 font-medium leading-tight">{a.l}</p>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <p className="text-[11px] font-semibold tracking-wide text-muted-foreground mb-2">O QUE FAZER</p>
            <div className="space-y-2">
              {s.checks.map((c) => (
                <div key={c} className="flex items-center gap-2 bg-secondary/40 rounded-xl px-3 py-2">
                  <Check className="size-4 text-primary"/>
                  <p className="text-xs">{c}</p>
                </div>
              ))}
            </div>
          </div>

          <AmbientPlayerCard music={mode.music} />


          <div className="fixed bottom-6 left-0 right-0 z-20 px-5">
            <div className="mx-auto max-w-[416px]">
              <button
                onClick={onNext}
                className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2"
              >
                {isLast ? <>Finalizar ritual <Check className="size-4"/></> : <>Próxima etapa <ChevronRight className="size-4"/></>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AmbientPlayerCard({ music }: { music: string }) {
  const playerRef = useRef<AmbientPlayer | null>(null);
  const [playing, setPlaying] = useState(false);
  const [vol, setVol] = useState(0.35);
  const [elapsed, setElapsed] = useState(0);
  const track = pickTrack(music);

  useEffect(() => {
    if (!playerRef.current) playerRef.current = new AmbientPlayer();
    return () => { playerRef.current?.stop(); playerRef.current = null; };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const start = Date.now() - elapsed * 1000;
    const t = setInterval(() => setElapsed((Date.now() - start) / 1000), 250);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing]);

  const toggle = () => {
    const p = playerRef.current!;
    if (playing) { p.stop(); setPlaying(false); }
    else { p.start(track, vol); setPlaying(true); }
  };

  const max = 600; // 10 min loop visualization
  const pct = Math.min(100, (elapsed % max) / max * 100);
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <div className="mt-5 bg-gradient-blush rounded-2xl p-3">
      <div className="flex items-center gap-3">
        <button onClick={toggle} aria-label={playing ? "Pausar" : "Tocar"} className="size-11 rounded-full bg-gradient-primary text-white flex items-center justify-center shadow-glow shrink-0">
          {playing ? <Pause className="size-5"/> : <Play className="size-5 ml-0.5"/>}
        </button>
        <div className="flex-1 min-w-0">
          <p className="text-[12px] font-semibold truncate">{track.label}</p>
          <p className="text-[10px] text-muted-foreground">Som ambiente Aestra · ao vivo</p>
        </div>
        <Music className="size-4 text-primary shrink-0"/>
      </div>
      <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
        <span>{fmt(elapsed)}</span>
        <div className="flex-1 h-1.5 bg-white/70 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-primary rounded-full transition-[width]" style={{ width: `${pct}%` }} />
        </div>
        <span>∞</span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <Volume2 className="size-3.5 text-muted-foreground"/>
        <input
          type="range" min={0} max={1} step={0.01} value={vol}
          onChange={(e) => { const v = Number(e.target.value); setVol(v); playerRef.current?.setVolume(v); }}
          className="flex-1 accent-primary h-1"
        />
      </div>
    </div>
  );
}

function Completion({ mode, onClose }: { mode: Mode; onClose: () => void }) {
  const pills = ["Corpo renovado", "Mente leve", "Energia equilibrada", "Autoestima elevada"];
  return (
    <div className="min-h-screen bg-gradient-blush">
      <div className="mx-auto max-w-[440px] min-h-screen px-6 pt-16 flex flex-col items-center text-center">
        <div className="relative">
          <div className="size-32 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow orb-glow">
            <mode.icon className="size-14 text-white"/>
          </div>
          <Sparkles className="absolute -top-2 -right-2 size-6 text-rose-gold"/>
          <Sparkles className="absolute -bottom-1 -left-3 size-5 text-primary"/>
        </div>
        <h1 className="font-serif text-3xl mt-8 leading-tight">Você cuidou de<br/>você hoje ✦</h1>
        <p className="text-sm text-muted-foreground mt-3">Seu ritual <span className="text-primary font-medium">{mode.label}</span> foi concluído com presença.</p>

        <div className="grid grid-cols-2 gap-2 mt-8 w-full">
          {pills.map((p) => (
            <div key={p} className="bg-white rounded-2xl p-3 shadow-card flex items-center gap-2">
              <Check className="size-4 text-success"/>
              <p className="text-xs font-medium">{p}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-white rounded-3xl p-5 shadow-card w-full">
          <p className="font-serif italic text-sm">"Disciplina hoje, leveza amanhã."</p>
          <p className="text-[10px] tracking-[0.3em] text-rose-gold mt-2">— AESTRA</p>
        </div>

        <button onClick={onClose} className="mt-8 w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow">
          Concluir →
        </button>
      </div>
    </div>
  );
}
