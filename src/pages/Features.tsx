import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Lightbulb } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, Eyebrow } from "../components/ui";
import { FeaturePreview } from "../components/mockups";
import { Container, CTASection, PageHero, FeatureShowcase } from "../components/marketing";
import { FEATURES } from "../data/content";
import { cn } from "../utils/cn";

export default function Features() {
  useSEO("Features", "Discover Launchly's 8 core features: project management, automation, collaboration, analytics, tasks, notifications, files and reports.");
  const [active, setActive] = useState(FEATURES[0].slug);
  const [tab, setTab] = useState<Record<string, "benefits" | "usecases">>({});

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    FEATURES.forEach((f) => { const el = document.getElementById(f.slug); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  const go = (slug: string) => document.getElementById(slug)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <>
      <PageHero eyebrow="Features" title={<>Powerful features for <span className="text-gradient">smarter work.</span></>} text="Eight deeply integrated capabilities that help teams plan, execute and learn — explore each one with interactive previews." />
      <section className="bg-page pb-20">
        <Container><div className="reveal rounded-[32px] bg-soft p-4 sm:p-8 lg:p-12"><FeatureShowcase slugs={["project-management", "workflow-automation", "analytics-dashboard", "smart-notifications"]} /></div></Container>
      </section>

      {/* Sticky feature navigation */}
      <div className="sticky top-[84px] z-30 border-y border-line bg-page/85 backdrop-blur">
        <Container><nav aria-label="Feature navigation" className="flex gap-1 overflow-x-auto py-2 no-scrollbar">
          {FEATURES.map((f) => { const I = f.icon; return (
            <button key={f.slug} onClick={() => go(f.slug)} aria-current={active === f.slug} className={cn("flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition", active === f.slug ? "bg-indigo text-white" : "text-muted hover:bg-soft hover:text-ink")}><I className="h-4 w-4" />{f.title}</button>
          ); })}
        </nav></Container>
      </div>

      {FEATURES.map((f, idx) => {
        const I = f.icon; const t = tab[f.slug] ?? "benefits"; const dark = idx % 2 === 1;
        return (
          <section key={f.slug} id={f.slug} className={cn("scroll-mt-36 py-20 sm:py-28", dark ? "bg-soft" : "bg-page")}>
            <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <div className={cn("reveal", idx % 2 === 1 && "lg:order-2")}>
                <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo text-white shadow-glow"><I className="h-6 w-6" /></span><Eyebrow>Feature {String(idx + 1).padStart(2, "0")}</Eyebrow></div>
                <h2 className="mt-6 text-3xl font-bold text-ink sm:text-4xl">{f.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-muted">{f.description}</p>
                <div className="mt-8 inline-flex rounded-full border border-line bg-surface p-1" role="tablist" aria-label={`${f.title} details`}>
                  {(["benefits", "usecases"] as const).map((k) => <button key={k} role="tab" aria-selected={t === k} onClick={() => setTab({ ...tab, [f.slug]: k })} className={cn("rounded-full px-4 py-2 text-sm font-semibold transition", t === k ? "bg-midnight text-white dark:bg-indigo" : "text-muted hover:text-ink")}>{k === "benefits" ? "Benefits" : "Use cases"}</button>)}
                </div>
                <div key={t} className="animate-fade-up mt-6">
                  {t === "benefits" ? (
                    <ul className="grid gap-3 sm:grid-cols-2">{f.benefits.map((b) => <li key={b} className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface p-4 text-sm text-ink"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint" />{b}</li>)}</ul>
                  ) : (
                    <div className="space-y-3">{f.useCases.map((u) => <div key={u.title} className="flex gap-3 rounded-2xl border border-line bg-surface p-4"><Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-indigo" /><div><p className="font-semibold text-ink">{u.title}</p><p className="text-sm text-muted">{u.text}</p></div></div>)}</div>
                  )}
                </div>
                <div className="mt-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">Related features</p>
                  <div className="mt-3 flex flex-wrap gap-2">{f.related.map((r) => { const rf = FEATURES.find((x) => x.slug === r)!; return <button key={r} onClick={() => go(r)} className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink transition hover:border-indigo hover:text-indigo">{rf.title}</button>; })}</div>
                </div>
                <div className="mt-8 flex flex-wrap gap-3"><Button to="/demo">Try it in the demo <ArrowRight className="h-4 w-4" /></Button><Button to="/pricing" variant="ghost">View plans</Button></div>
              </div>
              <div className={cn("reveal lg:sticky lg:top-40", idx % 2 === 1 && "lg:order-1")}>
                <div className="relative"><div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-indigo/20 via-violet/10 to-mint/15 blur-2xl" aria-hidden /><div className="relative"><FeaturePreview type={f.preview} /></div></div>
              </div>
            </Container>
          </section>
        );
      })}
      <section className="bg-page pt-10"><Container className="text-center"><p className="text-sm text-muted">Looking for something else? <Link to="/faq" className="font-semibold text-indigo">Browse the FAQ</Link> or <Link to="/contact" className="font-semibold text-indigo">contact us</Link>.</p></Container></section>
      <CTASection />
    </>
  );
}
