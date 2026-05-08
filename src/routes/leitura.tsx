import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { ChevronLeft, Bookmark, ArrowRight, Heart, Check, BookOpen, Sparkles } from "lucide-react";
import { useState } from "react";
import heroImg from "@/assets/leitura-hero.jpg";

export const Route = createFileRoute("/leitura")({
  head: () => ({ meta: [{ title: "Leitura — Aestra" }, { name: "description", content: "Alimente sua mente. Transforme sua vida." }] }),
  component: Leitura,
});

type Book = { id: string; title: string; author: string; cover: string; tag: string; tagTone: string };

const FEATURED = {
  tag: "LIVRO DA SEMANA",
  title: "O poder da ação",
  author: "Paulo Vieira",
  quote: "Pequenas ações repetidas com consistência geram resultados extraordinários.",
};

const BOOKS: Book[] = [
  { id: "mindset",  title: "Mindset",                author: "Carol S. Dweck",      cover: "linear-gradient(135deg,#f6e6dc,#f0d2c2)", tag: "Mentalidade",      tagTone: "text-rose-500" },
  { id: "habitos",  title: "Hábitos Atômicos",       author: "James Clear",         cover: "linear-gradient(135deg,#f3dfd0,#e8c7b4)", tag: "Hábitos",           tagTone: "text-rose-500" },
  { id: "curar",    title: "Você pode curar sua vida", author: "Louise Hay",        cover: "linear-gradient(135deg,#fbd0d6,#f4a8b3)", tag: "Autoestima",        tagTone: "text-rose-500" },
  { id: "pairico",  title: "Pai Rico, Pai Pobre",    author: "Robert T. Kiyosaki",  cover: "linear-gradient(135deg,#f2d6c8,#e6b8a4)", tag: "Finanças",          tagTone: "text-rose-500" },
  { id: "coragem",  title: "A coragem de não agradar", author: "Ichiro Kishimi",    cover: "linear-gradient(135deg,#f7e0d0,#eec5af)", tag: "Desenvolvimento",   tagTone: "text-rose-500" },
];

const VIBES = [
  { key: "tranquila", label: "Mente tranquila",       count: 8,  bg: "linear-gradient(135deg,#f4d6c8,#ebb6a4)" },
  { key: "amor",      label: "Autoestima & amor próprio", count: 12, bg: "linear-gradient(135deg,#fbd0d6,#f4a8b3)" },
  { key: "dev",       label: "Desenvolvimento pessoal", count: 15, bg: "linear-gradient(135deg,#efd9c4,#e0b594)" },
  { key: "leves",     label: "Leituras leves",         count: 10, bg: "linear-gradient(135deg,#f3c9b0,#e09a78)" },
  { key: "romance",   label: "Romances inspiradores",  count: 9,  bg: "linear-gradient(135deg,#f0d4c2,#dfa68a)" },
];

