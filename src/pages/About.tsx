import { ArrowRight, Compass, Eye, Gem, Heart, Sparkles, Users, Zap } from "lucide-react";
import { useSEO } from "../hooks";
import { Button, Counter, Img, SectionHeading, DemoLabel } from "../components/ui";
import { Container, CTASection, PageHero, TeamMemberCard } from "../components/marketing";
import { TEAM, STATS, VALUES, JOURNEY } from "../data/content";
import { IMG } from "../data/images";

export default function About() {
  useSEO("About Us", "The Launchly story, mission, values and team (sample content).");
  const valueIcons = [Gem, Sparkles, Users, Heart];
  return (
    <>
      <PageHero eyebrow="About Launchly" title={<>We build calm software for <span className="text-gradient">ambitious teams.</span></>} text="Launchly started with a simple belief: great teams deserve tools that get out of the way. (Fictional company story — sample content.)">
        <DemoLabel>Sample company information</DemoLabel>
      </PageHero>

      <section className="bg-page pb-24">
        <Container>
          <div className="grid gap-4 md:grid-cols-12 md:grid-rows-2">
            <div className="reveal overflow-hidden rounded-[32px] md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto"><Img src={IMG.creativeOffice} alt="Launchly team working in a creative office (sample imagery)" className="h-full w-full" /></div>
            <div className="reveal overflow-hidden rounded-[32px] md:col-span-5 aspect-[16/10]"><Img src={IMG.chalkboard} alt="Two colleagues brainstorming on a chalkboard" className="h-full w-full" /></div>
            <div className="reveal relative overflow-hidden rounded-[32px] bg-midnight p-8 text-white md:col-span-5">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo/50 blur-3xl" aria-hidden />
              <p className="relative font-display text-2xl font-semibold leading-snug">“The best tools feel invisible. They let teams focus on what only humans can do.”</p>
              <p className="relative mt-4 text-sm text-white/60">— Elena Marsh, Co-founder (sample persona)</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-soft py-24">
        <Container className="grid gap-6 md:grid-cols-2">
          {[[Compass, "Our mission", "To help every team do their best work by removing the friction between ideas and outcomes — with software that is fast, calm and genuinely delightful."], [Eye, "Our vision", "A world where work management disappears into the background, and teams spend their energy on creativity, craft and customers."]].map(([I, t, d]) => { const Icon = I as typeof Eye; return (
            <div key={t as string} className="reveal rounded-[32px] border border-line bg-surface p-8 sm:p-10">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo text-white shadow-glow"><Icon className="h-6 w-6" /></span>
              <h2 className="mt-6 text-2xl font-bold text-ink sm:text-3xl">{t as string}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">{d as string}</p>
            </div>
          ); })}
        </Container>
      </section>

      <section className="relative overflow-hidden bg-midnight py-24 text-white">
        <div className="absolute inset-0 bg-grid-dark" aria-hidden />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-2">
            <SectionHeading dark center={false} eyebrow="Brand philosophy" title="Clarity is a feature." text="We obsess over the details most people never notice — the speed of a click, the rhythm of typography, the calm of a well-spaced layout. Because those details add up to how work feels." />
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div key={s.label} className="reveal rounded-3xl border border-white/10 bg-white/[.04] p-6">
                  <p className="font-display text-4xl font-bold"><Counter value={s.value} suffix={s.suffix} decimals={s.decimals} /></p>
                  <p className="mt-2 text-sm text-white/55">{s.label}</p>
                </div>
              ))}
              <p className="col-span-2 text-xs text-white/40">Editable sample statistics.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-page py-24">
        <Container>
          <SectionHeading eyebrow="Our journey" title="From sketch to platform" text="A fictional product development timeline." />
          <ol className="relative mx-auto mt-16 max-w-3xl before:absolute before:left-5 before:top-0 before:h-full before:w-px before:bg-gradient-to-b before:from-indigo before:via-violet before:to-mint md:before:left-1/2">
            {JOURNEY.map((j, i) => (
              <li key={j.year} className={`reveal relative mb-10 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
                <span className={`absolute left-0 top-0 grid h-10 w-10 place-items-center rounded-full bg-indigo text-white shadow-glow md:left-auto ${i % 2 ? "md:-left-5" : "md:-right-5"}`}><Zap className="h-4 w-4" /></span>
                <p className="font-display text-sm font-bold text-indigo">{j.year}</p>
                <h3 className="mt-1 text-xl font-semibold text-ink">{j.title}</h3>
                <p className="mt-1 text-muted">{j.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-soft py-24">
        <Container>
          <SectionHeading eyebrow="Values" title="What we stand for" />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => { const I = valueIcons[i]; return (
              <div key={v.title} className="reveal rounded-3xl border border-line bg-surface p-7 transition hover:-translate-y-1" style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="font-display text-sm font-bold text-indigo">0{i + 1}</span>
                <I className="mt-6 h-8 w-8 text-indigo" />
                <h3 className="mt-5 text-lg font-semibold text-ink">{v.title}</h3><p className="mt-2 text-sm text-muted">{v.text}</p>
              </div>
            ); })}
          </div>
        </Container>
      </section>

      <section className="bg-page py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading center={false} eyebrow="The team" title="Meet the people behind Launchly" text="Fictional team members — replace with your own." />
            <Button to="/contact" variant="secondary" className="reveal">Work with us <ArrowRight className="h-4 w-4" /></Button>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3">{TEAM.map((m) => <TeamMemberCard key={m.name} m={m} />)}</div>
        </Container>
      </section>
      <CTASection title="Join thousands of teams building calmer workflows." />
    </>
  );
}
