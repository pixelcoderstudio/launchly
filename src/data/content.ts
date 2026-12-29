// All content below is SAMPLE / FICTIONAL demo content. Edit freely.
import {
  FolderKanban, Workflow, Users, BarChart3, ListChecks, BellRing, FolderOpen, FileBarChart,
  Rocket, Store, Megaphone, Palette, User, TrendingUp, Cpu, GraduationCap, Briefcase, Brush, ShoppingBag, Scale,
  type LucideIcon,
} from "lucide-react";
import { IMG, PORTRAITS } from "./images";

export type Feature = {
  slug: string; title: string; short: string; icon: LucideIcon; description: string;
  benefits: string[]; useCases: { title: string; text: string }[]; related: string[]; preview: "board" | "flow" | "chat" | "chart" | "tasks" | "notify" | "files" | "report";
};

export const FEATURES: Feature[] = [
  {
    slug: "project-management", title: "Project Management", short: "Plan, track and ship projects with boards, timelines and milestones.", icon: FolderKanban, preview: "board",
    description: "Organize every initiative in a single, flexible workspace. Switch between kanban boards, list views and timelines, set milestones and owners, and watch progress roll up automatically across your portfolio.",
    benefits: ["Kanban, list and timeline views", "Milestones with automatic roll-ups", "Portfolio-wide progress tracking", "Reusable project templates"],
    useCases: [{ title: "Product launches", text: "Coordinate design, engineering and marketing on a shared launch board." }, { title: "Client delivery", text: "Give each client project a clear scope, owner and deadline." }],
    related: ["task-management", "performance-reports", "team-collaboration"],
  },
  {
    slug: "workflow-automation", title: "Workflow Automation", short: "Automate repetitive steps with simple, visual if-this-then-that rules.", icon: Workflow, preview: "flow",
    description: "Build automations without code. Trigger actions when a task moves, a date approaches or a form is submitted — and let Launchly handle assignments, reminders and status changes for you.",
    benefits: ["Visual no-code rule builder", "50+ sample triggers & actions", "Conditional branching", "Run history & audit trail"],
    useCases: [{ title: "Approval flows", text: "Route deliverables to the right reviewer automatically." }, { title: "Onboarding", text: "Spin up a checklist the moment a new hire is added." }],
    related: ["smart-notifications", "task-management", "project-management"],
  },
  {
    slug: "team-collaboration", title: "Team Collaboration", short: "Comments, mentions and shared docs keep everyone in sync.", icon: Users, preview: "chat",
    description: "Keep conversations next to the work. Threaded comments, @mentions, reactions and shared docs make it easy for distributed teams to align without endless meetings.",
    benefits: ["Threaded comments & mentions", "Shared docs and whiteboards", "Guest access for clients", "Presence & live cursors"],
    useCases: [{ title: "Remote teams", text: "Replace status meetings with async updates." }, { title: "Agency–client work", text: "Invite clients as guests to review and approve." }],
    related: ["file-organization", "smart-notifications", "project-management"],
  },
  {
    slug: "analytics-dashboard", title: "Analytics Dashboard", short: "Real-time insights into velocity, workload and outcomes.", icon: BarChart3, preview: "chart",
    description: "Understand performance at a glance. Customizable widgets visualize throughput, cycle time, workload and goals so leaders can make decisions with confidence.",
    benefits: ["Drag-and-drop widgets", "Velocity & cycle-time charts", "Workload heatmaps", "Goal and OKR tracking"],
    useCases: [{ title: "Leadership reviews", text: "Bring one live dashboard to every weekly sync." }, { title: "Capacity planning", text: "Spot overloaded teammates before burnout." }],
    related: ["performance-reports", "project-management", "task-management"],
  },
  {
    slug: "task-management", title: "Task Management", short: "Prioritize, assign and complete work with clarity.", icon: ListChecks, preview: "tasks",
    description: "Break big goals into actionable tasks. Set priorities, due dates, subtasks and dependencies, then filter your views so everyone knows exactly what to do next.",
    benefits: ["Priorities, due dates & subtasks", "Dependencies & blockers", "Saved filters and views", "My Work personal inbox"],
    useCases: [{ title: "Sprint planning", text: "Groom, estimate and assign in minutes." }, { title: "Personal focus", text: "See only what's due for you today." }],
    related: ["project-management", "workflow-automation", "smart-notifications"],
  },
  {
    slug: "smart-notifications", title: "Smart Notifications", short: "Only the updates that matter, delivered where you work.", icon: BellRing, preview: "notify",
    description: "Cut the noise. Smart notifications learn what's important, bundle low-priority updates into digests and surface blockers instantly.",
    benefits: ["Priority-aware inbox", "Daily & weekly digests", "Quiet hours", "Granular per-project controls"],
    useCases: [{ title: "Deadline alerts", text: "Get nudged 24h before anything slips." }, { title: "Manager digests", text: "One summary email instead of fifty pings." }],
    related: ["workflow-automation", "team-collaboration", "task-management"],
  },
  {
    slug: "file-organization", title: "File Organization", short: "Every brief, asset and doc — attached to the right work.", icon: FolderOpen, preview: "files",
    description: "Stop hunting through folders. Attach files to projects and tasks, keep versions, preview assets inline and find anything with instant search.",
    benefits: ["Inline previews", "Version history", "Tagging & smart folders", "Instant full-text search"],
    useCases: [{ title: "Creative assets", text: "Keep every revision of a design next to its feedback." }, { title: "Contracts & briefs", text: "Store client documents by project." }],
    related: ["team-collaboration", "project-management", "performance-reports"],
  },
  {
    slug: "performance-reports", title: "Performance Reports", short: "Shareable reports that turn activity into insight.", icon: FileBarChart, preview: "report",
    description: "Generate polished reports in one click. Schedule recurring exports, share read-only links with stakeholders and compare performance across teams and periods.",
    benefits: ["One-click report builder", "Scheduled exports", "Stakeholder share links", "Period-over-period comparisons"],
    useCases: [{ title: "Client reporting", text: "Send a branded monthly report automatically." }, { title: "Board updates", text: "Summarize quarterly delivery in minutes." }],
    related: ["analytics-dashboard", "project-management", "file-organization"],
  },
];

