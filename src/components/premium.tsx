import { useEffect, useState } from "react";
import { Play, Pause, Star, ArrowRight, Calculator, Clock, DollarSign, TrendingUp, Building2, ShieldCheck, Headphones, Award, Heart, Trophy } from "lucide-react";
import { cn } from "../utils/cn";
import { Button, Modal } from "./ui";
import { ProductPreview, BoardPreview, FlowPreview, TasksPreview, ChartPreview, ReportPreview } from "./mockups";
import { TestimonialCard } from "./marketing";
import { TESTIMONIALS, PLANS } from "../data/content";

/* ---------- Auto-playing product tour (modal) ---------- */
const CHAPTERS = [
  { title: "Your workspace at a glance", text: "Stats, progress and activity across every project — in one calm dashboard.", el: <ProductPreview /> },
  { title: "Plan on flexible boards", text: "Drag work across stages and keep owners and due dates visible.", el: <BoardPreview /> },
  { title: "Automate the handoffs", text: "Visual rules route reviews and notify the right people automatically.", el: <FlowPreview /> },
  { title: "Focus on today’s tasks", text: "Priorities, assignees and one-click completion.", el: <TasksPreview /> },
  { title: "Understand performance", text: "Velocity, cycle time and throughput update as work happens.", el: <ChartPreview /> },
  { title: "Share polished reports", text: "One-click reports for stakeholders and clients.", el: <ReportPreview /> },
];

export function ProductTour({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  useEffect(() => { if (open) { setI(0); setPlaying(true); } }, [open]);
  useEffect(() => { if (!open || !playing) return; const t = setTimeout(() => setI((x) => (x + 1) % CHAPTERS.length), 4500); return () => clearTimeout(t); }, [open, playing, i]);
  const c = CHAPTERS[i];
  return (
    <Modal open={open} onClose={onClose} title="Product tour" description="A 30-second guided look at Launchly (interactive demonstration)." size="lg">
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <ol className="flex gap-2 overflow-x-auto no-scrollbar md:flex-col" aria-label="Tour chapters">
          {CHAPTERS.map((ch, k) => (
            <li key={ch.title} className="shrink-0">
              <button onClick={() => setI(k)} aria-current={k === i} className={cn("relative w-full overflow-hidden rounded-xl px-3 py-2.5 text-left text-sm transition", k === i ? "bg-tint font-semibold text-indigo" : "text-muted hover:bg-soft hover:text-ink")}>
                <span className="mr-2 font-display text-xs opacity-60">0{k + 1}</span>{ch.title.split(" ").slice(0, 3).join(" ")}
                {k === i && playing && <span key={i} className="absolute bottom-0 left-0 h-0.5 w-full origin-left animate-[grow_4.5s_linear] bg-indigo" />}
              </button>
            </li>
          ))}
        </ol>
        <div>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#dcd6ff] via-lav to-[#c9f3e2] p-3 sm:p-5 dark:from-[#2a2470] dark:via-navy dark:to-[#11392f]">
            <div key={i} className="animate-scale-in">{c.el}</div>
          </div>
          <div className="mt-5 flex items-start justify-between gap-4">
            <div key={"t" + i} className="animate-fade-up"><h3 className="text-lg font-bold text-ink">{c.title}</h3><p className="text-sm text-muted">{c.text}</p></div>
            <button onClick={() => setPlaying(!playing)} aria-label={playing ? "Pause tour" : "Play tour"} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-indigo text-white shadow-glow hover:bg-indigo-600">{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
          </div>
          <div className="mt-5 flex justify-end gap-2"><Button to="/demo" size="sm" onClick={onClose}>Try it yourself <ArrowRight className="h-4 w-4" /></Button></div>
        </div>
      </div>
    </Modal>
  );
}

/* ---------- Sample award badges ---------- */
export function TrustBadges({ dark }: { dark?: boolean }) {
  const badges = [
    { icon: Trophy, top: "Leader", mid: "Summer", bottom: "2025", color: "#FF6B4A" },
    { icon: Heart, top: "Users", mid: "Love Us", bottom: "2025", color: "#E63E8C" },
    { icon: Award, top: "Best", mid: "Usability", bottom: "2025", color: "#685BFF" },
  ];
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-end gap-3">
        {badges.map((b, i) => { const I = b.icon; return (
          <div key={b.mid} className="group relative animate-fade-up transition hover:-translate-y-1" style={{ animationDelay: `${400 + i * 90}ms` }}>
            <div className="flex h-[84px] w-[68px] flex-col items-center bg-white pt-2 text-center shadow-xl [clip-path:polygon(0_0,100%_0,100%_78%,50%_100%,0_78%)]">
              <span className="grid h-5 w-5 place-items-center rounded-full text-white" style={{ background: b.color }}><I className="h-3 w-3" /></span>
              <span className="mt-1 text-[11px] font-bold leading-tight text-midnight">{b.top}</span>
              <span className="w-full py-0.5 text-[8px] font-bold uppercase tracking-wide text-white" style={{ background: b.color }}>{b.mid}</span>
              <span className="text-[10px] font-bold text-midnight">{b.bottom}</span>
            </div>
          </div>
        ); })}
      </div>
      <span className={cn("text-[10px] uppercase tracking-wider", dark ? "text-white/40" : "text-muted")}>Sample awards · fictional</span>
    </div>
  );
}

