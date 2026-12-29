// DEMO authentication — no backend, no real accounts, passwords are never stored.
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, ArrowRight, FlaskConical, CheckCircle2, ArrowLeft, Sparkles } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, Field, Logo, inputCls, ThemeToggle } from "../components/ui";
import { ProductPreview } from "../components/mockups";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { cn } from "../utils/cn";

function PasswordInput({ id, value, onChange, error, placeholder, autoComplete }: { id: string; value: string; onChange: (v: string) => void; error?: string; placeholder?: string; autoComplete: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input id={id} type={show ? "text" : "password"} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} autoComplete={autoComplete} className={cn(inputCls(error), "pr-12")} aria-invalid={!!error} />
      <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-lg text-muted hover:text-ink">{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
    </div>
  );
}

const strength = (p: string) => [p.length >= 8, /[A-Z]/.test(p), /[0-9]/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length;

export function AuthForm({ mode }: { mode: "signin" | "signup" }) {
  const { signIn } = useAuth();
  const { toast } = useToast();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [remember, setRemember] = useState(true);
  const [terms, setTerms] = useState(false);
  const [err, setErr] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (mode === "signup" && name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = "Enter a valid email address.";
    if (pw.length < (mode === "signup" ? 8 : 6)) er.pw = mode === "signup" ? "Password must be at least 8 characters." : "Password must be at least 6 characters.";
    if (mode === "signup" && pw !== pw2) er.pw2 = "Passwords do not match.";
    if (mode === "signup" && !terms) er.terms = "Please accept the demo terms.";
    setErr(er); if (Object.keys(er).length) return;
    setLoading(true);
    setTimeout(() => {
      // Only name + email are kept for the simulated session. Password is discarded.
      signIn(email.trim(), mode === "signup" ? name.trim() : undefined, remember);
      setPw(""); setPw2("");
      toast(mode === "signup" ? "Demo account created" : "Signed in (demo)", "Welcome to your Launchly demo workspace.");
      nav("/demo");
    }, 700);
  };

  const fillDemo = () => { setEmail("alex.rivera@demo.launchly"); setPw("demo1234"); setErr({}); };
  const s = strength(pw);

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      {mode === "signup" && <Field id="a-name" label="Full name" error={err.name}><input id="a-name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls(err.name)} placeholder="Alex Rivera" autoComplete="name" /></Field>}
      <Field id="a-email" label="Email" error={err.email}><input id="a-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls(err.email)} placeholder="you@company.com" autoComplete="email" /></Field>
      <Field id="a-pw" label="Password" error={err.pw}><PasswordInput id="a-pw" value={pw} onChange={setPw} error={err.pw} placeholder="••••••••" autoComplete={mode === "signup" ? "new-password" : "current-password"} /></Field>
      {mode === "signup" && pw && (
        <div aria-live="polite"><div className="flex gap-1">{[0, 1, 2, 3].map((i) => <span key={i} className={cn("h-1.5 flex-1 rounded-full transition", i < s ? (s <= 1 ? "bg-rose-400" : s <= 2 ? "bg-amber-400" : "bg-mint") : "bg-line")} />)}</div><p className="mt-1 text-xs text-muted">Strength: {["Very weak", "Weak", "Fair", "Good", "Strong"][s]}</p></div>
      )}
      {mode === "signup" && <Field id="a-pw2" label="Confirm password" error={err.pw2}><PasswordInput id="a-pw2" value={pw2} onChange={setPw2} error={err.pw2} placeholder="••••••••" autoComplete="new-password" /></Field>}
      {mode === "signin" ? (
        <div className="flex items-center justify-between text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-ink"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 rounded accent-indigo" />Remember me</label>
          <button type="button" onClick={() => toast("Password reset (demo)", "No real account exists — any password works in the demo.", "info")} className="font-medium text-indigo hover:underline">Forgot password?</button>
        </div>
      ) : (
        <div>
          <label className="flex cursor-pointer items-start gap-2 text-sm text-ink"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} className="mt-0.5 h-4 w-4 rounded accent-indigo" aria-invalid={!!err.terms} />I agree that this is a demo account and accept the sample terms & privacy notice.</label>
          {err.terms && <p className="mt-1.5 text-xs font-medium text-rose-500">{err.terms}</p>}
        </div>
      )}
      <Button type="submit" size="lg" className="w-full" disabled={loading}>{loading ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Please wait…</> : <>{mode === "signin" ? "Demo sign in" : "Create demo account"}<ArrowRight className="h-4 w-4" /></>}</Button>
      {mode === "signin" && <button type="button" onClick={fillDemo} className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-indigo/40 bg-tint py-3 text-sm font-semibold text-indigo hover:bg-indigo hover:text-white transition"><Sparkles className="h-4 w-4" />Fill demo credentials</button>}
    </form>
  );
}

export default function Auth({ mode }: { mode: "signin" | "signup" }) {
  useSEO(mode === "signin" ? "Sign In (Demo)" : "Sign Up (Demo)", "Demo authentication for the Launchly template. No real accounts are created.");
  return (
    <div className="grid min-h-screen bg-page lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between"><Logo /><div className="flex items-center gap-2"><Link to="/" className="hidden items-center gap-1 text-sm font-medium text-muted hover:text-ink sm:inline-flex"><ArrowLeft className="h-4 w-4" />Back to site</Link><ThemeToggle /></div></div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/15 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-mint"><FlaskConical className="h-3.5 w-3.5" />Demo authentication — no real account</span>
            <h1 className="mt-5 text-3xl font-bold text-ink sm:text-4xl">{mode === "signin" ? "Welcome back" : "Create your workspace"}</h1>
            <p className="mt-2 text-muted">{mode === "signin" ? "Sign in to open your demo dashboard." : "Start exploring Launchly with a simulated account."}</p>
            <div className="mt-8"><AuthForm key={mode} mode={mode} /></div>
            <p className="mt-6 text-center text-sm text-muted">{mode === "signin" ? <>New to Launchly? <Link to="/signup" className="font-semibold text-indigo">Create a demo account</Link></> : <>Already have a demo account? <Link to="/signin" className="font-semibold text-indigo">Sign in</Link></>}</p>
            <p className="mt-6 rounded-2xl bg-soft p-4 text-xs leading-relaxed text-muted">🔒 This is a frontend simulation. Passwords are never stored — only your display name and email are kept in LocalStorage to personalize the demo.</p>
          </div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden bg-midnight lg:block">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden />
        <div className="absolute left-1/2 top-1/3 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-indigo/40 blur-[120px]" aria-hidden />
        <div className="relative flex h-full flex-col justify-center p-14">
          <h2 className="max-w-md font-display text-4xl font-bold leading-tight text-white">Your workflow. Simplified.<br /><span className="text-gradient-light">Your growth. Accelerated.</span></h2>
          <ul className="mt-8 space-y-3 text-white/70">{["Create projects and tasks instantly", "Explore analytics with sample data", "Everything saved locally in your browser"].map((x) => <li key={x} className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-mint" />{x}</li>)}</ul>
          <div className="mt-12 w-[130%] origin-left scale-90 animate-float-slow"><ProductPreview /></div>
        </div>
      </div>
    </div>
  );
}
