import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Send, Sparkles } from "lucide-react";
import { Orb } from "@/components/Orb";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Chat com Aestra" }, { name: "description", content: "Converse com Aestra, sua guia inteligente de evolução." }] }),
  component: Chat,
});

const suggestions = [
  "Como está minha evolução hoje?",
  "Sugira um treino rápido",
  "O que comer no jantar?",
  "Quero relaxar agora",
];

const messages = [
  { from: "a", text: "Oi, princesa ✨ Que bom te ver por aqui. Como você está se sentindo hoje?" },
  { from: "u", text: "Cansada, mas quero manter a disciplina." },
  { from: "a", text: "Disciplina cria o que motivação não sustenta 💖. Vamos com um treino leve de 20 min e um banho relaxante depois?" },
];

function Chat() {
  return (
    <AppShell>
      <ScreenHeader title="Chat com Aestra" subtitle="Sua guia inteligente de evolução" back="/" />

      <section className="px-5 flex flex-col items-center text-center">
        <Orb size={140} />
        <p className="font-serif text-xl mt-2">Estou aqui com você ✨</p>
        <p className="text-xs text-muted-foreground">Pergunte qualquer coisa sobre sua rotina, treino ou bem-estar.</p>
      </section>

      <section className="px-5 mt-4 flex flex-wrap gap-2 justify-center">
        {suggestions.map((s) => (
          <button key={s} className="text-[11px] px-3 py-1.5 bg-white border border-border rounded-full shadow-card flex items-center gap-1">
            <Sparkles className="size-3 text-primary" /> {s}
          </button>
        ))}
      </section>

      <section className="px-5 mt-5 space-y-3">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.from === "u" ? "justify-end" : "justify-start"} gap-2`}>
            {m.from === "a" && <div className="size-8 rounded-full bg-gradient-orb flex items-center justify-center font-serif text-primary">A</div>}
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${m.from === "u" ? "bg-gradient-primary text-white rounded-br-md" : "bg-white shadow-card rounded-bl-md"}`}>
              {m.text}
            </div>
          </div>
        ))}
      </section>

      <section className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[440px] px-5">
        <div className="bg-white rounded-full shadow-card border border-border flex items-center pl-4 pr-1 py-1">
          <input placeholder="Escreva para Aestra..." className="flex-1 bg-transparent outline-none text-sm py-2"/>
          <button className="size-9 rounded-full bg-gradient-primary text-white flex items-center justify-center shadow-glow"><Send className="size-4"/></button>
        </div>
      </section>
    </AppShell>
  );
}
