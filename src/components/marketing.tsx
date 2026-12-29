import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Clock, Quote, Star, Sparkles, Plug, Unplug, CheckCircle2, TrendingUp } from "lucide-react";
import { PORTRAITS } from "../data/images";
import { cn } from "../utils/cn";
import { Avatar, Button, DemoLabel, Eyebrow, Img } from "./ui";
import { FeaturePreview } from "./mockups";
import { FEATURES, type Feature, type Plan, ANNUAL_DISCOUNT, DEMO_BRANDS } from "../data/content";
import type { Integration } from "../data/integrations";
import type { CaseStudy } from "../data/caseStudies";
import type { Article } from "../data/blog";
import { formatDate } from "../utils/storage";

/* ---------- Inner-page hero ---------- */
export function PageHero({ eyebrow, title, text, children, dark }: { eyebrow: string; title: ReactNode; text?: ReactNode; children?: ReactNode; dark?: boolean }) {
  return (
    <section className={cn("relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24", dark ? "bg-midnight text-white" : "bg-gradient-to-b from-tint via-page to-page")}>
      <div className={cn("absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]", dark ? "bg-grid-dark" : "bg-grid")} aria-hidden />
      <div className="absolute left-1/2 top-10 h-72 w-[42rem] max-w-full -translate-x-1/2 rounded-full bg-indigo/20 blur-[100px]" aria-hidden />
      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <div className="animate-fade-up"><Eyebrow dark={dark}>{eyebrow}</Eyebrow></div>
        <h1 className={cn("animate-fade-up mt-5 text-4xl font-bold leading-[1.04] sm:text-5xl lg:text-6xl [animation-delay:80ms]", dark ? "text-white" : "text-ink")}>{title}</h1>
        {text && <p className={cn("animate-fade-up mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed [animation-delay:160ms]", dark ? "text-white/60" : "text-muted")}>{text}</p>}
        {children && <div className="animate-fade-up mt-8 [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}

export function Container({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  return <div id={id} className={cn("mx-auto max-w-7xl px-4 sm:px-6", className)}>{children}</div>;
}

/* ---------- Feature card ---------- */
export function FeatureCard({ feature, index = 0, dark }: { feature: Feature; index?: number; dark?: boolean }) {
  const Icon = feature.icon;
  return (
    <Link to={`/features#${feature.slug}`} style={{ transitionDelay: `${index * 60}ms` }}
      className={cn("reveal spotlight group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1",
        dark ? "border-white/10 bg-white/[.03] hover:border-violet/40 hover:bg-white/[.06]" : "border-line bg-surface hover:border-indigo/30 hover:shadow-[0_24px_60px_-24px_rgba(104,91,255,.35)]")}>
      <div className="absolute inset-0 bg-dots opacity-0 transition-opacity group-hover:opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden />
      <span className={cn("relative grid h-12 w-12 place-items-center rounded-2xl transition-all group-hover:scale-110 group-hover:rotate-3", dark ? "bg-indigo/20 text-violet" : "bg-tint text-indigo")}><Icon className="h-6 w-6" /></span>
      <h3 className={cn("relative mt-8 text-lg font-semibold", dark ? "text-white" : "text-ink")}>{feature.title}</h3>
      <p className={cn("relative mt-2 text-sm leading-relaxed", dark ? "text-white/55" : "text-muted")}>{feature.short}</p>
      <span className={cn("relative mt-5 inline-flex items-center gap-1 text-sm font-semibold", dark ? "text-violet" : "text-indigo")}>Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
    </Link>
  );
}

/* ---------- Tabbed feature showcase ---------- */
export function FeatureShowcase({ slugs, dark }: { slugs?: string[]; dark?: boolean }) {
  const list = slugs ? FEATURES.filter((f) => slugs.includes(f.slug)) : FEATURES.slice(0, 4);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = setTimeout(() => setActive((a) => (a + 1) % list.length), 6000); return () => clearTimeout(t); }, [active, paused, list.length]);
  const f = list[active];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="space-y-3" role="tablist" aria-label="Product features" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {list.map((x, i) => { const Icon = x.icon; const on = i === active; return (
          <button key={x.slug} role="tab" aria-selected={on} onClick={() => { setActive(i); setPaused(true); }}
            className={cn("w-full rounded-2xl border p-5 text-left transition-all", on ? (dark ? "border-violet/40 bg-white/[.06]" : "border-indigo/30 bg-surface shadow-soft") : (dark ? "border-transparent hover:bg-white/[.03]" : "border-transparent hover:bg-surface/60"))}>
            <div className="flex items-center gap-3">
              <span className={cn("grid h-10 w-10 place-items-center rounded-xl transition", on ? "bg-indigo text-white" : dark ? "bg-white/10 text-violet" : "bg-tint text-indigo")}><Icon className="h-5 w-5" /></span>
              <span className={cn("font-display text-lg font-semibold", dark ? "text-white" : "text-ink")}>{x.title}</span>
            </div>
            <div className={cn("grid transition-all duration-300", on ? "grid-rows-[1fr] opacity-100 mt-3" : "grid-rows-[0fr] opacity-0")}>
              <p className={cn("overflow-hidden text-sm leading-relaxed", dark ? "text-white/60" : "text-muted")}>{x.description}</p>
            </div>
            {on && !paused && <div className={cn("mt-4 h-1 overflow-hidden rounded-full", dark ? "bg-white/10" : "bg-soft")}><div className="h-full w-full origin-left animate-[grow_6s_linear] bg-gradient-to-r from-indigo to-violet" /></div>}
          </button>
        ); })}
      </div>
      <div key={f.slug} className="animate-scale-in relative">
        <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-indigo/25 via-violet/10 to-mint/20 blur-2xl" aria-hidden />
        <div className="relative"><FeaturePreview type={f.preview} dark={dark} /></div>
      </div>
    </div>
  );
}

/* ---------- Pricing ---------- */
export function PricingToggle({ value, onChange }: { value: "monthly" | "annual"; onChange: (v: "monthly" | "annual") => void }) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="relative inline-flex rounded-full border border-line bg-surface p-1 shadow-soft" role="radiogroup" aria-label="Billing period">
        <span className={cn("absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-indigo transition-all duration-300", value === "annual" ? "left-[calc(50%)]" : "left-1")} aria-hidden />
        {(["monthly", "annual"] as const).map((v) => (
          <button key={v} role="radio" aria-checked={value === v} onClick={() => onChange(v)} className={cn("relative z-10 w-28 rounded-full py-2 text-sm font-semibold capitalize transition-colors", value === v ? "text-white" : "text-muted hover:text-ink")}>{v}</button>
        ))}
      </div>
      <span className="rounded-full bg-mint/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-mint">Save {ANNUAL_DISCOUNT * 100}%</span>
    </div>
  );
}

