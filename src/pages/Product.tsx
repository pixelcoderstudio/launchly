import { useState } from "react";
import { ArrowRight, Play, Bell, CheckCircle2, Lock, ShieldCheck, KeyRound, Eye, History, Server } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, DemoLabel, Img, SectionHeading } from "../components/ui";
import { ProductPreview, BoardPreview, FlowPreview, ChatPreview, ChartPreview, NotifyPreview, IntegrationOrbit } from "../components/mockups";
import { Container, CTASection, PageHero, IntegrationLogo } from "../components/marketing";
import { INTEGRATIONS } from "../data/integrations";
import { ProductTour } from "../components/premium";
import { IMG } from "../data/images";
import { cn } from "../utils/cn";

function Split({ id, eyebrow, title, text, points, visual, dark, reverse, cta }: { id: string; eyebrow: string; title: string; text: string; points: string[]; visual: React.ReactNode; dark?: boolean; reverse?: boolean; cta: [string, string] }) {
  return (
    <section id={id} className={cn("relative overflow-hidden py-24 sm:py-28", dark ? "bg-midnight text-white" : "bg-page")}>
      {dark && <><div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden /><div className="absolute -left-20 top-10 h-96 w-96 rounded-full bg-indigo/30 blur-[120px]" aria-hidden /></>}
      <Container className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={cn(reverse && "lg:order-2")}>
          <SectionHeading dark={dark} center={false} eyebrow={eyebrow} title={title} text={text} />
          <ul className="reveal mt-8 space-y-3">{points.map((p) => <li key={p} className={cn("flex items-start gap-3 text-[15px]", dark ? "text-white/80" : "text-ink")}><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />{p}</li>)}</ul>
          <div className="reveal mt-8"><Button to={cta[1]} variant={dark ? "light" : "primary"}>{cta[0]} <ArrowRight className="h-4 w-4" /></Button></div>
        </div>
        <div className={cn("reveal relative", reverse && "lg:order-1")}>
          <div className="absolute -inset-8 rounded-[3rem] bg-gradient-to-br from-indigo/20 via-violet/10 to-mint/15 blur-3xl" aria-hidden />
          <div className="relative">{visual}</div>
        </div>
      </Container>
    </section>
  );
}