function Leitura() {
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<Book | null>(null);
  const toggle = (id: string) => setSaved((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  return (
    <AppShell>
      <header className="px-5 pt-6 pb-3 flex items-center justify-between">
        <Link to="/" className="size-10 rounded-full bg-white shadow-card flex items-center justify-center"><ChevronLeft className="size-5"/></Link>
        <div className="text-center">
          <h1 className="font-serif text-3xl">Leitura</h1>
          <p className="text-[11px] text-muted-foreground -mt-1">Alimente sua mente. Transforme sua vida.</p>
        </div>
        <button className="size-10 rounded-full bg-white shadow-card flex items-center justify-center"><Bookmark className="size-5"/></button>
      </header>

      {/* Featured */}
      <section className="px-5">
        <div className="rounded-3xl overflow-hidden shadow-card relative" style={{ background: "linear-gradient(135deg,#fbe5e0,#f7d2cc)" }}>
          <img src={heroImg} alt="" loading="lazy" width={1280} height={896} className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <div className="relative p-5 flex gap-4 items-center min-h-[210px]">
            <div className="flex-1">
              <p className="text-[10px] tracking-[0.25em] text-primary font-semibold">{FEATURED.tag}</p>
              <h2 className="font-serif text-2xl leading-tight mt-1">{FEATURED.title}</h2>
              <p className="text-xs text-muted-foreground mt-0.5">{FEATURED.author}</p>
              <p className="text-[12px] italic text-foreground/80 mt-3 leading-relaxed">"{FEATURED.quote}"</p>
              <button className="mt-4 inline-flex items-center gap-2 bg-gradient-primary text-white px-5 py-2.5 rounded-full shadow-glow text-xs font-semibold">
                Ver detalhes <ArrowRight className="size-3.5"/>
              </button>
            </div>
            <div className="w-24 h-36 rounded-lg shadow-card flex flex-col items-center justify-center text-center p-2 shrink-0" style={{ background: "linear-gradient(135deg,#f4a460,#e07a3a)" }}>
              <p className="text-[8px] text-white/80 tracking-wider">PAULO VIEIRA</p>
              <p className="text-white font-serif text-sm leading-tight mt-1">O PODER DA AÇÃO</p>
              <div className="size-7 rounded-full border-2 border-white mt-2 flex items-center justify-center text-white text-[10px]">●</div>
            </div>
          </div>
        </div>
      </section>

      {/* Indicações */}
      <section className="px-5 mt-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-serif text-lg flex items-center gap-1"><Sparkles className="size-4 text-primary"/> Indicações da semana</p>
            <p className="text-[11px] text-muted-foreground">Novas leituras para inspirar sua evolução.</p>
          </div>
          <button className="text-[11px] text-primary font-semibold flex items-center gap-1">Ver todas <ArrowRight className="size-3"/></button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 mt-3">
          {BOOKS.map((b) => (
            <button key={b.id} onClick={() => setOpen(b)} className="shrink-0 w-[110px] text-left">
              <div className="relative w-full h-40 rounded-xl shadow-card flex items-center justify-center text-center p-2 overflow-hidden" style={{ background: b.cover }}>
                <p className="font-serif text-sm leading-tight text-foreground/85">{b.title}</p>
                <button onClick={(e) => { e.stopPropagation(); toggle(b.id); }} className="absolute top-1.5 right-1.5 size-6 rounded-full bg-white/90 flex items-center justify-center">
                  <Bookmark className={`size-3 ${saved.has(b.id) ? "fill-primary text-primary" : "text-foreground"}`}/>
                </button>
              </div>
              <p className="text-[12px] font-semibold mt-2 leading-tight">{b.title}</p>
              <p className="text-[10px] text-muted-foreground">{b.author}</p>
              <p className={`text-[10px] mt-1 ${b.tagTone}`}>{b.tag}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Frase + progresso */}
      <section className="px-5 mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-2xl p-4 shadow-card" style={{ background: "linear-gradient(135deg,#fde2dd,#fbcfc7)" }}>
          <p className="text-[10px] text-primary font-semibold tracking-wide">Frase da semana</p>
          <p className="font-serif italic text-sm mt-2 leading-snug">"O que você lê quando não precisa, determina o que será quando não dá mais para adiar."</p>
          <p className="text-[10px] text-primary mt-3 flex items-center gap-1"><Heart className="size-3 fill-primary"/> Aestra</p>
        </div>
        <div className="rounded-2xl p-4 shadow-card bg-white">
          <p className="text-[11px] font-semibold">Seu progresso</p>
          <div className="flex items-center gap-3 mt-3">
            <Ring value={40} label="2/5"/>
            <div className="flex-1 space-y-1.5 text-[10px]">
              <p className="flex items-center gap-1"><span className="size-3 rounded-full bg-primary text-white flex items-center justify-center"><Check className="size-2"/></span> 1 concluído</p>
              <p className="flex items-center gap-1"><BookOpen className="size-3 text-primary"/> 1 em leitura</p>
              <p className="flex items-center gap-1"><span className="size-3 rounded-full border border-primary"/> 3 na lista</p>
            </div>
          </div>
          <button className="mt-3 w-full bg-gradient-primary text-white text-[11px] py-2 rounded-full font-semibold shadow-glow flex items-center justify-center gap-1">
            Ver meus livros <ArrowRight className="size-3"/>
          </button>
        </div>
      </section>

      {/* Vibes */}
      <section className="px-5 mt-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="font-serif text-lg flex items-center gap-1"><Sparkles className="size-4 text-primary"/> Escolha por vibe</p>
            <p className="text-[11px] text-muted-foreground">Encontre a leitura perfeita para o seu momento.</p>
          </div>
          <button className="text-[11px] text-primary font-semibold flex items-center gap-1">Ver todas <ArrowRight className="size-3"/></button>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-5 px-5 mt-3 pb-2">
          {VIBES.map((v) => (
            <button key={v.key} className="shrink-0 w-[120px] text-left">
              <div className="w-full h-24 rounded-xl shadow-card" style={{ background: v.bg }}/>
              <p className="text-[12px] font-semibold mt-2 leading-tight">{v.label}</p>
              <p className="text-[10px] text-muted-foreground">{v.count} livros</p>
            </button>
          ))}
        </div>
      </section>

      <div className="h-6"/>

      {open && <BookSheet book={open} saved={saved.has(open.id)} onSave={() => toggle(open.id)} onClose={() => setOpen(null)}/>}
    </AppShell>
  );
}

function Ring({ value, label }: { value: number; label: string }) {
  const r = 26, c = 2 * Math.PI * r, off = c - (value / 100) * c;
  return (
    <div className="relative size-16 shrink-0">
      <svg viewBox="0 0 64 64" className="-rotate-90 size-16">
        <circle cx="32" cy="32" r={r} stroke="oklch(0.96 0.025 15)" strokeWidth="5" fill="none"/>
        <circle cx="32" cy="32" r={r} stroke="currentColor" className="text-primary" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}/>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-primary font-serif text-sm leading-none">{label}</span>
        <span className="text-[8px] text-muted-foreground leading-none mt-0.5">livros lidos<br/>este mês</span>
      </div>
    </div>
  );
}

function BookSheet({ book, saved, onSave, onClose }: { book: Book; saved: boolean; onSave: () => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] bg-black/40 flex items-end justify-center" onClick={onClose}>
      <div className="bg-white w-full max-w-[440px] rounded-t-3xl p-6 animate-[slide-in-from-bottom_.3s_ease-out]" onClick={(e) => e.stopPropagation()}>
        <div className="size-12 h-1 rounded-full bg-secondary mx-auto mb-4"/>
        <div className="flex gap-4">
          <div className="w-24 h-36 rounded-xl shadow-card flex items-center justify-center text-center p-2 shrink-0" style={{ background: book.cover }}>
            <p className="font-serif text-sm">{book.title}</p>
          </div>
          <div className="flex-1">
            <p className="text-[10px] tracking-[0.2em] text-primary font-semibold">{book.tag}</p>
            <h3 className="font-serif text-2xl leading-tight mt-1">{book.title}</h3>
            <p className="text-xs text-muted-foreground">{book.author}</p>
            <button onClick={onSave} className="mt-3 inline-flex items-center gap-1 text-[11px] bg-secondary text-primary px-3 py-1.5 rounded-full font-semibold">
              <Bookmark className={`size-3 ${saved ? "fill-primary" : ""}`}/> {saved ? "Salvo" : "Salvar"}
            </button>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
          Uma leitura cuidadosamente selecionada por Aestra para apoiar sua evolução. Reserve 15 minutos por dia e veja a diferença em uma semana.
        </p>
        <button className="mt-4 w-full bg-gradient-primary text-white py-3 rounded-full font-semibold shadow-glow text-sm">
          Começar leitura
        </button>
      </div>
    </div>
  );
}
