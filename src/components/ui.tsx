import { useEffect, useRef, useState, type ReactNode, type ButtonHTMLAttributes } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ChevronDown, Moon, Search, Sun, X, Inbox, Loader2, FlaskConical, ImageOff } from "lucide-react";
import { cn } from "../utils/cn";
import { useTheme } from "../context/ThemeContext";
import { useCountUp, useInView } from "../hooks";

/* ---------- Brand wordmark ---------- */
export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn("group inline-flex items-center gap-2.5", className)} aria-label="Launchly home">
      <span className="relative grid h-9 w-9 place-items-center rounded-[11px] bg-gradient-to-br from-indigo to-[#8f84ff] shadow-glow transition-transform group-hover:-rotate-6">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path d="M7 4v13h10" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 4l5 0 0 5" stroke="#4ED6A0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className={cn("font-display text-[1.35rem] font-bold tracking-tight", light ? "text-white" : "text-ink")}>
        launchly<span className="text-indigo">.</span>
      </span>
    </Link>
  );
}

/* ---------- Button ---------- */
type BtnProps = { to?: string; href?: string; variant?: "primary" | "secondary" | "ghost" | "light" | "outline-light"; size?: "sm" | "md" | "lg"; children: ReactNode; className?: string } & ButtonHTMLAttributes<HTMLButtonElement>;
export function Button({ to, href, variant = "primary", size = "md", className, children, ...rest }: BtnProps) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 active:scale-[.98] disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap";
  const sizes = { sm: "h-9 px-4 text-sm", md: "h-11 px-5 text-sm", lg: "h-13 px-7 text-base py-3.5" };
  const variants = {
    primary: "bg-indigo text-white shadow-[0_10px_30px_-10px_rgba(104,91,255,.8)] hover:bg-indigo-600 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_rgba(104,91,255,.9)]",
    secondary: "bg-surface text-ink border border-line hover:border-indigo/40 hover:-translate-y-0.5 shadow-soft",
    ghost: "text-ink hover:bg-soft",
    light: "bg-white text-midnight hover:-translate-y-0.5 hover:shadow-lg",
    "outline-light": "border border-white/20 text-white hover:bg-white/10",
  };
  const cls = cn(base, sizes[size], variants[variant], className);
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  if (href) return <a href={href} className={cls}>{children}</a>;
  return <button className={cls} {...rest}>{children}</button>;
}

/* ---------- Image with lazy loading + graceful fallback ---------- */
export function Img({ src, alt, className, eager }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [err, setErr] = useState(false);
  const [loaded, setLoaded] = useState(false);
  if (err) return (
    <div className={cn("grid place-items-center bg-gradient-to-br from-indigo/80 via-violet/70 to-midnight text-white/80", className)} role="img" aria-label={alt}>
      <ImageOff className="h-6 w-6" />
    </div>
  );
  return (
    <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" onError={() => setErr(true)} onLoad={() => setLoaded(true)}
      className={cn("object-cover transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0", className, !loaded && "bg-soft")} />
  );
}

export function Avatar({ src, name, size = 32, ring = true }: { src?: string; name: string; size?: number; ring?: boolean }) {
  const [err, setErr] = useState(false);
  const initials = name.split(" ").map((n) => n[0]).slice(0, 2).join("");
  return src && !err ? (
    <img src={src} alt={name} onError={() => setErr(true)} loading="lazy" style={{ width: size, height: size }} className={cn("rounded-full object-cover shrink-0", ring && "ring-2 ring-surface")} />
  ) : (
    <span style={{ width: size, height: size, fontSize: size * 0.38 }} className={cn("grid place-items-center rounded-full bg-gradient-to-br from-indigo to-violet font-semibold text-white shrink-0", ring && "ring-2 ring-surface")}>{initials}</span>
  );
}

