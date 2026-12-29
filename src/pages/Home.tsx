import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Play, Star, X, Rocket, FileSpreadsheet, Mail, StickyNote, AppWindow, CalendarClock, CheckCircle2, Zap, TrendingUp, Layers, Users, Workflow, ShieldCheck, Sparkles, MessageSquare, Clock, Bot, Target } from "lucide-react";
import { useSEO } from "../hooks";
import { Avatar, Button, Counter, DemoLabel, FAQAccordion, Img, SectionHeading } from "../components/ui";
import { ProductPreview, FloatingCard, BoardPreview, TasksPreview, ChartPreview, FlowPreview, ChatPreview, ReportPreview, IntegrationOrbit } from "../components/mockups";
import { Container, CTASection, FeatureCard, LogoStrip, PricingCard, PricingToggle, IntegrationLogo } from "../components/marketing";
import { FEATURES, PLANS, FAQS, TRUST, STATS } from "../data/content";
import { INTEGRATIONS } from "../data/integrations";
import { MEMBERS } from "../data/dashboard";
import { IMG } from "../data/images";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { cn } from "../utils/cn";
import { Tilt } from "../components/enhancements";
import { ProductTour, TrustBadges, TestimonialWall, ROICalculator } from "../components/premium";

export default function Home() {
  useSEO("Workflow Simplified. Growth Accelerated.", "Launchly brings projects, teams and workflows together in one intelligent workspace. Premium SaaS template by PixelCoderStudio.");
  return (
    <>
      <Hero />
      <section aria-label="Demo customers" className="border-b border-line bg-page py-12">
        <Container>
          <p className="mb-6 text-center text-sm text-muted">Trusted by forward-thinking teams <span className="text-xs">(fictional demo brands)</span></p>
          <LogoStrip />
        </Container>
      </section>
      <Overview />
      <HowItWorks />
      <FeaturesGrid />
      <DashboardShowcase />
      <Automation />
      <Analytics />
      <Collaboration />
      <Integrations />
      <Comparison />
      <Testimonials />
      <ROI />
      <PricingPreview />
      <section className="bg-page py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading center={false} eyebrow="FAQ" title={<>Questions, <span className="text-gradient">answered.</span></>} text="Everything you need to know about the Launchly template and its interactive demo." />
            <div className="reveal mt-8 flex flex-wrap gap-3"><Button to="/faq" variant="secondary">Visit help center</Button><Button to="/contact" variant="ghost">Contact us <ArrowRight className="h-4 w-4" /></Button></div>
          </div>
          <div className="reveal lg:col-span-7"><FAQAccordion items={FAQS.filter((_, i) => [0, 1, 9, 11, 13, 14].includes(i))} /></div>
        </Container>
      </section>
      <CTASection />
    </>
  );
}

