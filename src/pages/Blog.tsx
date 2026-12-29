import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Clock, Calendar, Share2, Bookmark, ListTree, Mail, Link2 } from "lucide-react";
import { useSEO } from "../hooks";
import { Avatar, Button, EmptyState, FilterChips, Img, SearchBar } from "../components/ui";
import { Container, CTASection, PageHero, ArticleCard } from "../components/marketing";
import { ARTICLES, BLOG_CATEGORIES } from "../data/blog";
import { formatDate } from "../utils/storage";
import { useToast } from "../context/ToastContext";

export default function Blog() {
  useSEO("Resources & Blog", "Guides on workflow management, productivity, collaboration, startup growth, automation and analytics.");
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const featured = ARTICLES.find((a) => a.featured)!;
  const list = useMemo(() => ARTICLES.filter((a) => (cat === "All" || a.category === cat) && (a.title + a.excerpt + a.category).toLowerCase().includes(q.toLowerCase())), [cat, q]);
  const showFeatured = cat === "All" && !q;
  return (
    <>
      <PageHero eyebrow="Resources" title={<>Ideas for <span className="text-gradient">better work.</span></>} text="Practical guides and editorial on workflows, productivity and growing modern teams. (Sample articles by demo authors.)" />
      <section className="bg-page pb-24">
        <Container>
          {showFeatured && <div className="mb-14"><ArticleCard a={featured} horizontal /></div>}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <FilterChips options={BLOG_CATEGORIES} value={cat} onChange={setCat} />
            <SearchBar value={q} onChange={setQ} placeholder="Search articles…" className="w-full lg:w-80" label="Search articles" />
          </div>
          {list.length === 0 ? <EmptyState title="No articles found" text="Try another keyword or category." action={<Button size="sm" variant="secondary" onClick={() => { setQ(""); setCat("All"); }}>Clear</Button>} /> : (
            <div key={cat + q} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.filter((a) => !showFeatured || a.slug !== featured.slug).map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          )}
        </Container>
      </section>
      <CTASection title="Put these ideas into practice." />
    </>
  );
}

export function ArticleDetail() {
  const { slug } = useParams();
  const { toast } = useToast();
  const idx = ARTICLES.findIndex((a) => a.slug === slug);
  const a = ARTICLES[idx];
  useSEO(a ? a.title : "Article not found", a?.excerpt);
  if (!a) return <Container className="py-44"><EmptyState title="Article not found" action={<Button to="/blog" size="sm">Back to blog</Button>} /></Container>;
  const prev = ARTICLES[(idx - 1 + ARTICLES.length) % ARTICLES.length];
  const next = ARTICLES[(idx + 1) % ARTICLES.length];
  const related = ARTICLES.filter((x) => x.slug !== a.slug).sort((x, y) => (y.category === a.category ? 1 : 0) - (x.category === a.category ? 1 : 0)).slice(0, 3);
  return (
    <>
      <article>
        <header className="relative overflow-hidden bg-gradient-to-b from-tint to-page pb-12 pt-36 sm:pt-44">
          <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden />
          <Container className="relative max-w-4xl text-center">
            <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" />All articles</Link>
            <p className="mt-6"><span className="rounded-full bg-indigo px-3 py-1 text-xs font-semibold text-white">{a.category}</span></p>
            <h1 className="mt-5 text-3xl font-bold leading-tight text-ink sm:text-5xl">{a.title}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">{a.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-muted">
              <span className="flex items-center gap-2"><Avatar src={a.avatar} name={a.author} size={36} ring={false} /><span className="text-left"><span className="block font-semibold text-ink">{a.author}</span><span className="text-xs">{a.authorRole}</span></span></span>
              <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{formatDate(a.date)}</span>
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{a.readTime} min read</span>
            </div>
          </Container>
        </header>
        <Container className="max-w-5xl"><div className="aspect-[16/8] overflow-hidden rounded-[32px]"><Img src={a.image} alt={a.title} className="h-full w-full" eager /></div></Container>
        <Container className="relative grid max-w-6xl gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_260px]"><div className="relative mx-auto w-full max-w-3xl">
          <div className="hidden">
            <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast("Link copied", "Article URL copied to clipboard.", "info"); }} aria-label="Copy link" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-indigo"><Share2 className="h-4 w-4" /></button>
            <button onClick={() => toast("Saved for later (demo)", undefined, "info")} aria-label="Bookmark" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-indigo"><Bookmark className="h-4 w-4" /></button>
          </div>
          <div className="space-y-6 text-[17px] leading-[1.8] text-ink/85">
            {a.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} id={toId(b.text!)} className="scroll-mt-28 pt-4 text-2xl font-bold text-ink sm:text-3xl">{b.text}</h2>;
              if (b.type === "quote") return <blockquote key={i} className="my-10 border-l-4 border-indigo bg-tint py-6 pl-6 pr-4 font-display text-2xl font-semibold leading-snug text-ink rounded-r-2xl">“{b.text}”</blockquote>;
              if (b.type === "list") return <ul key={i} className="space-y-2 pl-1">{b.items!.map((it) => <li key={it} className="flex gap-3"><span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo" />{it}</li>)}</ul>;
              return <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-bold first-letter:leading-none first-letter:text-indigo" : ""}>{b.text}</p>;
            })}
          </div>
          <div className="mt-12 flex items-center gap-4 rounded-3xl border border-line bg-soft p-6">
            <Avatar src={a.avatar} name={a.author} size={56} ring={false} />
            <div><p className="font-semibold text-ink">{a.author}</p><p className="text-sm text-muted">{a.authorRole} · Demo author profile for this template.</p></div>
          </div>
          <nav aria-label="Article navigation" className="mt-10 grid gap-4 sm:grid-cols-2">
            <Link to={`/blog/${prev.slug}`} className="group rounded-3xl border border-line p-5 transition hover:border-indigo/40"><p className="flex items-center gap-1 text-xs text-muted"><ArrowLeft className="h-3.5 w-3.5" />Previous</p><p className="mt-1 font-semibold text-ink group-hover:text-indigo">{prev.title}</p></Link>
            <Link to={`/blog/${next.slug}`} className="group rounded-3xl border border-line p-5 text-right transition hover:border-indigo/40"><p className="flex items-center justify-end gap-1 text-xs text-muted">Next<ArrowRight className="h-3.5 w-3.5" /></p><p className="mt-1 font-semibold text-ink group-hover:text-indigo">{next.title}</p></Link>
          </nav>
        </div>
        <ArticleAside a={a} />
        </Container>
      </article>
      <section className="bg-soft py-20">
        <Container>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">Related articles</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((r) => <ArticleCard key={r.slug} a={r} />)}</div>
        </Container>
      </section>
    </>
  );
}

