import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, FolderKanban, ListChecks, BarChart3, Users, Plug, Settings, Bell, Menu, X, Search, LogOut, ArrowLeft, FlaskConical, CheckCheck, Plus, HelpCircle, FolderOpen, CheckSquare, Keyboard, CalendarDays } from "lucide-react";
import { cn } from "../../utils/cn";
import { Avatar, Logo, ThemeToggle, Modal } from "../ui";
import { useAuth, DEMO_GUEST } from "../../context/AuthContext";
import { useDemoData } from "../../context/DemoDataContext";
import { PORTRAITS } from "../../data/images";
import { PLANS } from "../../data/content";

const NAV = [
  { to: "/demo", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/demo/projects", label: "Projects", icon: FolderKanban },
  { to: "/demo/tasks", label: "Tasks", icon: ListChecks },
  { to: "/demo/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/demo/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/demo/team", label: "Team", icon: Users },
];
const SECONDARY = [
  { to: "/integrations", label: "Integrations", icon: Plug },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/faq", label: "Help", icon: HelpCircle },
];

export function DashboardSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { projects, tasks } = useDemoData();
  const { plan } = useAuth();
  const open = tasks.filter((t) => t.status !== "Done").length;
  const planName = PLANS.find((p) => p.id === plan)?.name;
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5"><Logo /></div>
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Dashboard">
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Workspace</p>
        {NAV.map((n) => (
          <NavLink key={n.to} to={n.to} end={n.end} onClick={onNavigate}
            className={({ isActive }) => cn("group mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition", isActive ? "bg-indigo text-white shadow-glow" : "text-muted hover:bg-soft hover:text-ink")}>
            <n.icon className="h-4.5 w-4.5" />{n.label}
            {n.label === "Projects" && <span className="ml-auto rounded-md bg-black/5 px-1.5 text-[11px] dark:bg-white/10">{projects.length}</span>}
            {n.label === "Tasks" && <span className="ml-auto rounded-md bg-black/5 px-1.5 text-[11px] dark:bg-white/10">{open}</span>}
          </NavLink>
        ))}
        <p className="mb-2 mt-6 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Projects</p>
        {projects.slice(0, 4).map((p) => (
          <Link key={p.id} to={`/demo/projects/${p.id}`} onClick={onNavigate} className="mb-0.5 flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted hover:bg-soft hover:text-ink">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} /><span className="truncate">{p.name}</span>
          </Link>
        ))}
        <p className="mb-2 mt-6 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">More</p>
        {SECONDARY.map((n) => (
          <NavLink key={n.to} to={n.to} onClick={onNavigate} className="mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted hover:bg-soft hover:text-ink"><n.icon className="h-4.5 w-4.5" />{n.label}</NavLink>
        ))}
      </nav>
      <div className="m-3 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo to-[#8b7fff] p-4 text-white">
        <p className="text-xs opacity-80">Demo plan</p>
        <p className="font-display text-lg font-bold">{planName}</p>
        <Link to="/pricing" onClick={onNavigate} className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold hover:bg-white/30">Change plan</Link>
      </div>
    </div>
  );
}

