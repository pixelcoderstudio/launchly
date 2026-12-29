import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, X, ArrowRight, CornerDownLeft, FileText, LayoutDashboard, Sparkles, Moon, LogIn, Cookie, Rocket, Hash } from "lucide-react";
import { cn } from "../utils/cn";
import { storage } from "../utils/storage";
import { FEATURES, SOLUTIONS } from "../data/content";
import { ARTICLES } from "../data/blog";
import { useTheme } from "../context/ThemeContext";

/* ---------- First-visit preloader ---------- */
export function Preloader() {
  const [state, setState] = useState<"show" | "hide" | "gone">(() => (sessionStorage.getItem("launchly:loaded") ? "gone" : "show"));
  useEffect(() => {
    if (state !== "show") return;
    sessionStorage.setItem("launchly:loaded", "1");
    const t1 = setTimeout(() => setState("hide"), 1100);
    const t2 = setTimeout(() => setState("gone"), 1700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [state]);
  if (state === "gone") return null;
  return (
    <div aria-hidden className={cn("fixed inset-0 z-[200] grid place-items-center bg-midnight transition-opacity duration-500", state === "hide" && "pointer-events-none opacity-0")}>
      <div className="absolute inset-0 bg-grid-dark opacity-60" />
      <div className="absolute h-72 w-72 rounded-full bg-indigo/40 blur-[90px]" />
      <div className="relative flex flex-col items-center">
        <span className="preloader-mark grid h-16 w-16 place-items-center rounded-[20px] bg-gradient-to-br from-indigo to-[#8f84ff] shadow-glow">
          <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none">
            <path className="draw" d="M7 4v13h10" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path className="draw draw-2" d="M13 4l5 0 0 5" stroke="#4ED6A0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="mt-5 font-display text-2xl font-bold tracking-tight text-white">launchly<span className="text-indigo">.</span></p>
        <div className="mt-5 h-1 w-40 overflow-hidden rounded-full bg-white/10"><div className="preloader-bar h-full rounded-full bg-gradient-to-r from-indigo via-violet to-mint" /></div>
      </div>
    </div>
  );
}

/* ---------- Scroll progress ---------- */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const f = () => { const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); if (ref.current) ref.current.style.transform = `scaleX(${p})`; };
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  return <div ref={ref} aria-hidden className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-indigo via-violet to-mint" />;
}

