import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Flame, Gift, Heart, Star, Sparkles, Music, Award, Diamond, X } from "lucide-react";
import { useState } from "react";
import rewardGlow from "@/assets/reward-glow.jpg";

export const Route = createFileRoute("/caixinha")({
  head: () => ({ meta: [{ title: "Caixinha do dia — Aestra" }, { name: "description", content: "Pequenas recompensas criam grandes transformações." }] }),
  component: Caixinha,
});

const week = ["S","T","Q","Q","S","S","D"];

const recent = [
  { i: Heart, t: "Mensagem especial", d: "Ontem", color: "text-primary" },
  { i: Star, t: "+25 pontos", d: "2 dias", color: "text-rose-gold" },
  { i: Music, t: "Playlist exclusiva", d: "3 dias", color: "text-primary" },
  { i: Diamond, t: "Desafio do espelho", d: "4 dias", color: "text-rose-gold" },
];

const todayReward = {
  icon: Award,
  title: "Banho Premium desbloqueado",
  desc: "Você ganhou acesso ao ritual Autoestima — feito pra elevar sua confiança hoje.",
  message: "Você merece esse momento. Pare tudo e cuide de você. ✦",
};

function Caixinha() {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // build a 30-day mini month
  const month = Array.from({ length: 30 }, (_, i) => {
    if (i < 12) return "done";
    if (i === 12) return "today";
    return "future";
  });

  return (
    <AppShell>
      <ScreenHeader title="Caixinha do dia ✦" subtitle="Pequenas recompensas, grandes transformações." back="/" />

      {/* HERO BOX */}
      <section className="px-5">
        <div className="relative rounded-3xl overflow-hidden shadow-card bg-gradient-to-br from-[oklch(0.97_0.02_15)] via-white to-[oklch(0.95_0.04_15)]">
          <div className="absolute inset-0 opacity-60" style={{ background: "radial-gradient(circle at 50% 40%, oklch(0.85 0.13 15 / 0.35), transparent 60%)" }} />
          <div className="relative px-6 py-7 text-center">
            <p className="text-[10px] tracking-[0.3em] text-rose-gold mb-2">RECOMPENSA DO DIA</p>
            <div className="relative mx-auto w-44 h-44 my-2">
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-30 blur-2xl orb-glow"/>
              <img src={rewardGlow} alt="Caixinha" className="relative w-full h-full object-contain orb-glow" width={1024} height={1024}/>
            </div>
            <h2 className="font-serif text-2xl mt-2 leading-tight">Sua caixinha está<br/>esperando você ✦</h2>
            <p className="text-xs text-muted-foreground mt-2 px-4">Você completou suas tarefas — abra agora sua surpresa.</p>
            <button
              onClick={() => { setOpen(true); setTimeout(() => setRevealed(true), 700); }}
              className="mt-5 bg-gradient-primary text-white px-8 py-3.5 rounded-full text-sm font-semibold shadow-glow inline-flex items-center gap-2"
            >
              <Gift className="size-4"/> Abrir caixinha
            </button>
          </div>
        </div>
      </section>

      {/* STREAK */}
      <section className="px-5 mt-5">
        <div className="bg-white rounded-3xl p-4 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] tracking-[0.2em] text-muted-foreground">SEU STREAK</p>
              <p className="font-serif text-3xl text-primary flex items-center gap-2 mt-0.5">
                <Flame className="size-6"/> 12 <span className="text-xs text-muted-foreground font-sans">dias seguidos</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-muted-foreground">Próxima recompensa</p>
              <p className="text-sm font-bold text-primary mt-0.5">Em 2 dias 🎁</p>
            </div>
          </div>
          <div className="mt-3 flex justify-between gap-1">
            {week.map((d, i) => (
              <div key={i} className="flex-1 text-center">
                <p className="text-[10px] text-muted-foreground">{d}</p>
                <div className={`mt-1 h-8 rounded-xl flex items-center justify-center text-[11px] font-bold ${
                  i < 6 ? "bg-gradient-primary text-white" : i === 6 ? "border-2 border-primary text-primary" : "bg-secondary text-muted-foreground"
                }`}>
                  {i < 6 ? "✓" : i === 6 ? "•" : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MONTH CALENDAR */}
      <section className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg">Meu mês</h3>
          <span className="text-[10px] text-muted-foreground">12 de 30 dias</span>
        </div>
        <div className="bg-white rounded-3xl p-4 shadow-card grid grid-cols-7 gap-1.5">
          {month.map((s, i) => (
            <div key={i} className={`aspect-square rounded-lg flex items-center justify-center text-[10px] font-semibold ${
              s === "done" ? "bg-gradient-primary text-white" :
              s === "today" ? "border-2 border-primary text-primary bg-blush" :
              "bg-secondary text-muted-foreground/50"
            }`}>
              {i + 1}
            </div>
          ))}
        </div>
      </section>

      {/* RECENT REWARDS */}
      <section className="px-5 mt-5">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-serif text-lg">Recompensas recentes</h3>
          <button className="text-xs text-primary font-medium">Ver todas</button>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {recent.map((r) => (
            <div key={r.t} className="bg-white rounded-2xl p-3 shadow-card text-center">
              <div className="size-10 rounded-full bg-gradient-blush mx-auto flex items-center justify-center"><r.i className={`size-5 ${r.color}`}/></div>
              <p className="text-[10px] font-semibold mt-2 leading-tight">{r.t}</p>
              <p className="text-[9px] text-muted-foreground">{r.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-5 mt-5">
        <h3 className="font-serif text-lg mb-3">Como funciona</h3>
        <div className="space-y-2">
          {[
            ["Abra todos os dias", "Manter o streak desbloqueia recompensas raras."],
            ["Complete suas rotinas", "Cada hábito feito vira pontos e surpresas."],
            ["Ganhe recompensas", "Mensagens, pontos, banhos premium, playlists."],
            ["Evolua cada dia", "Você está construindo sua melhor versão."],
          ].map(([t, d], i) => (
            <div key={t} className="bg-white rounded-2xl p-3 shadow-card flex items-center gap-3">
              <span className="size-8 rounded-full bg-gradient-primary text-white text-xs font-bold flex items-center justify-center shrink-0">{i+1}</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{t}</p>
                <p className="text-[11px] text-muted-foreground">{d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REVEAL OVERLAY */}
      {open && (
        <div className="fixed inset-0 z-[60] bg-gradient-to-br from-[oklch(0.92_0.08_15)] via-[oklch(0.97_0.04_15)] to-[oklch(0.88_0.1_30)] flex flex-col items-center justify-center px-6 animate-[fade-in_.3s_ease-out]">
          <button onClick={() => { setOpen(false); setRevealed(false); }} className="absolute top-6 right-6 size-10 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow-card">
            <X className="size-5"/>
          </button>

          {/* sparkles */}
          {Array.from({ length: 18 }).map((_, i) => (
            <Sparkles
              key={i}
              className="absolute text-rose-gold opacity-70"
              style={{
                top: `${10 + (i * 37) % 80}%`,
                left: `${5 + (i * 53) % 90}%`,
                width: 12 + (i % 3) * 6,
                height: 12 + (i % 3) * 6,
                animation: `orb-pulse ${2 + (i % 4)}s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}

          {!revealed ? (
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-primary opacity-40 blur-3xl orb-glow"/>
              <img src={rewardGlow} alt="" className="relative w-72 h-72 object-contain orb-glow" width={1024} height={1024}/>
              <p className="text-center font-serif text-xl mt-4 text-foreground">Abrindo...</p>
            </div>
          ) : (
            <>
              <p className="text-[10px] tracking-[0.3em] text-rose-gold mb-3">SUA RECOMPENSA</p>
              <h1 className="font-serif text-4xl text-center text-foreground leading-tight">
                Uhuu! 🎉<br/>
                <span className="text-primary">Sua surpresa<br/>chegou!</span>
              </h1>

              <div className="mt-6 w-full max-w-sm bg-white rounded-3xl p-6 shadow-glow border-2 border-primary/30 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-primary text-white text-[10px] px-3 py-1 rounded-full font-bold flex items-center gap-1">
                  <Star className="size-3 fill-white"/> ESPECIAL
                </div>
                <div className="size-16 rounded-2xl bg-gradient-primary mx-auto flex items-center justify-center shadow-glow">
                  <todayReward.icon className="size-8 text-white"/>
                </div>
                <h3 className="font-serif text-xl text-center mt-3">{todayReward.title}</h3>
                <p className="text-xs text-center text-muted-foreground mt-2">{todayReward.desc}</p>
              </div>

              <div className="mt-4 w-full max-w-sm bg-blush rounded-2xl p-4 border border-primary/20">
                <p className="font-serif italic text-sm text-center">"{todayReward.message}"</p>
                <p className="text-[10px] tracking-[0.3em] text-rose-gold text-center mt-2">— AESTRA</p>
              </div>

              <div className="mt-6 w-full max-w-sm space-y-2">
                <Link to="/banho" onClick={() => { setOpen(false); setRevealed(false); }} className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2">
                  Usar recompensa →
                </Link>
                <button onClick={() => { setOpen(false); setRevealed(false); }} className="w-full text-xs text-muted-foreground py-2">
                  Salvar para depois
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </AppShell>
  );
}
