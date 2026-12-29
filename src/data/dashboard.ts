// Sample dashboard data for the interactive product demo.
import { PORTRAITS } from "./images";

export type Member = { id: string; name: string; role: string; avatar: string; color: string; online: boolean };
export type ProjectStatus = "Planning" | "In Progress" | "Review" | "Completed" | "On Hold";
export type Project = { id: string; name: string; description: string; status: ProjectStatus; progress: number; due: string; members: string[]; color: string; category: string };
export type Priority = "Low" | "Medium" | "High" | "Urgent";
export type TaskStatus = "To Do" | "In Progress" | "Done";
export type Task = { id: string; title: string; projectId: string; assignee: string; priority: Priority; status: TaskStatus; due: string };

export const MEMBERS: Member[] = [
  { id: "m1", name: "Ava Thompson", role: "Product Manager", avatar: PORTRAITS[0], color: "#685BFF", online: true },
  { id: "m2", name: "Noah Kim", role: "Frontend Engineer", avatar: PORTRAITS[3], color: "#4ED6A0", online: true },
  { id: "m3", name: "Isla Moreno", role: "Product Designer", avatar: PORTRAITS[2], color: "#FF8A5B", online: false },
  { id: "m4", name: "Ethan Brooks", role: "Backend Engineer", avatar: PORTRAITS[5], color: "#3A86FF", online: true },
  { id: "m5", name: "Zara Patel", role: "Marketing Lead", avatar: PORTRAITS[4], color: "#E63E8C", online: false },
  { id: "m6", name: "Liam O'Connor", role: "Data Analyst", avatar: PORTRAITS[1], color: "#F5B83D", online: true },
];

export const STATUSES: ProjectStatus[] = ["Planning", "In Progress", "Review", "Completed", "On Hold"];
export const PRIORITIES: Priority[] = ["Low", "Medium", "High", "Urgent"];
export const TASK_STATUSES: TaskStatus[] = ["To Do", "In Progress", "Done"];
export const CATEGORIES = ["Product", "Marketing", "Design", "Engineering", "Operations"];

export const PROJECTS: Project[] = [
  { id: "p1", name: "Website Redesign", description: "Refresh the marketing site with the new brand system.", status: "In Progress", progress: 68, due: "2025-07-18", members: ["m1", "m3", "m2"], color: "#685BFF", category: "Design" },
  { id: "p2", name: "Mobile App v2", description: "Ship offline mode and the new onboarding flow.", status: "In Progress", progress: 45, due: "2025-08-30", members: ["m2", "m4", "m1"], color: "#3A86FF", category: "Engineering" },
  { id: "p3", name: "Q3 Marketing Campaign", description: "Multi-channel launch campaign for the Growth plan.", status: "Planning", progress: 15, due: "2025-09-05", members: ["m5", "m3"], color: "#E63E8C", category: "Marketing" },
  { id: "p4", name: "Analytics Pipeline", description: "Consolidate product events into the warehouse.", status: "Review", progress: 88, due: "2025-07-02", members: ["m6", "m4"], color: "#F5B83D", category: "Engineering" },
  { id: "p5", name: "Customer Onboarding", description: "Automate welcome sequences and in-app guides.", status: "Completed", progress: 100, due: "2025-06-10", members: ["m1", "m5"], color: "#4ED6A0", category: "Operations" },
  { id: "p6", name: "Design System 3.0", description: "Tokens, components and documentation overhaul.", status: "In Progress", progress: 54, due: "2025-08-12", members: ["m3", "m2"], color: "#A99CFF", category: "Design" },
  { id: "p7", name: "Pricing Experiments", description: "Test annual discount framing and plan names.", status: "On Hold", progress: 30, due: "2025-09-20", members: ["m6", "m5", "m1"], color: "#FF8A5B", category: "Product" },
  { id: "p8", name: "Integrations Hub", description: "Launch the new integrations directory.", status: "Planning", progress: 8, due: "2025-10-01", members: ["m4", "m1", "m6"], color: "#2EC4B6", category: "Product" },
];

