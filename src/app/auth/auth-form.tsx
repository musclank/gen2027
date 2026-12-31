"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const isRegister = mode === "register";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch("/api/auth/"+mode,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,password})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Permintaan gagal.");
      router.replace("/dashboard"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Terjadi kesalahan."); }
    finally { setBusy(false); }
  }
  return <main className="auth-page"><a className="auth-brand" href="/"><span>C</span> CREATOR<span className="auth-brand-muted">OS</span></a><div className="auth-layout"><section className="auth-intro"><div className="auth-eyebrow"><i/> YOUR CREATOR ECONOMY STARTS HERE</div><h1>Your next chapter<br/><em>starts with you.</em></h1><p>One workspace for your creative identity, ideas, audience, and ownership.</p><div className="auth-points"><span>AI-native creator tools</span><span>Portable creator identity</span><span>Open, onchain-ready economy</span></div></section><section className="auth-card"><div className="auth-card-kicker">CREATOR OS ACCOUNT</div><h2>{isRegister ? "Create your account" : "Welcome back"}</h2><p>{isRegister ? "Set up your creator workspace in a few steps." : "Sign in to continue to your workspace."}</p><form onSubmit={submit}>{isRegister && <label>Display name<input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your creator name" minLength={2} maxLength={48} required/></label>}<label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></label><label>Password<input type="password" autoComplete={isRegister?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder={isRegister?"At least 10 characters":"Your password"} minLength={isRegister?10:1} maxLength={128} required/></label>{error && <div className="auth-error" role="alert">{error}</div>}<button disabled={busy}>{busy?"Please wait…":isRegister?"Create account":"Sign in"}</button></form><div className="auth-switch">{isRegister?"Already have an account?":"New to CREATOR OS?"} <a href={isRegister?"/login":"/register"}>{isRegister?"Sign in":"Create an account"}</a></div><div className="auth-secure">Your password is securely hashed. Sessions use HTTP-only cookies.</div></section></div><footer className="auth-footer">© 2027 CREATOR OS <span>Independent by nature. Open by design.</span></footer></main>;
}