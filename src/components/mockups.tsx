// Product mockups built from real UI components (not static screenshots).
import { useEffect, useState } from "react";
import { LayoutDashboard, FolderKanban, ListChecks, BarChart3, Users, Plug, Search, Bell, Plus, CheckCircle2, MessageSquare, Zap, FileText, Image as ImageIcon, FileSpreadsheet, Clock, TrendingUp, Mail, GitBranch, Paperclip, Download } from "lucide-react";
import { cn } from "../utils/cn";
import { Avatar } from "./ui";
import { AnalyticsChart, DonutChart, Sparkline } from "./charts";
import { MEMBERS } from "../data/dashboard";

const Dot = ({ c }: { c: string }) => <span className="h-2 w-2 rounded-full" style={{ background: c }} />;

export function BrowserFrame({ children, className, dark, url = "app.launchly.demo" }: { children: React.ReactNode; className?: string; dark?: boolean; url?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl sm:rounded-[22px] border shadow-2xl", dark ? "border-white/10 bg-[#0f1128]" : "border-line bg-surface", className)}>
      <div className={cn("flex items-center gap-2 border-b px-4 py-2.5", dark ? "border-white/10" : "border-line bg-soft")}>
        <Dot c="#FF6B6B" /><Dot c="#F5B83D" /><Dot c="#4ED6A0" />
        <div className={cn("mx-auto hidden sm:flex items-center gap-2 rounded-md px-3 py-1 text-[11px]", dark ? "bg-white/5 text-white/40" : "bg-surface text-muted")}>🔒 {url}</div>
      </div>
      {children}
    </div>
  );
}

/** Large hero dashboard preview */
export function ProductPreview({ tab = "overview" }: { tab?: string }) {
  const nav = [[LayoutDashboard, "Dashboard"], [FolderKanban, "Projects"], [ListChecks, "Tasks"], [BarChart3, "Analytics"], [Users, "Team"], [Plug, "Integrations"]] as const;
  const active = { overview: 0, projects: 1, tasks: 2, analytics: 3 }[tab] ?? 0;
  return (
    <BrowserFrame>
      <div className="flex text-ink">
        <aside className="hidden md:flex w-48 shrink-0 flex-col border-r border-line bg-soft/60 p-3">
          <div className="mb-4 flex items-center gap-2 px-2"><span className="grid h-6 w-6 place-items-center rounded-md bg-indigo text-[10px] font-bold text-white">L</span><span className="text-sm font-bold font-display">Acme Studio</span></div>
          {nav.map(([I, l], i) => (
            <div key={l} className={cn("mb-0.5 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium", i === active ? "bg-indigo text-white shadow-glow" : "text-muted")}><I className="h-3.5 w-3.5" />{l}</div>
          ))}
          <div className="mt-auto rounded-xl bg-gradient-to-br from-indigo to-violet p-3 text-white"><p className="text-[11px] font-semibold">Growth plan</p><p className="text-[10px] opacity-80">Demo workspace</p></div>
        </aside>
        <div className="min-w-0 flex-1 p-3 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex h-8 flex-1 max-w-56 items-center gap-2 rounded-lg border border-line bg-surface px-2.5 text-[11px] text-muted"><Search className="h-3.5 w-3.5" />Search projects…</div>
            <div className="flex items-center gap-2"><span className="relative grid h-8 w-8 place-items-center rounded-lg border border-line"><Bell className="h-3.5 w-3.5" /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" /></span><Avatar src={MEMBERS[0].avatar} name="Ava" size={30} ring={false} /></div>
          </div>
          <div className="mt-4 flex items-end justify-between gap-2">
            <div><p className="font-display text-base sm:text-xl font-bold">Good morning, Alex 👋</p><p className="text-[11px] text-muted">Here’s what’s happening across your workspace.</p></div>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-lg bg-indigo px-3 py-1.5 text-[11px] font-semibold text-white"><Plus className="h-3 w-3" />New project</span>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
            {[["Active projects", "12", "+2.4%", "#685BFF", "bg-tint"], ["Tasks done", "184", "+15%", "#4ED6A0", "bg-mint/10"], ["On-time rate", "94%", "+3.1%", "#3A86FF", "bg-sky-500/10"], ["Hours saved", "36h", "+8h", "#FF8A5B", "bg-orange-500/10"]].map(([l, v, d, c, bg]) => (
              <div key={l} className={cn("rounded-xl p-3", bg)}>
                <p className="text-[10px] text-muted">{l}</p>
                <div className="mt-1 flex items-center gap-2"><span className="font-display text-lg sm:text-xl font-bold">{v}</span><span className="rounded-md bg-surface px-1.5 py-0.5 text-[9px] font-semibold text-emerald-600">{d}</span></div>
                <Sparkline data={[3, 5, 4, 7, 6, 8, 9]} color={c} className="mt-1 h-5" />
              </div>
            ))}
          </div>
          <div className="mt-3 grid gap-3 lg:grid-cols-5">
            <div className="rounded-xl border border-line p-3 lg:col-span-3">
              <div className="mb-1 flex items-center justify-between"><p className="text-xs font-semibold">Weekly activity</p><span className="rounded-md border border-line px-2 py-0.5 text-[10px] text-muted">This week</span></div>
              <AnalyticsChart labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]} series={[[18, 24, 20, 31, 27, 12, 9], [14, 19, 22, 26, 30, 10, 7]]} height={170} />
            </div>
            <div className="hidden sm:block rounded-xl border border-line p-3 lg:col-span-2">
              <p className="mb-2 text-xs font-semibold">Active projects</p>
              {[["Website Redesign", 68, "#685BFF"], ["Mobile App v2", 45, "#3A86FF"], ["Analytics Pipeline", 88, "#F5B83D"], ["Design System 3.0", 54, "#A99CFF"]].map(([n, p, c]) => (
                <div key={n as string} className="mb-2.5">
                  <div className="flex justify-between text-[11px]"><span className="font-medium">{n}</span><span className="text-muted">{p}%</span></div>
                  <div className="mt-1 h-1.5 rounded-full bg-soft"><div className="h-full rounded-full" style={{ width: `${p}%`, background: c as string }} /></div>
                </div>
              ))}
              <div className="mt-3 flex -space-x-2">{MEMBERS.slice(0, 5).map((m) => <Avatar key={m.id} src={m.avatar} name={m.name} size={24} />)}<span className="grid h-6 w-6 place-items-center rounded-full bg-tint text-[9px] font-semibold text-indigo ring-2 ring-surface">+3</span></div>
            </div>
          </div>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* Floating UI cards for hero composition */
export function FloatingCard({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("absolute rounded-2xl border border-line bg-surface/95 p-3 shadow-2xl backdrop-blur", className)}>{children}</div>;
}

/* ---------- Feature previews ---------- */
function Shell({ children, title, dark }: { children: React.ReactNode; title: string; dark?: boolean }) {
  return (
    <div className={cn("rounded-3xl border p-4 sm:p-5 shadow-soft", dark ? "border-white/10 bg-white/[.04]" : "border-line bg-surface")}>
      <div className="mb-4 flex items-center justify-between"><p className={cn("text-sm font-semibold", dark ? "text-white" : "text-ink")}>{title}</p><div className="flex gap-1"><Dot c="#FF6B6B" /><Dot c="#F5B83D" /><Dot c="#4ED6A0" /></div></div>
      {children}
    </div>
  );
}

export function BoardPreview() {
  const cols = [["To do", "#74788B", ["Brand moodboard", "User interviews"]], ["In progress", "#685BFF", ["Homepage hero", "Pricing UI", "Nav QA"]], ["Done", "#4ED6A0", ["Wireframes", "Sitemap"]]] as const;
  return (
    <Shell title="Website Redesign · Board">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {cols.map(([n, c, items]) => (
          <div key={n} className="rounded-xl bg-soft p-2">
            <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-ink"><Dot c={c} />{n}<span className="ml-auto text-muted">{items.length}</span></p>
            {items.map((it, i) => (
              <div key={it} className="mb-2 rounded-lg border border-line bg-surface p-2 shadow-sm transition hover:-translate-y-0.5">
                <p className="text-[11px] font-medium text-ink">{it}</p>
                <div className="mt-2 flex items-center justify-between"><span className="rounded bg-tint px-1.5 text-[9px] text-indigo">Design</span><Avatar src={MEMBERS[i % 6].avatar} name="m" size={18} ring={false} /></div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function FlowPreview({ dark }: { dark?: boolean }) {
  const [step, setStep] = useState(0);
  useEffect(() => { const t = setInterval(() => setStep((s) => (s + 1) % 4), 1400); return () => clearInterval(t); }, []);
  const nodes = [[Zap, "When task moves to Review", "Trigger"], [GitBranch, "If priority is High", "Condition"], [Users, "Assign to Design Lead", "Action"], [Mail, "Notify #design channel", "Action"]] as const;
  return (
    <Shell title="Automation · Review routing" dark={dark}>
      <div className="space-y-2">
        {nodes.map(([I, t, k], i) => (
          <div key={t}>
            <div className={cn("flex items-center gap-3 rounded-xl border p-3 transition-all duration-500", step === i ? "border-indigo bg-indigo/10 scale-[1.02]" : dark ? "border-white/10 bg-white/[.03]" : "border-line bg-soft")}>
              <span className={cn("grid h-9 w-9 place-items-center rounded-lg", step === i ? "bg-indigo text-white" : dark ? "bg-white/10 text-violet" : "bg-tint text-indigo")}><I className="h-4 w-4" /></span>
              <div className="min-w-0 flex-1"><p className={cn("text-[10px] uppercase tracking-wider", dark ? "text-white/40" : "text-muted")}>{k}</p><p className={cn("truncate text-sm font-medium", dark ? "text-white" : "text-ink")}>{t}</p></div>
              {step > i && <CheckCircle2 className="h-4 w-4 text-mint" />}
            </div>
            {i < nodes.length - 1 && <div className="ml-7 h-3 w-px bg-gradient-to-b from-indigo to-violet" />}
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function ChatPreview({ dark }: { dark?: boolean }) {
  const msgs = [[0, "Pushed the new hero variations — thoughts? 🎨", "10:24"], [2, "Love option B. Can we try a darker gradient?", "10:31"], [3, "@Ava I'll prep the dev handoff after lunch.", "10:40"]] as const;
  return (
    <Shell title="Homepage hero · Comments" dark={dark}>
      <div className="space-y-3">
        {msgs.map(([m, t, time]) => (
          <div key={t} className="flex gap-2.5">
            <Avatar src={MEMBERS[m].avatar} name={MEMBERS[m].name} size={30} ring={false} />
            <div className={cn("rounded-2xl rounded-tl-sm px-3 py-2", dark ? "bg-white/[.06]" : "bg-soft")}>
              <p className={cn("text-[11px] font-semibold", dark ? "text-white" : "text-ink")}>{MEMBERS[m].name} <span className={cn("font-normal", dark ? "text-white/40" : "text-muted")}>{time}</span></p>
              <p className={cn("text-xs", dark ? "text-white/70" : "text-muted")}>{t}</p>
            </div>
          </div>
        ))}
        <div className={cn("flex items-center gap-2 rounded-xl border px-3 py-2 text-xs", dark ? "border-white/10 text-white/40" : "border-line text-muted")}><MessageSquare className="h-3.5 w-3.5" />Write a reply… <span className="ml-auto flex gap-1">{["👍", "🔥", "🎉"].map((e) => <span key={e}>{e}</span>)}</span></div>
      </div>
    </Shell>
  );
}

export function ChartPreview({ dark }: { dark?: boolean }) {
  return (
    <Shell title="Team velocity · Last 30 days" dark={dark}>
      <div className="grid grid-cols-3 gap-2 mb-3">{[["Velocity", "128", "+12%"], ["Cycle time", "2.4d", "-18%"], ["Throughput", "312", "+9%"]].map(([l, v, d]) => (
        <div key={l} className={cn("rounded-xl p-2.5", dark ? "bg-white/[.05]" : "bg-soft")}><p className={cn("text-[10px]", dark ? "text-white/50" : "text-muted")}>{l}</p><p className={cn("font-display text-lg font-bold", dark ? "text-white" : "text-ink")}>{v}</p><p className="text-[10px] text-mint">{d}</p></div>
      ))}</div>
      <AnalyticsChart labels={["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6"]} series={[[40, 52, 48, 61, 58, 70], [36, 49, 50, 57, 60, 68]]} height={160} />
    </Shell>
  );
}

export function TasksPreview() {
  const [done, setDone] = useState<number[]>([1]);
  const rows = [["Finalize hero copy", "High", "#FF6B6B"], ["Pricing mockups", "Medium", "#F5B83D"], ["Responsive nav", "High", "#FF6B6B"], ["Release notes", "Low", "#4ED6A0"]] as const;
  return (
    <Shell title="My tasks · Today">
      {rows.map(([t, p, c], i) => (
        <button key={t} onClick={() => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]))} className="mb-2 flex w-full items-center gap-3 rounded-xl border border-line p-2.5 text-left transition hover:border-indigo/40">
          <span className={cn("grid h-5 w-5 place-items-center rounded-md border-2 transition", done.includes(i) ? "border-mint bg-mint text-white" : "border-line")}>{done.includes(i) && <CheckCircle2 className="h-3 w-3" />}</span>
          <span className={cn("flex-1 text-sm text-ink", done.includes(i) && "line-through text-muted")}>{t}</span>
          <span className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ background: c + "22", color: c }}>{p}</span>
          <Avatar src={MEMBERS[i].avatar} name="m" size={22} ring={false} />
        </button>
      ))}
      <p className="mt-1 text-[11px] text-muted">Tip: click a task to toggle it ✓</p>
    </Shell>
  );
}

export function NotifyPreview({ dark }: { dark?: boolean }) {
  const n = [[Clock, "Deadline in 24h", "Analytics Pipeline", "#F5B83D"], [CheckCircle2, "Task completed", "Pricing mockups by Noah", "#4ED6A0"], [MessageSquare, "You were mentioned", "Ethan in Offline sync", "#685BFF"], [Zap, "Automation ran", "Move to Review · 3 tasks", "#A99CFF"]] as const;
  return (
    <Shell title="Inbox · Smart priority" dark={dark}>
      {n.map(([I, t, s, c], i) => (
        <div key={t} className={cn("mb-2 flex items-center gap-3 rounded-xl p-2.5", dark ? "bg-white/[.04]" : "bg-soft", i === 0 && "ring-1 ring-amber-400/40")}>
          <span className="grid h-9 w-9 place-items-center rounded-lg" style={{ background: c + "22", color: c }}><I className="h-4 w-4" /></span>
          <div className="min-w-0 flex-1"><p className={cn("text-sm font-medium", dark ? "text-white" : "text-ink")}>{t}</p><p className={cn("truncate text-xs", dark ? "text-white/50" : "text-muted")}>{s}</p></div>
          {i < 2 && <span className="h-2 w-2 rounded-full bg-indigo" />}
        </div>
      ))}
    </Shell>
  );
}

export function FilesPreview() {
  const f = [[FileText, "Brand guidelines.pdf", "2.4 MB", "#FF6B6B"], [ImageIcon, "Hero-v3.png", "1.1 MB", "#685BFF"], [FileSpreadsheet, "Budget Q3.xlsx", "320 KB", "#4ED6A0"], [Paperclip, "Client brief.docx", "88 KB", "#3A86FF"]] as const;
  return (
    <Shell title="Website Redesign · Files">
      <div className="grid grid-cols-2 gap-2">
        {f.map(([I, n, s, c]) => (
          <div key={n} className="rounded-xl border border-line p-3 transition hover:-translate-y-0.5 hover:shadow-soft">
            <span className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: c + "1f", color: c }}><I className="h-5 w-5" /></span>
            <p className="mt-2 truncate text-xs font-semibold text-ink">{n}</p><p className="text-[10px] text-muted">{s} · v2</p>
          </div>
        ))}
      </div>
    </Shell>
  );
}

export function ReportPreview() {
  return (
    <Shell title="Monthly performance report">
      <div className="flex items-center gap-4">
        <DonutChart value={86} label="On time" size={110} />
        <div className="flex-1 space-y-2">
          {[["Projects delivered", "14", "#685BFF"], ["Tasks completed", "512", "#4ED6A0"], ["Avg. cycle time", "2.1d", "#F5B83D"]].map(([l, v, c]) => (
            <div key={l} className="flex items-center justify-between rounded-lg bg-soft px-3 py-2 text-xs"><span className="flex items-center gap-2 text-muted"><Dot c={c} />{l}</span><span className="font-semibold text-ink">{v}</span></div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between rounded-xl border border-dashed border-indigo/30 bg-tint px-3 py-2 text-xs text-indigo"><span className="flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5" />+18% vs last month</span><span className="flex items-center gap-1 font-semibold"><Download className="h-3.5 w-3.5" />Export</span></div>
    </Shell>
  );
}

export function FeaturePreview({ type, dark }: { type: string; dark?: boolean }) {
  switch (type) {
    case "board": return <BoardPreview />;
    case "flow": return <FlowPreview dark={dark} />;
    case "chat": return <ChatPreview dark={dark} />;
    case "chart": return <ChartPreview dark={dark} />;
    case "tasks": return <TasksPreview />;
    case "notify": return <NotifyPreview dark={dark} />;
    case "files": return <FilesPreview />;
    default: return <ReportPreview />;
  }
}

/** Orbit of integration tiles around the Launchly mark */
export function IntegrationOrbit({ items }: { items: { name: string; color: string; letter: string }[] }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-md">
      <div className="absolute inset-[12%] rounded-full border border-dashed border-white/15" />
      <div className="absolute inset-[30%] rounded-full border border-white/10" />
      <div className="absolute left-1/2 top-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-3xl bg-gradient-to-br from-indigo to-violet shadow-glow">
        <span className="font-display text-3xl font-bold text-white">L</span>
      </div>
      {items.slice(0, 8).map((it, i) => {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2; const r = 38;
        return (
          <div key={it.name} className="absolute animate-float" style={{ left: `${50 + r * Math.cos(a)}%`, top: `${50 + r * Math.sin(a)}%`, animationDelay: `${i * 0.4}s` }}>
            <div className="grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/10 bg-navy shadow-xl" title={it.name}>
              <span className="grid h-8 w-8 place-items-center rounded-lg text-sm font-bold text-white" style={{ background: it.color }}>{it.letter}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
