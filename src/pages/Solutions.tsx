import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, Eyebrow, Img } from "../components/ui";
import { Container, CTASection, PageHero } from "../components/marketing";
import { SOLUTIONS, FEATURES } from "../data/content";
import { cn } from "../utils/cn";

export default function Solutions() {
  useSEO("Solutions", "How Launchly helps startups, small businesses, marketing teams, agencies, freelancers and growing companies.");
  const [hover, setHover] = useState<string | null>(null);
  return (
    <>
      <PageHero eyebrow="Solutions" title={<>Built for the way <span className="text-gradient">your team works.</span></>} text="Whether you’re a solo freelancer or a scaling company, Launchly adapts to your workflows — not the other way around.">
        <div className="mx-auto grid max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3">
          {SOLUTIONS.map((s) => { const I = s.icon; return (
            <a key={s.slug} href={`#${s.slug}`} onClick={(e) => { e.preventDefault(); document.getElementById(s.slug)?.scrollIntoView({ behavior: "smooth" }); }} onMouseEnter={() => setHover(s.slug)} onMouseLeave={() => setHover(null)}
              className={cn("flex items-center gap-2 rounded-2xl border bg-surface p-3 text-left text-sm font-semibold text-ink transition", hover === s.slug ? "border-indigo shadow-soft" : "border-line")}>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-tint text-indigo"><I className="h-4 w-4" /></span>{s.title}
            </a>
          ); })}
        </div>
      </PageHero>

      {SOLUTIONS.map((s, i) => {
        const I = s.icon; const dark = i === 2 || i === 5; const rev = i % 2 === 1;
        return (
          <section key={s.slug} id={s.slug} className={cn("relative scroll-mt-24 overflow-hidden py-20 sm:py-28", dark ? "bg-midnight text-white" : i % 2 ? "bg-soft" : "bg-page")}>
            {dark && <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />}
            <Container className="relative grid items-center gap-12 lg:grid-cols-12">
              <div className={cn("reveal lg:col-span-6", rev && "lg:order-2")}>
                <div className="relative">
                  <div className={cn("overflow-hidden rounded-[32px]", i % 3 === 0 ? "aspect-[4/3]" : i % 3 === 1 ? "aspect-[5/4]" : "aspect-[16/11]")}>
                    <Img src={s.image} alt={`${s.title} using Launchly`} className="h-full w-full" />
                  </div>
                  <div className={cn("absolute rounded-2xl border p-4 shadow-2xl backdrop-blur", rev ? "-right-3 -bottom-6" : "-left-3 -bottom-6", dark ? "border-white/10 bg-navy/90" : "border-line bg-surface/95")}>
                    <p className={cn("text-xs", dark ? "text-white/50" : "text-muted")}>Recommended features</p>
                    <div className="mt-2 flex gap-2">{s.features.map((f) => { const ff = FEATURES.find((x) => x.slug === f)!; const FI = ff.icon; return <span key={f} title={ff.title} className="grid h-9 w-9 place-items-center rounded-xl bg-indigo text-white"><FI className="h-4 w-4" /></span>; })}</div>
                  </div>
                </div>
              </div>
              <div className={cn("lg:col-span-6", rev && "lg:order-1")}>
                <div className="reveal flex items-center gap-3"><span className={cn("grid h-11 w-11 place-items-center rounded-xl", dark ? "bg-indigo/20 text-violet" : "bg-tint text-indigo")}><I className="h-5 w-5" /></span><Eyebrow dark={dark}>{s.title}</Eyebrow></div>
                <h2 className={cn("reveal mt-5 text-3xl font-bold sm:text-4xl", dark ? "text-white" : "text-ink")}>{s.tagline}</h2>
                <p className={cn("reveal mt-4 text-lg", dark ? "text-white/60" : "text-muted")}>{s.description}</p>
                <div className="reveal mt-8 grid gap-4 sm:grid-cols-2">
                  <div className={cn("rounded-2xl border p-5", dark ? "border-white/10 bg-white/[.03]" : "border-line bg-surface")}>
                    <p className={cn("mb-3 text-xs font-semibold uppercase tracking-wider", dark ? "text-rose-300" : "text-rose-500")}>Common challenges</p>
                    <ul className="space-y-2.5">{s.challenges.map((c) => <li key={c} className={cn("flex gap-2 text-sm", dark ? "text-white/75" : "text-ink")}><AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />{c}</li>)}</ul>
                  </div>
                  <div className={cn("rounded-2xl border p-5", dark ? "border-mint/20 bg-mint/[.05]" : "border-mint/30 bg-mint/[.06]")}>
                    <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-mint">How Launchly helps</p>
                    <ul className="space-y-2.5">{s.helps.map((c) => <li key={c} className={cn("flex gap-2 text-sm", dark ? "text-white/75" : "text-ink")}><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" />{c}</li>)}</ul>
                  </div>
                </div>
                <div className="reveal mt-6 flex flex-wrap gap-2">{s.features.map((f) => { const ff = FEATURES.find((x) => x.slug === f)!; return <Link key={f} to={`/features#${f}`} className={cn("rounded-full border px-3 py-1.5 text-sm transition", dark ? "border-white/15 text-white/80 hover:border-violet" : "border-line text-ink hover:border-indigo hover:text-indigo")}>{ff.title}</Link>; })}</div>
                <div className="reveal mt-8 flex flex-wrap gap-3"><Button to="/signup" variant={dark ? "light" : "primary"}>Start free for {s.title.toLowerCase()} <ArrowRight className="h-4 w-4" /></Button><Button to="/customers" variant={dark ? "outline-light" : "ghost"}>See stories</Button></div>
              </div>
            </Container>
          </section>
        );
      })}
      <CTASection title="Find the right setup for your team." />
    </>
  );
}
