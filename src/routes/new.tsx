import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AppShell, ScreenHeader } from "@/components/AppShell";
import { AuthGate } from "@/components/AuthGate";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { uploadMedia } from "@/lib/social";
import { useState } from "react";
import { ImagePlus, Send } from "lucide-react";

export const Route = createFileRoute("/new")({
  head: () => ({ meta: [{ title: "Nova publicação" }] }),
  component: () => (<AppShell><AuthGate><NewPost/></AuthGate></AppShell>),
});

function NewPost() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const pick = (f: File | null) => {
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : null);
  };

  const submit = async () => {
    if (!file || !user) return;
    setLoading(true); setErr(null);
    try {
      const { url } = await uploadMedia(file, user.id);
      const media_type = file.type.startsWith("video") ? "video" : "image";
      const { error } = await supabase.from("posts").insert({ user_id: user.id, caption, media_url: url, media_type });
      if (error) throw error;
      nav({ to: "/comunidade" });
    } catch (e: any) { setErr(e.message ?? "Erro ao publicar"); }
    finally { setLoading(false); }
  };

  return (
    <>
      <ScreenHeader title="Nova publicação" back="/comunidade"/>
      <section className="px-5 space-y-4">
        <label className="block aspect-square rounded-3xl bg-white shadow-card border-2 border-dashed border-border overflow-hidden cursor-pointer">
          {preview ? (
            file?.type.startsWith("video")
              ? <video src={preview} className="w-full h-full object-cover" controls/>
              : <img src={preview} alt="" className="w-full h-full object-cover"/>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-2">
              <ImagePlus className="size-10"/>
              <p className="text-sm">Toque para escolher foto ou vídeo</p>
            </div>
          )}
          <input type="file" accept="image/*,video/*" onChange={(e) => pick(e.target.files?.[0] ?? null)} className="hidden"/>
        </label>
        <textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Escreva uma legenda..." rows={4}
          className="w-full bg-white rounded-2xl border border-border p-4 text-sm outline-none"/>
        {err && <p className="text-xs text-destructive">{err}</p>}
        <button onClick={submit} disabled={!file || loading}
          className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2 disabled:opacity-50">
          {loading ? "Publicando…" : <>Publicar <Send className="size-4"/></>}
        </button>
      </section>
    </>
  );
}