export type Solution = { slug: string; title: string; icon: LucideIcon; image: string; tagline: string; description: string; challenges: string[]; helps: string[]; features: string[] };
export const SOLUTIONS: Solution[] = [
  { slug: "startups", title: "Startups", icon: Rocket, image: IMG.devTeam, tagline: "Move fast without breaking your process.", description: "Early teams wear many hats. Launchly gives founders and first hires a lightweight system that scales from first sprint to Series B.", challenges: ["Priorities change weekly", "No dedicated ops person", "Tools sprawl across Notion, sheets and chat"], helps: ["Ready-made sprint and roadmap templates", "One workspace for product, GTM and hiring", "Automations replace manual check-ins"], features: ["project-management", "task-management", "workflow-automation"] },
  { slug: "small-businesses", title: "Small Businesses", icon: Store, image: IMG.smallBiz, tagline: "Big-company clarity for small teams.", description: "Keep operations, customers and staff organized without enterprise complexity or price tags.", challenges: ["Work lives in inboxes", "Hard to delegate reliably", "Limited time for admin"], helps: ["Simple checklists and recurring tasks", "Clear ownership on every job", "Mobile-friendly updates on the go"], features: ["task-management", "smart-notifications", "file-organization"] },
  { slug: "marketing-teams", title: "Marketing Teams", icon: Megaphone, image: IMG.strategy, tagline: "Plan, launch and measure every campaign.", description: "From editorial calendars to multi-channel launches, keep creative, content and performance aligned.", challenges: ["Campaigns span many channels", "Approval bottlenecks", "Reporting takes days"], helps: ["Campaign calendar & briefs", "Automated review routing", "Live performance dashboards"], features: ["workflow-automation", "analytics-dashboard", "performance-reports"] },
  { slug: "creative-agencies", title: "Creative Agencies", icon: Palette, image: IMG.colorGuides, tagline: "Deliver brilliant work — on time and on budget.", description: "Manage multiple clients, juggle revisions and keep teams utilized without spreadsheets.", challenges: ["Scope creep and endless revisions", "Utilization is a guessing game", "Clients want visibility"], helps: ["Client guest portals", "Workload & capacity views", "Versioned asset reviews"], features: ["team-collaboration", "file-organization", "analytics-dashboard"] },
  { slug: "freelancers", title: "Freelancers", icon: User, image: IMG.cafeLaptop, tagline: "Your entire business in one calm place.", description: "Track clients, deliverables and deadlines so you can focus on doing great work.", challenges: ["Juggling many clients", "Forgetting follow-ups", "Unprofessional status updates"], helps: ["Personal project dashboard", "Automatic deadline reminders", "Shareable progress reports"], features: ["project-management", "smart-notifications", "performance-reports"] },
  { slug: "growing-companies", title: "Growing Companies", icon: TrendingUp, image: IMG.openOffice, tagline: "Scale teams without scaling chaos.", description: "As headcount grows, keep departments connected with shared goals, standards and insight.", challenges: ["Silos between departments", "Inconsistent processes", "Leaders lack visibility"], helps: ["Portfolio views across teams", "Standardized workflow templates", "Executive-level reporting"], features: ["analytics-dashboard", "workflow-automation", "team-collaboration"] },
];