/* ---------- Testimonial wall (dual marquee) ---------- */
export function TestimonialWall() {
  const row1 = [...TESTIMONIALS.slice(0, 3), ...TESTIMONIALS.slice(0, 3)];
  const row2 = [...TESTIMONIALS.slice(3), ...TESTIMONIALS.slice(3)];
  const sources = [["Review Hub", "4.9"], ["SoftRank", "4.8"], ["AppCritic", "4.9"]];
  return (
    <div>
      <div className="reveal mx-auto mb-12 flex max-w-3xl flex-col items-center justify-center gap-6 rounded-3xl border border-line bg-surface p-6 shadow-soft sm:flex-row sm:gap-10">
        <div className="text-center">
          <p className="font-display text-5xl font-bold text-ink">4.9</p>
          <div className="mt-1 flex justify-center gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />)}</div>
          <p className="mt-1 text-xs text-muted">2,400+ sample reviews</p>
        </div>
        <div className="hidden h-16 w-px bg-line sm:block" />
        <div className="grid w-full grid-cols-3 gap-3 sm:w-auto">
          {sources.map(([n, r]) => <div key={n} className="rounded-2xl bg-soft px-4 py-3 text-center"><p className="font-display text-xl font-bold text-ink">{r}</p><p className="text-[11px] text-muted">{n}</p></div>)}
        </div>
      </div>
      <div className="space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {[row1, row2].map((row, ri) => (
          <div key={ri} className="overflow-hidden">
            <div className={cn("flex w-max gap-5 hover:[animation-play-state:paused]", ri === 0 ? "animate-marquee" : "animate-marquee-reverse")} style={{ animationDuration: "55s" }}>
              {row.map((t, i) => <div key={i} className="w-[320px] shrink-0 sm:w-[380px]"><TestimonialCard t={t} /></div>)}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted">Illustrative sample testimonials and ratings — fictional review sources.</p>
    </div>
  );
}

/* ---------- ROI calculator ---------- */
function Slider({ label, value, set, min, max, step = 1, fmt, dark }: { dark?: boolean; label: string; value: number; set: (v: number) => void; min: number; max: number; step?: number; fmt: (v: number) => string }) {
    const pct = ((value - min) / (max - min)) * 100;
    return (
      <label className="block">
        <span className="flex items-center justify-between text-sm"><span className={dark ? "text-white/70" : "text-muted"}>{label}</span><span className={cn("font-display text-lg font-bold", dark ? "text-white" : "text-ink")}>{fmt(value)}</span></span>
        <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => set(+e.target.value)} className="range mt-3 w-full" style={{ background: `linear-gradient(to right, #685BFF ${pct}%, ${dark ? "rgba(255,255,255,.12)" : "var(--color-line)"} ${pct}%)` }} />
      </label>
    );
  }

