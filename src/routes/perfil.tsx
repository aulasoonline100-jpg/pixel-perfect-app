import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { Settings, Share2, BadgeCheck, Dumbbell, Salad, Sparkles, Heart, Plus, LogOut, LogIn } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import treinos from "@/assets/card-treinos.jpg";
import alim from "@/assets/card-alimentacao.jpg";
import rotina from "@/assets/card-rotina.jpg";
import cabelo from "@/assets/card-cabelo.jpg";
import banho from "@/assets/card-banho.jpg";
import caixinha from "@/assets/card-caixinha.jpg";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [{ title: "Perfil — Aestra" }, { name: "description", content: "Seu espaço de evolução pessoal." }] }),
  component: Perfil,
});

const grid = [treinos, alim, cabelo, rotina, banho, caixinha, alim, treinos, cabelo];
const highlights = [
  { i: Dumbbell, l: "Treinos" },
  { i: Salad, l: "Receitas" },
  { i: Sparkles, l: "Evolução" },
  { i: Heart, l: "Motivação" },
];

function Perfil() {
  const nav = useNavigate();
  const [email, setEmail] = useState<string | null>(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setEmail(data.session?.user.email ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setEmail(s?.user.email ?? null));
    return () => sub.subscription.unsubscribe();
  }, []);
  const logout = async () => { await supabase.auth.signOut(); nav({ to: "/login" }); };
  return (
    <AppShell>
      <header className="px-5 pt-6 flex justify-between items-center">
        <h1 className="font-serif text-2xl tracking-[0.2em]">AESTRA</h1>
        <div className="flex gap-3 items-center">
          <Share2 className="size-5"/>
          <Settings className="size-5"/>
          {email ? (
            <button onClick={logout} className="size-9 rounded-full bg-secondary flex items-center justify-center" aria-label="Sair">
              <LogOut className="size-4 text-primary"/>
            </button>
          ) : (
            <Link to="/login" className="size-9 rounded-full bg-gradient-primary flex items-center justify-center text-white" aria-label="Entrar">
              <LogIn className="size-4"/>
            </Link>
          )}
        </div>
      </header>

      <section className="px-5 mt-4 flex gap-4 items-start">
        <div className="size-20 rounded-full p-1 bg-gradient-primary">
          <div className="size-full rounded-full bg-secondary flex items-center justify-center font-serif text-2xl text-primary">I</div>
        </div>
        <div className="flex-1">
          <p className="text-lg font-semibold flex items-center gap-1">Isabella Souza <BadgeCheck className="size-4 text-primary"/></p>
          <p className="text-xs text-muted-foreground">@isabelasouza</p>
          <button className="mt-2 text-xs bg-secondary px-4 py-1.5 rounded-full">Editar perfil</button>
        </div>
      </section>

      <section className="px-5 mt-3">
        <p className="text-xs">Em evolução todos os dias 🌸</p>
        <p className="text-xs text-muted-foreground">Rotina • Treino • Alimentação • Autoamor</p>
        <p className="text-xs text-muted-foreground">Meta: minha melhor versão ✨</p>
      </section>

      <section className="px-5 mt-4 flex justify-around bg-white rounded-2xl py-3 shadow-card">
        {[["128","posts"],["2.843","seguidoras"],["186","seguindo"],["24","amigas"]].map(([n,l])=>(
          <div key={l} className="text-center"><p className="font-serif text-lg text-foreground">{n}</p><p className="text-[10px] text-muted-foreground">{l}</p></div>
        ))}
      </section>

      <section className="px-5 mt-3 grid grid-cols-2 gap-2">
        <button className="bg-gradient-primary text-white text-xs font-semibold py-2.5 rounded-full">Seguir</button>
        <button className="bg-secondary text-primary text-xs font-semibold py-2.5 rounded-full">Mensagem</button>
      </section>

      <section className="px-5 mt-4 flex gap-4 overflow-x-auto no-scrollbar">
        {highlights.map((h)=>(
          <div key={h.l} className="text-center shrink-0">
            <div className="size-14 rounded-full p-0.5 bg-gradient-primary"><div className="size-full rounded-full bg-secondary flex items-center justify-center"><h.i className="size-5 text-primary"/></div></div>
            <p className="text-[10px] mt-1">{h.l}</p>
          </div>
        ))}
        <div className="text-center shrink-0">
          <div className="size-14 rounded-full border-2 border-dashed border-primary flex items-center justify-center"><Plus className="size-5 text-primary"/></div>
          <p className="text-[10px] mt-1">Novo</p>
        </div>
      </section>

      <section className="px-5 mt-4 flex justify-around border-b border-border text-xs">
        {["Posts","Evolução","Conquistas","Salvos"].map((t,i)=>(
          <button key={t} className={`pb-2 ${i===0?"text-primary border-b-2 border-primary font-semibold":"text-muted-foreground"}`}>{t}</button>
        ))}
      </section>

      <section className="px-5 mt-2 grid grid-cols-3 gap-1">
        {grid.map((img,i)=>(<img key={i} src={img} alt="" className="aspect-square object-cover w-full" loading="lazy"/>))}
      </section>
    </AppShell>
  );
}
