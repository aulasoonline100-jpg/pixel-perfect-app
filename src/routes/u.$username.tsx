import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { Avatar } from "@/components/Avatar";
import { AuthGate } from "@/components/AuthGate";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageCircle, Settings, BadgeCheck } from "lucide-react";

export const Route = createFileRoute("/u/$username")({
  head: () => ({ meta: [{ title: "Perfil — Aestra" }] }),
  component: () => (<AppShell><AuthGate><UserProfile/></AuthGate></AppShell>),
});

function UserProfile() {
  const { username } = Route.useParams();
  const { user } = useAuth();
  const nav = useNavigate();
  const qc = useQueryClient();

  const profile = useQuery({
    queryKey: ["profile", username, user?.id],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("username", username).maybeSingle();
      if (!data) return null;
      let following = false;
      if (user && user.id !== data.id) {
        const { data: f } = await supabase.from("follows").select("follower_id").eq("follower_id", user.id).eq("following_id", data.id).maybeSingle();
        following = !!f;
      }
      return { ...data, following };
    },
  });

  const posts = useQuery({
    queryKey: ["user-posts", profile.data?.id],
    enabled: !!profile.data,
    queryFn: async () => {
      const { data } = await supabase.from("posts").select("id, media_url, media_type").eq("user_id", profile.data!.id).order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const toggleFollow = useMutation({
    mutationFn: async () => {
      if (!user || !profile.data) return;
      if (profile.data.following) await supabase.from("follows").delete().eq("follower_id", user.id).eq("following_id", profile.data.id);
      else await supabase.from("follows").insert({ follower_id: user.id, following_id: profile.data.id });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile", username] }),
  });

  const startDM = async () => {
    if (!user || !profile.data) return;
    // find existing 1:1
    const { data: my } = await supabase.from("conversation_participants").select("conversation_id").eq("user_id", user.id);
    const { data: their } = await supabase.from("conversation_participants").select("conversation_id").eq("user_id", profile.data.id);
    const mine = new Set((my ?? []).map((x) => x.conversation_id));
    const shared = (their ?? []).find((x) => mine.has(x.conversation_id));
    if (shared) return nav({ to: `/messages/${shared.conversation_id}` as any });
    const { data: conv } = await supabase.from("conversations").insert({}).select().single();
    if (!conv) return;
    await supabase.from("conversation_participants").insert([
      { conversation_id: conv.id, user_id: user.id },
      { conversation_id: conv.id, user_id: profile.data.id },
    ]);
    nav({ to: `/messages/${conv.id}` as any });
  };

  if (profile.isLoading) return <p className="p-10 text-center text-sm">Carregando…</p>;
  if (!profile.data) return <p className="p-10 text-center text-sm">Perfil não encontrado</p>;
  const p = profile.data;
  const own = user?.id === p.id;

  return (
    <>
      <ScreenHeader title={`@${p.username}`} back="/comunidade" right={own && <Link to="/editar-perfil" className="size-9 rounded-full bg-secondary flex items-center justify-center"><Settings className="size-4"/></Link>}/>
      <section className="px-5 flex gap-4 items-start">
        <Avatar url={p.avatar_url} name={p.display_name} size={88} ring/>
        <div className="flex-1">
          <p className="text-lg font-semibold flex items-center gap-1">{p.display_name} <BadgeCheck className="size-4 text-primary"/></p>
          <div className="flex gap-4 mt-2 text-xs">
            <div className="text-center"><p className="font-serif text-base">{p.posts_count}</p><p className="text-muted-foreground">posts</p></div>
            <div className="text-center"><p className="font-serif text-base">{p.followers_count}</p><p className="text-muted-foreground">seguidoras</p></div>
            <div className="text-center"><p className="font-serif text-base">{p.following_count}</p><p className="text-muted-foreground">seguindo</p></div>
          </div>
        </div>
      </section>
      {p.bio && <p className="px-5 mt-3 text-sm whitespace-pre-line">{p.bio}</p>}

      <section className="px-5 mt-3 grid grid-cols-2 gap-2">
        {own ? (
          <Link to="/editar-perfil" className="bg-secondary text-primary text-xs font-semibold py-2.5 rounded-full text-center">Editar perfil</Link>
        ) : (
          <button onClick={() => toggleFollow.mutate()} className={`text-xs font-semibold py-2.5 rounded-full ${p.following ? "bg-secondary text-primary" : "bg-gradient-primary text-white shadow-glow"}`}>
            {p.following ? "Seguindo" : "Seguir"}
          </button>
        )}
        {!own && <button onClick={startDM} className="bg-secondary text-primary text-xs font-semibold py-2.5 rounded-full flex items-center justify-center gap-1"><MessageCircle className="size-4"/> Mensagem</button>}
      </section>

      <section className="px-1 mt-5 grid grid-cols-3 gap-1">
        {posts.data?.map((post: any) => (
          <Link key={post.id} to={`/post/${post.id}` as any} className="aspect-square overflow-hidden bg-secondary">
            {post.media_type === "image" ? <img src={post.media_url} alt="" className="w-full h-full object-cover"/> : <video src={post.media_url} className="w-full h-full object-cover"/>}
          </Link>
        ))}
        {posts.data?.length === 0 && <p className="col-span-3 text-center text-xs text-muted-foreground py-10">Nenhuma publicação ainda</p>}
      </section>
    </>
  );
}
