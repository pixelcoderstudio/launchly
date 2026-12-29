import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Building2, CheckCircle2, Quote, Target, Lightbulb, Users } from "lucide-react";
import { useSEO } from "../hooks";
import { Avatar, Button, DemoLabel, FilterChips, Img, EmptyState } from "../components/ui";
import { Container, CTASection, PageHero, CaseStudyCard } from "../components/marketing";
import { CASE_STUDIES } from "../data/caseStudies";
import { FEATURES } from "../data/content";

export default function CaseStudies() {
  useSEO("Customer Stories", "Fictional sample case studies showing how teams could use Launchly.");
  const [ind, setInd] = useState("All");
  const list = CASE_STUDIES.filter((c) => ind === "All" || c.industry === ind);
  const featured = CASE_STUDIES[0];
  return (
    <>
      <PageHero eyebrow="Customer stories" title={<>Teams doing their <span className="text-gradient">best work.</span></>} text="Illustrative sample stories. Companies, people and results are fictional and not verified customer outcomes.">
        <DemoLabel>Fictional sample case studies</DemoLabel>
      </PageHero>
      <section className="bg-page pb-12">
        <Container>
          <Link to={`/customers/${featured.slug}`} className="reveal group grid overflow-hidden rounded-[32px] bg-midnight text-white lg:grid-cols-2">
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto"><Img src={featured.image} alt={featured.company} className="h-full w-full transition duration-700 group-hover:scale-105" /></div>
            <div className="relative p-8 sm:p-12">
              <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full bg-indigo/40 blur-3xl" aria-hidden />
              <p className="relative text-sm font-semibold text-violet">Featured story · {featured.industry}</p>
              <Quote className="relative mt-6 h-10 w-10 text-white/20" />
              <p className="relative mt-3 font-display text-2xl font-semibold leading-snug sm:text-3xl">“{featured.quote}”</p>
              <div className="relative mt-6 flex items-center gap-3"><Avatar src={featured.avatar} name={featured.person} size={44} ring={false} /><div><p className="font-semibold">{featured.person}</p><p className="text-sm text-white/50">{featured.role}, {featured.company}</p></div></div>
              <div className="relative mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">{featured.results.map((r) => <div key={r.label}><p className="font-display text-2xl font-bold text-mint">{r.value}</p><p className="text-xs text-white/50">{r.label}</p></div>)}</div>
              <span className="relative mt-8 inline-flex items-center gap-1 text-sm font-semibold text-violet">Read the story <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
            </div>
          </Link>
        </Container>
      </section>
      <section className="bg-page pb-24 pt-8">
        <Container>
          <div className="reveal mb-8"><FilterChips options={["All", ...CASE_STUDIES.map((c) => c.industry)]} value={ind} onChange={setInd} /></div>
          {list.length ? <div className="grid gap-6 md:grid-cols-2">{list.map((c) => <CaseStudyCard key={c.slug} cs={c} />)}</div> : <EmptyState />}
        </Container>
      </section>
      <CTASection title="Write your own success story." />
    </>
  );
}