export type Industry = { slug: string; title: string; icon: LucideIcon; image: string; description: string; useCases: string[]; solution: string; group: "Digital" | "Services" | "Commerce" };
export const INDUSTRIES: Industry[] = [
  { slug: "technology", title: "Technology", icon: Cpu, image: IMG.twoLaptops, group: "Digital", description: "Ship software faster with sprint planning, roadmaps and release tracking.", useCases: ["Sprint boards", "Bug triage automations", "Release dashboards"], solution: "startups" },
  { slug: "marketing", title: "Marketing", icon: Megaphone, image: IMG.brainstorm, group: "Digital", description: "Orchestrate campaigns, content calendars and performance reporting.", useCases: ["Editorial calendars", "Campaign briefs", "Channel analytics"], solution: "marketing-teams" },
  { slug: "education", title: "Education", icon: GraduationCap, image: IMG.teacher, group: "Services", description: "Coordinate curricula, faculty projects and administrative workflows.", useCases: ["Course planning", "Faculty task lists", "Enrollment workflows"], solution: "small-businesses" },
  { slug: "consulting", title: "Consulting", icon: Briefcase, image: IMG.meeting, group: "Services", description: "Run engagements with clear scopes, deliverables and client reporting.", useCases: ["Engagement templates", "Client portals", "Utilization reports"], solution: "growing-companies" },
  { slug: "creative-services", title: "Creative Services", icon: Brush, image: IMG.editing, group: "Digital", description: "Manage briefs, revisions and asset approvals across clients.", useCases: ["Creative briefs", "Proofing rounds", "Asset libraries"], solution: "creative-agencies" },
  { slug: "e-commerce", title: "E-commerce", icon: ShoppingBag, image: IMG.packing, group: "Commerce", description: "Align merchandising, fulfillment and promotions in one workspace.", useCases: ["Product launches", "Promo calendars", "Fulfillment checklists"], solution: "small-businesses" },
  { slug: "professional-services", title: "Professional Services", icon: Scale, image: IMG.chalkboard, group: "Services", description: "Standardize client work for legal, accounting and advisory teams.", useCases: ["Matter tracking", "Document workflows", "Deadline compliance"], solution: "freelancers" },
];

export const TESTIMONIALS = [
  { name: "Amara Okafor", role: "COO, Northwind Labs (sample)", quote: "Launchly replaced four tools for us. Our weekly planning dropped from two hours to twenty minutes.", avatar: PORTRAITS[0], rating: 5 },
  { name: "Daniel Reyes", role: "Head of Product, Brightloop (sample)", quote: "The automation builder is the first one our non-technical team actually enjoys using.", avatar: PORTRAITS[1], rating: 5 },
  { name: "Sofia Lindqvist", role: "Founder, Studio Fjord (sample)", quote: "Clients love the guest portal. Approvals that took days now happen the same afternoon.", avatar: PORTRAITS[2], rating: 5 },
  { name: "Marcus Chen", role: "Engineering Lead, Quanta (sample)", quote: "Dashboards give leadership the visibility they wanted without me building reports every Friday.", avatar: PORTRAITS[3], rating: 4 },
  { name: "Priya Natarajan", role: "Marketing Director, Lumen & Co (sample)", quote: "Our campaign calendar finally lives in one place, connected to the actual work.", avatar: PORTRAITS[4], rating: 5 },
  { name: "Leo Hartmann", role: "Freelance Consultant (sample)", quote: "Calm, fast and beautifully designed. It feels like it was built by people who care about craft.", avatar: PORTRAITS[5], rating: 5 },
];