const SAVING_RATE = 0.4; // sample assumption: 40% of admin time recovered
export function ROICalculator({ dark }: { dark?: boolean }) {
  const [team, setTeam] = useState(25);
  const [hours, setHours] = useState(6);
  const [rate, setRate] = useState(55);
  const hoursMonth = Math.round(team * hours * SAVING_RATE * 4.33);
  const savedMonth = hoursMonth * rate;
  const cost = team * Math.round(PLANS[1].monthly * 0.8);
  const roi = cost ? Math.round(savedMonth / cost) : 0;
  return (
    <div className={cn("grid overflow-hidden rounded-[32px] border lg:grid-cols-2", dark ? "border-white/10 bg-white/[.03]" : "border-line bg-surface shadow-soft")}>
      <div className="space-y-7 p-7 sm:p-10">
        <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo text-white shadow-glow"><Calculator className="h-5 w-5" /></span><div><p className={cn("font-semibold", dark ? "text-white" : "text-ink")}>Estimate your savings</p><p className={cn("text-xs", dark ? "text-white/50" : "text-muted")}>Adjust the sliders to fit your team</p></div></div>
        <Slider label="Team size" value={team} set={setTeam} min={1} max={200} fmt={(v) => `${v} people`} dark={dark} />
        <Slider label="Hours lost to admin / person / week" value={hours} set={setHours} min={1} max={15} fmt={(v) => `${v}h`} dark={dark} />
        <Slider label="Average hourly cost" value={rate} set={setRate} min={20} max={150} step={5} fmt={(v) => `$${v}`} dark={dark} />
      </div>
      <div className="relative overflow-hidden bg-midnight p-7 text-white sm:p-10">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo/50 blur-[80px]" aria-hidden />
        <div className="absolute -bottom-16 -left-10 h-48 w-48 rounded-full bg-mint/20 blur-[80px]" aria-hidden />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet">Estimated monthly savings</p>
          <p className="mt-2 font-display text-5xl font-bold tracking-tight sm:text-6xl" aria-live="polite">${savedMonth.toLocaleString()}</p>
          <p className="mt-1 text-sm text-white/50">${(savedMonth * 12).toLocaleString()} per year</p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[[Clock, `${hoursMonth.toLocaleString()}h`, "Hours back / mo"], [DollarSign, `$${cost.toLocaleString()}`, "Growth plan / mo"], [TrendingUp, `${roi}×`, "Return on cost"]].map(([I, v, l]) => { const Icon = I as typeof Clock; return (
              <div key={l as string} className="rounded-2xl border border-white/10 bg-white/[.05] p-3"><Icon className="h-4 w-4 text-mint" /><p className="mt-2 font-display text-lg font-bold">{v as string}</p><p className="text-[11px] text-white/50">{l as string}</p></div>
            ); })}
          </div>
          <p className="mt-6 text-[11px] leading-relaxed text-white/40">Illustrative estimate assuming {SAVING_RATE * 100}% of admin time is recovered and annual Growth pricing (demo values). Not a guarantee of results.</p>
          <Button to="/signup" variant="light" className="mt-6">Start saving time <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Enterprise banner ---------- */
export function EnterpriseBanner() {
  return (
    <div className="reveal gradient-border relative overflow-hidden rounded-[32px] bg-midnight p-8 text-white sm:p-10">
      <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
      <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-indigo/40 blur-[90px]" aria-hidden />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-violet"><Building2 className="h-3.5 w-3.5" />Enterprise</span>
          <h3 className="mt-4 text-2xl font-bold sm:text-3xl">Need something bigger?</h3>
          <p className="mt-2 text-white/60">Custom onboarding, advanced permissions and volume pricing for large organizations (sample offering).</p>
          <div className="mt-5 flex flex-wrap gap-4 text-sm text-white/70">{[[ShieldCheck, "Advanced controls"], [Headphones, "Dedicated success team"], [Building2, "Volume pricing"]].map(([I, t]) => { const Icon = I as typeof Building2; return <span key={t as string} className="flex items-center gap-2"><Icon className="h-4 w-4 text-mint" />{t as string}</span>; })}</div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row"><Button to="/contact" variant="light">Talk to sales <ArrowRight className="h-4 w-4" /></Button><Button to="/demo" variant="outline-light">Explore demo</Button></div>
      </div>
    </div>
  );
}
