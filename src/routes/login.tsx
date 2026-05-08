import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { User, Lock, ArrowRight, Mail, X } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import authHero from "@/assets/auth-hero.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Aestra Beauty — Entrar" }, { name: "description", content: "Entre ou crie sua conta Aestra." }] }),
  component: AuthPage,
});

type Mode = "welcome" | "signup" | "signin";

function AuthPage() {
  const nav = useNavigate();
  const [mode, setMode] = useState<Mode>("welcome");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<{ t: "err" | "ok"; m: string } | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) nav({ to: "/" });
    });
  }, [nav]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setMsg(null);
    try {
      if (mode === "signup") {
        const username = name.toLowerCase().replace(/[^a-z0-9_.]/g, "").slice(0, 20) || `aestra_${Math.random().toString(36).slice(2,8)}`;
        const { error } = await supabase.auth.signUp({
          email, password,
          options: { emailRedirectTo: window.location.origin, data: { display_name: name, username } },
        });
        if (error) throw error;
        // Auto-confirm is on — try sign-in directly
        await supabase.auth.signInWithPassword({ email, password });
        nav({ to: "/comunidade" });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        nav({ to: "/" });
      }
    } catch (err: any) {
      setMsg({ t: "err", m: err?.message ?? "Algo deu errado." });
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col"
      style={{ background: "linear-gradient(180deg, oklch(0.88 0.07 15) 0%, oklch(0.82 0.1 12) 50%, oklch(0.75 0.13 10) 100%)" }}>
      {/* hero illustration */}
      <div className="flex-1 flex items-center justify-center px-8 pt-16">
        <div className="text-center">
          <img src={authHero} alt="Aestra" className="mx-auto w-64 h-64 object-contain drop-shadow-[0_8px_30px_rgba(255,180,180,0.4)]" width={1024} height={1024}/>
          <h1 className="font-serif text-5xl tracking-[0.25em] text-[oklch(0.45_0.12_45)] mt-2" style={{textShadow:"0 2px 12px rgba(255,255,255,0.4)"}}>AESTRA</h1>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="h-px w-10 bg-[oklch(0.55_0.12_45)]/60"/>
            <span className="text-[10px] tracking-[0.5em] text-[oklch(0.55_0.12_45)]">BEAUTY</span>
            <span className="h-px w-10 bg-[oklch(0.55_0.12_45)]/60"/>
          </div>
        </div>
      </div>

      {/* welcome buttons */}
      {mode === "welcome" && (
        <div className="px-8 pb-12 space-y-3 animate-[fade-in_.4s_ease-out]">
          <button onClick={() => setMode("signup")}
            className="w-full bg-[oklch(0.65_0.13_15)]/80 backdrop-blur text-white py-4 rounded-2xl flex items-center justify-between px-6 shadow-card font-medium">
            <User className="size-5"/>
            <span>Criar conta</span>
            <ArrowRight className="size-5"/>
          </button>
          <button onClick={() => setMode("signin")}
            className="w-full bg-white/70 backdrop-blur text-[oklch(0.55_0.16_12)] py-4 rounded-2xl flex items-center justify-between px-6 shadow-card font-medium">
            <Lock className="size-5"/>
            <span>Entrar</span>
            <ArrowRight className="size-5"/>
          </button>
          <Link to="/" className="block text-center text-[11px] text-white/80 mt-4">Continuar como visitante</Link>
        </div>
      )}

      {/* form sheet */}
      {mode !== "welcome" && (
        <div className="bg-white rounded-t-[2.5rem] px-7 pt-6 pb-10 shadow-glow animate-[slide-in-from-bottom_.35s_ease-out]">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-serif text-2xl">{mode === "signup" ? "Criar conta" : "Entrar"}</h2>
            <button onClick={() => { setMode("welcome"); setMsg(null); }} className="size-9 rounded-full bg-secondary flex items-center justify-center">
              <X className="size-4"/>
            </button>
          </div>
          <p className="text-xs text-muted-foreground mb-5">
            {mode === "signup" ? "Comece sua jornada de evolução." : "Bem-vinda de volta, princesa ✦"}
          </p>

          <form onSubmit={submit} className="space-y-3">
            {mode === "signup" && (
              <Field icon={<User className="size-4 text-muted-foreground"/>}>
                <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Seu nome" required className="bg-transparent outline-none flex-1 text-sm"/>
              </Field>
            )}
            <Field icon={<Mail className="size-4 text-muted-foreground"/>}>
              <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="seu@email.com" required className="bg-transparent outline-none flex-1 text-sm"/>
            </Field>
            <Field icon={<Lock className="size-4 text-muted-foreground"/>}>
              <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Senha" required minLength={6} className="bg-transparent outline-none flex-1 text-sm"/>
            </Field>

            {msg && (
              <p className={`text-xs px-1 ${msg.t === "err" ? "text-destructive" : "text-success"}`}>{msg.m}</p>
            )}

            <button disabled={loading} type="submit"
              className="w-full bg-gradient-primary text-white py-4 rounded-full font-semibold shadow-glow flex items-center justify-center gap-2 disabled:opacity-60">
              {loading ? "Aguarde..." : (mode === "signup" ? "Criar minha conta" : "Entrar")}
              <ArrowRight className="size-4"/>
            </button>

            <p className="text-center text-xs text-muted-foreground pt-2">
              {mode === "signup" ? "Já tem conta? " : "Ainda não tem conta? "}
              <button type="button" onClick={() => { setMode(mode === "signup" ? "signin" : "signup"); setMsg(null); }} className="text-primary font-semibold">
                {mode === "signup" ? "Entrar" : "Criar conta"}
              </button>
            </p>
          </form>
        </div>
      )}
    </div>
  );
}

function Field({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-3 bg-secondary rounded-2xl px-4 py-3.5 border border-border focus-within:border-primary transition-colors">
      {icon}
      {children}
    </label>
  );
}
