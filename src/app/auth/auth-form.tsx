"use client";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LockKeyhole, Mail, Sparkles, ArrowUpRight, ShieldCheck } from "lucide-react";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  const isRegister = mode === "register";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setBusy(true);
    try {
      const response = await fetch("/api/auth/"+mode,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,password})});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Request failed. Please try again.");
      router.replace("/dashboard"); router.refresh();
    } catch (e) { setError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setBusy(false); }
  }
  return <main className="auth-page">
    <div className="auth-ambient auth-ambient-one"/><div className="auth-ambient auth-ambient-two"/><div className="auth-noise"/>
    <a className="auth-brand" href="/"><span className="auth-brand-symbol">C</span><span>CREATOR<span className="auth-brand-muted">OS</span></span></a>
    <div className="auth-layout">
      <section className="auth-intro">
        <div className="auth-eyebrow"><i/> THE CREATOR ECONOMY, REIMAGINED</div>
        <h1>Make your<br/>next move<br/><em>matter.</em></h1>
        <p>Your ideas deserve more than a platform. Build your identity, grow your audience, and turn creativity into ownership.</p>
        <div className="auth-feature-stack">
          <div className="auth-feature"><span><Sparkles size={17}/></span><div><strong>Intelligence, built in</strong><small>AI tools that move at your speed.</small></div></div>
          <div className="auth-feature"><span><ArrowUpRight size={17}/></span><div><strong>Ownership, by design</strong><small>Your work. Your audience. Your value.</small></div></div>
        </div>
        <div className="auth-orbit" aria-hidden="true"><div className="auth-orbit-ring orbit-ring-a"/><div className="auth-orbit-ring orbit-ring-b"/><div className="auth-orbit-core"><span>C</span><i/></div><b className="orbit-point orbit-point-a"/><b className="orbit-point orbit-point-b"/><b className="orbit-point orbit-point-c"/></div>
      </section>
      <section className="auth-card">
        <div className="auth-card-top"><span className="auth-card-kicker">YOUR CREATOR SPACE</span><span className="auth-live"><i/> SECURE ACCESS</span></div>
        <div className="auth-card-heading"><div className="auth-welcome-mark"><LockKeyhole size={19}/></div><h2>{isRegister ? "Create your account" : "Welcome back."}</h2><p>{isRegister ? "A new chapter starts with one small step." : "Pick up where your creativity left off."}</p></div>
        <form onSubmit={submit}>
          {isRegister && <label className="auth-field"><span>DISPLAY NAME</span><div className="auth-input-wrap"><input autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your creator name" minLength={2} maxLength={48} required/></div></label>}
          <label className="auth-field"><span>EMAIL ADDRESS</span><div className="auth-input-wrap"><Mail size={16}/><input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required/></div></label>
          <label className="auth-field"><span>PASSWORD</span><div className="auth-input-wrap"><LockKeyhole size={16}/><input type={showPassword?"text":"password"} autoComplete={isRegister?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)} placeholder={isRegister?"At least 10 characters":"Enter your password"} minLength={isRegister?10:1} maxLength={128} required/><button className="auth-eye" type="button" aria-label={showPassword?"Hide password":"Show password"} onClick={()=>setShowPassword(v=>!v)}>{showPassword?<EyeOff size={16}/>:<Eye size={16}/>}</button></div></label>
          {error && <div className="auth-error" role="alert">{error}</div>}
          <button className="auth-submit" disabled={busy}>{busy?<><span className="auth-spinner"/>Please wait</>:<>{isRegister?"Create account":"Sign in"}<ArrowUpRight size={17}/></>}</button>
        </form>
        <div className="auth-switch">{isRegister?"Already have an account?":"New to CREATOR OS?"} <a href={isRegister?"/login":"/register"}>{isRegister?"Sign in":"Create an account"}</a></div>
        <div className="auth-secure"><ShieldCheck size={13}/> Protected with encrypted password storage and secure sessions</div>
      </section>
    </div>
    <footer className="auth-footer"><span>© 2027 CREATOR OS</span><span>INDEPENDENT BY NATURE. OPEN BY DESIGN.</span></footer>
  </main>;
}