const toId = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function ArticleAside({ a }: { a: (typeof ARTICLES)[number] }) {
  const { toast } = useToast();
  const heads = a.body.filter((b) => b.type === "h2").map((b) => b.text!);
  const [active, setActive] = useState(heads[0]);
  const [email, setEmail] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(heads.find((h) => toId(h) === e.target.id) ?? heads[0])), { rootMargin: "-20% 0px -70% 0px" });
    heads.forEach((h) => { const el = document.getElementById(toId(h)); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [a.slug]); // eslint-disable-line
  const sub = (e: FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(email)) { toast("Please enter a valid email", undefined, "error"); return; } setEmail(""); toast("Subscribed (demo)", "No email was sent — frontend demonstration.", "success"); };
  return (
    <aside className="hidden lg:block">
      <div className="sticky top-28 space-y-5">
        <nav aria-label="Table of contents" className="rounded-3xl border border-line bg-surface p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted"><ListTree className="h-4 w-4" />On this page</p>
          <ol className="mt-4 space-y-1 border-l border-line">
            {heads.map((h) => (
              <li key={h}><button onClick={() => document.getElementById(toId(h))?.scrollIntoView({ behavior: "smooth" })} className={`-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition ${active === h ? "border-indigo font-semibold text-indigo" : "border-transparent text-muted hover:text-ink"}`}>{h}</button></li>
            ))}
          </ol>
        </nav>
        <div className="rounded-3xl border border-line bg-surface p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Share</p>
          <div className="mt-3 flex gap-2">
            <button onClick={() => { navigator.clipboard?.writeText(window.location.href); toast("Link copied", undefined, "info"); }} aria-label="Copy link" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-indigo hover:text-indigo"><Link2 className="h-4 w-4" /></button>
            <button onClick={() => toast("Share (demo)", "Connect your own share targets.", "info")} aria-label="Share" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-indigo hover:text-indigo"><Share2 className="h-4 w-4" /></button>
            <button onClick={() => toast("Saved for later (demo)", undefined, "info")} aria-label="Bookmark" className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:border-indigo hover:text-indigo"><Bookmark className="h-4 w-4" /></button>
          </div>
        </div>
        <form onSubmit={sub} noValidate className="relative overflow-hidden rounded-3xl bg-midnight p-5 text-white">
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo/50 blur-3xl" aria-hidden />
          <Mail className="relative h-5 w-5 text-violet" />
          <p className="relative mt-3 font-display text-lg font-semibold leading-snug">Get one great idea every week</p>
          <p className="relative mt-1 text-xs text-white/50">Join 12,000+ readers (sample).</p>
          <label htmlFor="aside-email" className="sr-only">Email</label>
          <input id="aside-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="relative mt-4 h-10 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-violet" />
          <button className="relative mt-2 h-10 w-full rounded-xl bg-indigo text-sm font-semibold hover:bg-indigo-600">Subscribe</button>
        </form>
      </div>
    </aside>
  );
}
