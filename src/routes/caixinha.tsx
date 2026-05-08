import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Sparkles, X, RefreshCw, Heart, Smile, Moon, Wind, Crown, Coffee, Flower2 } from "lucide-react";
import { useMemo, useState } from "react";
import envelope from "@/assets/caixinha-envelope.jpg";

export const Route = createFileRoute("/caixinha")({
  head: () => ({ meta: [{ title: "Caixinha do dia — Aestra" }, { name: "description", content: "Pequenas mensagens femininas para cada dia." }] }),
  component: Caixinha,
});

type Cat = "acolhimento" | "rotina" | "autocuidado" | "feminilidade" | "disciplina" | "humor" | "confianca" | "autoestima" | "calmaria" | "reflexao" | "conforto";

const CAT_META: Record<Cat, { label: string; icon: any; color: string }> = {
  acolhimento: { label: "Acolhimento", icon: Heart, color: "text-primary" },
  rotina: { label: "Rotina", icon: Coffee, color: "text-rose-gold" },
  autocuidado: { label: "Autocuidado", icon: Flower2, color: "text-primary" },
  feminilidade: { label: "Feminilidade", icon: Crown, color: "text-rose-gold" },
  disciplina: { label: "Disciplina", icon: Sparkles, color: "text-primary" },
  humor: { label: "Humor leve", icon: Smile, color: "text-rose-gold" },
  confianca: { label: "Confiança", icon: Crown, color: "text-primary" },
  autoestima: { label: "Autoestima", icon: Heart, color: "text-rose-gold" },
  calmaria: { label: "Calmaria", icon: Moon, color: "text-primary" },
  reflexao: { label: "Reflexão", icon: Wind, color: "text-rose-gold" },
  conforto: { label: "Conforto", icon: Heart, color: "text-primary" },
};

const MESSAGES: { cat: Cat; text: string }[] = [
  { cat: "acolhimento", text: "Hoje você não precisa estar bem o tempo todo. Estar inteira já é o bastante." },
  { cat: "acolhimento", text: "Respira. O mundo pode esperar dois minutos por você." },
  { cat: "rotina", text: "Pequenos rituais constroem mulheres extraordinárias. O seu de hoje começa agora." },
  { cat: "rotina", text: "Não é sobre fazer tudo. É sobre fazer com presença." },
  { cat: "autocuidado", text: "Beba água. Se alongue. Olhe pela janela. Sua mente também precisa de luz natural." },
  { cat: "autocuidado", text: "O cuidado mais bonito é aquele que ninguém vê — o que você faz por dentro." },
  { cat: "feminilidade", text: "Sua suavidade é poder. Sua firmeza também." },
  { cat: "feminilidade", text: "Ser feminina não é caber em molde nenhum. É existir com inteireza." },
  { cat: "disciplina", text: "Disciplina não é castigo. É o jeito mais bonito de dizer 'eu me amo o suficiente pra não desistir de mim'." },
  { cat: "disciplina", text: "Constância vence intensidade. Hoje, só não pare." },
  { cat: "humor", text: "Lembrete: você não precisa terminar a louça pra merecer carinho hoje 🌸" },
  { cat: "humor", text: "Se a vida tá pesada, coloca a sua música preferida e dança 30 segundos. Sério." },
  { cat: "confianca", text: "Você não está atrasada. Você está no seu tempo — e ele é exatamente o certo." },
  { cat: "confianca", text: "Pare de pedir desculpa por ocupar espaço. Você foi feita pra isso." },
  { cat: "autoestima", text: "Você é a versão mais bonita de si quando se trata com gentileza." },
  { cat: "autoestima", text: "Olhe no espelho hoje e diga uma coisa boa. Em voz alta. Vale." },
  { cat: "calmaria", text: "Nem tudo precisa ser resolvido hoje. Algumas coisas pedem só silêncio." },
  { cat: "calmaria", text: "Inspire em 4. Segure em 4. Solte em 6. Você acabou de cuidar de você." },
  { cat: "reflexao", text: "Você se trataria assim se fosse sua melhor amiga? Pense nisso." },
  { cat: "reflexao", text: "O que você está alimentando todo dia — em pensamento, em pessoas, em rotina?" },
  { cat: "conforto", text: "Tudo bem recomeçar segunda. Tudo bem recomeçar agora também." },
  { cat: "conforto", text: "Você já passou por dias mais difíceis que esse. E continua aqui. Isso é coragem." },
];

function pickToday() {
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  return MESSAGES[day % MESSAGES.length];
}