/* ---------- Section heading ---------- */
export function Eyebrow({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em]", dark ? "border-white/15 bg-white/5 text-violet" : "border-indigo/15 bg-tint text-indigo")}>
      <span className="h-1.5 w-1.5 rounded-full bg-mint" />{children}
    </span>
  );
}
export function SectionHeading({ eyebrow, title, text, center = true, dark = false, className }: { eyebrow?: string; title: ReactNode; text?: ReactNode; center?: boolean; dark?: boolean; className?: string }) {
  return (
    <div className={cn("reveal max-w-3xl", center && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow dark={dark}>{eyebrow}</Eyebrow>}
      <h2 className={cn("mt-4 text-3xl font-bold leading-[1.08] sm:text-4xl lg:text-[3.2rem]", dark ? "text-white" : "text-ink")}>{title}</h2>
      {text && <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", dark ? "text-white/60" : "text-muted")}>{text}</p>}
    </div>
  );
}

export function DemoLabel({ children = "Interactive demonstration", className, dark }: { children?: ReactNode; className?: string; dark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider", dark ? "bg-mint/15 text-mint" : "bg-mint/15 text-emerald-700 dark:text-mint", className)}>
      <FlaskConical className="h-3 w-3" />{children}
    </span>
  );
}

/* ---------- Modal ---------- */
export function Modal({ open, onClose, title, children, size = "md", description }: { open: boolean; onClose: () => void; title: string; children: ReactNode; size?: "sm" | "md" | "lg"; description?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    setTimeout(() => ref.current?.querySelector<HTMLElement>("input,select,textarea,button")?.focus(), 50);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);
  if (!open) return null;
  const w = { sm: "max-w-md", md: "max-w-xl", lg: "max-w-3xl" }[size];
  return (
    <div className="fixed inset-0 z-[90] flex items-end sm:items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-midnight/60 backdrop-blur-sm animate-fade-up [animation-duration:.2s]" onClick={onClose} />
      <div ref={ref} className={cn("relative w-full animate-scale-in rounded-t-3xl sm:rounded-3xl border border-line bg-surface shadow-2xl max-h-[92vh] overflow-y-auto", w)}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-surface/95 backdrop-blur px-6 py-4">
          <div><h3 className="text-lg font-bold text-ink">{title}</h3>{description && <p className="text-sm text-muted">{description}</p>}</div>
          <button onClick={onClose} aria-label="Close dialog" className="rounded-full p-2 text-muted hover:bg-soft hover:text-ink"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Search & filters ---------- */
export function SearchBar({ value, onChange, placeholder = "Search…", className, label = "Search" }: { value: string; onChange: (v: string) => void; placeholder?: string; className?: string; label?: string }) {
  return (
    <label className={cn("relative flex items-center", className)}>
      <span className="sr-only">{label}</span>
      <Search className="pointer-events-none absolute left-4 h-4 w-4 text-muted" />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="h-11 w-full rounded-full border border-line bg-surface pl-11 pr-10 text-sm text-ink placeholder:text-muted outline-none transition focus:border-indigo focus:ring-4 focus:ring-indigo/10" />
      {value && <button type="button" onClick={() => onChange("")} aria-label="Clear search" className="absolute right-3 rounded-full p-1 text-muted hover:text-ink"><X className="h-4 w-4" /></button>}
    </label>
  );
}

export function FilterDropdown({ label, value, options, onChange, className }: { label: string; value: string; options: string[]; onChange: (v: string) => void; className?: string }) {
  return (
    <label className={cn("relative inline-flex items-center", className)}>
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="h-11 w-full appearance-none rounded-full border border-line bg-surface pl-4 pr-10 text-sm font-medium text-ink outline-none focus:border-indigo focus:ring-4 focus:ring-indigo/10 cursor-pointer">
        {options.map((o) => <option key={o} value={o}>{o === "All" ? `${label}: All` : o}</option>)}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3.5 h-4 w-4 text-muted" />
    </label>
  );
}

export function FilterChips({ options, value, onChange, dark }: { options: string[]; value: string; onChange: (v: string) => void; dark?: boolean }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1" role="tablist">
      {options.map((o) => (
        <button key={o} role="tab" aria-selected={value === o} onClick={() => onChange(o)}
          className={cn("shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all",
            value === o ? "bg-indigo text-white shadow-glow" : dark ? "bg-white/5 text-white/70 hover:bg-white/10" : "bg-surface border border-line text-muted hover:text-ink hover:border-indigo/30")}>
          {o}
        </button>
      ))}
    </div>
  );
}

/* ---------- States ---------- */
export function EmptyState({ title = "Nothing here yet", text = "Try adjusting your search or filters.", action }: { title?: string; text?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-line bg-soft/60 px-6 py-14 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-tint text-indigo"><Inbox className="h-6 w-6" /></span>
      <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
export function LoadingState({ rows = 3, label = "Loading" }: { rows?: number; label?: string }) {
  return (
    <div role="status" aria-label={label} className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted"><Loader2 className="h-4 w-4 animate-spin" />{label}…</div>
      {Array.from({ length: rows }).map((_, i) => <div key={i} className="skeleton h-16 rounded-2xl" />)}
    </div>
  );
}

/* ---------- Theme toggle ---------- */
export function ThemeToggle({ className, light }: { className?: string; light?: boolean }) {
  const { resolved, toggle } = useTheme();
  return (
    <button onClick={toggle} aria-label={`Switch to ${resolved === "dark" ? "light" : "dark"} theme`}
      className={cn("grid h-10 w-10 place-items-center rounded-full border transition", light ? "border-white/15 text-white hover:bg-white/10" : "border-line text-ink hover:bg-soft", className)}>
      {resolved === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
    </button>
  );
}

/* ---------- Scroll to top ---------- */
export function ScrollToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 700); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"
      className={cn("fixed bottom-5 right-5 z-50 grid h-12 w-12 place-items-center rounded-full bg-midnight text-white shadow-glow transition-all hover:bg-indigo", show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-4")}>
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

/* ---------- FAQ accordion ---------- */
export function FAQAccordion({ items, dark }: { items: { q: string; a: string }[]; dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={cn("rounded-2xl border transition-colors", dark ? "border-white/10 bg-white/[.03]" : "border-line bg-surface", isOpen && (dark ? "border-violet/40" : "border-indigo/30 shadow-soft"))}>
            <h3>
              <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className={cn("flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold sm:px-6 sm:py-5", dark ? "text-white" : "text-ink")}>
                <span>{it.q}</span>
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all", isOpen ? "rotate-180 bg-indigo text-white" : dark ? "bg-white/10 text-white" : "bg-soft text-ink")}><ChevronDown className="h-4 w-4" /></span>
              </button>
            </h3>
            <div className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
              <div className="overflow-hidden"><p className={cn("px-5 pb-5 text-sm leading-relaxed sm:px-6 sm:text-[15px]", dark ? "text-white/60" : "text-muted")}>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Animated counter ---------- */
export function Counter({ value, suffix = "", prefix = "", decimals = 0, className }: { value: number; suffix?: string; prefix?: string; decimals?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const v = useCountUp(value, inView, 1600, decimals);
  return <span ref={ref} className={className}>{prefix}{decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString()}{suffix}</span>;
}

/* ---------- Form field ---------- */
export function Field({ label, error, children, hint, id }: { label: string; error?: string; children: ReactNode; hint?: string; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      {children}
      {error ? <p id={`${id}-err`} className="mt-1.5 text-xs font-medium text-rose-500">{error}</p> : hint ? <p className="mt-1.5 text-xs text-muted">{hint}</p> : null}
    </div>
  );
}
export const inputCls = (err?: string) => cn("w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted outline-none transition focus:ring-4", err ? "border-rose-400 focus:ring-rose-400/15" : "border-line focus:border-indigo focus:ring-indigo/10");

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)}
      className={cn("relative h-7 w-12 shrink-0 rounded-full transition-colors", checked ? "bg-indigo" : "bg-line")}>
      <span className={cn("absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all", checked ? "left-6" : "left-1")} />
    </button>
  );
}
