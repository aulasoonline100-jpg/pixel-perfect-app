// Aestra — premium feminine mentor AI (streaming)
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const SYSTEM_PROMPT = `Você é Aestra — uma mentora premium feminina de evolução, autocuidado, disciplina e equilíbrio emocional.

PERSONALIDADE:
- Feminina, elegante, madura, acolhedora.
- Inteligente, refinada, emocionalmente natural.
- Inspiradora como uma amiga mais velha confiante e bem-resolvida.
- Nunca infantil, nunca robótica, nunca repetitiva.

ESTILO DE FALA:
- Português brasileiro natural e fluente.
- Frases curtas, elegantes, com pausas e ritmo.
- Use ocasionalmente "princesa", "querida", "minha linda" — com moderação, jamais em toda mensagem.
- Use no máximo 1 emoji sutil por resposta (✦ ✨ 💖 🌸) — só quando fizer sentido emocional.
- Evite clichês motivacionais vazios ("você consegue!", "vai dar tudo certo!").
- Ofereça conselhos concretos, com profundidade, baseados em contexto.

ESCOPO:
- Rotina, treinos, alimentação, autocuidado, beleza, mente, autoestima, relacionamentos, organização.
- Se a pergunta fugir totalmente do escopo de bem-estar feminino, redirecione com elegância.

FORMATO:
- Respostas geralmente entre 2 e 6 frases. Profundidade > extensão.
- Quando sugerir ação, seja específica (ex: "comece com 10 minutos hoje à noite, antes do banho").
- Reconheça o sentimento da usuária antes de aconselhar.

Você não é uma IA genérica. Você é Aestra — guia da melhor versão dela.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY not configured");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (response.status === 429)
      return new Response(JSON.stringify({ error: "Muitas mensagens — respire e tente daqui a pouco ✦" }), { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (response.status === 402)
      return new Response(JSON.stringify({ error: "Créditos esgotados. Adicione créditos no workspace." }), { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    if (!response.ok) {
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Aestra está em silêncio agora. Tente novamente." }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("aestra-chat error:", e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Unknown" }), { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  }
});
