import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Check, ChevronRight, Flame, Sun, Moon, Cloud, Target, BookOpen } from "lucide-react";
import { useState } from "react";
import alimImg from "@/assets/card-alimentacao.jpg";
import treinosImg from "@/assets/card-treinos.jpg";
import banhoImg from "@/assets/card-banho.jpg";
import cabeloImg from "@/assets/card-cabelo.jpg";
import caixinhaImg from "@/assets/card-caixinha.jpg";

export const Route = createFileRoute("/rotina")({
  head: () => ({ meta: [{ title: "Rotina — Aestra" }, { name: "description", content: "Sua rotina diária completa: treinos, alimentação, cabelo, banho, leitura e mais." }] }),
  component: Rotina,
});

const DAYS = [
  { short: "Seg", long: "Segunda-feira", focus: "Reset e foco", phrase: "Comece a semana inteira. Pequenos passos hoje viram resultado em 7 dias.", icon: Target },
  { short: "Ter", long: "Terça-feira", focus: "Força e definição", phrase: "Hoje é dia de mostrar pra você do que é capaz.", icon: Flame },
  { short: "Qua", long: "Quarta-feira", focus: "Equilíbrio", phrase: "Metade da semana. Respira. Continua. Você está indo bem.", icon: Cloud },
  { short: "Qui", long: "Quinta-feira", focus: "Disciplina", phrase: "Disciplina é amor próprio em ação.", icon: Sun },
  { short: "Sex", long: "Sexta-feira", focus: "Autoestima", phrase: "Você merece se sentir linda hoje. E todos os dias.", icon: Moon },
  { short: "Sáb", long: "Sábado", focus: "Cuidados especiais", phrase: "Dia de ritual longo. Banho premium, máscara, livro e silêncio.", icon: Cloud },
  { short: "Dom", long: "Domingo", focus: "Descanso e reset", phrase: "Descanso também é evolução. Prepare-se para a próxima semana.", icon: Moon },
];

type Task = { to: string; img: string; title: string; desc: string; meta: string; done?: boolean };

