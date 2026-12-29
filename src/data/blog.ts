// Sample editorial content. Authors are fictional demo personas.
import { IMG, PORTRAITS } from "./images";

export type Article = {
  slug: string; title: string; excerpt: string; category: string; author: string; authorRole: string; avatar: string;
  date: string; readTime: number; image: string; featured?: boolean; body: { type: "p" | "h2" | "quote" | "list"; text?: string; items?: string[] }[];
};

const body = (topic: string, quote: string): Article["body"] => [
  { type: "p", text: `Every high-performing team eventually hits the same wall: the work grows faster than the systems that support it. ${topic} is where that pressure shows up first — and where small changes produce outsized results.` },
  { type: "p", text: "In this article we break down practical, battle-tested approaches that teams of every size can apply this week. No massive re-orgs, no six-month implementation projects — just thoughtful habits supported by the right tools." },
  { type: "h2", text: "Start with visibility" },
  { type: "p", text: "You can't improve what you can't see. Before optimizing anything, make sure the current state of work is visible to everyone involved. A shared board, a clear owner on every item and an honest status go a long way." },
  { type: "quote", text: quote },
  { type: "h2", text: "Design the system, not the heroics" },
  { type: "p", text: "Teams that rely on individual heroics burn out. Instead, codify what good looks like: templates for recurring work, automations for handoffs and lightweight rituals for reflection." },
  { type: "list", items: ["Define a single source of truth for priorities", "Automate the handoffs that are repeated weekly", "Review outcomes, not just output", "Make it easy to ask for help early"] },
  { type: "h2", text: "Measure what matters" },
  { type: "p", text: "Pick two or three metrics that genuinely reflect progress — cycle time, completion rate, customer impact — and review them together. Dashboards should start conversations, not replace them." },
  { type: "p", text: "Finally, remember that tools amplify culture. The best workflow in the world won't fix unclear goals, but a clear goal paired with a calm, well-designed system is a genuine competitive advantage." },
];

export const ARTICLES: Article[] = [
  { slug: "workflow-management-playbook", title: "The Modern Workflow Management Playbook", excerpt: "A practical guide to designing workflows that scale with your team instead of slowing it down.", category: "Workflow", author: "Mei Tanaka", authorRole: "Head of Design (demo)", avatar: PORTRAITS[0], date: "2025-05-12", readTime: 8, image: IMG.whiteboard, featured: true, body: body("Workflow management", "The goal isn't more process. It's less friction between the people doing the work.") },
  { slug: "productivity-without-burnout", title: "Business Productivity Without Burnout", excerpt: "Why sustainable pace beats sprint culture — and how to build it into your operating rhythm.", category: "Productivity", author: "Hannah Weiss", authorRole: "Customer Success (demo)", avatar: PORTRAITS[4], date: "2025-04-28", readTime: 6, image: IMG.mugLaptop, body: body("Productivity", "Sustainable teams don't work less — they waste less.") },
  { slug: "async-collaboration-guide", title: "A Field Guide to Async Team Collaboration", excerpt: "How distributed teams replace status meetings with thoughtful written updates.", category: "Collaboration", author: "Oliver Grant", authorRole: "Head of Growth (demo)", avatar: PORTRAITS[1], date: "2025-04-15", readTime: 7, image: IMG.coworkersTable, body: body("Team collaboration", "Async isn't about fewer conversations. It's about better ones.") },
  { slug: "startup-growth-systems", title: "Growth Systems for Early-Stage Startups", excerpt: "The operating cadence that helps startups go from scrappy to scalable.", category: "Startups", author: "Elena Marsh", authorRole: "CEO (demo)", avatar: PORTRAITS[2], date: "2025-03-30", readTime: 9, image: IMG.devTeam, body: body("Startup growth", "Speed is a habit, and habits are built on systems.") },
  { slug: "project-planning-that-works", title: "Project Planning That Actually Survives Reality", excerpt: "Plans change. Here's how to build ones that bend instead of break.", category: "Planning", author: "Rafael Costa", authorRole: "VP Engineering (demo)", avatar: PORTRAITS[5], date: "2025-03-18", readTime: 5, image: IMG.deskBooks, body: body("Project planning", "A good plan is a hypothesis you update every week.") },
  { slug: "automation-first-teams", title: "Becoming an Automation-First Team", excerpt: "Identify, prioritize and automate the repetitive work that drains your week.", category: "Automation", author: "Jonah Abebe", authorRole: "CTO (demo)", avatar: PORTRAITS[3], date: "2025-02-26", readTime: 6, image: IMG.techFlatlay, body: body("Automation", "If you've done it three times, it's time to automate it.") },
  { slug: "business-analytics-basics", title: "Business Analytics for Non-Analysts", excerpt: "Turn dashboards into decisions with a few simple frameworks.", category: "Analytics", author: "Oliver Grant", authorRole: "Head of Growth (demo)", avatar: PORTRAITS[1], date: "2025-02-10", readTime: 7, image: IMG.chartsTable, body: body("Business analytics", "Data doesn't make decisions. People with clear questions do.") },
  { slug: "digital-transformation-roadmap", title: "A Human Roadmap to Digital Transformation", excerpt: "Technology is the easy part. Here's how to bring people along.", category: "Transformation", author: "Elena Marsh", authorRole: "CEO (demo)", avatar: PORTRAITS[2], date: "2025-01-22", readTime: 10, image: IMG.openOffice, body: body("Digital transformation", "Transformation happens one workflow, one team, one win at a time.") },
];

export const BLOG_CATEGORIES = ["All", ...Array.from(new Set(ARTICLES.map((a) => a.category)))];