function Caixinha() {
  const today = useMemo(pickToday, []);
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [current, setCurrent] = useState(today);
  const [history, setHistory] = useState<typeof MESSAGES>([]);

  const openBox = () => {
    setOpen(true);
    setTimeout(() => setRevealed(true), 800);
  };

  const drawAnother = () => {
    setRevealed(false);
    setTimeout(() => {
      let next = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      while (next.text === current.text) next = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      setCurrent(next);
      setHistory((h) => [current, ...h].slice(0, 12));
      setRevealed(true);
    }, 450);
  };

  const close = () => { setOpen(false); setRevealed(false); setCurrent(today); };

  return (
    <AppShell>
      <ScreenHeader title="Caixinha do dia ✦" subtitle="Uma mensagem só sua, todos os dias." back="/" />

      {/* HERO */}
      <section className="px-5">
        <div className="relative rounded-3xl overflow-hidden shadow-card bg-gradient-to-br from-[oklch(0.97_0.02_15)] via-white to-[oklch(0.93_0.06_15)]">
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 40%, oklch(0.85 0.13 15 / 0.4), transparent 70%)" }} />
          <div className="relative px-6 py-7 text-center">
            <p className="text-[10px] tracking-[0.3em] text-rose-gold mb-1">MENSAGEM DE HOJE</p>
            <div className="relative mx-auto w-48 h-48 my-2">
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-25 blur-3xl orb-glow"/>
              <img src={envelope} alt="Caixinha" className="relative w-full h-full object-contain orb-glow" width={1024} height={1024}/>
            </div>
            <h2 className="font-serif text-2xl mt-2 leading-tight">Sua caixinha de hoje<br/>está esperando ✦</h2>
            <p className="text-xs text-muted-foreground mt-2 px-4">Uma mensagem feminina, leve e só sua.</p>
            <button onClick={openBox}
              className="mt-5 bg-gradient-primary text-white px-8 py-3.5 rounded-full text-sm font-semibold shadow-glow inline-flex items-center gap-2">
              <Sparkles className="size-4"/> Abrir caixinha
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">O que você vai encontrar aqui</h3>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(CAT_META) as Cat[]).slice(0, 9).map((c) => {
            const m = CAT_META[c];
            return (
              <div key={c} className="bg-white rounded-2xl p-3 shadow-card text-center">
                <div className="size-10 rounded-full bg-gradient-blush mx-auto flex items-center justify-center">
                  <m.icon className={`size-5 ${m.color}`}/>
                </div>
                <p className="text-[11px] font-semibold mt-1.5 leading-tight">{m.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* HISTORY */}
      {history.length > 0 && (
        <section className="px-5 mt-5">
          <h3 className="font-serif text-lg mb-3">Mensagens recentes</h3>
          <div className="space-y-2">
            {history.map((h, i) => {
              const meta = CAT_META[h.cat];
              return (
                <div key={i} className="bg-white rounded-2xl p-4 shadow-card">
                  <div className="flex items-center gap-2 mb-1.5">
                    <meta.icon className={`size-3.5 ${meta.color}`}/>
                    <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">{meta.label}</span>
                  </div>
                  <p className="font-serif italic text-sm text-foreground leading-snug">"{h.text}"</p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ABOUT */}
      <section className="px-5 mt-5">
        <div className="rounded-3xl bg-gradient-blush border border-border p-5">
          <p className="font-serif italic text-sm text-foreground leading-snug">
            Cada caixinha é um pequeno espelho. Você abre, lê, e descobre algo que talvez precisasse ouvir hoje.
          </p>
          <p className="text-[10px] tracking-[0.3em] text-rose-gold mt-2">— AESTRA</p>
        </div>
      </section>

      {/* REVEAL */}
      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 animate-[fade-in_.3s_ease-out]"
          style={{ background: "linear-gradient(135deg, oklch(0.92 0.08 15) 0%, oklch(0.96 0.04 15) 50%, oklch(0.88 0.1 30) 100%)" }}>
          <button onClick={close} className="absolute top-6 right-6 size-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-card z-10">
            <X className="size-5"/>
          </button>

          {Array.from({ length: 22 }).map((_, i) => (
            <Sparkles key={i} className="absolute text-rose-gold opacity-70 pointer-events-none"
              style={{
                top: `${5 + (i * 41) % 90}%`,
                left: `${3 + (i * 59) % 94}%`,
                width: 10 + (i % 4) * 5,
                height: 10 + (i % 4) * 5,
                animation: `orb-pulse ${2 + (i % 4)}s ease-in-out infinite`,
                animationDelay: `${i * 0.13}s`,
              }} />
          ))}

          {!revealed ? (
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-40 blur-3xl orb-glow"/>
              <img src={envelope} alt="" className="relative w-72 h-72 object-contain orb-glow" width={1024} height={1024}/>
              <p className="text-center font-serif text-xl mt-4 text-foreground">Abrindo...</p>
            </div>
          ) : (
            <div className="w-full max-w-sm animate-[fade-in_.5s_ease-out]">
              <p className="text-center text-[10px] tracking-[0.3em] text-rose-gold mb-3">{CAT_META[current.cat].label.toUpperCase()}</p>

              <div className="bg-white rounded-3xl p-7 shadow-glow border border-primary/20 relative">
                <Sparkles className="absolute -top-3 -left-3 size-7 text-rose-gold"/>
                <Sparkles className="absolute -bottom-3 -right-3 size-7 text-primary"/>
                <p className="font-serif text-2xl text-center leading-snug text-foreground">
                  "{current.text}"
                </p>
                <div className="mt-5 flex items-center justify-center gap-2">
                  <span className="h-px w-8 bg-rose-gold/50"/>
                  <span className="text-[10px] tracking-[0.4em] text-rose-gold">AESTRA</span>
                  <span className="h-px w-8 bg-rose-gold/50"/>
                </div>
              </div>

              <div className="mt-6 space-y-2">
                <button onClick={drawAnother}
                  className="w-full bg-white/80 backdrop-blur text-primary py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 shadow-card">
                  <RefreshCw className="size-4"/> Tirar outra mensagem
                </button>
                <button onClick={close} className="w-full text-xs text-foreground/70 py-2">
                  Guardar no coração
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
