import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, Menu, X, LayoutDashboard, Layers, Plug, Target, Building2, Trophy, BookOpen, HelpCircle, Info, Mail, LogOut, Settings, ArrowRight, Search } from "lucide-react";
import { cn } from "../utils/cn";
import { Avatar, Button, Logo, ThemeToggle } from "./ui";
import { AnnouncementBar, openCommandPalette } from "./enhancements";
import { useAuth } from "../context/AuthContext";
import { PORTRAITS, IMG } from "../data/images";
import { Img } from "./ui";

type Item = { label: string; to: string; desc?: string; icon?: typeof Layers };
type Featured = { tag: string; title: string; to: string; image: string };
const NAV: { label: string; to?: string; children?: Item[]; featured?: Featured }[] = [
  { label: "Product", children: [
    { label: "Product Overview", to: "/product", desc: "Tour the Launchly platform", icon: Layers },
    { label: "Interactive Demo", to: "/demo", desc: "Try the dashboard live", icon: LayoutDashboard },
    { label: "Integrations", to: "/integrations", desc: "Connect your favorite tools", icon: Plug },
  ], featured: { tag: "New in 3.0", title: "Explore the interactive dashboard", to: "/demo", image: IMG.chartsTable } },
  { label: "Solutions", children: [
    { label: "By Team", to: "/solutions", desc: "Startups, agencies & more", icon: Target },
    { label: "By Industry", to: "/industries", desc: "Tailored for your sector", icon: Building2 },
    { label: "Customer Stories", to: "/customers", desc: "Sample case studies", icon: Trophy },
  ], featured: { tag: "Customer story", title: "How Studio Fjord halved approval time", to: "/customers/studio-fjord", image: IMG.colorGuides } },
  { label: "Features", to: "/features" },
  { label: "Pricing", to: "/pricing" },
  { label: "Resources", children: [
    { label: "Blog", to: "/blog", desc: "Guides & editorial", icon: BookOpen },
    { label: "FAQ & Support", to: "/faq", desc: "Answers and help", icon: HelpCircle },
    { label: "About Us", to: "/about", desc: "Our story & team", icon: Info },
    { label: "Contact", to: "/contact", desc: "Request a demo", icon: Mail },
  ], featured: { tag: "Featured guide", title: "The Modern Workflow Management Playbook", to: "/blog/workflow-management-playbook", image: IMG.whiteboard } },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { pathname } = useLocation();
  const { user } = useAuth();

  useEffect(() => { const f = () => setScrolled(window.scrollY > 12); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => { setMobile(false); setOpenMenu(null); }, [pathname]);

  const darkHero = pathname === "/" || pathname === "/pricing" || /^\/customers\/.+/.test(pathname);
  const overDark = darkHero && !scrolled;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <AnnouncementBar hidden={scrolled} />
      <div className={cn("transition-all duration-300", scrolled ? "py-2" : "py-4")}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav aria-label="Main" className={cn("flex h-16 items-center justify-between rounded-2xl px-3 sm:px-5 transition-all duration-300",
          scrolled ? "glass border border-line shadow-soft" : "border border-transparent")}>
          <Logo light={overDark} />
          <ul className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.label} className="relative" onMouseEnter={() => n.children && setOpenMenu(n.label)} onMouseLeave={() => setOpenMenu(null)}>
                {n.to ? (
                  <NavLink to={n.to} className={({ isActive }) => cn("rounded-full px-4 py-2 text-sm font-medium transition", overDark ? "text-white/75 hover:text-white" : "text-muted hover:text-ink", isActive && (overDark ? "text-white" : "text-indigo"))}>{n.label}</NavLink>
                ) : (
                  <button aria-expanded={openMenu === n.label} aria-haspopup="true" onClick={() => setOpenMenu(openMenu === n.label ? null : n.label)}
                    className={cn("flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition", overDark ? "text-white/75 hover:text-white" : "text-muted hover:text-ink",
                      n.children?.some((c) => pathname.startsWith(c.to)) && (overDark ? "text-white" : "text-indigo"))}>
                    {n.label}<ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openMenu === n.label && "rotate-180")} />
                  </button>
                )}
                {n.children && openMenu === n.label && (
                  <div className={cn("absolute top-full pt-3", n.label === "Resources" ? "right-0" : n.label === "Product" ? "left-0" : "left-1/2 -translate-x-1/2")}>
                    <div className={cn("animate-scale-in grid rounded-3xl border border-line bg-surface p-2 shadow-2xl", n.featured ? "w-[38rem] grid-cols-[1fr_15rem] gap-2" : "w-80")}>
                      <div>
                      {n.children.map((c) => { const Icon = c.icon!; return (
                        <Link key={c.to} to={c.to} className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-soft">
                          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tint text-indigo transition group-hover:bg-indigo group-hover:text-white"><Icon className="h-5 w-5" /></span>
                          <span><span className="block text-sm font-semibold text-ink">{c.label}</span><span className="block text-xs text-muted">{c.desc}</span></span>
                        </Link>
                      ); })}
                      </div>
                      {n.featured && (
                        <Link to={n.featured.to} className="group relative flex min-h-56 flex-col justify-end overflow-hidden rounded-2xl p-4 text-white">
                          <Img src={n.featured.image} alt="" className="absolute inset-0 h-full w-full transition duration-700 group-hover:scale-105" />
                          <span className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-indigo/20" />
                          <span className="relative w-fit rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur">{n.featured.tag}</span>
                          <span className="relative mt-2 font-display text-base font-semibold leading-snug">{n.featured.title}</span>
                          <span className="relative mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet">Learn more <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" /></span>
                        </Link>
                      )}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <button onClick={openCommandPalette} aria-label="Search (Ctrl+K)" className={cn("hidden h-10 items-center gap-2 rounded-full border px-3 text-sm transition md:flex", overDark ? "border-white/15 text-white/70 hover:bg-white/10" : "border-line text-muted hover:text-ink hover:bg-soft")}>
              <Search className="h-4 w-4" /><span className="hidden xl:inline">Search</span><kbd className={cn("hidden rounded-md border px-1.5 text-[10px] xl:inline", overDark ? "border-white/15" : "border-line")}>⌘K</kbd>
            </button>
            <ThemeToggle light={overDark} className="hidden sm:grid" />
            {user ? (
              <UserMenu overDark={overDark} />
            ) : (
              <Link to="/signin" className={cn("hidden sm:inline-flex rounded-full px-4 py-2 text-sm font-semibold transition", overDark ? "text-white hover:bg-white/10" : "text-ink hover:bg-soft")}>Sign In</Link>
            )}
            <Button to={user ? "/demo" : "/signup"} size="sm" className="hidden sm:inline-flex">{user ? "Open Demo" : "Start Free"}<ArrowRight className="h-4 w-4" /></Button>
            <button onClick={() => setMobile(true)} aria-label="Open menu" aria-expanded={mobile} className={cn("lg:hidden grid h-10 w-10 place-items-center rounded-full border", overDark ? "border-white/15 text-white" : "border-line text-ink")}><Menu className="h-5 w-5" /></button>
          </div>
        </nav>
      </div>
      </div>
      <MobileNavigation open={mobile} onClose={() => setMobile(false)} />
    </header>
  );
}

