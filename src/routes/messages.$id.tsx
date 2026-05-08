import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";

export const Route = createFileRoute("/messages/$id")({
  head: () => ({ meta: [{ title: "Conversa" }] }),
  component: () => (<AppShell><AuthGate><Chat/></AuthGate></AppShell>),
});

function Chat() {
  const { id } = Route.useParams();
  const { user } = useAuth();
  const qc = useQueryClient();
  const [text, setText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const other = useQuery({
    queryKey: ["conv-other", id, user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("conversation_participants").select("profiles!inner(id, username, display_name, avatar_url)").eq("conversation_id", id).neq("user_id", user!.id).maybeSingle();
      return (data as any)?.profiles ?? null;
    },
  });

  const msgs = useQuery({
    queryKey: ["msgs", id],
    queryFn: async () => {
      const { data } = await supabase.from("messages").select("*").eq("conversation_id", id).order("created_at");
      return data ?? [];
    },
  });

  useEffect(() => {
    const ch = supabase.channel(`msgs-${id}`).on("postgres_changes", { event: "INSERT", schema: "public", table: "messages", filter: `conversation_id=eq.${id}` }, () => {
      qc.invalidateQueries({ queryKey: ["msgs", id] });
    }).subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [id, qc]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs.data]);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() || !user) return;
    await supabase.from("messages").insert({ conversation_id: id, sender_id: user.id, content: text.trim() });
    setText("");
  };

  return (
    <>
      <ScreenHeader title={other.data?.display_name ?? "Conversa"} subtitle={other.data ? `@${other.data.username}` : ""} back="/messages" right={other.data && <Link to={`/u/${other.data.username}` as any}><Avatar url={other.data.avatar_url} name={other.data.display_name} size={38}/></Link>}/>
      <section className="px-5 space-y-2 pb-32">
        {msgs.data?.map((m: any) => (
          <div key={m.id} className={`flex ${m.sender_id === user?.id ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[78%] px-4 py-2 rounded-2xl text-sm ${m.sender_id === user?.id ? "bg-gradient-primary text-white rounded-br-md" : "bg-white shadow-card rounded-bl-md"}`}>{m.content}</div>
          </div>
        ))}
        <div ref={endRef}/>
      </section>
      <form onSubmit={send} className="fixed bottom-24 left-1/2 -translate-x-1/2 w-full max-w-[440px] px-5 z-40">
        <div className="bg-white rounded-full shadow-card border border-border flex items-center pl-4 pr-1 py-1">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Mensagem..." className="flex-1 bg-transparent outline-none text-sm py-2"/>
          <button type="submit" disabled={!text.trim()} className="size-9 rounded-full bg-gradient-primary text-white flex items-center justify-center disabled:opacity-50"><Send className="size-4"/></button>
        </div>
      </form>
    </>
  );
}
