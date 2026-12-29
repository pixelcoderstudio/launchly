import { useMemo, useState } from "react";
import { useSEO } from "../hooks";
import { Button, DemoLabel, EmptyState, FilterChips, SearchBar } from "../components/ui";
import { Container, CTASection, PageHero, IntegrationCard } from "../components/marketing";
import { INTEGRATIONS, INTEGRATION_CATEGORIES } from "../data/integrations";
import { useDemoData } from "../context/DemoDataContext";
import { useToast } from "../context/ToastContext";
import { cn } from "../utils/cn";

export default function Integrations() {
  useSEO("Integrations", "Browse sample Launchly integrations across communication, productivity, storage, marketing and analytics. All connections are simulated.");
  const { connected, toggleIntegration } = useDemoData();
  const { toast } = useToast();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [show, setShow] = useState<"all" | "connected">("all");
  const [loading, setLoading] = useState<string | null>(null);

  const list = useMemo(() => INTEGRATIONS.filter((i) => (cat === "All" || i.category === cat) && (show === "all" || connected.includes(i.id)) && (i.name + i.description + i.category).toLowerCase().includes(q.toLowerCase())), [q, cat, show, connected]);

  const toggle = (id: string, name: string) => {
    setLoading(id);
    setTimeout(() => {
      const on = toggleIntegration(id);
      setLoading(null);
      toast(on ? `${name} connected (demo)` : `${name} disconnected`, on ? "Simulated connection — no third-party account was accessed." : "Connection state updated locally.", on ? "success" : "info");
    }, 700);
  };

  return (
    <>
      <PageHero eyebrow="Integrations" title={<>Connect your <span className="text-gradient">favorite tools.</span></>} text="Explore twelve sample integrations. Connecting only toggles a local demo state — no real third-party accounts are involved.">
        <div className="flex flex-col items-center gap-4">
          <DemoLabel>All integrations are frontend simulations</DemoLabel>
          <div className="flex gap-8 text-center">
            <div><p className="font-display text-3xl font-bold text-ink">{INTEGRATIONS.length}</p><p className="text-xs text-muted">Sample apps</p></div>
            <div><p className="font-display text-3xl font-bold text-indigo">{connected.length}</p><p className="text-xs text-muted">Connected (demo)</p></div>
            <div><p className="font-display text-3xl font-bold text-ink">{INTEGRATION_CATEGORIES.length - 1}</p><p className="text-xs text-muted">Categories</p></div>
          </div>
        </div>
      </PageHero>
      <section className="bg-page pb-24">
        <Container>
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SearchBar value={q} onChange={setQ} placeholder="Search integrations…" className="w-full lg:w-96" label="Search integrations" />
            <div className="inline-flex self-start rounded-full border border-line bg-surface p-1">
              {(["all", "connected"] as const).map((s) => <button key={s} onClick={() => setShow(s)} aria-pressed={show === s} className={cn("rounded-full px-4 py-2 text-sm font-semibold capitalize transition", show === s ? "bg-midnight text-white dark:bg-indigo" : "text-muted")}>{s === "all" ? "All apps" : `Connected (${connected.length})`}</button>)}
            </div>
          </div>
          <div className="mb-10"><FilterChips options={INTEGRATION_CATEGORIES} value={cat} onChange={setCat} /></div>
          {list.length === 0 ? (
            <EmptyState title={show === "connected" ? "No connected integrations" : "No integrations found"} text={show === "connected" ? "Connect a demo integration to see it here." : "Try a different search or category."} action={<Button size="sm" variant="secondary" onClick={() => { setQ(""); setCat("All"); setShow("all"); }}>Show all</Button>} />
          ) : (
            <div key={cat + show} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 [&>*]:opacity-100 [&>*]:translate-y-0">
              {list.map((i) => <IntegrationCard key={i.id} it={i} connected={connected.includes(i.id)} loading={loading === i.id} onToggle={() => toggle(i.id, i.name)} />)}
              <button onClick={() => toast("Request received (demo)", "Integration requests are simulated in this template.", "info")} className="group flex min-h-72 flex-col items-center justify-center rounded-3xl border-2 border-dashed border-line bg-soft/50 p-6 text-center transition hover:border-indigo hover:bg-tint">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-surface text-2xl text-indigo shadow-soft transition group-hover:scale-110 group-hover:rotate-90">+</span>
                <p className="mt-4 font-semibold text-ink">Request an integration</p>
                <p className="mt-1 text-sm text-muted">Tell us which tool you’d like to see next.</p>
              </button>
            </div>
          )}
          <p className="mt-10 text-center text-xs text-muted">Integration names and logos are fictional placeholders. Replace with real integrations in <code className="rounded bg-soft px-1.5 py-0.5">src/data/integrations.ts</code>.</p>
        </Container>
      </section>
      <CTASection title="Don’t see your tool? Let us know." />
    </>
  );
}
