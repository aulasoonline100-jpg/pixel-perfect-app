import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { fmt, timeAgo, uploadMedia } from "@/lib/social";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Bell, Search, MessageCircle, Heart, Bookmark, Share2, Plus, Send, Camera } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/comunidade")({
  head: () => ({ meta: [{ title: "Comunidade — Aestra" }] }),
  component: () => (<AppShell><AuthGate><Comunidade/></AuthGate></AppShell>),
});

type Profile = { id: string; username: string; display_name: string; avatar_url: string | null };
type Post = {
  id: string; user_id: string; caption: string; media_url: string; media_type: "image"|"video";
  likes_count: number; comments_count: number; created_at: string;
  profiles: Profile;
  liked?: boolean; saved?: boolean;
};

function Comunidade() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [tab, setTab] = useState<"foryou" | "following">("foryou");
  const [storyOpen, setStoryOpen] = useState<string | null>(null);

  const feed = useQuery({
    queryKey: ["feed", tab, user?.id],
    queryFn: async () => {
      let q = supabase.from("posts").select("*, profiles!inner(id, username, display_name, avatar_url)").order("created_at", { ascending: false }).limit(40);
      if (tab === "following" && user) {
        const { data: f } = await supabase.from("follows").select("following_id").eq("follower_id", user.id);
        const ids = (f ?? []).map((x) => x.following_id);
        if (ids.length === 0) return [] as Post[];
        q = q.in("user_id", ids);
      }
      const { data, error } = await q;
      if (error) throw error;
      const posts = (data ?? []) as any as Post[];
      if (user && posts.length) {
        const ids = posts.map((p) => p.id);
        const [{ data: likes }, { data: saves }] = await Promise.all([
          supabase.from("post_likes").select("post_id").in("post_id", ids).eq("user_id", user.id),
          supabase.from("post_saves").select("post_id").in("post_id", ids).eq("user_id", user.id),
        ]);
        const ls = new Set((likes ?? []).map((x) => x.post_id));
        const ss = new Set((saves ?? []).map((x) => x.post_id));
        posts.forEach((p) => { p.liked = ls.has(p.id); p.saved = ss.has(p.id); });
      }
      return posts;
    },
  });

  const stories = useQuery({
    queryKey: ["stories"],
    queryFn: async () => {
      const { data } = await supabase.from("stories").select("user_id, profiles!inner(id, username, display_name, avatar_url)").order("created_at", { ascending: false });
      const seen = new Set<string>();
      const out: { user_id: string; profile: Profile }[] = [];
      (data ?? []).forEach((r: any) => { if (!seen.has(r.user_id)) { seen.add(r.user_id); out.push({ user_id: r.user_id, profile: r.profiles }); } });
      return out;
    },
  });

  const notif = useQuery({
    queryKey: ["notif-count", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { count } = await supabase.from("notifications").select("*", { count: "exact", head: true }).eq("user_id", user!.id).eq("read", false);
      return count ?? 0;
    },
  });

  useEffect(() => {
    const ch = supabase.channel("feed-rt")
      .on("postgres_changes", { event: "*", schema: "public", table: "posts" }, () => qc.invalidateQueries({ queryKey: ["feed"] }))
      .on("postgres_changes", { event: "*", schema: "public", table: "post_likes" }, () => qc.invalidateQueries({ queryKey: ["feed"] }))
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [qc]);

  const toggleLike = useMutation({
    mutationFn: async (post: Post) => {
      if (!user) return;
      if (post.liked) await supabase.from("post_likes").delete().eq("post_id", post.id).eq("user_id", user.id);
      else await supabase.from("post_likes").insert({ post_id: post.id, user_id: user.id });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feed"] }),
  });

  const toggleSave = useMutation({
    mutationFn: async (post: Post) => {
      if (!user) return;
      if (post.saved) await supabase.from("post_saves").delete().eq("post_id", post.id).eq("user_id", user.id);
      else await supabase.from("post_saves").insert({ post_id: post.id, user_id: user.id });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feed"] }),
  });

  return (
    <>
      <header className="px-5 pt-6 pb-3 flex items-center justify-between sticky top-0 z-20 bg-blush/90 backdrop-blur">
        <h1 className="font-serif text-2xl tracking-[0.15em]">AESTRA</h1>
        <div className="flex items-center gap-3">
          <Link to="/search" aria-label="Buscar"><Search className="size-5"/></Link>
          <Link to="/notifications" aria-label="Notificações" className="relative">
            <Bell className="size-5"/>
            {(notif.data ?? 0) > 0 && <span className="absolute -top-1 -right-1 size-4 rounded-full bg-primary text-white text-[9px] flex items-center justify-center font-bold">{notif.data}</span>}
          </Link>
          <Link to="/messages" aria-label="Mensagens"><MessageCircle className="size-5"/></Link>
        </div>
      </header>

      {/* Stories */}
      <section className="px-5">
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          <Link to="/new-story" className="shrink-0 text-center" aria-label="Adicionar story">
            <div className="size-14 rounded-full bg-secondary border-2 border-dashed border-primary flex items-center justify-center"><Plus className="size-5 text-primary"/></div>
            <p className="text-[10px] mt-1">Seu story</p>
          </Link>
          {(stories.data ?? []).map((s) => (
            <button key={s.user_id} onClick={() => setStoryOpen(s.user_id)} className="shrink-0 text-center">
              <Avatar url={s.profile.avatar_url} name={s.profile.display_name} size={56} ring />
              <p className="text-[10px] mt-1 max-w-14 truncate">{s.profile.display_name}</p>
            </button>
          ))}
          {stories.data?.length === 0 && <p className="text-[11px] text-muted-foreground self-center pl-2">Nenhum story ainda — seja a primeira ✦</p>}
        </div>
      </section>

      <section className="px-5 mt-2 flex gap-5 border-b border-border text-sm">
        {([["foryou","Para você"],["following","Seguindo"]] as const).map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} className={`pb-2 ${tab===k?"text-primary border-b-2 border-primary font-semibold":"text-muted-foreground"}`}>{l}</button>
        ))}
      </section>

      <section className="px-5 mt-3 space-y-4">
        {feed.isLoading && <p className="text-center text-xs text-muted-foreground py-10">Carregando feed…</p>}
        {feed.data?.length === 0 && (
          <div className="bg-white rounded-3xl p-8 text-center shadow-card">
            <p className="font-serif text-lg">Sem publicações ainda</p>
            <p className="text-xs text-muted-foreground mt-1">Seja a primeira a compartilhar algo bonito ✦</p>
            <Link to="/new" className="inline-block mt-4 bg-gradient-primary text-white text-sm px-6 py-2.5 rounded-full shadow-glow">Publicar agora</Link>
          </div>
        )}
        {feed.data?.map((p) => (
          <article key={p.id} className="bg-white rounded-3xl overflow-hidden shadow-card">
            <div className="flex items-center gap-2 p-3">
              <Avatar url={p.profiles.avatar_url} name={p.profiles.display_name} size={38} to={`/u/${p.profiles.username}` as any} />
              <div className="flex-1">
                <Link to={`/u/${p.profiles.username}` as any} className="text-sm font-semibold">{p.profiles.display_name}</Link>
                <p className="text-[10px] text-muted-foreground">@{p.profiles.username} • {timeAgo(p.created_at)}</p>
              </div>
            </div>
            <Link to={`/post/${p.id}` as any} className="block">
              {p.media_type === "image" ? (
                <img src={p.media_url} alt="" className="w-full max-h-[520px] object-cover" loading="lazy"/>
              ) : (
                <video src={p.media_url} className="w-full max-h-[520px] object-cover" controls playsInline/>
              )}
            </Link>
            <div className="px-4 py-3">
              <div className="flex items-center gap-4">
                <button onClick={() => toggleLike.mutate(p)} className="flex items-center gap-1 text-sm">
                  <Heart className={`size-5 ${p.liked ? "fill-primary text-primary" : ""}`}/>
                  <span>{fmt(p.likes_count)}</span>
                </button>
                <Link to={`/post/${p.id}` as any} className="flex items-center gap-1 text-sm">
                  <MessageCircle className="size-5"/><span>{fmt(p.comments_count)}</span>
                </Link>
                <button onClick={() => navigator.share?.({ url: window.location.origin + `/post/${p.id}`, title: "Aestra" })} className="text-sm">
                  <Share2 className="size-5"/>
                </button>
                <button onClick={() => toggleSave.mutate(p)} className="ml-auto">
                  <Bookmark className={`size-5 ${p.saved ? "fill-foreground" : ""}`}/>
                </button>
              </div>
              {p.caption && (
                <p className="text-sm mt-2"><Link to={`/u/${p.profiles.username}` as any} className="font-semibold mr-1">{p.profiles.username}</Link>{p.caption}</p>
              )}
              {p.comments_count > 0 && <Link to={`/post/${p.id}` as any} className="text-xs text-muted-foreground mt-1 inline-block">Ver {p.comments_count} comentários</Link>}
            </div>
          </article>
        ))}
      </section>

      {/* FAB publicar */}
      <Link to="/new" className="fixed bottom-28 right-5 size-14 rounded-full bg-gradient-primary text-white flex items-center justify-center shadow-glow z-30" aria-label="Nova publicação">
        <Camera className="size-6"/>
      </Link>

      {storyOpen && <StoryViewer userId={storyOpen} onClose={() => setStoryOpen(null)} />}
    </>
  );
}

