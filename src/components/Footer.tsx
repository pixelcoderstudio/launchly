import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { AtSign, Briefcase, Code2, PlayCircle, Camera, ArrowRight } from "lucide-react";
import { Logo } from "./ui";
import { useToast } from "../context/ToastContext";

const COLS = [
  { title: "Product", links: [["Overview", "/product"], ["Features", "/features"], ["Interactive Demo", "/demo"], ["Integrations", "/integrations"], ["Pricing", "/pricing"]] },
  { title: "Solutions", links: [["Startups", "/solutions#startups"], ["Marketing Teams", "/solutions#marketing-teams"], ["Agencies", "/solutions#creative-agencies"], ["Industries", "/industries"], ["Customer Stories", "/customers"]] },
  { title: "Resources", links: [["Blog", "/blog"], ["FAQ & Support", "/faq"], ["Workflow Guide", "/blog/workflow-management-playbook"], ["Automation", "/features#workflow-automation"]] },
  { title: "Company", links: [["About Us", "/about"], ["Contact", "/contact"], ["Request a Demo", "/contact"], ["Sign In", "/signin"], ["Settings", "/settings"]] },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const { toast } = useToast();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Please enter a valid email address."); return; }
    setErr(""); setEmail("");
    toast("Subscribed (demo)", "This is a frontend demo — no email was sent.");
  };
  return (
    <footer className="relative overflow-hidden bg-midnight text-white">
      <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden />
      <div className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-indigo/25 blur-[120px]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo light />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">One intelligent workspace for projects, teams, automations and insight — helping modern businesses move faster with less friction.</p>
            <form onSubmit={submit} className="mt-7" noValidate>
              <label htmlFor="newsletter" className="text-sm font-semibold">Get product updates</label>
              <div className="mt-3 flex rounded-full border border-white/15 bg-white/5 p-1 focus-within:border-violet">
                <input id="newsletter" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 outline-none" aria-invalid={!!err} />
                <button className="inline-flex items-center gap-1.5 rounded-full bg-indigo px-4 py-2.5 text-sm font-semibold hover:bg-indigo-600">Subscribe<ArrowRight className="h-4 w-4" /></button>
              </div>
              {err && <p className="mt-2 text-xs text-rose-300">{err}</p>}
            </form>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {COLS.map((c) => (
              <div key={c.title}>
                <h3 className="text-sm font-semibold">{c.title}</h3>
                <ul className="mt-4 space-y-3">{c.links.map(([l, h]) => <li key={l}><Link to={h} className="text-sm text-white/55 transition hover:text-white">{l}</Link></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <div className="text-xs text-white/45 space-y-1">
            <p>© {new Date().getFullYear()} Launchly. Template 33 — all company names, metrics and testimonials are fictional sample content.</p>
            <p>Designed by PixelCoderStudio at Megamart.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/70"><span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-mint" /></span>All systems operational (demo)</span>
            {[AtSign, Briefcase, Code2, PlayCircle, Camera].map((I, i) => (
              <a key={i} href="#" onClick={(e) => { e.preventDefault(); toast("Social link (demo)", "Replace with your own profile URL.", "info"); }} aria-label={["Twitter", "LinkedIn", "GitHub", "YouTube", "Instagram"][i]} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/60 transition hover:border-violet hover:text-white"><I className="h-4 w-4" /></a>
            ))}
          </div>
        </div>
        <div aria-hidden className="pointer-events-none relative mt-14 select-none overflow-hidden">
          <p className="text-outline text-center font-display text-[24vw] font-bold leading-[0.78] tracking-[-0.06em] lg:text-[17rem]">launchly</p>
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />
        </div>
      </div>
    </footer>
  );
}