export const planPrice = (p: Plan, billing: "monthly" | "annual") => (billing === "annual" ? Math.round(p.monthly * (1 - ANNUAL_DISCOUNT)) : p.monthly);

export function PricingCard({ plan, billing, selected, onSelect }: { plan: Plan; billing: "monthly" | "annual"; selected?: boolean; onSelect: () => void }) {
  const price = planPrice(plan, billing);
  const pop = plan.popular;
  return (
    <div className={cn("reveal spotlight relative flex flex-col rounded-[28px] border p-7 transition-all duration-300 hover:-translate-y-1",
      pop ? "border-transparent bg-gradient-to-b from-indigo to-[#4b3fe0] text-white shadow-glow lg:-my-4 lg:py-11" : "border-line bg-surface shadow-soft")}>
      {pop && <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-midnight px-3 py-1 text-xs font-bold text-white"><Sparkles className="h-3 w-3 text-mint" />Recommended</span>}
      <div className="flex items-center justify-between">
        <h3 className={cn("font-display text-xl font-bold", pop ? "text-white" : "text-ink")}>{plan.name}</h3>
        {selected && <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-bold", pop ? "bg-white/20 text-white" : "bg-mint/15 text-emerald-700 dark:text-mint")}>Your demo plan</span>}
      </div>
      <p className={cn("mt-2 text-sm", pop ? "text-white/75" : "text-muted")}>{plan.tagline}</p>
      <div className="mt-6 flex items-end gap-1.5">
        <span className={cn("font-display text-5xl font-bold tracking-tight", pop ? "text-white" : "text-ink")}>${price}</span>
        <span className={cn("pb-2 text-sm", pop ? "text-white/70" : "text-muted")}>/ user / mo</span>
      </div>
      <p className={cn("mt-1 text-xs", pop ? "text-white/60" : "text-muted")}>{billing === "annual" ? `Billed annually · $${price * 12}/yr (demo price)` : "Billed monthly (demo price)"}</p>
      <button onClick={onSelect} className={cn("mt-7 h-12 rounded-full text-sm font-semibold transition-all hover:-translate-y-0.5", pop ? "bg-white text-indigo hover:shadow-lg" : selected ? "bg-midnight text-white dark:bg-indigo" : "border border-line bg-soft text-ink hover:border-indigo hover:bg-indigo hover:text-white")}>
        {selected ? "✓ Selected" : plan.cta}
      </button>
      <ul className="mt-8 space-y-3.5">
        {plan.features.map((f) => (
          <li key={f} className={cn("flex items-start gap-3 text-sm", pop ? "text-white/90" : "text-ink")}>
            <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", pop ? "bg-white/20" : "bg-tint text-indigo")}><Check className="h-3 w-3" /></span>{f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Integration ---------- */
export function IntegrationLogo({ it, size = 48 }: { it: Pick<Integration, "color" | "letter" | "name">; size?: number }) {
  return (
    <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-2xl font-display font-bold text-white shadow-lg" style={{ width: size, height: size, background: `linear-gradient(135deg, ${it.color}, ${it.color}cc)`, fontSize: size * 0.42 }} aria-hidden>
      <span className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-white/25" />{it.letter}
    </span>
  );
}
export function IntegrationCard({ it, connected, onToggle, loading }: { it: Integration; connected: boolean; onToggle: () => void; loading?: boolean }) {
  return (
    <div className={cn("reveal spotlight group flex flex-col rounded-3xl border bg-surface p-6 transition-all hover:-translate-y-1 hover:shadow-soft", connected ? "border-mint/50" : "border-line")}>
      <div className="flex items-start justify-between">
        <IntegrationLogo it={it} />
        {connected ? <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/15 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-mint"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mint" />Connected (demo)</span>
          : it.popular ? <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-indigo">Popular</span> : null}
      </div>
      <h3 className="mt-5 text-lg font-semibold text-ink">{it.name}</h3>
      <p className="text-xs font-medium uppercase tracking-wider text-indigo">{it.category}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{it.description}</p>
      <button onClick={onToggle} disabled={loading} className={cn("mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition",
        connected ? "border border-line text-ink hover:border-rose-300 hover:text-rose-500" : "bg-indigo text-white hover:bg-indigo-600")}>
        {loading ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : connected ? <><Unplug className="h-4 w-4" />Disconnect</> : <><Plug className="h-4 w-4" />Connect Demo</>}
      </button>
    </div>
  );
}

/* ---------- Testimonials ---------- */
export function TestimonialCard({ t, dark }: { t: { name: string; role: string; quote: string; avatar: string; rating: number }; dark?: boolean }) {
  return (
    <figure className={cn("relative flex h-full flex-col rounded-3xl border p-7", dark ? "border-white/10 bg-white/[.04]" : "border-line bg-surface shadow-soft")}>
      <Quote className={cn("absolute right-6 top-6 h-10 w-10", dark ? "text-white/10" : "text-indigo/10")} aria-hidden />
      <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: 5 }).map((_, i) => <Star key={i} className={cn("h-4 w-4", i < t.rating ? "fill-amber-400 text-amber-400" : "text-line")} />)}</div>
      <blockquote className={cn("mt-5 flex-1 text-[15px] leading-relaxed", dark ? "text-white/85" : "text-ink")}>“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Avatar src={t.avatar} name={t.name} size={44} ring={false} />
        <div><p className={cn("text-sm font-semibold", dark ? "text-white" : "text-ink")}>{t.name}</p><p className={cn("text-xs", dark ? "text-white/50" : "text-muted")}>{t.role}</p></div>
      </figcaption>
      <span className={cn("mt-4 text-[10px] uppercase tracking-wider", dark ? "text-white/30" : "text-muted/70")}>Sample testimonial</span>
    </figure>
  );
}

/* ---------- Case study ---------- */
export function CaseStudyCard({ cs, large }: { cs: CaseStudy; large?: boolean }) {
  return (
    <Link to={`/customers/${cs.slug}`} className="reveal group flex flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition-all hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(17,19,41,.35)]">
      <div className={cn("relative overflow-hidden", large ? "aspect-[16/9]" : "aspect-[16/10]")}>
        <Img src={cs.image} alt={`${cs.company} team (sample imagery)`} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/10 to-transparent" />
        <div className="absolute left-5 top-5 flex gap-2"><span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-midnight">{cs.industry}</span><span className="rounded-full bg-midnight/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">Sample story</span></div>
        <div className="absolute bottom-5 left-5 flex items-center gap-2"><span className="grid h-9 w-9 place-items-center rounded-xl font-display font-bold text-white" style={{ background: cs.logoColor }}>{cs.company[0]}</span><span className="font-display text-xl font-bold text-white">{cs.company}</span></div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[15px] font-medium leading-snug text-ink">{cs.summary}</p>
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-line pt-5">
          {cs.results.map((r) => <div key={r.label}><p className="font-display text-xl font-bold text-indigo">{r.value}</p><p className="text-[11px] leading-tight text-muted">{r.label}</p></div>)}
        </div>
        <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-indigo">Read story <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
      </div>
    </Link>
  );
}

/* ---------- Article ---------- */
export function ArticleCard({ a, horizontal }: { a: Article; horizontal?: boolean }) {
  return (
    <Link to={`/blog/${a.slug}`} className={cn("reveal group flex overflow-hidden rounded-3xl border border-line bg-surface transition-all hover:-translate-y-1 hover:shadow-soft", horizontal ? "flex-col md:flex-row" : "flex-col")}>
      <div className={cn("relative overflow-hidden", horizontal ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/10]")}>
        <Img src={a.image} alt={a.title} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-midnight backdrop-blur">{a.category}</span>
      </div>
      <div className={cn("flex flex-1 flex-col p-6", horizontal && "md:p-10 md:justify-center")}>
        <div className="flex items-center gap-3 text-xs text-muted"><span>{formatDate(a.date)}</span><span className="h-1 w-1 rounded-full bg-muted" /><span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{a.readTime} min read</span></div>
        <h3 className={cn("mt-3 font-semibold leading-snug text-ink transition group-hover:text-indigo", horizontal ? "text-2xl sm:text-3xl" : "text-lg")}>{a.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
        <div className="mt-5 flex items-center gap-2.5"><Avatar src={a.avatar} name={a.author} size={30} ring={false} /><span className="text-xs"><span className="font-semibold text-ink">{a.author}</span> <span className="text-muted">· demo author</span></span></div>
      </div>
    </Link>
  );
}

/* ---------- Team ---------- */
export function TeamMemberCard({ m }: { m: { name: string; role: string; bio?: string; avatar: string } }) {
  return (
    <div className="reveal group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-tint">
        <Img src={m.avatar} alt={`${m.name}, ${m.role} (sample profile)`} className="h-full w-full grayscale-[30%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0" />
        <div className="absolute inset-x-3 bottom-3 translate-y-2 rounded-2xl bg-surface/90 p-3 opacity-0 backdrop-blur transition-all group-hover:translate-y-0 group-hover:opacity-100"><p className="text-xs text-muted">{m.bio}</p></div>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-ink">{m.name}</h3>
      <p className="text-sm text-muted">{m.role}</p>
    </div>
  );
}

/* ---------- Logo strip ---------- */
const shapes = ["◆", "●", "▲", "✦", "■", "◐", "✺", "⬢"];
export function LogoStrip({ dark }: { dark?: boolean }) {
  const items = [...DEMO_BRANDS, ...DEMO_BRANDS];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-14 py-2 hover:[animation-play-state:paused]">
        {items.map((b, i) => (
          <span key={i} className={cn("flex items-center gap-2 font-display text-xl font-semibold tracking-tight whitespace-nowrap", dark ? "text-white/40" : "text-muted/70")}>
            <span className="text-indigo/70">{shapes[i % shapes.length]}</span>{b}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Final CTA ---------- */
export function CTASection({ title = "Ready to launch a calmer, faster workflow?", text = "Explore the interactive demo or pick a plan — everything runs in your browser with sample data." }: { title?: string; text?: string }) {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-midnight px-6 py-16 text-center sm:px-12 sm:py-24">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden />
        <div className="absolute -bottom-32 left-1/2 h-72 w-[50rem] max-w-[140%] -translate-x-1/2 rounded-full bg-indigo/50 blur-[100px]" aria-hidden />
        <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-mint/20 blur-[80px]" aria-hidden />
        <div className="pointer-events-none absolute left-8 top-14 hidden w-52 -rotate-6 animate-float rounded-2xl border border-white/10 bg-navy/90 p-3 text-left shadow-2xl backdrop-blur xl:block" aria-hidden>
          <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-mint/20 text-mint"><CheckCircle2 className="h-4 w-4" /></span><div><p className="text-xs font-semibold text-white">Sprint completed</p><p className="text-[10px] text-white/50">24 tasks · 2 days early</p></div></div>
        </div>
        <div className="pointer-events-none absolute bottom-16 right-10 hidden w-48 rotate-6 animate-float-slow rounded-2xl border border-white/10 bg-navy/90 p-3 text-left shadow-2xl backdrop-blur xl:block" aria-hidden>
          <p className="text-[10px] text-white/50">Team velocity</p>
          <p className="flex items-center gap-1 font-display text-xl font-bold text-white">+32% <TrendingUp className="h-4 w-4 text-mint" /></p>
          <div className="mt-2 flex h-8 items-end gap-1">{[35, 50, 42, 65, 58, 80, 95].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-indigo to-violet" style={{ height: `${h}%` }} />)}</div>
        </div>
        <div className="relative">
          <DemoLabel dark>Free interactive demo</DemoLabel>
          <h2 className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl"><span className="text-gradient-light">{title}</span></h2>
          <p className="mx-auto mt-5 max-w-xl text-white/60">{text}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/signup" size="lg">Start Free <ArrowRight className="h-4 w-4" /></Button>
            <Button to="/contact" size="lg" variant="outline-light">Request a demo</Button>
          </div>
          <div className="mt-10 flex items-center justify-center gap-3">
            <div className="flex -space-x-2.5">{PORTRAITS.slice(0, 5).map((p, i) => <img key={i} src={p} alt="" loading="lazy" className="h-9 w-9 rounded-full object-cover ring-2 ring-midnight" />)}</div>
            <p className="text-left text-xs text-white/60"><span className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />)}</span>Join 12,000+ teams (sample data)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