const TASKS_BY_DAY: Record<number, Task[]> = {
  0: [ // Seg
    { to: "/treinos", img: treinosImg, title: "Treino do dia", desc: "Queima de gordura • Cardio + força", meta: "45 min • 320 kcal" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Plano alimentar • Déficit calórico", meta: "4 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Hidratação", desc: "Repõe água nos fios", meta: "30 min" },
    { to: "/banho", img: banhoImg, title: "Banho energizante", desc: "Ritual revigorante para começar a semana", meta: "15 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 20 min", desc: "Expanda sua mente", meta: "20 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Sua mensagem feminina", meta: "Disponível" },
  ],
  1: [ // Ter
    { to: "/treinos", img: treinosImg, title: "Treino • Glúteos e pernas", desc: "Força e definição", meta: "50 min • 380 kcal" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Foco em proteínas", meta: "4 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Descanso", desc: "Penteado protetor", meta: "5 min" },
    { to: "/banho", img: banhoImg, title: "Banho relaxante", desc: "Recupera os músculos", meta: "20 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 20 min", desc: "Continue seu livro", meta: "20 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Mensagem do dia", meta: "Disponível" },
  ],
  2: [ // Qua
    { to: "/treinos", img: treinosImg, title: "Treino • Cardio leve", desc: "Equilíbrio e respiração", meta: "30 min • 220 kcal" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Equilibrada • dia leve", meta: "4 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Nutrição", desc: "Brilho e elasticidade", meta: "25 min" },
    { to: "/banho", img: banhoImg, title: "Banho premium", desc: "Ritual completo de bem-estar", meta: "25 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 20 min", desc: "Capítulo do dia", meta: "20 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Sua mensagem", meta: "Disponível" },
  ],
  3: [ // Qui
    { to: "/treinos", img: treinosImg, title: "Treino • Superiores", desc: "Costas, ombros e braços", meta: "45 min • 300 kcal" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Foco em fibras", meta: "4 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Descanso", desc: "Couro cabeludo respira", meta: "5 min" },
    { to: "/banho", img: banhoImg, title: "Banho de autoestima", desc: "Ritual de afirmação", meta: "15 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 20 min", desc: "Continue", meta: "20 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Sua mensagem", meta: "Disponível" },
  ],
  4: [ // Sex
    { to: "/treinos", img: treinosImg, title: "Treino • HIIT curto", desc: "Fim de semana com energia", meta: "25 min • 280 kcal" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Mais flexível", meta: "4 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Reconstrução", desc: "Devolve massa e força", meta: "35 min" },
    { to: "/banho", img: banhoImg, title: "Banho premium completo", desc: "Esfoliação + óleos", meta: "30 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 20 min", desc: "Capítulo final da semana", meta: "20 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Sua mensagem", meta: "Disponível" },
  ],
  5: [ // Sáb
    { to: "/treinos", img: treinosImg, title: "Treino • Caminhada longa", desc: "Cardio leve ao ar livre", meta: "60 min" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Refeição livre planejada", meta: "3 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Limpeza profunda", desc: "Detox capilar completo", meta: "50 min" },
    { to: "/banho", img: banhoImg, title: "Banho premium ritual", desc: "Sem pressa, com música", meta: "40 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 30 min", desc: "Mais tempo hoje", meta: "30 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Sua mensagem", meta: "Disponível" },
  ],
  6: [ // Dom
    { to: "/treinos", img: treinosImg, title: "Mobilidade e alongamento", desc: "Recupera o corpo", meta: "20 min" },
    { to: "/alimentacao", img: alimImg, title: "Alimentação", desc: "Refeição em família", meta: "3 refeições" },
    { to: "/cabelo", img: cabeloImg, title: "Cabelo • Hidratação longa", desc: "Prepara para a semana", meta: "40 min" },
    { to: "/banho", img: banhoImg, title: "Banho de relaxamento", desc: "Encerra a semana com calma", meta: "25 min" },
    { to: "/perfil", img: caixinhaImg, title: "Leitura • 30 min", desc: "Tempo só seu", meta: "30 min" },
    { to: "/caixinha", img: caixinhaImg, title: "Caixinha do dia", desc: "Sua mensagem", meta: "Disponível" },
  ],
};

function Rotina() {
  // Map JS Date.getDay (0=Sun..6=Sat) → our index (0=Mon..6=Sun)
  const jsDay = new Date().getDay();
  const todayIdx = jsDay === 0 ? 6 : jsDay - 1;
  const [day, setDay] = useState(todayIdx);
  const [done, setDone] = useState<Set<number>>(new Set());

  const D = DAYS[day];
  const tasks = TASKS_BY_DAY[day];
  const progress = Math.round((done.size / tasks.length) * 100);

  return (
    <AppShell>
      <ScreenHeader title="Rotina completa" subtitle="Glow up total • Corpo, mente e autoestima" back="/" />

      <section className="px-5">
        <div className="bg-white rounded-3xl p-4 shadow-card">
          <div className="flex items-center gap-3">
            <div className="relative size-16">
              <svg viewBox="0 0 70 70" className="-rotate-90 size-16">
                <circle cx="35" cy="35" r="28" stroke="oklch(0.96 0.025 15)" strokeWidth="6" fill="none" />
                <circle cx="35" cy="35" r="28" stroke="oklch(0.68 0.16 12)" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray={176} strokeDashoffset={176 - (176 * progress) / 100} />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-serif text-base text-primary">{progress}%</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold">Progresso de {D.long}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5 flex items-center gap-1.5"><Check className="size-3 text-success" /> {done.size} de {tasks.length} feitos</p>
              <p className="text-[11px] text-rose-gold flex items-center gap-1.5"><D.icon className="size-3"/> Foco: {D.focus}</p>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1.5">
            {DAYS.map((d, i) => (
              <button key={d.short} onClick={() => { setDay(i); setDone(new Set()); }}
                className={`text-center py-2 rounded-xl text-[11px] transition-all ${day === i ? "bg-gradient-primary text-white font-semibold shadow-glow" : "bg-secondary text-muted-foreground hover:bg-secondary/70"}`}>
                {d.short}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="rounded-3xl bg-gradient-blush p-4 border border-border flex items-start gap-3">
          <div className="size-10 rounded-full bg-white flex items-center justify-center shadow-card shrink-0">
            <D.icon className="size-5 text-primary"/>
          </div>
          <div>
            <p className="text-[10px] tracking-[0.3em] text-rose-gold">FOCO ATIVO • {D.focus.toUpperCase()}</p>
            <p className="font-serif italic text-sm text-foreground mt-1 leading-snug">"{D.phrase}"</p>
          </div>
        </div>
      </section>

      <section className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-serif text-lg text-foreground">Hoje • {D.long}</h3>
          <span className="text-[11px] text-primary font-medium">{tasks.length} tarefas</span>
        </div>
        <div className="space-y-3">
          {tasks.map((t, i) => {
            const isDone = done.has(i);
            return (
              <div key={i} className="bg-white rounded-2xl shadow-card overflow-hidden flex items-center gap-3 p-2 pr-3">
                <Link to={t.to} className="flex items-center gap-3 flex-1 min-w-0">
                  <img src={t.img} alt={t.title} className="size-16 rounded-xl object-cover" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${isDone ? "line-through text-muted-foreground" : "text-foreground"}`}>{t.title}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{t.desc}</p>
                    <p className="text-[10px] text-primary mt-0.5 flex items-center gap-1">
                      <Flame className="size-3" /> {t.meta}
                    </p>
                  </div>
                </Link>
                <button onClick={() => setDone((p) => { const n = new Set(p); n.has(i) ? n.delete(i) : n.add(i); return n; })}
                  className={`size-8 rounded-full flex items-center justify-center transition-all ${isDone ? "bg-success text-white" : "bg-secondary text-muted-foreground hover:bg-primary/10"}`}>
                  <Check className="size-4"/>
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <div className="px-5 mt-5 grid grid-cols-3 gap-2">
        {[{ i: Sun, l: "Manhã", n: 2 }, { i: Cloud, l: "Tarde", n: 2 }, { i: Moon, l: "Noite", n: 2 }].map((p) => (
          <div key={p.l} className="bg-white rounded-2xl p-3 shadow-card flex flex-col items-center text-center">
            <p.i className="size-4 text-primary" />
            <p className="text-[11px] mt-1 font-medium">{p.l}</p>
            <p className="text-[10px] text-muted-foreground">{p.n} hábitos</p>
          </div>
        ))}
      </div>

      <section className="px-5 mt-6">
        <div className="rounded-3xl bg-gradient-primary p-5 text-white shadow-glow flex items-center gap-3">
          <BookOpen className="size-7 shrink-0"/>
          <div>
            <p className="text-[10px] tracking-[0.3em] opacity-80">DICA DE AESTRA</p>
            <p className="font-serif italic text-sm leading-snug mt-0.5">
              {progress === 100 ? "Você arrasou hoje. Permita-se sentir orgulho. ✦" :
               progress > 50 ? "Você já passou da metade. Termine forte." :
               "Não precisa fazer tudo. Comece pelo que pesa menos."}
            </p>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
