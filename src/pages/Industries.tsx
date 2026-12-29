import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, FilterChips, Img, Modal, SearchBar, EmptyState } from "../components/ui";
import { Container, CTASection, PageHero } from "../components/marketing";
import { INDUSTRIES, SOLUTIONS, type Industry } from "../data/content";
import { cn } from "../utils/cn";

export default function Industries() {
  useSEO("Industries", "Launchly for technology, marketing, education, consulting, creative services, e-commerce and professional services.");
  const [group, setGroup] = useState("All");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Industry | null>(null);
  const list = INDUSTRIES.filter((i) => (group === "All" || i.group === group) && (i.title + i.description + i.useCases.join(" ")).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero eyebrow="Industries" title={<>Tailored for <span className="text-gradient">every industry.</span></>} text="From software teams to online retailers, see how Launchly adapts to the workflows of your sector." />
      <section className="bg-page pb-24">
        <Container>
          <div className="reveal mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
            <FilterChips options={["All", "Digital", "Services", "Commerce"]} value={group} onChange={setGroup} />
            <SearchBar value={q} onChange={setQ} placeholder="Search industries or use cases…" className="w-full md:w-80" label="Search industries" />
          </div>
          {list.length === 0 ? <EmptyState title="No industries match" text="Try another keyword." action={<Button size="sm" variant="secondary" onClick={() => { setQ(""); setGroup("All"); }}>Reset</Button>} /> : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((ind, i) => { const I = ind.icon; return (
                <article key={ind.slug} id={ind.slug} className={cn("group flex animate-scale-in flex-col overflow-hidden rounded-[28px] border border-line bg-surface transition hover:-translate-y-1 hover:shadow-soft", i === 0 && group === "All" && !q && "lg:col-span-2 lg:flex-row")}>
                  <div className={cn("relative overflow-hidden", i === 0 && group === "All" && !q ? "aspect-[16/10] lg:aspect-auto lg:w-3/5" : "aspect-[16/10]")}>
                    <Img src={ind.image} alt={`${ind.title} industry`} className="h-full w-full transition duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
                    <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-xl bg-white/95 text-indigo shadow-lg"><I className="h-5 w-5" /></span>
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur">{ind.group}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-xl font-semibold text-ink">{ind.title}</h2>
                    <p className="mt-2 text-sm text-muted">{ind.description}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">{ind.useCases.map((u) => <li key={u} className="rounded-full bg-soft px-3 py-1 text-xs font-medium text-ink">{u}</li>)}</ul>
                    <button onClick={() => setOpen(ind)} className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-semibold text-indigo">Explore solution <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></button>
                  </div>
                </article>
              ); })}
            </div>
          )}
        </Container>
      </section>
      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? `Launchly for ${open.title}` : ""} size="lg">
        {open && (() => { const sol = SOLUTIONS.find((s) => s.slug === open.solution)!; return (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl"><Img src={open.image} alt={open.title} className="h-full w-full" /></div>
            <div>
              <p className="text-muted">{open.description}</p>
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted">Use cases</p>
              <ul className="mt-2 space-y-2">{open.useCases.map((u) => <li key={u} className="flex items-center gap-2 text-sm text-ink"><CheckCircle2 className="h-4 w-4 text-mint" />{u}</li>)}</ul>
              <div className="mt-5 rounded-2xl bg-tint p-4"><p className="text-xs text-indigo">Recommended solution</p><p className="font-semibold text-ink">{sol.title}: {sol.tagline}</p></div>
              <div className="mt-6 flex flex-wrap gap-2"><Button to={`/solutions#${sol.slug}`} size="sm">View solution <ArrowRight className="h-4 w-4" /></Button><Button to="/contact" size="sm" variant="secondary">Talk to us</Button></div>
            </div>
          </div>
        ); })()}
      </Modal>
      <section className="bg-soft py-16"><Container className="text-center"><p className="text-muted">Don’t see your industry? <Link to="/contact" className="font-semibold text-indigo">Tell us about your workflow</Link>.</p></Container></section>
      <CTASection />
    </>
  );
}
