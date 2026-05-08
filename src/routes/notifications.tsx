import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { timeAgo } from "@/lib/social";
import { useQuery } from "@tanstack/react-query";
import { Heart, MessageCircle, UserPlus, Mail } from "lucide-react";
import { useEffect } from "react";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notificações" }] }),
  component: () => (<AppShell><AuthGate><Notif/></AuthGate></AppShell>),
});

function Notif() {
  const { user } = useAuth();
  const list = useQuery({
    queryKey: ["notifs", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("notifications").select("*, actor:profiles!notifications_actor_id_fkey(id, username, display_name, avatar_url)").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(50);
      return (data ?? []) as any[];
    },
  });
  useEffect(() => {
    if (user) supabase.from("notifications").update({ read: true }).eq("user_id", user.id).eq("read", false).then(() => {});
  }, [user]);

  const ICONS: any = { like: Heart, comment: MessageCircle, follow: UserPlus, message: Mail };

  return (
    <>
      <ScreenHeader title="Notificações" back="/comunidade"/>
      <section className="px-5 space-y-2">
        {list.data?.length === 0 && <p className="text-center text-xs text-muted-foreground py-10">Nenhuma notificação ainda</p>}
        {list.data?.map((n) => {
          const Icon = ICONS[n.type] ?? Heart;
          const text = n.type === "like" ? "curtiu sua publicação" : n.type === "comment" ? `comentou: "${n.content?.slice(0,40)}"` : n.type === "follow" ? "começou a seguir você" : `te enviou: "${n.content?.slice(0,40)}"`;
          const to = n.post_id ? `/post/${n.post_id}` : n.actor ? `/u/${n.actor.username}` : "/comunidade";
          return (
            <Link key={n.id} to={to} className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
              <Avatar url={n.actor?.avatar_url} name={n.actor?.display_name} size={42}/>
              <div className="flex-1">
                <p className="text-sm"><span className="font-semibold">{n.actor?.display_name ?? "Alguém"}</span> {text}</p>
                <p className="text-[10px] text-muted-foreground">{timeAgo(n.created_at)}</p>
              </div>
              <Icon className="size-4 text-primary"/>
            </Link>
          );
        })}
      </section>
    </>
  );
}