export function DashboardHeader({ onMenu }: { onMenu: () => void }) {
  const { user, signOut } = useAuth();
  const { projects, tasks, notifications, markAllRead, markNotification, dismissNotification } = useDemoData();
  const me = user ?? DEMO_GUEST;
  const nav = useNavigate();
  const [q, setQ] = useState("");
  const [panel, setPanel] = useState<"notif" | "profile" | "search" | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const unread = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const f = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setPanel(null); };
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); document.getElementById("dash-search")?.focus(); } if (e.key === "Escape") setPanel(null); };
    document.addEventListener("mousedown", f); document.addEventListener("keydown", k);
    return () => { document.removeEventListener("mousedown", f); document.removeEventListener("keydown", k); };
  }, []);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase(); if (!s) return { p: [], t: [] };
    return { p: projects.filter((p) => p.name.toLowerCase().includes(s)).slice(0, 4), t: tasks.filter((t) => t.title.toLowerCase().includes(s)).slice(0, 5) };
  }, [q, projects, tasks]);

  const tone: Record<string, string> = { warn: "bg-amber-400", success: "bg-mint", info: "bg-indigo" };

  return (
    <header ref={ref} className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-line bg-page/85 px-4 backdrop-blur sm:px-6">
      <button onClick={onMenu} className="grid h-10 w-10 place-items-center rounded-xl border border-line text-ink lg:hidden" aria-label="Open sidebar"><Menu className="h-5 w-5" /></button>
      <div className="relative flex-1 max-w-md">
        <label className="relative flex items-center">
          <span className="sr-only">Search projects and tasks</span>
          <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-muted" />
          <input id="dash-search" value={q} onChange={(e) => { setQ(e.target.value); setPanel("search"); }} onFocus={() => q && setPanel("search")} placeholder="Search projects & tasks…" className="h-10 w-full rounded-xl border border-line bg-surface pl-10 pr-14 text-sm text-ink outline-none placeholder:text-muted focus:border-indigo focus:ring-4 focus:ring-indigo/10" />
          <kbd className="pointer-events-none absolute right-3 hidden rounded-md border border-line px-1.5 text-[10px] text-muted sm:block">⌘K</kbd>
        </label>
        {panel === "search" && q && (
          <div className="animate-scale-in absolute left-0 right-0 top-12 rounded-2xl border border-line bg-surface p-2 shadow-2xl">
            {!results.p.length && !results.t.length && <p className="p-4 text-center text-sm text-muted">No results for “{q}”</p>}
            {results.p.length > 0 && <p className="px-3 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">Projects</p>}
            {results.p.map((p) => <button key={p.id} onClick={() => { nav(`/demo/projects/${p.id}`); setQ(""); setPanel(null); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-ink hover:bg-soft"><FolderOpen className="h-4 w-4" style={{ color: p.color }} />{p.name}<span className="ml-auto text-xs text-muted">{p.status}</span></button>)}
            {results.t.length > 0 && <p className="px-3 pt-2 text-[11px] font-semibold uppercase tracking-wider text-muted">Tasks</p>}
            {results.t.map((t) => <button key={t.id} onClick={() => { nav(`/demo/tasks?q=${encodeURIComponent(t.title)}`); setQ(""); setPanel(null); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-ink hover:bg-soft"><CheckSquare className="h-4 w-4 text-indigo" /><span className="truncate">{t.title}</span><span className="ml-auto shrink-0 text-xs text-muted">{t.status}</span></button>)}
          </div>
        )}
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Link to="/demo/projects?new=1" className="hidden h-10 items-center gap-1.5 rounded-xl bg-indigo px-3.5 text-sm font-semibold text-white hover:bg-indigo-600 md:inline-flex"><Plus className="h-4 w-4" />New</Link>
        <ThemeToggle className="hidden sm:grid rounded-xl" />
        <div className="relative">
          <button onClick={() => setPanel(panel === "notif" ? null : "notif")} aria-label={`Notifications, ${unread} unread`} aria-expanded={panel === "notif"} className="relative grid h-10 w-10 place-items-center rounded-xl border border-line text-ink hover:bg-soft">
            <Bell className="h-4.5 w-4.5" />{unread > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">{unread}</span>}
          </button>
          {panel === "notif" && (
            <div className="animate-scale-in absolute right-0 top-12 w-[min(22rem,calc(100vw-2rem))] rounded-2xl border border-line bg-surface shadow-2xl">
              <div className="flex items-center justify-between border-b border-line px-4 py-3"><p className="font-semibold text-ink">Notifications</p><button onClick={markAllRead} className="inline-flex items-center gap-1 text-xs font-semibold text-indigo"><CheckCheck className="h-3.5 w-3.5" />Mark all read</button></div>
              <div className="max-h-80 overflow-y-auto p-2">
                {!notifications.length && <p className="p-6 text-center text-sm text-muted">You’re all caught up ✨</p>}
                {notifications.map((n) => (
                  <div key={n.id} className={cn("group flex gap-3 rounded-xl p-3 hover:bg-soft", !n.read && "bg-tint/60")}>
                    <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", tone[n.tone])} />
                    <button onClick={() => markNotification(n.id)} className="min-w-0 flex-1 text-left"><p className="text-sm font-semibold text-ink">{n.title}</p><p className="text-xs text-muted">{n.text}</p><p className="mt-1 text-[10px] text-muted">{n.time} ago</p></button>
                    <button onClick={() => dismissNotification(n.id)} aria-label="Dismiss" className="self-start rounded p-1 text-muted opacity-0 hover:text-ink group-hover:opacity-100 focus:opacity-100"><X className="h-3.5 w-3.5" /></button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="relative">
          <button onClick={() => setPanel(panel === "profile" ? null : "profile")} aria-label="Profile menu" aria-expanded={panel === "profile"} className="flex items-center gap-2 rounded-xl p-1 pr-2 hover:bg-soft">
            <Avatar src={PORTRAITS[me.avatar]} name={me.name} size={34} ring={false} />
            <span className="hidden text-left md:block"><span className="block text-sm font-semibold leading-tight text-ink">{me.name}</span><span className="block text-[11px] text-muted">{user ? "Demo session" : "Guest preview"}</span></span>
          </button>
          {panel === "profile" && (
            <div className="animate-scale-in absolute right-0 top-12 w-56 rounded-2xl border border-line bg-surface p-2 shadow-2xl">
              <p className="truncate px-3 py-2 text-xs text-muted">{me.email}</p>
              <Link to="/settings" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink hover:bg-soft"><Settings className="h-4 w-4" />Settings</Link>
              <button onClick={() => { setPanel(null); window.dispatchEvent(new Event("launchly:shortcuts")); }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink hover:bg-soft"><Keyboard className="h-4 w-4" />Keyboard shortcuts<kbd className="ml-auto rounded border border-line px-1 text-[10px] text-muted">?</kbd></button>
              <Link to="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink hover:bg-soft"><ArrowLeft className="h-4 w-4" />Back to website</Link>
              {user ? <button onClick={() => { signOut(); nav("/signin"); }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-500 hover:bg-soft"><LogOut className="h-4 w-4" />Sign out</button>
                : <Link to="/signin" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-indigo hover:bg-soft"><LogOut className="h-4 w-4" />Demo sign in</Link>}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

const SHORTCUTS: [string, string, string][] = [["⌘ K", "Focus search", ""], ["N", "New project", "/demo/projects?new=1"], ["D", "Dashboard", "/demo"], ["P", "Projects", "/demo/projects"], ["T", "Tasks", "/demo/tasks"], ["C", "Calendar", "/demo/calendar"], ["A", "Analytics", "/demo/analytics"], ["M", "Team", "/demo/team"], ["?", "Show shortcuts", ""]];

export default function DashboardLayout() {
  const [open, setOpen] = useState(false);
  const [keys, setKeys] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(el.tagName) || el.isContentEditable || document.querySelector('[role="dialog"]')) return;
      if (e.key === "?") { e.preventDefault(); setKeys(true); return; }
      const hit = SHORTCUTS.find(([k, , to]) => to && k.toLowerCase() === e.key.toLowerCase());
      if (hit) { e.preventDefault(); navigate(hit[2]); }
    };
    window.addEventListener("keydown", f); return () => window.removeEventListener("keydown", f);
  }, [navigate]);
  useEffect(() => { const o = () => setKeys(true); window.addEventListener("launchly:shortcuts", o); return () => window.removeEventListener("launchly:shortcuts", o); }, []);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);
  return (
    <div className="min-h-screen bg-soft">
      <div className="flex items-center justify-center gap-2 bg-midnight px-4 py-2 text-center text-xs text-white/80">
        <FlaskConical className="h-3.5 w-3.5 shrink-0 text-mint" />
        <span><b className="text-white">Product demonstration</b> — not a live SaaS account. All data is sample data stored in your browser.</span>
        <Link to="/" className="ml-2 hidden font-semibold text-violet hover:text-white sm:inline">← Back to site</Link>
      </div>
      <div className="flex">
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-surface lg:block"><DashboardSidebar /></aside>
        <div className={cn("fixed inset-0 z-50 lg:hidden", open ? "visible" : "invisible")}>
          <div onClick={() => setOpen(false)} className={cn("absolute inset-0 bg-midnight/50 backdrop-blur-sm transition-opacity", open ? "opacity-100" : "opacity-0")} />
          <aside className={cn("absolute left-0 top-0 h-full w-72 bg-surface shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "-translate-x-full")}>
            <button onClick={() => setOpen(false)} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-xl text-ink" aria-label="Close sidebar"><X className="h-5 w-5" /></button>
            <DashboardSidebar onNavigate={() => setOpen(false)} />
          </aside>
        </div>
        <div className="min-w-0 flex-1">
          <DashboardHeader onMenu={() => setOpen(true)} />
          <Modal open={keys} onClose={() => setKeys(false)} title="Keyboard shortcuts" description="Navigate the demo faster." size="sm">
            <ul className="divide-y divide-line">{SHORTCUTS.map(([k, l]) => <li key={k} className="flex items-center justify-between py-2.5 text-sm"><span className="text-ink">{l}</span><kbd className="min-w-8 rounded-lg border border-line bg-soft px-2 py-1 text-center font-mono text-xs text-ink shadow-sm">{k}</kbd></li>)}</ul>
          </Modal>
          <main key={pathname} className="animate-fade-up p-4 pb-28 sm:p-6 sm:pb-28 lg:p-8 [animation-duration:.35s]"><Outlet /></main>
          <nav aria-label="Dashboard quick navigation" className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-5 rounded-2xl border border-line bg-surface/90 p-1.5 shadow-2xl backdrop-blur lg:hidden">
            {NAV.filter((n) => n.label !== "Team").map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => cn("flex flex-col items-center gap-0.5 rounded-xl py-2 text-[10px] font-semibold transition", isActive ? "bg-indigo text-white shadow-glow" : "text-muted")}>
                <n.icon className="h-5 w-5" />{n.label === "Dashboard" ? "Home" : n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
