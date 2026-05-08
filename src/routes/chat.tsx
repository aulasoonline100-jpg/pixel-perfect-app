import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Send, Sparkles } from "lucide-react";
import { Orb } from "@/components/Orb";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "Chat com Aestra" }, { name: "description", content: "Converse com Aestra, sua mentora premium." }] }),
  component: Chat,
});

const SUGGESTIONS = [
  "Como organizar minha semana?",
  "Estou desmotivada hoje",
  "Sugira um treino curto",
  "O que comer no jantar?",
  "Quero relaxar agora",
];

type Msg = { role: "user" | "assistant"; content: string };

const INITIAL: Msg = {
  role: "assistant",
  content: "Oi, princesa. Que bom te encontrar aqui. Como você está hoje — de verdade? ✦",
};

function Chat() {
  const [messages, setMessages] = useState<Msg[]>([INITIAL]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    setError(null);
    const userMsg: Msg = { role: "user", content: text };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/aestra-chat`;
      const resp = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });

      if (!resp.ok) {
        if (resp.status === 429) throw new Error("Muitas mensagens — respire e tente daqui a pouco ✦");
        if (resp.status === 402) throw new Error("Créditos esgotados. Adicione créditos no workspace.");
        throw new Error("Aestra está em silêncio. Tente novamente.");
      }
      if (!resp.body) throw new Error("Sem resposta");

      setMessages((m) => [...m, { role: "assistant", content: "" }]);
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let buf = "";
      let acc = "";
      let done = false;

      while (!done) {
        const { done: d, value } = await reader.read();
        if (d) break;
        buf += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = buf.indexOf("\n")) !== -1) {
          let line = buf.slice(0, idx);
          buf = buf.slice(idx + 1);
          if (line.endsWith("\r")) line = line.slice(0, -1);
          if (!line.startsWith("data: ")) continue;
          const json = line.slice(6).trim();
          if (json === "[DONE]") { done = true; break; }
          try {
            const p = JSON.parse(json);
            const c = p.choices?.[0]?.delta?.content;
            if (c) {
              acc += c;
              setMessages((m) => m.map((mm, i) => i === m.length - 1 ? { ...mm, content: acc } : mm));
            }
          } catch {
            buf = line + "\n" + buf; break;
          }
        }
      }
    } catch (e: any) {
      setError(e?.message ?? "Erro");
    } finally { setLoading(false); }
  };

  return (
    <AppShell>
      <ScreenHeader title="Chat com Aestra" subtitle="Sua mentora premium" back="/" />

      <section className="px-5 flex flex-col items-center text-center">
        <Orb size={120} />
        <p className="font-serif text-lg mt-2">Estou aqui com você ✦</p>
        <p className="text-xs text-muted-foreground">Conte o que está sentindo. Eu ouço — e respondo de verdade.</p>
      </section>

      {messages.length <= 1 && (
        <section className="px-5 mt-4 flex flex-wrap gap-2 justify-center">
          {SUGGESTIONS.map((s) => (
            <button key={s} onClick={() => send(s)} className="text-[11px] px-3 py-1.5 bg-white border border-border rounded-full shadow-card flex items-center gap-1">
              <Sparkles className="size-3 text-primary" /> {s}
            </button>
          ))}
        </section>
      )}

      <section className="px-5 mt-5 space-y-3 pb-32">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"} gap-2`}>
            {m.role === "assistant" && <div className="size-8 rounded-full bg-gradient-orb flex items-center justify-center font-serif text-primary shrink-0">A</div>}
            <div className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${m.role === "user" ? "bg-gradient-primary text-white rounded-br-md" : "bg-white shadow-card rounded-bl-md"}`}>
              {m.content || (loading && i === messages.length - 1 ? <span className="opacity-50">Aestra está pensando...</span> : "")}
            </div>
          </div>
        ))}
        {error && <p className="text-xs text-destructive text-center">{error}</p>}
        <div ref={endRef}/>
      </section>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[440px] px-5 z-40">
        <div className="bg-white rounded-full shadow-card border border-border flex items-center pl-4 pr-1 py-1">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escreva para Aestra..." className="flex-1 bg-transparent outline-none text-sm py-2"/>
          <button type="submit" disabled={loading || !input.trim()} className="size-9 rounded-full bg-gradient-primary text-white flex items-center justify-center shadow-glow disabled:opacity-50">
            <Send className="size-4"/>
          </button>
        </div>
      </form>
    </AppShell>
  );
}
