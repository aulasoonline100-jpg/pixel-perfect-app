import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { timeAgo } from "@/lib/social";
import { useQuery } from "@tanstack/react-query";
import { Edit3 } from "lucide-react";

export const Route = createFileRoute("/messages/")({
  head: () => ({ meta: [{ title: "Mensagens — Aestra" }] }),
  component: () => (<AppShell><AuthGate><Inbox/></AuthGate></AppShell>),
});

function Inbox() {
  const { user } = useAuth();
  const list = useQuery({
    queryKey: ["inbox", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: parts } = await supabase.from("conversation_participants").select("conversation_id").eq("user_id", user!.id);
      const ids = (parts ?? []).map((x) => x.conversation_id);
      if (!ids.length) return [];
      const { data: convs } = await supabase.from("conversations").select("id, last_message_at").in("id", ids).order("last_message_at", { ascending: false });
      const { data: others } = await supabase.from("conversation_participants").select("conversation_id, profiles!inner(id, username, display_name, avatar_url)").in("conversation_id", ids).neq("user_id", user!.id);
      const { data: lastMsgs } = await supabase.from("messages").select("conversation_id, content, created_at, sender_id").in("conversation_id", ids).order("created_at", { ascending: false });
      const lastByConv = new Map<string, any>();
      (lastMsgs ?? []).forEach((m) => { if (!lastByConv.has(m.conversation_id)) lastByConv.set(m.conversation_id, m); });
      const otherByConv = new Map<string, any>();
      (others ?? []).forEach((o: any) => { if (!otherByConv.has(o.conversation_id)) otherByConv.set(o.conversation_id, o.profiles); });
      return (convs ?? []).map((c) => ({ ...c, other: otherByConv.get(c.id), last: lastByConv.get(c.id) }));
    },
  });

  return (
    <>
      <ScreenHeader title="Mensagens" back="/comunidade" right={<Link to="/search" className="size-9 rounded-full bg-secondary flex items-center justify-center"><Edit3 className="size-4 text-primary"/></Link>}/>
      <section className="px-5 space-y-2">
        {list.data?.length === 0 && <p className="text-center text-xs text-muted-foreground py-10">Sem conversas ainda. Comece pelo perfil de alguém ✦</p>}
        {list.data?.map((c: any) => (
          <Link key={c.id} to={`/messages/${c.id}` as any} className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
            <Avatar url={c.other?.avatar_url} name={c.other?.display_name} size={48}/>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">{c.other?.display_name ?? "Usuária"}</p>
              <p className="text-xs text-muted-foreground truncate">{c.last?.content ?? "Conversar"}</p>
            </div>
            {c.last && <p className="text-[10px] text-muted-foreground">{timeAgo(c.last.created_at)}</p>}
          </Link>
        ))}
      </section>
    </>
  );
}
