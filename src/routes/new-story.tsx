import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { uploadMedia } from "@/lib/social";
import { useState } from "react";
import { ImagePlus } from "lucide-react";

export const Route = createFileRoute("/new-story")({
  head: () => ({ meta: [{ title: "Novo story" }] }),
  component: () => (<AppShell><AuthGate><NewStory/></AuthGate></AppShell>),
});

function NewStory() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async () => {
    if (!file || !user) return;
    setLoading(true);
    const { url } = await uploadMedia(file, user.id);
    await supabase.from("stories").insert({ user_id: user.id, media_url: url, media_type: file.type.startsWith("video") ? "video" : "image", caption });
    nav({ to: "/comunidade" });
  };
  return (
    <>
      <ScreenHeader title="Novo story" subtitle="Visível por 24h" back="/comunidade"/>
      <section className="px-5 space-y-4">
        <label className="block aspect-[9/16] rounded-3xl bg-white shadow-card border-2 border-dashed border-border overflow-hidden cursor-pointer">
          {file ? (
            file.type.startsWith("video") ? <video src={URL.createObjectURL(file)} className="w-full h-full object-cover" controls/> : <img src={URL.createObjectURL(file)} alt="" className="w-full h-full object-cover"/>
          ) : (
            <div className="h-full flex flex-col items-center justify-center gap-2 text-muted-foreground"><ImagePlus className="size-10"/><p className="text-sm">Adicionar mídia</p></div>
          )}
          <input type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="hidden"/>
        </label>
        <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Adicione uma legenda" className="w-full bg-white rounded-2xl border border-border p-4 text-sm outline-none"/>
        <button onClick={submit} disabled={!file || loading} className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow disabled:opacity-50">{loading ? "Publicando…" : "Publicar story"}</button>
      </section>
    </>
  );
}