export const DEMO_BRANDS = ["Northwind", "Brightloop", "Quanta", "Studio Fjord", "Lumen & Co", "Orbitly", "Vertex Nine", "Helio"];

export type Plan = { id: "starter" | "growth" | "scale"; name: string; monthly: number; tagline: string; features: string[]; cta: string; popular?: boolean };
// Editable demonstration prices (USD per user / month)
export const PLANS: Plan[] = [
  { id: "starter", name: "Starter", monthly: 12, tagline: "For individuals and small teams getting organized.", cta: "Start with Starter", features: ["Basic project management", "Up to 5 demo projects", "Basic task tracking", "Essential dashboard", "Community resources"] },
  { id: "growth", name: "Growth", monthly: 29, tagline: "For teams that collaborate and automate daily.", cta: "Choose Growth", popular: true, features: ["Expanded project management", "Unlimited demo projects", "Team collaboration", "Workflow demonstrations", "Advanced dashboard previews"] },
  { id: "scale", name: "Scale", monthly: 59, tagline: "For growing companies that need full visibility.", cta: "Choose Scale", features: ["All demo feature access", "Advanced reporting", "Larger sample workspace", "Priority support demo content", "Custom roles (preview)"] },
];
export const ANNUAL_DISCOUNT = 0.2;

export const COMPARISON: { group: string; rows: { label: string; values: (boolean | string)[] }[] }[] = [
  { group: "Projects & Tasks", rows: [
    { label: "Demo projects", values: ["5", "Unlimited", "Unlimited"] },
    { label: "Task tracking", values: ["Basic", "Advanced", "Advanced"] },
    { label: "Timeline view", values: [false, true, true] },
    { label: "Dependencies", values: [false, true, true] },
  ]},
  { group: "Collaboration", rows: [
    { label: "Comments & mentions", values: [true, true, true] },
    { label: "Guest access", values: [false, true, true] },
    { label: "Shared docs", values: [false, true, true] },
  ]},
  { group: "Automation & Insights", rows: [
    { label: "Workflow automations", values: [false, "100 / mo", "Unlimited"] },
    { label: "Analytics dashboard", values: ["Essential", "Advanced", "Advanced"] },
    { label: "Performance reports", values: [false, false, true] },
    { label: "Scheduled exports", values: [false, false, true] },
  ]},
  { group: "Support (demo content)", rows: [
    { label: "Help center", values: [true, true, true] },
    { label: "Priority support content", values: [false, false, true] },
  ]},
];