function Hero() {
  const [tour, setTour] = useState(false);
  return (
    <section className="relative overflow-hidden bg-midnight pt-36 sm:pt-44" onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`); }}>
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden />
      {/* Atmosphere */}
      <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden />
      <div className="absolute left-1/2 top-[-10%] h-[36rem] w-[60rem] max-w-[160%] -translate-x-1/2 rounded-full bg-indigo/35 blur-[140px] aurora" aria-hidden />
      <div className="absolute bottom-0 left-[-10%] h-96 w-96 rounded-full bg-[#3a2bd8]/50 blur-[120px] aurora [animation-delay:-6s]" aria-hidden />
      <div className="absolute bottom-0 right-[-10%] h-96 w-96 rounded-full bg-violet/30 blur-[120px]" aria-hidden />
      {/* glowing beams */}
      <div className="pointer-events-none absolute bottom-0 left-0 hidden h-[70%] w-[18%] rounded-tr-[80px] border-r-2 border-t-2 border-violet/40 shadow-[20px_-10px_60px_-20px_rgba(169,156,255,.5)] lg:block" aria-hidden />
      <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[70%] w-[18%] rounded-tl-[80px] border-l-2 border-t-2 border-violet/40 shadow-[-20px_-10px_60px_-20px_rgba(169,156,255,.5)] lg:block" aria-hidden />

      <Container className="relative text-center">
        <Link to="/demo" className="animate-fade-up group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 py-1 pl-1 pr-4 text-sm text-white/80 backdrop-blur transition hover:border-violet/50">
          <span className="rounded-full bg-indigo px-2.5 py-0.5 text-xs font-semibold text-white">New</span>
          AI-assisted automations are here <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </Link>
        <h1 className="animate-fade-up mx-auto mt-7 max-w-5xl font-display text-[2.2rem] min-[400px]:text-[2.6rem] font-bold uppercase leading-[0.98] tracking-[-0.035em] text-white sm:text-6xl lg:text-[5.4rem] [animation-delay:80ms]">
          <span className="block">Your workflow. <span className="text-gradient-light">Simplified.</span></span>
          <span className="block">Your growth. <span className="bg-gradient-to-r from-violet via-[#c6bdff] to-mint bg-clip-text text-transparent">Accelerated.</span></span>
        </h1>
        <p className="animate-fade-up mx-auto mt-7 max-w-2xl text-base leading-relaxed text-white/65 sm:text-lg [animation-delay:160ms]">
          Bring your projects, teams, and workflows together in one intelligent workspace built to help your business move faster.
        </p>
        <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row [animation-delay:240ms]">
          <Button to="/signup" size="lg" className="w-full sm:w-auto">Start Free <ArrowRight className="h-4 w-4" /></Button>
          <Button to="/features" size="lg" variant="outline-light" className="w-full sm:w-auto"><Play className="h-4 w-4" />Explore Features</Button>
        </div>
        <div className="animate-fade-up mt-8 flex flex-col items-center justify-center gap-4 text-sm text-white/60 sm:flex-row sm:gap-8 [animation-delay:320ms]">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2.5">{MEMBERS.slice(0, 4).map((m) => <Avatar key={m.id} src={m.avatar} name={m.name} size={32} />)}</div>
            <div className="text-left"><div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />)}</div><p className="text-xs">{TRUST.rating} from {TRUST.reviews}</p></div>
          </div>
          <span className="hidden h-8 w-px bg-white/15 sm:block" />
          <p className="flex items-center gap-2 text-xs"><CheckCircle2 className="h-4 w-4 text-mint" />No credit card · Free interactive demo</p>
          <span className="hidden h-8 w-px bg-white/15 sm:block" />
          <button onClick={() => setTour(true)} className="group inline-flex items-center gap-2.5 text-xs font-semibold text-white">
            <span className="relative grid h-9 w-9 place-items-center rounded-full bg-white/10 ring-1 ring-white/20 transition group-hover:bg-indigo"><span className="absolute inset-0 animate-ping rounded-full bg-indigo/40" /><Play className="relative h-3.5 w-3.5 fill-white" /></span>Watch 30-sec tour
          </button>
        </div>
        <div className="mt-10 flex justify-center"><TrustBadges dark /></div>
        <ProductTour open={tour} onClose={() => setTour(false)} />

        {/* Product composition */}
        <div className="relative mx-auto mt-16 max-w-6xl sm:mt-20">
          <div className="absolute -inset-x-10 -top-10 bottom-0 bg-gradient-to-b from-indigo/30 to-transparent blur-3xl" aria-hidden />
          <div className="relative animate-fade-up rounded-t-[28px] border border-b-0 border-white/15 bg-white/5 p-2 pb-0 backdrop-blur sm:p-3 sm:pb-0 [animation-delay:380ms]">
            <Tilt max={3}><div className="text-left [&>div]:rounded-b-none"><ProductPreview /></div></Tilt>
          </div>
          {/* floating UI */}
          <FloatingCard className="hidden md:block left-[-3%] top-[18%] w-56 animate-float text-left">
            <div className="flex items-center gap-2.5"><span className="grid h-9 w-9 place-items-center rounded-xl bg-mint/15 text-emerald-600"><CheckCircle2 className="h-5 w-5" /></span><div><p className="text-xs font-semibold text-ink">Task completed</p><p className="text-[11px] text-muted">Pricing page mockups</p></div></div>
          </FloatingCard>
          <FloatingCard className="hidden md:block right-[-3%] top-[8%] w-60 animate-float-slow text-left [animation-delay:1s]">
            <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-indigo text-white"><Zap className="h-4 w-4" /></span><p className="text-xs font-semibold text-ink">Automation ran</p><span className="ml-auto text-[10px] text-muted">now</span></div>
            <p className="mt-2 text-[11px] text-muted">Moved 3 tasks to <b className="text-ink">Review</b> and notified #design</p>
          </FloatingCard>
          <FloatingCard className="hidden lg:block right-[-5%] top-[52%] w-48 animate-float text-left [animation-delay:2s]">
            <p className="text-[11px] text-muted">Weekly growth</p>
            <p className="flex items-center gap-1.5 font-display text-2xl font-bold text-ink">+24.8% <TrendingUp className="h-4 w-4 text-mint" /></p>
            <div className="mt-2 flex h-10 items-end gap-1">{[30, 45, 38, 60, 52, 75, 90].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-indigo to-violet" style={{ height: `${h}%` }} />)}</div>
          </FloatingCard>
        </div>
      </Container>
    </section>
  );
}

function Overview() {
  const cards = [
    { icon: Layers, title: "Unified workspace", text: "Projects, docs, tasks and conversations live together — no more tab-hopping.", span: "lg:col-span-2", visual: <div className="mt-6 grid grid-cols-4 gap-2">{["Projects", "Tasks", "Docs", "Goals"].map((x, i) => <div key={x} className="rounded-xl border border-line bg-surface p-3 text-center text-xs font-medium text-ink shadow-sm" style={{ transform: `translateY(${i % 2 ? 8 : 0}px)` }}><div className="mx-auto mb-2 h-6 w-6 rounded-lg bg-gradient-to-br from-indigo to-violet" />{x}</div>)}</div> },
    { icon: Bot, title: "Intelligent by default", text: "Smart suggestions surface blockers and next steps before you ask.", visual: <div className="mt-6 rounded-xl border border-indigo/20 bg-tint p-3 text-xs text-indigo"><Sparkles className="mb-1 h-4 w-4" />“3 tasks are at risk this week. Reassign to Noah?”</div> },
    { icon: ShieldCheck, title: "Thoughtfully secure", text: "Role-based access and audit history designed in from day one (sample description).", visual: <div className="mt-6 flex items-center gap-2">{["Admin", "Editor", "Guest"].map((r) => <span key={r} className="rounded-full border border-line bg-surface px-3 py-1 text-xs text-ink">{r}</span>)}</div> },
    { icon: Target, title: "Goals that connect", text: "Link daily work to quarterly objectives and see progress roll up in real time.", span: "lg:col-span-2", visual: <div className="mt-6 space-y-2">{[["Launch Growth plan", 72], ["Reduce churn 10%", 48]].map(([g, p]) => <div key={g as string}><div className="flex justify-between text-xs"><span className="font-medium text-ink">{g}</span><span className="text-muted">{p}%</span></div><div className="mt-1 h-2 rounded-full bg-surface"><div className="h-full rounded-full bg-gradient-to-r from-indigo to-mint" style={{ width: `${p}%` }} /></div></div>)}</div> },
  ];
  return (
    <section className="relative bg-page py-24 sm:py-32">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <SectionHeading center={false} eyebrow="Product overview" title={<>One platform for<br />all of your work.</>} />
          <p className="reveal max-w-md text-lg text-muted lg:justify-self-end">Unify planning, execution and insight with a platform designed for speed, clarity and scale — so teams spend less time managing work and more time doing it.</p>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => { const I = c.icon; return (
            <div key={c.title} style={{ transitionDelay: `${i * 70}ms` }} className={cn("reveal spotlight group relative overflow-hidden rounded-[28px] border border-line bg-soft p-7 transition hover:border-indigo/30", c.span)}>
              <div className="absolute inset-0 bg-dots opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" aria-hidden />
              <div className="relative">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo text-white shadow-glow"><I className="h-5 w-5" /></span>
                <h3 className="mt-6 text-xl font-semibold text-ink">{c.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{c.text}</p>
                {c.visual}
              </div>
            </div>
          ); })}
        </div>
      </Container>
    </section>
  );
}

function FeaturesGrid() {
  return (
    <section className="bg-page py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Platform features" title={<>Everything your team needs.<br /><span className="text-gradient">Nothing it doesn’t.</span></>} text="Eight core capabilities that work beautifully on their own — and even better together." />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{FEATURES.map((f, i) => <FeatureCard key={f.slug} feature={f} index={i} />)}</div>
        <div className="reveal mt-12 text-center"><Button to="/features" variant="secondary">Explore all features <ArrowRight className="h-4 w-4" /></Button></div>
      </Container>
    </section>
  );
}

function DashboardShowcase() {
  const tabs = [
    { id: "overview", label: "Overview", sub: "Workspace at a glance", el: <ProductPreview /> },
    { id: "projects", label: "Projects", sub: "Boards & milestones", el: <div className="mx-auto max-w-3xl"><BoardPreview /></div> },
    { id: "tasks", label: "Tasks", sub: "Prioritize your day", el: <div className="mx-auto max-w-2xl"><TasksPreview /></div> },
    { id: "analytics", label: "Analytics", sub: "Velocity & insight", el: <div className="mx-auto max-w-3xl"><ChartPreview /></div> },
  ];
  const [tab, setTab] = useState("overview");
  const active = tabs.find((t) => t.id === tab)!;
  return (
    <section className="relative overflow-hidden bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Interactive showcase" title="See Launchly in action" text="Switch between views to preview the product — then open the full interactive demo to create real (local) projects and tasks." />
        <div className="reveal relative mt-14 overflow-hidden rounded-[32px] bg-gradient-to-br from-[#dcd6ff] via-lav to-[#c9f3e2] p-3 sm:p-6 lg:p-10 dark:from-[#2a2470] dark:via-navy dark:to-[#11392f]">
          <div className="mb-6 grid grid-cols-2 gap-2 rounded-2xl bg-white/50 p-1.5 backdrop-blur dark:bg-white/5 lg:grid-cols-4" role="tablist">
            {tabs.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
                className={cn("rounded-xl px-4 py-3 text-left transition", tab === t.id ? "bg-surface shadow-soft" : "hover:bg-white/40 dark:hover:bg-white/5")}>
                <p className={cn("text-sm font-semibold", tab === t.id ? "text-indigo" : "text-ink")}>{t.label}</p>
                <p className="hidden text-xs text-muted sm:block">{t.sub}</p>
              </button>
            ))}
          </div>
          <div key={tab} className="animate-scale-in">{active.el}</div>
          <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <DemoLabel>Preview uses sample data</DemoLabel>
            <Button to="/demo" size="sm">Open full demo <ArrowRight className="h-4 w-4" /></Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Automation() {
  const steps = [["Choose a trigger", "Status changes, dates, forms or new members."], ["Add conditions", "Branch by priority, assignee, project or tag."], ["Let it run", "Assign, notify, move and create — automatically."]];
  return (
    <section className="relative overflow-hidden bg-midnight py-24 text-white sm:py-32">
      <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden />
      <div className="absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-indigo/30 blur-[120px]" aria-hidden />
      <Container className="relative grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading dark center={false} eyebrow="Workflow automation" title={<>Automate the busywork.<br /><span className="text-gradient-light">Keep the brilliance.</span></>} text="Build powerful no-code automations in minutes. Launchly handles the handoffs, reminders and status updates so your team can focus on outcomes." />
          <ol className="mt-10 space-y-5">
            {steps.map(([t, d], i) => (
              <li key={t} className="reveal flex gap-4" style={{ transitionDelay: `${i * 90}ms` }}>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/15 bg-white/5 font-display font-bold text-violet">{i + 1}</span>
                <div><p className="font-semibold">{t}</p><p className="text-sm text-white/55">{d}</p></div>
              </li>
            ))}
          </ol>
          <div className="reveal mt-10 flex flex-wrap gap-6">
            <div><p className="font-display text-4xl font-bold"><Counter value={14} suffix="h" /></p><p className="text-xs text-white/50">Avg. saved per week (sample)</p></div>
            <div><p className="font-display text-4xl font-bold"><Counter value={50} suffix="+" /></p><p className="text-xs text-white/50">Triggers & actions (sample)</p></div>
          </div>
        </div>
        <div className="reveal relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-indigo/30 to-mint/10 blur-3xl" aria-hidden />
          <div className="relative"><FlowPreview dark /></div>
        </div>
      </Container>
    </section>
  );
}

function Analytics() {
  return (
    <section className="bg-page py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Analytics & reporting" title={<>Decisions backed by <span className="text-gradient">real-time insight.</span></>} text="Dashboards and reports that update as work happens — share them with stakeholders in one click." />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="reveal rounded-3xl border border-line bg-surface p-6 text-center shadow-soft">
              <p className="font-display text-4xl font-bold text-ink sm:text-5xl"><Counter value={s.value} suffix={s.suffix} decimals={s.decimals} /></p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          <div className="reveal lg:col-span-3"><ChartPreview /></div>
          <div className="reveal lg:col-span-2"><ReportPreview /></div>
        </div>
        <p className="mt-4 text-center text-xs text-muted">All metrics shown are editable sample data.</p>
      </Container>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="bg-soft py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal relative order-2 lg:order-1">
          <div className="relative aspect-[4/3.4] overflow-hidden rounded-[32px]">
            <Img src={IMG.coworkersTable} alt="Team collaborating around a table with laptops" className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo/40 via-transparent to-transparent" />
          </div>
          <div className="absolute -bottom-8 -right-2 w-[85%] sm:-right-8 sm:w-80"><ChatPreview /></div>
          <div className="absolute -left-3 top-6 hidden rounded-2xl border border-line bg-surface p-3 shadow-2xl sm:block animate-float">
            <p className="text-[11px] text-muted">Online now</p>
            <div className="mt-1.5 flex -space-x-2">{MEMBERS.filter((m) => m.online).map((m) => <Avatar key={m.id} src={m.avatar} name={m.name} size={30} />)}</div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading center={false} eyebrow="Team collaboration" title="Work together, wherever you are." text="Threaded comments, mentions, shared docs and live presence keep distributed teams aligned without another meeting." />
          <ul className="reveal mt-8 grid gap-4 sm:grid-cols-2">
            {[[MessageSquare, "Threaded comments"], [Users, "Guest access for clients"], [Clock, "Async status updates"], [Workflow, "Approvals & reviews"]].map(([I, t]) => { const Icon = I as typeof Users; return (
              <li key={t as string} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"><span className="grid h-9 w-9 place-items-center rounded-lg bg-tint text-indigo"><Icon className="h-4 w-4" /></span><span className="text-sm font-medium text-ink">{t as string}</span></li>
            ); })}
          </ul>
          <div className="reveal mt-8"><Button to="/features#team-collaboration">Explore collaboration <ArrowRight className="h-4 w-4" /></Button></div>
        </div>
      </Container>
    </section>
  );
}

function Integrations() {
  return (
    <section className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
      <div className="absolute inset-0 bg-grid-dark" aria-hidden />
      <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo/25 blur-[120px]" aria-hidden />
      <Container className="relative grid items-center gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading dark center={false} eyebrow="Integrations" title="Plays nicely with your stack." text="Connect communication, storage, marketing and analytics tools. In this template, integrations are frontend simulations with fictional app names." />
          <div className="reveal mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {INTEGRATIONS.slice(0, 6).map((it) => (
              <div key={it.id} className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/5 p-3"><IntegrationLogo it={it} size={32} /><span className="truncate text-sm font-medium">{it.name}</span></div>
            ))}
          </div>
          <div className="reveal mt-8 flex flex-wrap gap-3"><Button to="/integrations" variant="light">Browse integrations <ArrowRight className="h-4 w-4" /></Button><DemoLabel dark className="self-center">Simulated connections</DemoLabel></div>
        </div>
        <div className="reveal"><IntegrationOrbit items={INTEGRATIONS} /></div>
      </Container>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="overflow-hidden bg-page py-24 sm:py-32">
      <Container><SectionHeading eyebrow="Loved by teams" title={<>Teams <span className="text-gradient">love</span> working this way</>} text="Illustrative sample testimonials — replace with your own verified customer quotes." /></Container>
      <div className="mt-14"><Container><TestimonialWall /></Container></div>
    </section>
  );
}

function ROI() {
  return (
    <section className="relative overflow-hidden bg-midnight py-24 text-white sm:py-32">
      <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden />
      <div className="aurora absolute left-1/4 top-0 h-96 w-96 rounded-full bg-indigo/30 blur-[120px]" aria-hidden />
      <Container className="relative">
        <SectionHeading dark eyebrow="ROI calculator" title={<>See what calmer work is <span className="text-gradient-light">worth.</span></>} text="Estimate the time and money your team could get back. All figures are illustrative." />
        <div className="reveal mt-14"><ROICalculator dark /></div>
      </Container>
    </section>
  );
}

function PricingPreview() {
  const { plan, billing, setPlan } = useAuth();
  const [b, setB] = useState(billing);
  const { toast } = useToast();
  const nav = useNavigate();
  return (
    <section className="relative overflow-hidden bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Pricing" title="Simple pricing that scales with you" text="Editable demonstration prices. Selecting a plan updates your local demo account — no payment is ever processed." />
        <div className="reveal mt-10 flex justify-center"><PricingToggle value={b} onChange={setB} /></div>
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p) => <PricingCard key={p.id} plan={p} billing={b} selected={plan === p.id} onSelect={() => { setPlan(p.id, b); toast(`${p.name} plan selected`, "Saved to your demo account. No payment processed."); }} />)}
        </div>
        <div className="reveal mt-12 text-center"><button onClick={() => nav("/pricing")} className="inline-flex items-center gap-1 text-sm font-semibold text-indigo hover:underline">Compare all features <ArrowRight className="h-4 w-4" /></button></div>
      </Container>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", icon: Rocket, title: "Create your workspace", text: "Import projects or start from a template. Invite your team in seconds.", visual: (
      <div className="flex items-center gap-2"><div className="flex -space-x-2">{MEMBERS.slice(0, 4).map((m) => <Avatar key={m.id} src={m.avatar} name={m.name} size={30} />)}</div><span className="rounded-full bg-mint/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-mint">+4 joined</span></div>) },
    { n: "02", icon: Workflow, title: "Plan & automate", text: "Organize work on boards, then let automations handle the handoffs.", visual: (
      <div className="flex flex-wrap gap-1.5">{["When status → Review", "Assign lead", "Notify #team"].map((c, i) => <span key={c} className={cn("rounded-lg px-2 py-1 text-[11px] font-medium", i === 0 ? "bg-indigo text-white" : "bg-tint text-indigo")}>{c}</span>)}</div>) },
    { n: "03", icon: TrendingUp, title: "Measure & grow", text: "Live dashboards show what’s working so you can double down.", visual: (
      <div className="flex h-9 items-end gap-1">{[30, 42, 38, 55, 50, 68, 80, 92].map((h, i) => <span key={i} className="flex-1 rounded-sm bg-gradient-to-t from-indigo to-mint" style={{ height: `${h}%` }} />)}</div>) },
  ];
  return (
    <section className="relative overflow-hidden bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="How it works" title={<>Up and running in <span className="text-gradient">three steps.</span></>} text="No lengthy onboarding. No consultants. Just a calmer way to work from day one." />
        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <svg className="pointer-events-none absolute left-[16%] right-[16%] top-12 hidden h-2 w-[68%] md:block" preserveAspectRatio="none" viewBox="0 0 100 2" aria-hidden>
            <line x1="0" y1="1" x2="100" y2="1" stroke="#685BFF" strokeOpacity=".5" strokeWidth="2" vectorEffect="non-scaling-stroke" className="flow-line" />
          </svg>
          {steps.map((s, i) => { const I = s.icon; return (
            <div key={s.n} className="reveal spotlight relative rounded-[28px] border border-line bg-surface p-7 shadow-soft" style={{ transitionDelay: `${i * 120}ms` }}>
              <div className="flex items-center justify-between">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-indigo to-[#8f84ff] text-white shadow-glow"><I className="h-6 w-6" /></span>
                <span className="font-display text-5xl font-bold text-line">{s.n}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
              <div className="mt-6 rounded-2xl border border-line bg-soft p-4">{s.visual}</div>
            </div>
          ); })}
        </div>
        <div className="reveal mt-12 flex justify-center"><Button to="/signup">Get started — it’s free <ArrowRight className="h-4 w-4" /></Button></div>
      </Container>
    </section>
  );
}

function Comparison() {
  const chaos = [[FileSpreadsheet, "Spreadsheets", "-rotate-6"], [Mail, "Email threads", "rotate-3"], [MessageSquare, "Chat pings", "-rotate-2"], [CalendarClock, "Status meetings", "rotate-6"], [StickyNote, "Sticky notes", "-rotate-3"], [AppWindow, "12 open tabs", "rotate-2"]] as const;
  const before = ["Priorities scattered across tools", "Hours lost to status updates", "No single view of progress", "Manual, error-prone handoffs"];
  const after = ["One shared source of truth", "Async updates & smart digests", "Live dashboards for every team", "Automations that never forget"];
  return (
    <section className="bg-soft py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Why Launchly" title={<>From scattered tools<br />to <span className="text-gradient">one calm workspace.</span></>} />
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-2">
          <div className="reveal rounded-[32px] border border-line bg-surface p-7 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-rose-500">Before</p>
            <h3 className="mt-2 text-2xl font-bold text-ink">The tool-sprawl tax</h3>
            <div className="mt-8 flex flex-wrap justify-center gap-3 rounded-3xl bg-soft p-6">
              {chaos.map(([I, l, r]) => <span key={l} className={cn("inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2 text-sm text-muted shadow-sm transition hover:rotate-0", r)}><I className="h-4 w-4" />{l}</span>)}
            </div>
            <ul className="mt-8 space-y-3">{before.map((b) => <li key={b} className="flex items-center gap-3 text-sm text-muted"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-rose-500/10 text-rose-500"><X className="h-3.5 w-3.5" /></span>{b}</li>)}</ul>
          </div>
          <div className="reveal gradient-border relative overflow-hidden rounded-[32px] bg-midnight p-7 text-white sm:p-10">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo/40 blur-[90px]" aria-hidden />
            <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-mint/15 blur-[80px]" aria-hidden />
            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-wider text-mint">With Launchly</p>
              <h3 className="mt-2 text-2xl font-bold">Everything, connected</h3>
              <div className="mt-8 flex items-center justify-center gap-4 rounded-3xl border border-white/10 bg-white/[.04] p-6">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-indigo to-violet font-display text-2xl font-bold shadow-glow">L</span>
                <div className="text-left"><p className="font-display text-3xl font-bold"><Counter value={5} /> → 1</p><p className="text-xs text-white/50">Tools consolidated (sample)</p></div>
              </div>
              <ul className="mt-8 space-y-3">{after.map((b) => <li key={b} className="flex items-center gap-3 text-sm text-white/85"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint/20 text-mint"><CheckCircle2 className="h-3.5 w-3.5" /></span>{b}</li>)}</ul>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                <div><p className="font-display text-3xl font-bold text-mint">-<Counter value={60} suffix="%" /></p><p className="text-xs text-white/50">Status meetings (sample)</p></div>
                <div><p className="font-display text-3xl font-bold text-violet">+<Counter value={14} suffix="h" /></p><p className="text-xs text-white/50">Focus time / week (sample)</p></div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