export default function Product() {
  const [tour, setTour] = useState(false);
  useSEO("Product Overview", "Tour the Launchly platform: projects, automation, collaboration, analytics, notifications, integrations and security.");
  return (
    <>
      <PageHero eyebrow="Product overview" title={<>The operating system for <span className="text-gradient">modern teams.</span></>} text="Launchly connects planning, execution and insight in one beautifully simple workspace. Here’s a tour of everything inside.">
        <div className="flex flex-col justify-center gap-3 sm:flex-row"><Button to="/demo" size="lg">Try the live demo <ArrowRight className="h-4 w-4" /></Button><Button size="lg" variant="secondary" onClick={() => setTour(true)}><Play className="h-4 w-4" />Watch the tour</Button></div>
        <ProductTour open={tour} onClose={() => setTour(false)} />
      </PageHero>
      <section className="relative -mt-4 bg-page pb-16">
        <Container><div className="reveal mx-auto max-w-6xl"><ProductPreview /></div>
          <nav aria-label="Product sections" className="reveal mt-10 flex flex-wrap justify-center gap-2">
            {[["Projects", "projects"], ["Automation", "automation"], ["Collaboration", "collaboration"], ["Analytics", "analytics"], ["Notifications", "notifications"], ["Integrations", "integrations"], ["Security", "security"]].map(([l, id]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); }} className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted transition hover:border-indigo hover:text-indigo">{l}</a>)}
          </nav>
        </Container>
      </section>
      <Split id="projects" eyebrow="Project management" title="Plan any project, your way." text="Boards, lists and timelines adapt to how each team works — while leadership sees one consistent portfolio view." points={["Kanban, list and timeline views", "Milestones and dependencies", "Templates for repeatable work"]} visual={<BoardPreview />} cta={["Explore projects", "/features#project-management"]} />
      <Split id="automation" dark reverse eyebrow="Workflow automation" title="Put repetitive work on autopilot." text="Visual, no-code automations route work, notify owners and keep statuses accurate — automatically." points={["Triggers, conditions and actions", "Run history for every automation", "Templates for approvals and onboarding"]} visual={<FlowPreview dark />} cta={["See automations", "/features#workflow-automation"]} />
      <Split id="collaboration" eyebrow="Team collaboration" title="Conversations that live with the work." text="Comment, mention and decide right where the work happens — no more digging through chat threads." points={["Threaded comments & reactions", "Guest access for clients", "Shared docs and whiteboards"]} visual={<div className="relative"><div className="aspect-[4/3] overflow-hidden rounded-[28px]"><Img src={IMG.laptopDuo} alt="Colleagues discussing work on a laptop" className="h-full w-full" /></div><div className="absolute -bottom-10 -left-4 w-[85%] sm:w-80"><ChatPreview /></div></div>} cta={["Explore collaboration", "/features#team-collaboration"]} />
      <Split id="analytics" dark reverse eyebrow="Analytics" title="Insight without the spreadsheet." text="Live dashboards show velocity, workload and outcomes so every decision is grounded in reality." points={["Customizable widgets", "Workload & capacity views", "Shareable performance reports"]} visual={<ChartPreview dark />} cta={["Explore analytics", "/features#analytics-dashboard"]} />
      <Split id="notifications" eyebrow="Smart notifications" title="Signal, not noise." text="A priority-aware inbox surfaces what matters now and bundles the rest into calm digests." points={["Priority inbox & digests", "Quiet hours and focus mode", "Per-project controls"]} visual={<NotifyPreview />} cta={["Explore notifications", "/features#smart-notifications"]} />

      <section id="integrations" className="relative overflow-hidden bg-navy py-24 text-white sm:py-28">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden />
        <Container className="relative grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal order-2 lg:order-1"><IntegrationOrbit items={INTEGRATIONS.slice(4)} /></div>
          <div className="order-1 lg:order-2">
            <SectionHeading dark center={false} eyebrow="Integrations" title="Connect the tools you already use." text="Twelve sample integrations across communication, storage, marketing and analytics. All connections in this template are simulated." />
            <div className="reveal mt-8 flex flex-wrap gap-2">{INTEGRATIONS.map((i) => <span key={i.id} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 text-sm"><IntegrationLogo it={i} size={24} />{i.name}</span>)}</div>
            <div className="reveal mt-8 flex flex-wrap items-center gap-3"><Button to="/integrations" variant="light">Browse directory <ArrowRight className="h-4 w-4" /></Button><DemoLabel dark>Frontend simulation</DemoLabel></div>
          </div>
        </Container>
      </section>

      <section id="security" className="bg-soft py-24 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Security overview" title="Built with care for your data." text="General, non-certified sample descriptions of security practices a product like Launchly might highlight. Replace with your verified details." />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[[ShieldCheck, "Role-based access", "Admins, editors and guests see only what they should."], [Lock, "Encryption in transit", "Sample description: traffic is designed to use modern TLS."], [KeyRound, "Single sign-on ready", "Placeholder copy for SSO capabilities in real products."], [History, "Audit history", "Track changes to projects, tasks and permissions."], [Eye, "Privacy controls", "Granular sharing and guest visibility settings."], [Server, "Reliable infrastructure", "Sample description of redundancy and backups."]].map(([I, t, d], i) => { const Icon = I as typeof Lock; return (
              <div key={t as string} className="reveal rounded-3xl border border-line bg-surface p-7" style={{ transitionDelay: `${i * 60}ms` }}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-midnight text-mint"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-6 text-lg font-semibold text-ink">{t as string}</h3><p className="mt-2 text-sm text-muted">{d as string}</p>
              </div>
            ); })}
          </div>
          <p className="mt-8 text-center text-xs text-muted"><Bell className="mr-1 inline h-3.5 w-3.5" />No certifications are claimed by this template.</p>
        </Container>
      </section>
      <CTASection title="See the whole product in motion." />
    </>
  );
}