export type FAQ = { q: string; a: string; category: string };
export const FAQ_CATEGORIES = ["Getting Started", "Projects", "Tasks", "Team Management", "Pricing", "Account Demo", "Integrations", "Privacy"];
export const FAQS: FAQ[] = [
  { category: "Getting Started", q: "What is Launchly?", a: "Launchly is a fictional SaaS product presented in this website template. It showcases how a workspace for projects, tasks, automations and analytics could be marketed and demonstrated." },
  { category: "Getting Started", q: "How do I try the product demo?", a: "Open the Demo page or click Start Free. The dashboard runs entirely in your browser using sample data, so you can create projects and tasks instantly." },
  { category: "Getting Started", q: "Do I need to install anything?", a: "No. Everything in this template runs in the browser. There is no backend or account creation required." },
  { category: "Projects", q: "How do I create a project in the demo?", a: "In the Demo dashboard go to Projects and click New Project. Fill out the form and your project is saved to LocalStorage." },
  { category: "Projects", q: "Can I change a project's status?", a: "Yes. Use the status menu on any project card or open the project details to update status and progress." },
  { category: "Tasks", q: "Can I assign tasks to team members?", a: "Yes — tasks can be assigned to one of six sample team members, given a priority and due date, and marked complete." },
  { category: "Tasks", q: "Are my tasks saved?", a: "Tasks are stored in your browser's LocalStorage. Clearing site data or using Reset Demo Data restores the original samples." },
  { category: "Team Management", q: "Can I invite real teammates?", a: "No. Team members in this template are fictional sample profiles used to demonstrate collaboration features." },
  { category: "Team Management", q: "How are roles demonstrated?", a: "Sample members have roles like Designer or Engineer to illustrate how a real product might display permissions." },
  { category: "Pricing", q: "Are the prices real?", a: "No. Prices are editable demonstration values. Selecting a plan only updates the demo user's selected plan locally — no payment occurs." },
  { category: "Pricing", q: "Is there an annual discount?", a: "The pricing toggle demonstrates a 20% annual discount. You can change this value in src/data/content.ts." },
  { category: "Account Demo", q: "Is sign-in real?", a: "No. Sign in and sign up are frontend demonstrations. A simulated session is stored locally and passwords are never saved." },
  { category: "Account Demo", q: "How do I reset everything?", a: "Go to Settings → Reset demo data. This restores sample projects, tasks, integrations and preferences." },
  { category: "Integrations", q: "Do integrations connect to real services?", a: "No. Integration cards are simulations. Connecting only toggles a local state flag; no third-party accounts are accessed." },
  { category: "Privacy", q: "What data is stored?", a: "Only non-sensitive preferences and sample data (theme, display name, selected plan, demo projects) are stored in LocalStorage on your device." },
  { category: "Privacy", q: "Is any data sent to a server?", a: "No. This template has no backend. Forms display a frontend confirmation only." },
];

export const TEAM = [
  { name: "Elena Marsh", role: "Co-founder & CEO", bio: "Former product lead obsessed with calm software.", avatar: PORTRAITS[2] },
  { name: "Jonah Abebe", role: "Co-founder & CTO", bio: "Built distributed systems for a decade.", avatar: PORTRAITS[3] },
  { name: "Mei Tanaka", role: "Head of Design", bio: "Believes every pixel should earn its place.", avatar: PORTRAITS[0] },
  { name: "Rafael Costa", role: "VP Engineering", bio: "Ships fast, sleeps well, writes tests.", avatar: PORTRAITS[5] },
  { name: "Hannah Weiss", role: "Head of Customer Success", bio: "Turns users into advocates.", avatar: PORTRAITS[4] },
  { name: "Oliver Grant", role: "Head of Growth", bio: "Data-driven storyteller and experimenter.", avatar: PORTRAITS[1] },
];

// Editable sample statistics
export const STATS = [
  { value: 12000, suffix: "+", label: "Sample teams onboarded" },
  { value: 98, suffix: "%", label: "Demo satisfaction score" },
  { value: 3.4, suffix: "M", label: "Tasks completed (sample)", decimals: 1 },
  { value: 42, suffix: "", label: "Countries (sample)" },
];

export const TRUST = { rating: "4.9/5", reviews: "2,400+ sample reviews", teams: "12,000+ teams (sample data)" };

export const VALUES = [
  { title: "Clarity over complexity", text: "We remove features before we add them. Every screen should feel obvious." },
  { title: "Craft in the details", text: "Micro-interactions, typography and speed are part of the product." },
  { title: "Teams first", text: "We build for how real teams work — messy, async and human." },
  { title: "Earn trust daily", text: "Transparent pricing, honest roadmaps and respect for your data." },
];

export const JOURNEY = [
  { year: "2021", title: "The spark", text: "Two founders frustrated by tool sprawl sketch the first Launchly concept." },
  { year: "2022", title: "Private beta", text: "40 sample teams help shape boards, tasks and the first dashboards." },
  { year: "2023", title: "Automations", text: "The visual workflow builder launches and becomes a fan favorite." },
  { year: "2024", title: "Analytics", text: "Real-time dashboards and reports give leaders true visibility." },
  { year: "2025", title: "Going global", text: "Launchly expands to teams across 42 countries (sample milestone)." },
];
