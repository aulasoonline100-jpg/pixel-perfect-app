import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Settings, Share2, BadgeCheck, Bookmark, Grid3x3, LogOut } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [{ title: "Perfil — Aestra" }] }),
  component: () => (<AppShell><AuthGate><Perfil/></AuthGate></AppShell>),
});

function Perfil() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [tab, setTab] = useState<"posts" | "saved">("posts");

  const me = useQuery({
    queryKey: ["me", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
  });

  const posts = useQuery({
    queryKey: ["my-posts", user?.id, tab],
    enabled: !!user,
    queryFn: async () => {
      if (tab === "posts") {
        const { data } = await supabase.from("posts").select("id, media_url, media_type").eq("user_id", user!.id).order("created_at", { ascending: false });
        return data ?? [];
      } else {
        const { data } = await supabase.from("post_saves").select("posts!inner(id, media_url, media_type)").eq("user_id", user!.id).order("created_at", { ascending: false });
        return (data ?? []).map((x: any) => x.posts);
      }
    },
  });

  const logout = async () => { await supabase.auth.signOut(); nav({ to: "/login" }); };

  if (!me.data) return <p className="p-10 text-center text-sm">Carregando…</p>;
  return (
    <>
      <header className="px-5 pt-6 flex justify-between items-center">
        <h1 className="font-serif text-2xl tracking-[0.15em]">@{me.data.username}</h1>
        <div className="flex gap-3 items-center">
          <Share2 className="size-5"/>
          <Link to="/editar-perfil"><Settings className="size-5"/></Link>
          <button onClick={logout}><LogOut className="size-5 text-primary"/></button>
        </div>
      </header>

      <section className="px-5 mt-4 flex gap-4 items-center">
        <Avatar url={me.data.avatar_url} name={me.data.display_name} size={84} ring/>
        <div className="flex-1 grid grid-cols-3 gap-2 text-center">
          {[["posts",me.data.posts_count],["seguidoras",me.data.followers_count],["seguindo",me.data.following_count]].map(([l,n])=>(
            <div key={l as string}><p className="font-serif text-lg">{n}</p><p className="text-[10px] text-muted-foreground">{l}</p></div>
          ))}
        </div>
      </section>

      <section className="px-5 mt-3">
        <p className="text-sm font-semibold flex items-center gap-1">{me.data.display_name} <BadgeCheck className="size-4 text-primary"/></p>
        {me.data.bio && <p className="text-xs whitespace-pre-line mt-1">{me.data.bio}</p>}
      </section>

      <section className="px-5 mt-3 grid grid-cols-2 gap-2">
        <Link to="/editar-perfil" className="bg-secondary text-primary text-xs font-semibold py-2.5 rounded-full text-center">Editar perfil</Link>
        <Link to="/new" className="bg-gradient-primary text-white text-xs font-semibold py-2.5 rounded-full text-center shadow-glow">Publicar</Link>
      </section>

      <section className="mt-5 flex justify-around border-y border-border">
        {([["posts",Grid3x3],["saved",Bookmark]] as const).map(([k,Icon])=>(
          <button key={k} onClick={()=>setTab(k)} className={`flex-1 py-3 flex justify-center ${tab===k?"text-primary border-t-2 border-primary -mt-px":"text-muted-foreground"}`}>
            <Icon className="size-5"/>
          </button>
        ))}
      </section>

      <section className="grid grid-cols-3 gap-1 mt-1">
        {posts.data?.map((p: any) => (
          <Link key={p.id} to={`/post/${p.id}` as any} className="aspect-square overflow-hidden bg-secondary">
            {p.media_type === "image" ? <img src={p.media_url} alt="" className="w-full h-full object-cover" loading="lazy"/> : <video src={p.media_url} className="w-full h-full object-cover"/>}
          </Link>
        ))}
        {posts.data?.length === 0 && <p className="col-span-3 text-center text-xs text-muted-foreground py-10">Nada por aqui ainda ✦</p>}
      </section>
    </>
  );
}