/* ---------- Announcement bar ---------- */
export function AnnouncementBar({ hidden }: { hidden?: boolean }) {
  const [closed, setClosed] = useState(() => storage.get("announce-closed", false));
  if (closed) return null;
  return (
    <div className={cn("grid transition-all duration-300", hidden ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")}>
      <div className="overflow-hidden">
        <div className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-[#2a1fd1] via-indigo to-[#7d6bff] px-10 py-2 text-center text-xs font-medium text-white sm:text-sm">
          <span className="announce-shine pointer-events-none absolute inset-0" aria-hidden />
          <Rocket className="hidden h-4 w-4 shrink-0 sm:block" />
          <span className="relative"><b>Launchly 3.0</b> is here — AI-assisted automations & a brand-new dashboard.</span>
          <Link to="/demo" className="relative hidden items-center gap-1 font-semibold underline-offset-2 hover:underline sm:inline-flex">Try the demo <ArrowRight className="h-3.5 w-3.5" /></Link>
          <button onClick={() => { setClosed(true); storage.set("announce-closed", true); }} aria-label="Dismiss announcement" className="absolute right-2 rounded-full p-1.5 text-white/80 hover:bg-white/15 hover:text-white"><X className="h-3.5 w-3.5" /></button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Cookie consent (demo) ---------- */
export function CookieConsent() {
  const [choice, setChoice] = useState(() => storage.get<string | null>("cookies", null));
  const [show, setShow] = useState(false);
  useEffect(() => { if (!choice) { const t = setTimeout(() => setShow(true), 2400); return () => clearTimeout(t); } }, [choice]);
  if (choice || !show) return null;
  const decide = (c: string) => { storage.set("cookies", c); setChoice(c); };
  return (
    <div role="dialog" aria-label="Cookie preferences" className="animate-fade-up fixed inset-x-3 bottom-3 z-[80] rounded-3xl border border-line bg-surface/95 p-5 shadow-2xl backdrop-blur sm:inset-x-auto sm:left-5 sm:bottom-5 sm:w-[380px]">
      <div className="flex gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tint text-indigo"><Cookie className="h-5 w-5" /></span>
        <div>
          <p className="font-semibold text-ink">We value your privacy</p>
          <p className="mt-1 text-sm text-muted">This demo uses LocalStorage only to remember your preferences. No tracking cookies are set.</p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button onClick={() => decide("accepted")} className="h-10 flex-1 rounded-full bg-indigo text-sm font-semibold text-white hover:bg-indigo-600">Accept</button>
        <button onClick={() => decide("essential")} className="h-10 flex-1 rounded-full border border-line text-sm font-semibold text-ink hover:bg-soft">Essential only</button>
      </div>
    </div>
  );
}

/* ---------- Command palette (⌘K) ---------- */
type Cmd = { id: string; label: string; group: string; hint?: string; icon: typeof Search; run: () => void };
export function openCommandPalette() { window.dispatchEvent(new Event("launchly:cmdk")); }

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const nav = useNavigate();
  const { toggle } = useTheme();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen((o) => !o); } if (e.key === "Escape") setOpen(false); };
    const o = () => setOpen(true);
    window.addEventListener("keydown", k); window.addEventListener("launchly:cmdk", o);
    return () => { window.removeEventListener("keydown", k); window.removeEventListener("launchly:cmdk", o); };
  }, []);
  useEffect(() => { if (open) { setQ(""); setIdx(0); document.body.style.overflow = "hidden"; } else document.body.style.overflow = ""; }, [open]);

  const go = (path: string) => () => nav(path);
  const all: Cmd[] = useMemo(() => [
    ...[["Home", "/"], ["Product overview", "/product"], ["Features", "/features"], ["Pricing", "/pricing"], ["Solutions", "/solutions"], ["Industries", "/industries"], ["Integrations", "/integrations"], ["Customer stories", "/customers"], ["Blog", "/blog"], ["About us", "/about"], ["FAQ & support", "/faq"], ["Contact", "/contact"], ["Settings", "/settings"]].map(([l, p]) => ({ id: p, label: l, group: "Pages", hint: p, icon: Hash, run: go(p) })),
    { id: "a-demo", label: "Open demo dashboard", group: "Actions", icon: LayoutDashboard, run: go("/demo") },
    { id: "a-new", label: "Create a new project", group: "Actions", icon: Sparkles, run: go("/demo/projects?new=1") },
    { id: "a-theme", label: "Toggle dark mode", group: "Actions", icon: Moon, run: toggle },
    { id: "a-signin", label: "Demo sign in", group: "Actions", icon: LogIn, run: go("/signin") },
    ...FEATURES.map((f) => ({ id: "f-" + f.slug, label: f.title, group: "Features", icon: f.icon, run: go(`/features#${f.slug}`) })),
    ...SOLUTIONS.map((s) => ({ id: "s-" + s.slug, label: `Solutions for ${s.title}`, group: "Solutions", icon: s.icon, run: go(`/solutions#${s.slug}`) })),
    ...ARTICLES.map((a) => ({ id: "b-" + a.slug, label: a.title, group: "Articles", hint: `${a.readTime} min`, icon: FileText, run: go(`/blog/${a.slug}`) })),
  ], [toggle]); // eslint-disable-line

  const results = useMemo(() => { const s = q.trim().toLowerCase(); const r = s ? all.filter((c) => (c.label + " " + c.group).toLowerCase().includes(s)) : all.filter((c) => c.group !== "Articles" && c.group !== "Solutions"); return r.slice(0, 40); }, [q, all]);
  useEffect(() => { setIdx(0); }, [q]);
  useEffect(() => { listRef.current?.querySelector(`[data-i="${idx}"]`)?.scrollIntoView({ block: "nearest" }); }, [idx]);

  if (!open) return null;
  const run = (c?: Cmd) => { if (!c) return; setOpen(false); c.run(); };
  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center p-3 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="absolute inset-0 bg-midnight/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-xl animate-scale-in overflow-hidden rounded-3xl border border-line bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-5">
          <Search className="h-5 w-5 text-muted" />
          <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages, features, articles…" aria-label="Search commands"
            onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => Math.min(results.length - 1, i + 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => Math.max(0, i - 1)); } if (e.key === "Enter") run(results[idx]); }}
            className="h-14 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-muted" />
          <kbd className="rounded-md border border-line px-1.5 py-0.5 text-[10px] text-muted">ESC</kbd>
        </div>
        <div ref={listRef} className="max-h-[50vh] overflow-y-auto p-2">
          {results.length === 0 && <p className="p-8 text-center text-sm text-muted">No results for “{q}”</p>}
          {results.map((c, i) => { const header = c.group !== lastGroup; lastGroup = c.group; const I = c.icon; return (
            <div key={c.id}>
              {header && <p className="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-wider text-muted">{c.group}</p>}
              <button data-i={i} onMouseMove={() => setIdx(i)} onClick={() => run(c)} className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition", i === idx ? "bg-indigo text-white" : "text-ink")}>
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg", i === idx ? "bg-white/20" : "bg-tint text-indigo")}><I className="h-4 w-4" /></span>
                <span className="flex-1 truncate">{c.label}</span>
                {c.hint && <span className={cn("text-xs", i === idx ? "text-white/70" : "text-muted")}>{c.hint}</span>}
                {i === idx && <CornerDownLeft className="h-4 w-4" />}
              </button>
            </div>
          ); })}
        </div>
        <div className="flex items-center gap-4 border-t border-line bg-soft px-5 py-2.5 text-[11px] text-muted">
          <span><kbd className="rounded border border-line bg-surface px-1">↑</kbd> <kbd className="rounded border border-line bg-surface px-1">↓</kbd> navigate</span>
          <span><kbd className="rounded border border-line bg-surface px-1">↵</kbd> open</span>
          <span className="ml-auto">launchly<span className="text-indigo">.</span></span>
        </div>
      </div>
    </div>
  );
}

/* ---------- 3D tilt on hover ---------- */
export function Tilt({ children, className, max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const move = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(1400px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`;
  };
  const leave = () => { if (ref.current) ref.current.style.transform = "perspective(1400px) rotateX(0) rotateY(0)"; };
  return <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={cn("transition-transform duration-300 ease-out will-change-transform", className)}>{children}</div>;
}

/* ---------- Global cursor spotlight for .spotlight elements ---------- */
export function useSpotlight() {
  useEffect(() => {
    const f = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.(".spotlight") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", f, { passive: true });
    return () => document.removeEventListener("pointermove", f);
  }, []);
}