const t = (id: string, title: string, projectId: string, assignee: string, priority: Priority, status: TaskStatus, due: string): Task => ({ id, title, projectId, assignee, priority, status, due });
export const TASKS: Task[] = [
  t("t1", "Finalize homepage hero copy", "p1", "m1", "High", "In Progress", "2025-07-01"),
  t("t2", "Design pricing page mockups", "p1", "m3", "Medium", "Done", "2025-06-24"),
  t("t3", "Build responsive navigation", "p1", "m2", "High", "In Progress", "2025-07-03"),
  t("t4", "Implement offline sync", "p2", "m4", "Urgent", "In Progress", "2025-07-10"),
  t("t5", "Onboarding screens QA", "p2", "m2", "Medium", "To Do", "2025-07-15"),
  t("t6", "Write release notes", "p2", "m1", "Low", "To Do", "2025-08-20"),
  t("t7", "Campaign messaging brief", "p3", "m5", "High", "To Do", "2025-07-08"),
  t("t8", "Ad creative concepts", "p3", "m3", "Medium", "To Do", "2025-07-22"),
  t("t9", "Validate event schema", "p4", "m6", "High", "Done", "2025-06-20"),
  t("t10", "Backfill historical data", "p4", "m4", "Medium", "In Progress", "2025-06-30"),
  t("t11", "Dashboard review with leads", "p4", "m6", "Low", "To Do", "2025-07-02"),
  t("t12", "Welcome email sequence", "p5", "m5", "Medium", "Done", "2025-06-01"),
  t("t13", "In-app tooltip tour", "p5", "m1", "Low", "Done", "2025-06-05"),
  t("t14", "Audit color tokens", "p6", "m3", "Medium", "In Progress", "2025-07-12"),
  t("t15", "Button component variants", "p6", "m2", "High", "To Do", "2025-07-18"),
  t("t16", "Docs site structure", "p6", "m3", "Low", "To Do", "2025-08-01"),
  t("t17", "Analyze plan conversion", "p7", "m6", "Medium", "To Do", "2025-08-15"),
  t("t18", "Draft experiment plan", "p7", "m1", "Low", "Done", "2025-06-12"),
  t("t19", "Integration card designs", "p8", "m3", "Medium", "To Do", "2025-08-25"),
  t("t20", "Connection state API mock", "p8", "m4", "Urgent", "To Do", "2025-07-05"),
];

export const ACTIVITY = [
  { id: "a1", member: "m2", action: "completed", target: "Pricing page mockups", time: "12 min ago", type: "done" },
  { id: "a2", member: "m4", action: "commented on", target: "Implement offline sync", time: "38 min ago", type: "comment" },
  { id: "a3", member: "m6", action: "moved to Review", target: "Analytics Pipeline", time: "1 hr ago", type: "move" },
  { id: "a4", member: "m5", action: "created", target: "Q3 Marketing Campaign", time: "3 hrs ago", type: "create" },
  { id: "a5", member: "m3", action: "uploaded 4 files to", target: "Design System 3.0", time: "5 hrs ago", type: "file" },
  { id: "a6", member: "m1", action: "invited Liam to", target: "Integrations Hub", time: "Yesterday", type: "invite" },
];

export const NOTIFICATIONS = [
  { id: "n1", title: "Deadline approaching", text: "Analytics Pipeline is due in 2 days.", time: "5m", read: false, tone: "warn" },
  { id: "n2", title: "Task completed", text: "Noah completed “Pricing page mockups”.", time: "12m", read: false, tone: "success" },
  { id: "n3", title: "New comment", text: "Ethan mentioned you in Offline sync.", time: "40m", read: false, tone: "info" },
  { id: "n4", title: "Automation ran", text: "“Move to Review” rule ran on 3 tasks.", time: "2h", read: true, tone: "info" },
];

// Analytics sample datasets by date range
export const ANALYTICS: Record<string, { labels: string[]; created: number[]; completed: number[] }> = {
  "7d": { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], created: [18, 24, 20, 31, 27, 9, 6], completed: [14, 19, 22, 26, 30, 8, 5] },
  "30d": { labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"], created: [96, 120, 108, 134], completed: [88, 110, 115, 128] },
  "90d": { labels: ["Apr", "May", "Jun"], created: [380, 442, 470], completed: [350, 418, 461] },
  "12m": { labels: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], created: [210, 260, 300, 380, 442, 470, 455, 490, 520, 560, 590, 620], completed: [190, 240, 285, 350, 418, 461, 440, 470, 505, 548, 575, 610] },
};
