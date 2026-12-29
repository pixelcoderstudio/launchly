import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Mail, MapPin, Clock, CalendarCheck, Briefcase, RotateCcw, Send } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, DemoLabel, Field, inputCls } from "../components/ui";
import { Container, PageHero } from "../components/marketing";
import { cn } from "../utils/cn";

type Form = { name: string; email: string; company: string; teamSize: string; businessType: string; message: string };
const EMPTY: Form = { name: "", email: "", company: "", teamSize: "", businessType: "", message: "" };

export function ContactForm() {
  const [mode, setMode] = useState<"demo" | "business">("demo");
  const [f, setF] = useState<Form>(EMPTY);
  const [err, setErr] = useState<Partial<Form>>({});
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");

  const validate = () => {
    const e: Partial<Form> = {};
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Please enter a valid email address.";
    if (f.company.trim().length < 2) e.company = "Please enter your company name.";
    if (!f.teamSize) e.teamSize = "Please select your team size.";
    if (!f.businessType) e.businessType = "Please select a business type.";
    if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
    return e;
  };
  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate(); setErr(e);
    if (Object.keys(e).length) { setState("error"); return; }
    setState("loading");
    setTimeout(() => setState("success"), 900);
  };
  const reset = () => { setF(EMPTY); setErr({}); setState("idle"); };
  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }); };

  if (state === "success") return (
    <div className="animate-scale-in flex flex-col items-center py-10 text-center" role="status">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-mint/15"><CheckCircle2 className="h-10 w-10 text-mint" /></span>
      <h3 className="mt-6 text-2xl font-bold text-ink">Thanks, {f.name.split(" ")[0]}!</h3>
      <p className="mt-2 max-w-sm text-muted">Your {mode === "demo" ? "demo request" : "business inquiry"} was captured <b>in this browser only</b>. This is a frontend demonstration — no email was sent and no appointment was booked.</p>
      <Button onClick={reset} variant="secondary" className="mt-8"><RotateCcw className="h-4 w-4" />Submit another</Button>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-soft p-1" role="tablist" aria-label="Form type">
        {([["demo", "Request a demo", CalendarCheck], ["business", "Business inquiry", Briefcase]] as const).map(([k, l, I]) => (
          <button type="button" key={k} role="tab" aria-selected={mode === k} onClick={() => setMode(k)} className={cn("flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition", mode === k ? "bg-surface text-indigo shadow-soft" : "text-muted")}><I className="h-4 w-4" />{l}</button>
        ))}
      </div>
      {state === "error" && Object.keys(err).length > 0 && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-300/50 bg-rose-500/5 p-4 text-sm text-rose-600 dark:text-rose-300" role="alert"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />Please fix the {Object.keys(err).length} highlighted field{Object.keys(err).length > 1 ? "s" : ""} below.</div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-name" label="Full name" error={err.name}><input id="c-name" className={inputCls(err.name)} value={f.name} onChange={set("name")} placeholder="Jane Cooper" autoComplete="name" aria-invalid={!!err.name} /></Field>
        <Field id="c-email" label="Work email" error={err.email}><input id="c-email" type="email" className={inputCls(err.email)} value={f.email} onChange={set("email")} placeholder="jane@company.com" autoComplete="email" aria-invalid={!!err.email} /></Field>
        <Field id="c-company" label="Company" error={err.company}><input id="c-company" className={inputCls(err.company)} value={f.company} onChange={set("company")} placeholder="Acme Inc." autoComplete="organization" aria-invalid={!!err.company} /></Field>
        <Field id="c-size" label="Team size" error={err.teamSize}><select id="c-size" className={inputCls(err.teamSize)} value={f.teamSize} onChange={set("teamSize")} aria-invalid={!!err.teamSize}><option value="">Select…</option>{["1–10", "11–50", "51–200", "201–1000", "1000+"].map((s) => <option key={s}>{s}</option>)}</select></Field>
      </div>
      <Field id="c-type" label="Business type" error={err.businessType}>
        <select id="c-type" className={inputCls(err.businessType)} value={f.businessType} onChange={set("businessType")} aria-invalid={!!err.businessType}><option value="">Select…</option>{["Startup", "Small business", "Marketing team", "Creative agency", "Freelancer", "Enterprise", "Other"].map((s) => <option key={s}>{s}</option>)}</select>
      </Field>
      <Field id="c-msg" label={mode === "demo" ? "What would you like to see?" : "Message"} error={err.message} hint={`${f.message.length}/500`}>
        <textarea id="c-msg" rows={5} maxLength={500} className={inputCls(err.message)} value={f.message} onChange={set("message")} placeholder={mode === "demo" ? "Tell us about your workflows and goals…" : "How can we help?"} aria-invalid={!!err.message} />
      </Field>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"><RotateCcw className="h-4 w-4" />Reset form</button>
        <Button type="submit" size="lg" disabled={state === "loading"}>{state === "loading" ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />Sending…</> : <><Send className="h-4 w-4" />{mode === "demo" ? "Request demo" : "Send inquiry"}</>}</Button>
      </div>
      <p className="text-xs text-muted">Frontend demo only — submissions are not transmitted or stored.</p>
    </form>
  );
}

export default function Contact() {
  useSEO("Contact & Demo Request", "Request a Launchly demo or send a business inquiry (frontend demonstration).");
  return (
    <>
      <PageHero eyebrow="Contact" title={<>Let’s talk about <span className="text-gradient">your workflow.</span></>} text="Request a personalized walkthrough or ask us anything. We’d love to hear how your team works." />
      <section className="bg-page pb-24">
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            {[[Mail, "Email", "hello@launchly.demo"], [MapPin, "Office", "100 Sample Street, Demo City"], [Clock, "Hours", "Mon–Fri, 9am–6pm (sample)"]].map(([I, t, d]) => { const Icon = I as typeof Mail; return (
              <div key={t as string} className="reveal flex items-center gap-4 rounded-3xl border border-line bg-surface p-5"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-tint text-indigo"><Icon className="h-5 w-5" /></span><div><p className="text-xs text-muted">{t as string}</p><p className="font-semibold text-ink">{d as string}</p></div></div>
            ); })}
            <div className="reveal relative overflow-hidden rounded-3xl bg-midnight p-7 text-white">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo/50 blur-3xl" aria-hidden />
              <p className="relative font-display text-xl font-semibold">What to expect</p>
              <ul className="relative mt-4 space-y-3 text-sm text-white/70">{["A tailored product walkthrough", "Workflow and setup recommendations", "Answers to pricing questions"].map((x) => <li key={x} className="flex gap-2"><CheckCircle2 className="h-4 w-4 shrink-0 text-mint" />{x}</li>)}</ul>
              <p className="relative mt-5 text-xs text-white/40">Sample content — no appointments are scheduled by this template.</p>
            </div>
          </div>
          <div className="reveal rounded-[32px] border border-line bg-surface p-6 shadow-soft sm:p-10 lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h2 className="text-2xl font-bold text-ink">Send us a message</h2><DemoLabel /></div>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
