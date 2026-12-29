// Demo workspace data (projects, tasks, integrations, notifications) persisted to LocalStorage.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { storage, uid } from "../utils/storage";
import { PROJECTS, TASKS, NOTIFICATIONS, type Project, type Task } from "../data/dashboard";

type Notification = (typeof NOTIFICATIONS)[number];
type Ctx = {
  projects: Project[]; tasks: Task[]; connected: string[]; notifications: Notification[];
  addProject: (p: Omit<Project, "id">) => Project; updateProject: (id: string, p: Partial<Project>) => void; deleteProject: (id: string) => void;
  addTask: (t: Omit<Task, "id">) => void; updateTask: (id: string, t: Partial<Task>) => void; deleteTask: (id: string) => void; toggleTask: (id: string) => void;
  toggleIntegration: (id: string) => boolean;
  markNotification: (id: string) => void; markAllRead: () => void; dismissNotification: (id: string) => void;
  resetDemo: () => void;
};
const DemoDataContext = createContext<Ctx>(null as unknown as Ctx);

export function DemoDataProvider({ children }: { children: ReactNode }) {
  const [projects, setProjects] = useState<Project[]>(() => storage.get("projects", PROJECTS));
  const [tasks, setTasks] = useState<Task[]>(() => storage.get("tasks", TASKS));
  const [connected, setConnected] = useState<string[]>(() => storage.get("integrations", ["chatwave", "calendr"]));
  const [notifications, setNotifications] = useState<Notification[]>(() => storage.get("notifications", NOTIFICATIONS));

  useEffect(() => storage.set("projects", projects), [projects]);
  useEffect(() => storage.set("tasks", tasks), [tasks]);
  useEffect(() => storage.set("integrations", connected), [connected]);
  useEffect(() => storage.set("notifications", notifications), [notifications]);

  // Recalculate project progress from task completion when tasks change
  const syncProgress = (nextTasks: Task[], projectId: string) => {
    const pt = nextTasks.filter((t) => t.projectId === projectId);
    if (!pt.length) return;
    const pct = Math.round((pt.filter((t) => t.status === "Done").length / pt.length) * 100);
    setProjects((ps) => ps.map((p) => (p.id === projectId ? { ...p, progress: pct, status: pct === 100 ? "Completed" : p.status === "Completed" ? "In Progress" : p.status } : p)));
  };

  const value: Ctx = {
    projects, tasks, connected, notifications,
    addProject: (p) => { const np = { ...p, id: uid() }; setProjects((ps) => [np, ...ps]); return np; },
    updateProject: (id, p) => setProjects((ps) => ps.map((x) => (x.id === id ? { ...x, ...p } : x))),
    deleteProject: (id) => { setProjects((ps) => ps.filter((x) => x.id !== id)); setTasks((ts) => ts.filter((t) => t.projectId !== id)); },
    addTask: (t) => setTasks((ts) => { const next = [{ ...t, id: uid() }, ...ts]; syncProgress(next, t.projectId); return next; }),
    updateTask: (id, t) => setTasks((ts) => { const next = ts.map((x) => (x.id === id ? { ...x, ...t } : x)); const pid = next.find((x) => x.id === id)?.projectId; if (pid) syncProgress(next, pid); return next; }),
    deleteTask: (id) => setTasks((ts) => { const pid = ts.find((x) => x.id === id)?.projectId; const next = ts.filter((x) => x.id !== id); if (pid) syncProgress(next, pid); return next; }),
    toggleTask: (id) => setTasks((ts) => { const next = ts.map((x) => (x.id === id ? { ...x, status: x.status === "Done" ? "To Do" : "Done" } as Task : x)); const pid = next.find((x) => x.id === id)?.projectId; if (pid) syncProgress(next, pid); return next; }),
    toggleIntegration: (id) => { const isOn = connected.includes(id); setConnected((c) => (isOn ? c.filter((x) => x !== id) : [...c, id])); return !isOn; },
    markNotification: (id) => setNotifications((n) => n.map((x) => (x.id === id ? { ...x, read: true } : x))),
    markAllRead: () => setNotifications((n) => n.map((x) => ({ ...x, read: true }))),
    dismissNotification: (id) => setNotifications((n) => n.filter((x) => x.id !== id)),
    resetDemo: () => { setProjects(PROJECTS); setTasks(TASKS); setConnected(["chatwave", "calendr"]); setNotifications(NOTIFICATIONS); },
  };
  return <DemoDataContext.Provider value={value}>{children}</DemoDataContext.Provider>;
}
export const useDemoData = () => useContext(DemoDataContext);
