import { createFileRoute } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Heart, MessageCircle, Share2, Bookmark, BadgeCheck, Search, Bell, Plus } from "lucide-react";
import comunidade from "@/assets/card-comunidade.jpg";
import treinos from "@/assets/card-treinos.jpg";
import alim from "@/assets/card-alimentacao.jpg";
import rotina from "@/assets/card-rotina.jpg";

export const Route = createFileRoute("/comunidade")({
  head: () => ({ meta: [{ title: "Comunidade — Aestra" }, { name: "description", content: "Conecte-se com outras mulheres em evolução." }] }),
  component: Comunidade,
});

const stories = ["Carla M.","Ana Clara","Juliana","Beatriz","Larissa"];

const posts = [
  {
    name: "Isabella Souza", handle: "@isabelasouza", time: "2h",
    text: "Segunda feita com disciplina é semana meio caminho andado! 🌸✨",
    tags: ["#disciplinadiária","#rotina","#glowup"],
    imgs: [treinos, alim, rotina],
    likes: 1254, comments: 86, shares: 32,
  },
  {
    name: "Juliana Ferraz", handle: "@julianaf", time: "4h",
    text: "Progresso não é sorte. É escolha diária. 💖",
    tags: ["#foco"],
    imgs: [comunidade],
    likes: 2340, comments: 102, shares: 61,
  },
];

function Comunidade() {
  return (
    <AppShell>
      <header className="px-5 pt-6 pb-3 flex items-center justify-between">
        <h1 className="font-serif text-2xl">AESTRA</h1>
        <div className="flex items-center gap-3">
          <h2 className="font-serif text-lg absolute left-1/2 -translate-x-1/2">Comunidade</h2>
          <Search className="size-5"/>
          <button className="relative"><Bell className="size-5"/><span className="absolute -top-1 -right-1 size-4 rounded-full bg-primary text-white text-[9px] flex items-center justify-center font-bold">3</span></button>
        </div>
      </header>

      <section className="px-5">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          <button className="shrink-0 text-center">
            <div className="size-14 rounded-full bg-secondary border-2 border-dashed border-primary flex items-center justify-center"><Plus className="size-5 text-primary"/></div>
            <p className="text-[10px] mt-1">Seu story</p>
          </button>
          {stories.map((s) => (
            <button key={s} className="shrink-0 text-center">
              <div className="size-14 rounded-full p-0.5 bg-gradient-primary"><div className="size-full rounded-full bg-secondary flex items-center justify-center font-serif text-primary">{s[0]}</div></div>
              <p className="text-[10px] mt-1 max-w-14 truncate">{s}</p>
            </button>
          ))}
        </div>
      </section>

      <section className="px-5 mt-2 flex gap-5 border-b border-border text-sm">
        {["Para você","Seguindo","Recentes"].map((t,i)=>(
          <button key={t} className={`pb-2 ${i===0?"text-primary border-b-2 border-primary font-semibold":"text-muted-foreground"}`}>{t}</button>
        ))}
      </section>

      <section className="px-5 mt-3 space-y-4">
        {posts.map((p)=>(
          <article key={p.handle} className="bg-white rounded-3xl p-4 shadow-card">
            <div className="flex items-center gap-2">
              <div className="size-10 rounded-full bg-secondary flex items-center justify-center font-serif text-primary">{p.name[0]}</div>
              <div className="flex-1">
                <p className="text-sm font-semibold flex items-center gap-1">{p.name}<BadgeCheck className="size-3.5 text-primary"/></p>
                <p className="text-[10px] text-muted-foreground">{p.handle} • {p.time}</p>
              </div>
            </div>
            <p className="text-sm mt-2">{p.text}</p>
            <p className="text-[11px] text-primary mt-1">{p.tags.join(" ")}</p>
            <div className={`mt-3 grid gap-1 rounded-2xl overflow-hidden ${p.imgs.length===1?"grid-cols-1":"grid-cols-3"}`}>
              {p.imgs.map((img,i)=>(<img key={i} src={img} alt="" className={`object-cover w-full ${p.imgs.length===1?"h-48":"h-24"}`} loading="lazy"/>))}
            </div>
            <div className="mt-3 flex items-center gap-5 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Heart className="size-4 text-primary"/>{p.likes.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}</span>
              <span className="flex items-center gap-1"><MessageCircle className="size-4"/>{p.comments}</span>
              <span className="flex items-center gap-1"><Share2 className="size-4"/>{p.shares}</span>
              <Bookmark className="size-4 ml-auto"/>
            </div>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
