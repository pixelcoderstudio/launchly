import { Fragment, useState } from "react";
import { Check, Minus, ShieldCheck, CreditCard, RefreshCcw, Sparkles } from "lucide-react";
import { useSEO } from "../hooks";
import { FAQAccordion, SectionHeading, Button } from "../components/ui";
import { Container, CTASection, PricingCard, PricingToggle, planPrice, LogoStrip } from "../components/marketing";
import { ROICalculator, EnterpriseBanner } from "../components/premium";
import { PLANS, COMPARISON, FAQS } from "../data/content";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { cn } from "../utils/cn";

export default function Pricing() {
  useSEO("Pricing", "Simple, transparent demo pricing for Launchly: Starter, Growth and Scale plans with monthly or annual billing.");
  const { plan, billing, setPlan } = useAuth();
  const [b, setB] = useState(billing);
  const { toast } = useToast();
  const select = (id: typeof plan) => { setPlan(id, b); const p = PLANS.find((x) => x.id === id)!; toast(`${p.name} plan selected`, `Demo plan updated locally ($${planPrice(p, b)}/user/mo, ${b}). No payment processed.`); };

  return (
    <>
      <section className="relative overflow-hidden bg-midnight pb-32 pt-36 text-white sm:pt-44">
        <div className="absolute inset-0 bg-grid-dark [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" aria-hidden />
        <div className="absolute left-1/2 top-0 h-96 w-[50rem] max-w-full -translate-x-1/2 rounded-full bg-indigo/40 blur-[120px]" aria-hidden />
        {/* stars */}
        {Array.from({ length: 24 }).map((_, i) => <span key={i} className="absolute h-0.5 w-0.5 rounded-full bg-white/60" style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%` }} aria-hidden />)}
        <Container className="relative text-center">
          <span className="animate-fade-up inline-flex rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs font-semibold text-violet">Pricing plans</span>
          <h1 className="animate-fade-up mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl [animation-delay:80ms]">Smart pricing that <span className="text-gradient-light">scales with your growth.</span></h1>
          <p className="animate-fade-up mx-auto mt-5 max-w-xl text-white/60 [animation-delay:160ms]">Simple, transparent demo pricing. Choose a plan to update your local demo account — no real subscription or payment is ever created.</p>
          <div className="animate-fade-up mt-9 flex justify-center [animation-delay:240ms] [&_.bg-surface]:bg-white/5 [&_.border-line]:border-white/15 [&_.text-muted]:text-white/60"><PricingToggle value={b} onChange={setB} /></div>
        </Container>
      </section>
      <section className="relative -mt-24 bg-transparent pb-20">
        <Container><div className="grid items-stretch gap-6 lg:grid-cols-3">{PLANS.map((p) => <PricingCard key={p.id} plan={p} billing={b} selected={plan === p.id} onSelect={() => select(p.id)} />)}</div>
          <div className="reveal mt-10 grid gap-4 text-sm sm:grid-cols-3">
            {[[ShieldCheck, "No real payments", "All plans are demo selections."], [CreditCard, "No card required", "Try every feature in the demo."], [RefreshCcw, "Change anytime", "Switch plans instantly in Settings."]].map(([I, t, d]) => { const Icon = I as typeof Check; return (
              <div key={t as string} className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-4"><Icon className="h-5 w-5 shrink-0 text-indigo" /><div><p className="font-semibold text-ink">{t as string}</p><p className="text-xs text-muted">{d as string}</p></div></div>
            ); })}
          </div>
        </Container>
      </section>

      <section className="bg-page pb-20">
        <Container>
          <p className="mb-6 text-center text-sm text-muted">Chosen by fast-moving teams <span className="text-xs">(fictional demo brands)</span></p>
          <LogoStrip />
          <div className="mt-16"><EnterpriseBanner /></div>
        </Container>
      </section>
      <section className="bg-page pb-24">
        <Container>
          <div className="mb-12"><SectionHeadingROI /></div>
          <div className="reveal"><ROICalculator /></div>
        </Container>
      </section>
      <section className="bg-soft py-24">
        <Container>
          <SectionHeading eyebrow="Compare plans" title="Feature comparison" text="A detailed look at what’s included in each sample plan." />
          <div className="reveal mt-12 overflow-x-auto rounded-[28px] border border-line bg-surface">
            <table className="w-full min-w-[680px] text-sm">
              <caption className="sr-only">Plan feature comparison</caption>
              <thead className="sticky top-0">
                <tr className="border-b border-line">
                  <th scope="col" className="w-2/5 p-5 text-left font-display text-base font-semibold text-ink">Features</th>
                  {PLANS.map((p) => (
                    <th key={p.id} scope="col" className={cn("p-5 text-center", p.popular && "bg-tint")}>
                      <p className="font-display text-base font-bold text-ink">{p.name} {p.popular && <Sparkles className="inline h-4 w-4 text-indigo" />}</p>
                      <p className="text-xs font-normal text-muted">${planPrice(p, b)}/user/mo</p>
                      <button onClick={() => select(p.id)} className={cn("mt-3 rounded-full px-4 py-1.5 text-xs font-semibold transition", plan === p.id ? "bg-mint/20 text-emerald-700 dark:text-mint" : "bg-indigo text-white hover:bg-indigo-600")}>{plan === p.id ? "✓ Selected" : "Select Plan"}</button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.map((g) => (<Fragment key={g.group}>
                  <tr className="bg-soft/70"><th colSpan={4} scope="colgroup" className="px-5 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted">{g.group}</th></tr>
                  {g.rows.map((r) => (
                    <tr key={r.label} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-4 text-left font-medium text-ink">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={cn("px-5 py-4 text-center", PLANS[i].popular && "bg-tint/50")}>
                          {v === true ? <span className="inline-grid h-6 w-6 place-items-center rounded-full bg-mint/15 text-emerald-600 dark:text-mint"><Check className="h-3.5 w-3.5" /><span className="sr-only">Included</span></span>
                            : v === false ? <Minus className="mx-auto h-4 w-4 text-muted/50" aria-label="Not included" /> : <span className="font-medium text-ink">{v}</span>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-center text-xs text-muted md:hidden">← Scroll horizontally to compare →</p>
        </Container>
      </section>

      <section className="bg-page py-24">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Pricing FAQ" title="Billing questions" />
          <div className="reveal mt-10"><FAQAccordion items={FAQS.filter((f) => ["Pricing", "Account Demo"].includes(f.category))} /></div>
          <div className="reveal mt-8 text-center"><Button to="/faq" variant="secondary">More answers</Button></div>
        </Container>
      </section>
      <CTASection title="Start with the plan that fits today." />
    </>
  );
}

function SectionHeadingROI() {
  return <SectionHeading eyebrow="ROI calculator" title="Will Launchly pay for itself?" text="Move the sliders to estimate the time and cost your team could recover. Illustrative numbers only." />;
}
