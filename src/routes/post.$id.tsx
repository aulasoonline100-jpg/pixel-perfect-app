import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { fmt, timeAgo } from "@/lib/social";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Heart, MessageCircle, Bookmark, Share2, Send, Trash2, Pencil } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/post/$id")({
  head: () => ({ meta: [{ title: "Publicação — Aestra" }] }),
  component: () => (<AppShell><AuthGate><PostView/></AuthGate></AppShell>),
});

function PostView() {
  const { id } = Route.useParams();
  const nav = useNavigate();
  const { user } = useAuth();
  const qc = useQueryClient();
  const [text, setText] = useState("");
  const [editing, setEditing] = useState(false);
  const [caption, setCaption] = useState("");

  const post = useQuery({
    queryKey: ["post", id, user?.id],
    queryFn: async () => {
      const { data, error } = await supabase.from("posts").select("*, profiles!inner(id, username, display_name, avatar_url)").eq("id", id).maybeSingle();
      if (error) throw error;
      if (!data) return null;
      let liked = false, saved = false;
      if (user) {
        const [{ data: l }, { data: s }] = await Promise.all([
          supabase.from("post_likes").select("post_id").eq("post_id", id).eq("user_id", user.id).maybeSingle(),
          supabase.from("post_saves").select("post_id").eq("post_id", id).eq("user_id", user.id).maybeSingle(),
        ]);
        liked = !!l; saved = !!s;
      }
      return { ...(data as any), liked, saved };
    },
  });

  const comments = useQuery({
    queryKey: ["comments", id],
    queryFn: async () => {
      const { data } = await supabase.from("post_comments").select("*, profiles!inner(id, username, display_name, avatar_url)").eq("post_id", id).order("created_at");
      return (data ?? []) as any[];
    },
  });

  const sendComment = useMutation({
    mutationFn: async () => {
      if (!user || !text.trim()) return;
      await supabase.from("post_comments").insert({ post_id: id, user_id: user.id, content: text.trim() });
      setText("");
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["comments", id] }),
  });

  const toggleLike = useMutation({
    mutationFn: async () => {
      if (!user || !post.data) return;
      if (post.data.liked) await supabase.from("post_likes").delete().eq("post_id", id).eq("user_id", user.id);
      else await supabase.from("post_likes").insert({ post_id: id, user_id: user.id });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["post", id] }),
  });

  const toggleSave = useMutation({
    mutationFn: async () => {
      if (!user || !post.data) return;
      if (post.data.saved) await supabase.from("post_saves").delete().eq("post_id", id).eq("user_id", user.id);
      else await supabase.from("post_saves").insert({ post_id: id, user_id: user.id });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["post", id] }),
  });

  const del = async () => {
    if (!confirm("Apagar esta publicação?")) return;
    await supabase.from("posts").delete().eq("id", id);
    nav({ to: "/comunidade" });
  };
  const saveCaption = async () => {
    await supabase.from("posts").update({ caption }).eq("id", id);
    setEditing(false); qc.invalidateQueries({ queryKey: ["post", id] });
  };
  const delComment = async (cid: string) => {
    await supabase.from("post_comments").delete().eq("id", cid);
    qc.invalidateQueries({ queryKey: ["comments", id] });
  };

  if (post.isLoading) return <p className="p-10 text-center text-sm text-muted-foreground">Carregando…</p>;
  if (!post.data) return <p className="p-10 text-center text-sm text-muted-foreground">Publicação não encontrada</p>;
  const p = post.data;
  const own = user?.id === p.user_id;

  return (
    <>
      <ScreenHeader title="Publicação" back="/comunidade" right={own && (
        <div className="flex gap-2">
          <button onClick={() => { setEditing(true); setCaption(p.caption); }} className="size-9 rounded-full bg-secondary flex items-center justify-center"><Pencil className="size-4 text-primary"/></button>
          <button onClick={del} className="size-9 rounded-full bg-secondary flex items-center justify-center"><Trash2 className="size-4 text-destructive"/></button>
        </div>
      )}/>
      <article className="bg-white mx-5 rounded-3xl overflow-hidden shadow-card">
        <div className="flex items-center gap-2 p-3">
          <Avatar url={p.profiles.avatar_url} name={p.profiles.display_name} size={38} to={`/u/${p.profiles.username}` as any}/>
          <div>
            <Link to={`/u/${p.profiles.username}` as any} className="text-sm font-semibold">{p.profiles.display_name}</Link>
            <p className="text-[10px] text-muted-foreground">@{p.profiles.username} • {timeAgo(p.created_at)}</p>
          </div>
        </div>
        {p.media_type === "image" ? <img src={p.media_url} alt="" className="w-full"/> : <video src={p.media_url} controls className="w-full"/>}
        <div className="px-4 py-3">
          <div className="flex items-center gap-4">
            <button onClick={() => toggleLike.mutate()} className="flex items-center gap-1 text-sm"><Heart className={`size-5 ${p.liked?"fill-primary text-primary":""}`}/>{fmt(p.likes_count)}</button>
            <span className="flex items-center gap-1 text-sm"><MessageCircle className="size-5"/>{fmt(p.comments_count)}</span>
            <button onClick={() => navigator.share?.({ url: window.location.href, title: "Aestra" })}><Share2 className="size-5"/></button>
            <button onClick={() => toggleSave.mutate()} className="ml-auto"><Bookmark className={`size-5 ${p.saved?"fill-foreground":""}`}/></button>
          </div>
          {editing ? (
            <div className="mt-2">
              <textarea value={caption} onChange={(e)=>setCaption(e.target.value)} className="w-full bg-secondary rounded-2xl p-3 text-sm outline-none" rows={3}/>
              <div className="flex gap-2 mt-2">
                <button onClick={saveCaption} className="bg-gradient-primary text-white text-xs px-4 py-2 rounded-full">Salvar</button>
                <button onClick={()=>setEditing(false)} className="text-xs text-muted-foreground">Cancelar</button>
              </div>
            </div>
          ) : p.caption && <p className="text-sm mt-2"><span className="font-semibold mr-1">{p.profiles.username}</span>{p.caption}</p>}
        </div>
      </article>

      <section className="px-5 mt-4 space-y-3 pb-32">
        <h2 className="text-sm font-semibold text-muted-foreground">Comentários</h2>
        {comments.data?.length === 0 && <p className="text-xs text-muted-foreground">Seja a primeira a comentar ✦</p>}
        {comments.data?.map((c) => (
          <div key={c.id} className="flex gap-2 items-start">
            <Avatar url={c.profiles.avatar_url} name={c.profiles.display_name} size={32} to={`/u/${c.profiles.username}` as any}/>
            <div className="flex-1 bg-white rounded-2xl px-3 py-2 shadow-card">
              <p className="text-xs"><Link to={`/u/${c.profiles.username}` as any} className="font-semibold mr-1">{c.profiles.username}</Link>{c.content}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{timeAgo(c.created_at)}</p>
            </div>
            {user?.id === c.user_id && <button onClick={() => delComment(c.id)} className="text-muted-foreground"><Trash2 className="size-3.5"/></button>}
          </div>
        ))}
      </section>

      <form onSubmit={(e) => { e.preventDefault(); sendComment.mutate(); }} className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[440px] px-5 z-40">
        <div className="bg-white rounded-full shadow-card border border-border flex items-center pl-4 pr-1 py-1">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Adicione um comentário..." className="flex-1 bg-transparent outline-none text-sm py-2"/>
          <button type="submit" disabled={!text.trim()} className="size-9 rounded-full bg-gradient-primary text-white flex items-center justify-center disabled:opacity-50"><Send className="size-4"/></button>
        </div>
      </form>
    </>
  );
}
