import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { supabase } from "@/integrations/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Buscar — Aestra" }] }),
  component: () => (<AppShell><AuthGate><SearchPage/></AuthGate></AppShell>),
});

function SearchPage() {
  const [q, setQ] = useState("");
  const res = useQuery({
    queryKey: ["search", q],
    enabled: q.length >= 1,
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("id, username, display_name, avatar_url, followers_count").or(`username.ilike.%${q}%,display_name.ilike.%${q}%`).limit(20);
      return data ?? [];
    },
  });
  const top = useQuery({
    queryKey: ["top-profiles"],
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("id, username, display_name, avatar_url, followers_count").order("followers_count", { ascending: false }).limit(12);
      return data ?? [];
    },
  });
  return (
    <>
      <ScreenHeader title="Buscar" back="/comunidade"/>
      <section className="px-5">
        <div className="bg-white rounded-full shadow-card border border-border flex items-center px-4 py-2.5">
          <SearchIcon className="size-4 text-muted-foreground"/>
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Buscar pessoas, @usuário..." className="bg-transparent outline-none text-sm flex-1 ml-2"/>
        </div>
      </section>
      <section className="px-5 mt-4 space-y-2">
        {!q && <p className="text-xs text-muted-foreground">Sugeridas</p>}
        {(q ? res.data : top.data)?.map((u: any) => (
          <Link key={u.id} to={`/u/${u.username}` as any} className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-card">
            <Avatar url={u.avatar_url} name={u.display_name} size={44}/>
            <div className="flex-1">
              <p className="text-sm font-semibold">{u.display_name}</p>
              <p className="text-[11px] text-muted-foreground">@{u.username} • {u.followers_count} seguidoras</p>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
