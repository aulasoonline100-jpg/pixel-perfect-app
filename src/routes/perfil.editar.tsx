import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { Avatar } from "@/components/Avatar";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { uploadMedia } from "@/lib/social";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/perfil/editar")({
  head: () => ({ meta: [{ title: "Editar perfil" }] }),
  component: () => (<AppShell><AuthGate><EditProfile/></AuthGate></AppShell>),
});

function EditProfile() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const profile = useQuery({
    queryKey: ["my-profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle();
      return data;
    },
  });

  useEffect(() => {
    if (profile.data) {
      setUsername(profile.data.username); setName(profile.data.display_name);
      setBio(profile.data.bio ?? ""); setAvatar(profile.data.avatar_url);
    }
  }, [profile.data]);

  const pickAvatar = async (f: File | null) => {
    if (!f || !user) return;
    const { url } = await uploadMedia(f, user.id);
    setAvatar(url);
  };

  const save = async () => {
    if (!user) return;
    setLoading(true); setErr(null);
    const { error } = await supabase.from("profiles").update({ username, display_name: name, bio, avatar_url: avatar }).eq("id", user.id);
    setLoading(false);
    if (error) return setErr(error.message);
    nav({ to: "/perfil" });
  };

  return (
    <>
      <ScreenHeader title="Editar perfil" back="/perfil"/>
      <section className="px-5 flex flex-col items-center gap-2">
        <Avatar url={avatar} name={name} size={96} ring/>
        <label className="text-xs text-primary font-semibold cursor-pointer">
          Trocar foto
          <input type="file" accept="image/*" onChange={(e) => pickAvatar(e.target.files?.[0] ?? null)} className="hidden"/>
        </label>
      </section>
      <section className="px-5 mt-4 space-y-3">
        <Field label="Nome"><input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-transparent outline-none text-sm"/></Field>
        <Field label="Username"><input value={username} onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_.]/g,""))} className="w-full bg-transparent outline-none text-sm"/></Field>
        <Field label="Bio"><textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={3} className="w-full bg-transparent outline-none text-sm resize-none"/></Field>
        {err && <p className="text-xs text-destructive">{err}</p>}
        <button onClick={save} disabled={loading} className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow disabled:opacity-50">{loading?"Salvando…":"Salvar"}</button>
      </section>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-border px-4 py-3">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">{label}</p>
      {children}
    </div>
  );
}
