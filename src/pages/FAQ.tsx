import { useMemo, useState } from "react";
import { BookOpen, FolderKanban, ListChecks, Users, CreditCard, UserCircle, Plug, ShieldCheck, LifeBuoy, MessageCircle, ArrowRight } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, EmptyState, FAQAccordion, SearchBar } from "../components/ui";
import { Container, PageHero } from "../components/marketing";
import { FAQS, FAQ_CATEGORIES } from "../data/content";
import { cn } from "../utils/cn";

const ICONS = [BookOpen, FolderKanban, ListChecks, Users, CreditCard, UserCircle, Plug, ShieldCheck];

export default function FAQ() {
  useSEO("FAQ & Support", "Answers about getting started, projects, tasks, team management, pricing, demo accounts, integrations and privacy.");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const list = useMemo(() => FAQS.filter((f) => (cat === "All" || f.category === cat) && (f.q + " " + f.a + " " + f.category).toLowerCase().includes(q.trim().toLowerCase())), [q, cat]);
  return (
    <>
      <PageHero eyebrow="Help center" title={<>How can we <span className="text-gradient">help?</span></>} text="Search common questions about the Launchly template and its interactive demo.">
        <SearchBar value={q} onChange={setQ} placeholder="Search questions… e.g. “plan”, “tasks”, “privacy”" className="mx-auto max-w-xl [&_input]:h-14 [&_input]:text-base [&_input]:shadow-soft" label="Search FAQ" />
      </PageHero>
      <section className="bg-page pb-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted">Categories</p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                <button onClick={() => setCat("All")} className={cn("flex items-center gap-3 rounded-2xl border p-3 text-left text-sm font-medium transition", cat === "All" ? "border-indigo bg-tint text-indigo" : "border-line bg-surface text-ink hover:border-indigo/30")}><LifeBuoy className="h-4 w-4" />All topics<span className="ml-auto text-xs text-muted">{FAQS.length}</span></button>
                {FAQ_CATEGORIES.map((c, i) => { const I = ICONS[i]; return (
                  <button key={c} onClick={() => setCat(c)} className={cn("flex items-center gap-3 rounded-2xl border p-3 text-left text-sm font-medium transition", cat === c ? "border-indigo bg-tint text-indigo" : "border-line bg-surface text-ink hover:border-indigo/30")}><I className="h-4 w-4 shrink-0" /><span className="truncate">{c}</span><span className="ml-auto text-xs text-muted">{FAQS.filter((f) => f.category === c).length}</span></button>
                ); })}
              </div>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <p className="mb-4 text-sm text-muted">{list.length} {list.length === 1 ? "result" : "results"}{cat !== "All" && <> in <b className="text-ink">{cat}</b></>}{q && <> for “{q}”</>}</p>
            {list.length === 0 ? <EmptyState title="No matching questions" text="Try different keywords or browse all topics." action={<Button size="sm" variant="secondary" onClick={() => { setQ(""); setCat("All"); }}>Show all</Button>} /> : <FAQAccordion key={cat + q} items={list} />}
            <div className="mt-12 overflow-hidden rounded-[28px] bg-midnight p-8 text-white sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-4"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-indigo"><MessageCircle className="h-6 w-6" /></span><div><h2 className="text-xl font-bold">Still have questions?</h2><p className="mt-1 text-sm text-white/60">Send a message through the demo contact form. This template does not provide real customer support.</p></div></div>
                <Button to="/contact" variant="light">Contact support <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
