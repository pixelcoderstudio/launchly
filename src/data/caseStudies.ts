// FICTIONAL sample case studies. Results are illustrative only, not verified outcomes.
import { IMG, PORTRAITS } from "./images";

export type CaseStudy = {
  slug: string; company: string; industry: string; logoColor: string; image: string; summary: string;
  challenge: string; solution: string; overview: string; features: string[]; results: { value: string; label: string }[];
  quote: string; person: string; role: string; avatar: string; teamSize: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  { slug: "northwind-labs", company: "Northwind Labs", industry: "Technology", logoColor: "#685BFF", image: IMG.devTeam, teamSize: "120 people", summary: "How a fast-growing software company unified product and engineering planning.",
    challenge: "Northwind's product, design and engineering teams planned in separate tools. Roadmaps went stale within days and leadership lacked a reliable view of delivery.",
    solution: "The team consolidated planning into Launchly, used sprint templates for every squad and connected automations to move work between design and engineering.",
    overview: "Over a sample six-month rollout, eight squads migrated to shared boards, standardized their rituals and adopted a single portfolio dashboard for leadership reviews.",
    features: ["Project Management", "Workflow Automation", "Analytics Dashboard"], results: [{ value: "38%", label: "Faster sprint planning" }, { value: "2.1×", label: "Roadmap accuracy" }, { value: "6 hrs", label: "Saved per lead / week" }],
    quote: "For the first time, everyone is looking at the same plan — and it's actually up to date.", person: "Amara Okafor", role: "COO (sample persona)", avatar: PORTRAITS[0] },
  { slug: "studio-fjord", company: "Studio Fjord", industry: "Creative Agency", logoColor: "#4ED6A0", image: IMG.colorGuides, teamSize: "35 people", summary: "A boutique design studio that cut approval cycles with client guest portals.",
    challenge: "Feedback arrived through email, chat and calls. Revisions got lost and projects regularly overran their timelines.",
    solution: "Studio Fjord invited clients as guests, attached versioned assets to tasks and automated review reminders.",
    overview: "Every client engagement now has a dedicated project with milestones, a review lane and a shared report that updates automatically.",
    features: ["Team Collaboration", "File Organization", "Smart Notifications"], results: [{ value: "52%", label: "Shorter approval cycles" }, { value: "90%", label: "On-time delivery" }, { value: "4.8/5", label: "Client feedback score" }],
    quote: "Clients finally know where things stand without us sending a single status email.", person: "Sofia Lindqvist", role: "Founder (sample persona)", avatar: PORTRAITS[2] },
  { slug: "lumen-and-co", company: "Lumen & Co", industry: "Marketing", logoColor: "#FF8A5B", image: IMG.strategy, teamSize: "60 people", summary: "A marketing team that turned campaign chaos into a predictable launch machine.",
    challenge: "Multi-channel campaigns involved dozens of handoffs. Reporting took the team two full days every month.",
    solution: "Lumen & Co built a campaign template with automated handoffs and replaced manual reporting with scheduled performance reports.",
    overview: "Campaign managers now launch from a template, track progress on a shared calendar and send stakeholders a live report link.",
    features: ["Workflow Automation", "Performance Reports", "Task Management"], results: [{ value: "3×", label: "More campaigns per quarter" }, { value: "2 days", label: "Reporting time saved monthly" }, { value: "41%", label: "Fewer missed deadlines" }],
    quote: "We spend our time on ideas now, not spreadsheets.", person: "Priya Natarajan", role: "Marketing Director (sample persona)", avatar: PORTRAITS[4] },
  { slug: "helio-commerce", company: "Helio Commerce", industry: "E-commerce", logoColor: "#F5B83D", image: IMG.packing, teamSize: "48 people", summary: "An online retailer aligning merchandising, fulfillment and promotions.",
    challenge: "Seasonal launches required coordination across merchandising, warehouse and marketing — mostly via spreadsheets.",
    solution: "Helio created launch projects with dependency-linked tasks and dashboards showing readiness per department.",
    overview: "Each product drop now runs from a shared launch board with automated checklists for fulfillment and promotion.",
    features: ["Project Management", "Task Management", "Analytics Dashboard"], results: [{ value: "27%", label: "Faster product launches" }, { value: "0", label: "Missed launch dates (sample)" }, { value: "5", label: "Tools consolidated" }],
    quote: "Launch week used to be chaos. Now it's just a checklist.", person: "Marcus Chen", role: "Head of Ops (sample persona)", avatar: PORTRAITS[3] },
];