function UserMenu({ overDark }: { overDark: boolean }) {
  const { user, signOut } = useAuth();
  const [open, setOpen] = useState(false);
  const nav = useNavigate();
  if (!user) return null;
  return (
    <div className="relative hidden sm:block" onMouseLeave={() => setOpen(false)}>
      <button onClick={() => setOpen(!open)} aria-label="Account menu" aria-expanded={open} className={cn("flex items-center gap-2 rounded-full p-1 pr-3 text-sm font-medium", overDark ? "text-white hover:bg-white/10" : "text-ink hover:bg-soft")}>
        <Avatar src={PORTRAITS[user.avatar]} name={user.name} size={30} ring={false} /><span className="max-w-24 truncate">{user.name.split(" ")[0]}</span>
      </button>
      {open && (
        <div className="absolute right-0 top-full pt-2"><div className="animate-scale-in w-56 rounded-2xl border border-line bg-surface p-2 shadow-2xl">
          <p className="px-3 py-2 text-xs text-muted truncate">{user.email}<br /><span className="text-[10px] uppercase tracking-wider">Demo session</span></p>
          <Link to="/demo" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink hover:bg-soft"><LayoutDashboard className="h-4 w-4" />Dashboard</Link>
          <Link to="/settings" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink hover:bg-soft"><Settings className="h-4 w-4" />Settings</Link>
          <button onClick={() => { signOut(); nav("/"); }} className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-rose-500 hover:bg-soft"><LogOut className="h-4 w-4" />Sign out</button>
        </div></div>
      )}
    </div>
  );
}

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { user, signOut } = useAuth();
  const [expanded, setExpanded] = useState<string | null>("Product");
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);
  return (
    <div className={cn("fixed inset-0 z-[60] lg:hidden", open ? "visible" : "invisible")} aria-hidden={!open}>
      <div onClick={onClose} className={cn("absolute inset-0 bg-midnight/50 backdrop-blur-sm transition-opacity", open ? "opacity-100" : "opacity-0")} />
      <aside className={cn("absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col bg-surface shadow-2xl transition-transform duration-300", open ? "translate-x-0" : "translate-x-full")} aria-label="Mobile navigation">
        <div className="flex items-center justify-between border-b border-line p-4"><Logo /><button onClick={onClose} aria-label="Close menu" className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink"><X className="h-5 w-5" /></button></div>
        <nav className="flex-1 overflow-y-auto p-4">
          <button onClick={() => { onClose(); setTimeout(openCommandPalette, 250); }} className="mb-3 flex w-full items-center gap-3 rounded-xl border border-line bg-soft px-4 py-3 text-sm text-muted"><Search className="h-4 w-4" />Search pages & articles…</button>
          {NAV.map((n) => n.to ? (
            <NavLink key={n.label} to={n.to} className={({ isActive }) => cn("block rounded-xl px-3 py-3.5 text-base font-semibold", isActive ? "bg-tint text-indigo" : "text-ink")}>{n.label}</NavLink>
          ) : (
            <div key={n.label}>
              <button onClick={() => setExpanded(expanded === n.label ? null : n.label)} aria-expanded={expanded === n.label} className="flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-base font-semibold text-ink">
                {n.label}<ChevronDown className={cn("h-4 w-4 transition", expanded === n.label && "rotate-180")} />
              </button>
              {expanded === n.label && <div className="mb-2 ml-3 border-l border-line pl-3">{n.children!.map((c) => { const Icon = c.icon!; return (
                <NavLink key={c.to} to={c.to} className={({ isActive }) => cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm", isActive ? "text-indigo font-semibold" : "text-muted")}><Icon className="h-4 w-4" />{c.label}</NavLink>
              ); })}</div>}
            </div>
          ))}
          <div className="mt-4 flex items-center justify-between rounded-xl bg-soft px-3 py-3"><span className="text-sm font-medium text-ink">Theme</span><ThemeToggle /></div>
        </nav>
        <div className="space-y-2 border-t border-line p-4">
          {user ? (<>
            <Button to="/demo" className="w-full">Open Demo Dashboard</Button>
            <div className="grid grid-cols-2 gap-2"><Button to="/settings" variant="secondary">Settings</Button><Button variant="secondary" onClick={() => { signOut(); onClose(); }}>Sign out</Button></div>
          </>) : (<>
            <Button to="/signup" className="w-full">Start Free</Button>
            <Button to="/signin" variant="secondary" className="w-full">Sign In</Button>
          </>)}
        </div>
      </aside>
    </div>
  );
}