function StoryViewer({ userId, onClose }: { userId: string; onClose: () => void }) {
  const { user } = useAuth();
  const [idx, setIdx] = useState(0);
  const { data } = useQuery({
    queryKey: ["story-user", userId],
    queryFn: async () => {
      const { data } = await supabase.from("stories").select("*, profiles!inner(id, username, display_name, avatar_url)").eq("user_id", userId).order("created_at");
      return data as any[];
    },
  });
  useEffect(() => {
    if (!data?.[idx] || !user) return;
    supabase.from("story_views").upsert({ story_id: data[idx].id, user_id: user.id }).then(() => {});
    const t = setTimeout(() => { if (idx + 1 < (data?.length ?? 0)) setIdx(idx + 1); else onClose(); }, 5000);
    return () => clearTimeout(t);
  }, [idx, data, user, onClose]);
  if (!data) return null;
  const s = data[idx]; if (!s) return null;
  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      <div className="flex gap-1 p-2">
        {data.map((_, i) => (
          <div key={i} className="h-0.5 flex-1 bg-white/30 overflow-hidden rounded">
            <div className={`h-full bg-white ${i < idx ? "w-full" : i === idx ? "w-full animate-[story-progress_5s_linear]" : "w-0"}`}/>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 px-4 pb-2 text-white">
        <Avatar url={s.profiles.avatar_url} name={s.profiles.display_name} size={32}/>
        <p className="text-sm font-semibold">{s.profiles.display_name}</p>
        <p className="text-xs opacity-70">{timeAgo(s.created_at)}</p>
        <button onClick={onClose} className="ml-auto text-2xl leading-none">×</button>
      </div>
      <div className="flex-1 flex items-center justify-center" onClick={() => idx + 1 < data.length ? setIdx(idx + 1) : onClose()}>
        {s.media_type === "image" ? <img src={s.media_url} alt="" className="max-h-full max-w-full"/> : <video src={s.media_url} autoPlay className="max-h-full max-w-full"/>}
      </div>
      {s.caption && <p className="text-white text-center pb-6 px-6 text-sm">{s.caption}</p>}
    </div>
  );
}