export function CaseStudyDetail() {
  const { slug } = useParams();
  const idx = CASE_STUDIES.findIndex((c) => c.slug === slug);
  const cs = CASE_STUDIES[idx];
  useSEO(cs ? `${cs.company} Case Study` : "Story not found", cs?.summary);
  if (!cs) return <Container className="py-44"><EmptyState title="Story not found" text="This case study doesn’t exist." action={<Button to="/customers" size="sm">All stories</Button>} /></Container>;
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];
  return (
    <>
      <section className="relative overflow-hidden bg-midnight pb-20 pt-36 text-white sm:pt-44">
        <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full blur-[120px]" style={{ background: cs.logoColor + "55" }} aria-hidden />
        <Container className="relative">
          <Link to="/customers" className="inline-flex items-center gap-1 text-sm text-white/60 hover:text-white"><ArrowLeft className="h-4 w-4" />All stories</Link>
          <div className="mt-8 grid items-end gap-10 lg:grid-cols-2">
            <div>
              <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl font-display text-xl font-bold" style={{ background: cs.logoColor }}>{cs.company[0]}</span><span className="font-display text-2xl font-bold">{cs.company}</span></div>
              <h1 className="mt-6 text-3xl font-bold leading-tight sm:text-5xl">{cs.summary}</h1>
              <div className="mt-6"><DemoLabel dark>Fictional sample story</DemoLabel></div>
            </div>
            <dl className="grid grid-cols-3 gap-4 rounded-3xl border border-white/10 bg-white/[.04] p-6">
              {[[Building2, "Industry", cs.industry], [Users, "Team size", cs.teamSize], [Target, "Plan", "Growth (demo)"]].map(([I, l, v]) => { const Icon = I as typeof Users; return <div key={l as string}><Icon className="h-5 w-5 text-violet" /><dt className="mt-2 text-xs text-white/50">{l as string}</dt><dd className="font-semibold">{v as string}</dd></div>; })}
            </dl>
          </div>
        </Container>
      </section>
      <section className="bg-page py-20">
        <Container className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-3xl border border-line bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Sample results</p>
                <div className="mt-4 space-y-4">{cs.results.map((r) => <div key={r.label}><p className="font-display text-3xl font-bold text-indigo">{r.value}</p><p className="text-sm text-muted">{r.label}</p></div>)}</div>
                <p className="mt-4 text-[11px] text-muted">Illustrative, not verified outcomes.</p>
              </div>
              <div className="rounded-3xl border border-line bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Features used</p>
                <ul className="mt-3 space-y-2">{cs.features.map((f) => { const ff = FEATURES.find((x) => x.title === f); return <li key={f}><Link to={`/features#${ff?.slug ?? ""}`} className="flex items-center gap-2 text-sm font-medium text-ink hover:text-indigo"><CheckCircle2 className="h-4 w-4 text-mint" />{f}</Link></li>; })}</ul>
              </div>
            </div>
          </aside>
          <article className="space-y-10 lg:col-span-8">
            <div className="reveal aspect-[16/9] overflow-hidden rounded-[28px]"><Img src={cs.image} alt={`${cs.company} team`} className="h-full w-full" /></div>
            {[[Target, "The challenge", cs.challenge], [Lightbulb, "The solution", cs.solution], [Building2, "Project overview", cs.overview]].map(([I, t, d]) => { const Icon = I as typeof Target; return (
              <div key={t as string} className="reveal">
                <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-tint text-indigo"><Icon className="h-5 w-5" /></span><h2 className="text-2xl font-bold text-ink">{t as string}</h2></div>
                <p className="mt-4 text-lg leading-relaxed text-muted">{d as string}</p>
              </div>
            ); })}
            <figure className="reveal relative overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo to-[#4b3fe0] p-8 text-white sm:p-10">
              <Quote className="h-10 w-10 text-white/30" />
              <blockquote className="mt-4 font-display text-2xl font-semibold leading-snug sm:text-3xl">“{cs.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3"><Avatar src={cs.avatar} name={cs.person} size={48} ring={false} /><div><p className="font-semibold">{cs.person}</p><p className="text-sm text-white/70">{cs.role}</p></div></figcaption>
            </figure>
            <Link to={`/customers/${next.slug}`} className="reveal group flex items-center justify-between rounded-3xl border border-line bg-surface p-6 transition hover:border-indigo/40">
              <div><p className="text-xs text-muted">Next story</p><p className="font-display text-xl font-bold text-ink group-hover:text-indigo">{next.company}</p></div><ArrowRight className="h-5 w-5 text-indigo transition group-hover:translate-x-1" />
            </Link>
          </article>
        </Container>
      </section>
      <CTASection />
    </>
  );
}
