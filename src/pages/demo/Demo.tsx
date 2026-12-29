import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, CalendarDays, FolderKanban, CheckCircle2, Clock, TrendingUp, Plus, LayoutGrid, List, UserPlus, FileBarChart, ArrowLeft, Pencil, Trash2, Calendar, Mail, CheckCheck, X, Zap, AlertTriangle } from "lucide-react";
import { useSEO } from "../../hooks";
import { useDemoData } from "../../context/DemoDataContext";
import { useAuth, DEMO_GUEST } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Avatar, Button, DemoLabel, EmptyState, FilterChips, FilterDropdown, LoadingState, Modal, SearchBar } from "../../components/ui";
import { AnalyticsChart, DonutChart } from "../../components/charts";
import { ActivityTimeline, Card, ConfirmDialog, ProjectCard, ProjectForm, ProjectTable, Progress, StatCard, StatusBadge, TaskCard, TaskForm, TaskBoard, OnboardingChecklist, memberById } from "../../components/dashboard/widgets";
import { ACTIVITY, ANALYTICS, MEMBERS, STATUSES, CATEGORIES, PRIORITIES, type Project, type Task } from "../../data/dashboard";
import { formatDate, storage } from "../../utils/storage";
import { PROJECTS as SEED_PROJECTS, TASKS as SEED_TASKS } from "../../data/dashboard";
import { cn } from "../../utils/cn";

function useFakeLoad(ms = 450) {
  const [loading, setLoading] = useState(true);
  useEffect(() => { const t = setTimeout(() => setLoading(false), ms); return () => clearTimeout(t); }, [ms]);
  return loading;
}

function PageTitle({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div><h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{title}</h1>{text && <p className="mt-1 text-sm text-muted">{text}</p>}</div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}

/* ================= OVERVIEW ================= */
export function DemoOverview() {
  useSEO("Demo Dashboard", "Interactive Launchly product demonstration dashboard with sample data.");
  const { projects, tasks, notifications, connected, addProject, addTask, markNotification, dismissNotification } = useDemoData();
  const { user } = useAuth();
  const [showGuide, setShowGuide] = useState(() => !storage.get("guide-dismissed", false));
  const seedP = new Set(SEED_PROJECTS.map((p) => p.id)), seedT = new Set(SEED_TASKS.map((t) => t.id));
  const guide = [
    { label: "Demo sign in", done: !!user, to: "/signin" },
    { label: "Create a project", done: projects.some((p) => !seedP.has(p.id)), to: "/demo/projects?new=1" },
    { label: "Add a task", done: tasks.some((t) => !seedT.has(t.id)), to: "/demo/tasks" },
    { label: "Connect an integration", done: connected.some((c) => !["chatwave", "calendr"].includes(c)), to: "/integrations" },
    { label: "Personalize profile", done: !!user && user.avatar !== 0, to: "/settings" },
  ];
  const { toast } = useToast();
  const nav = useNavigate();
  const [modal, setModal] = useState<"project" | "task" | null>(null);
  const me = user ?? DEMO_GUEST;
  const done = tasks.filter((t) => t.status === "Done").length;
  const inProg = tasks.filter((t) => t.status === "In Progress").length;
  const todo = tasks.length - done - inProg;
  const active = projects.filter((p) => p.status !== "Completed").length;
  const pct = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
  const hour = new Date().getHours();
  const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const upcoming = [...tasks].filter((t) => t.status !== "Done").sort((a, b) => a.due.localeCompare(b.due)).slice(0, 5);

  return (
    <>
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-midnight p-6 text-white sm:p-8">
        <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo/50 blur-[80px]" aria-hidden />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <DemoLabel dark>Product demonstration</DemoLabel>
            <h1 className="mt-3 font-display text-2xl font-bold sm:text-3xl">{greet}, {me.name.split(" ")[0]} 👋</h1>
            <p className="mt-1 max-w-lg text-sm text-white/60">You have <b className="text-white">{todo + inProg} open tasks</b> across <b className="text-white">{active} active projects</b>. Here’s what’s happening in your workspace.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setModal("project")} className="inline-flex h-11 items-center gap-2 rounded-full bg-indigo px-5 text-sm font-semibold hover:bg-indigo-600"><Plus className="h-4 w-4" />New project</button>
            <button onClick={() => setModal("task")} className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold hover:bg-white/10"><Plus className="h-4 w-4" />New task</button>
          </div>
        </div>
      </div>

      {showGuide && <div className="mb-6"><OnboardingChecklist steps={guide} onDismiss={() => { setShowGuide(false); storage.set("guide-dismissed", true); }} /></div>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active projects" value={active} delta="+2.4%" icon={FolderKanban} color="#685BFF" data={[4, 5, 5, 6, 7, 7, active]} />
        <StatCard label="Tasks completed" value={done} delta="+15%" icon={CheckCircle2} color="#4ED6A0" data={[2, 3, 5, 4, 6, 7, done]} />
        <StatCard label="In progress" value={inProg} delta="+4" icon={Clock} color="#F5B83D" data={[6, 5, 7, 6, 8, 7, inProg]} />
        <StatCard label="Completion rate" value={`${pct}%`} delta="+3.1%" icon={TrendingUp} color="#3A86FF" data={[30, 34, 33, 38, 40, 42, pct]} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Weekly progress" className="xl:col-span-2" action={<Link to="/demo/analytics" className="text-sm font-semibold text-indigo">View analytics</Link>}>
          <AnalyticsChart labels={ANALYTICS["7d"].labels} series={[ANALYTICS["7d"].created, ANALYTICS["7d"].completed]} height={220} />
        </Card>
        <Card title="Task overview">
          <div className="flex flex-col items-center"><DonutChart value={pct} label="Complete" size={140} stroke={14} /></div>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {[["To Do", todo, "bg-slate-400"], ["In Progress", inProg, "bg-indigo"], ["Done", done, "bg-mint"]].map(([l, v, c]) => (
              <Link to={`/demo/tasks?status=${encodeURIComponent(l as string)}`} key={l as string} className="rounded-2xl bg-soft p-3 transition hover:bg-tint"><span className={cn("mx-auto mb-1 block h-2 w-2 rounded-full", c as string)} /><p className="font-display text-xl font-bold text-ink">{v}</p><p className="text-[11px] text-muted">{l}</p></Link>
            ))}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Recent projects" className="xl:col-span-2" action={<Link to="/demo/projects" className="text-sm font-semibold text-indigo">All projects</Link>}>
          {projects.length === 0 ? <EmptyState title="No projects yet" text="Create your first demo project to get started." action={<Button size="sm" onClick={() => setModal("project")}>New project</Button>} /> : (
            <div className="divide-y divide-line">
              {projects.slice(0, 5).map((p) => (
                <Link key={p.id} to={`/demo/projects/${p.id}`} className="flex items-center gap-4 py-3 transition hover:opacity-80">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl font-display font-bold text-white" style={{ background: p.color }}>{p.name[0]}</span>
                  <div className="min-w-0 flex-1"><p className="truncate font-medium text-ink">{p.name}</p><Progress value={p.progress} color={p.color} className="mt-1.5 max-w-xs" /></div>
                  <div className="hidden sm:block"><StatusBadge status={p.status} /></div>
                  <div className="hidden -space-x-2 md:flex">{p.members.slice(0, 3).map((m) => <Avatar key={m} src={memberById(m).avatar} name={memberById(m).name} size={26} />)}</div>
                </Link>
              ))}
            </div>
          )}
        </Card>
        <Card title="Quick actions">
          <div className="grid grid-cols-2 gap-3">
            {[[Plus, "New project", () => setModal("project")], [CheckCircle2, "New task", () => setModal("task")], [UserPlus, "Invite member", () => toast("Invite sent (demo)", "No email was actually sent.", "info")], [FileBarChart, "View reports", () => nav("/demo/analytics")]].map(([I, l, fn]) => { const Icon = I as typeof Plus; return (
              <button key={l as string} onClick={fn as () => void} className="group flex flex-col items-start gap-3 rounded-2xl border border-line p-4 text-left transition hover:border-indigo/40 hover:bg-tint">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-tint text-indigo transition group-hover:bg-indigo group-hover:text-white"><Icon className="h-5 w-5" /></span>
                <span className="text-sm font-semibold text-ink">{l as string}</span>
              </button>
            ); })}
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Upcoming deadlines" action={<Link to="/demo/tasks" className="text-sm font-semibold text-indigo">All tasks</Link>}>
          <ul className="space-y-3">{upcoming.map((t) => { const m = memberById(t.assignee); return (
            <li key={t.id} className="flex items-center gap-3"><Avatar src={m.avatar} name={m.name} size={32} ring={false} /><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium text-ink">{t.title}</p><p className="text-xs text-muted">{formatDate(t.due)}</p></div><span className="text-xs font-semibold text-muted">{t.priority}</span></li>
          ); })}{!upcoming.length && <p className="text-sm text-muted">No upcoming deadlines 🎉</p>}</ul>
        </Card>
        <Card title="Team activity"><ActivityTimeline items={ACTIVITY.slice(0, 5)} /></Card>
        <Card title="Notifications" action={<span className="rounded-full bg-tint px-2 py-0.5 text-xs font-semibold text-indigo">{notifications.filter((n) => !n.read).length} new</span>}>
          <div className="space-y-2">
            {notifications.length === 0 && <p className="text-sm text-muted">You’re all caught up ✨</p>}
            {notifications.map((n) => (
              <div key={n.id} className={cn("flex items-start gap-3 rounded-2xl border p-3", n.read ? "border-line" : "border-indigo/20 bg-tint/60")}>
                <span className={cn("grid h-8 w-8 shrink-0 place-items-center rounded-lg", n.tone === "warn" ? "bg-amber-400/15 text-amber-500" : n.tone === "success" ? "bg-mint/15 text-emerald-600" : "bg-indigo/10 text-indigo")}>{n.tone === "warn" ? <AlertTriangle className="h-4 w-4" /> : n.tone === "success" ? <CheckCircle2 className="h-4 w-4" /> : <Zap className="h-4 w-4" />}</span>
                <div className="min-w-0 flex-1"><p className="text-sm font-semibold text-ink">{n.title}</p><p className="text-xs text-muted">{n.text}</p></div>
                <div className="flex gap-0.5">{!n.read && <button onClick={() => markNotification(n.id)} aria-label="Mark read" className="rounded p-1 text-muted hover:text-indigo"><CheckCheck className="h-4 w-4" /></button>}<button onClick={() => dismissNotification(n.id)} aria-label="Dismiss" className="rounded p-1 text-muted hover:text-rose-500"><X className="h-4 w-4" /></button></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal open={modal === "project"} onClose={() => setModal(null)} title="Create project" description="Saved locally in your browser (demo).">
        <ProjectForm onCancel={() => setModal(null)} onSubmit={(p) => { const np = addProject(p); setModal(null); toast("Project created", `“${np.name}” was added to your demo workspace.`); }} />
      </Modal>
      <Modal open={modal === "task"} onClose={() => setModal(null)} title="Create task" description="Saved locally in your browser (demo).">
        <TaskForm projects={projects} onCancel={() => setModal(null)} onSubmit={(t) => { addTask(t); setModal(null); toast("Task created", `“${t.title}” was added.`); }} />
      </Modal>
    </>
  );
}

/* ================= PROJECTS ================= */
export function DemoProjects() {
  useSEO("Demo Projects", "Create, edit, filter and manage sample projects in the Launchly demo.");
  const { projects, tasks, addProject, updateProject, deleteProject } = useDemoData();
  const { toast } = useToast();
  const [params, setParams] = useSearchParams();
  const loading = useFakeLoad();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("Due date");
  const [view, setView] = useState<"grid" | "table">("grid");
  const [editing, setEditing] = useState<Project | null>(null);
  const [creating, setCreating] = useState(params.get("new") === "1");
  const [deleting, setDeleting] = useState<Project | null>(null);

  useEffect(() => { if (params.get("new") === "1") { setCreating(true); params.delete("new"); setParams(params, { replace: true }); } }, [params, setParams]);

  const list = useMemo(() => {
    let l = projects.filter((p) => (status === "All" || p.status === status) && (cat === "All" || p.category === cat) && (p.name + p.description).toLowerCase().includes(q.toLowerCase()));
    if (sort === "Due date") l = [...l].sort((a, b) => a.due.localeCompare(b.due));
    if (sort === "Progress") l = [...l].sort((a, b) => b.progress - a.progress);
    if (sort === "Name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [projects, q, status, cat, sort]);

  const reset = () => { setQ(""); setStatus("All"); setCat("All"); };

  return (
    <>
      <PageTitle title="Projects" text={`${projects.length} projects in your demo workspace`}>
        <Button onClick={() => setCreating(true)}><Plus className="h-4 w-4" />New project</Button>
      </PageTitle>
      <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchBar value={q} onChange={setQ} placeholder="Search projects…" className="lg:w-80" label="Search projects" />
        <div className="grid grid-cols-2 gap-3 sm:flex">
          <FilterDropdown label="Category" value={cat} options={["All", ...CATEGORIES]} onChange={setCat} />
          <FilterDropdown label="Sort" value={sort} options={["Due date", "Progress", "Name"]} onChange={setSort} />
        </div>
        <div className="flex rounded-full border border-line bg-surface p-1 lg:ml-auto self-start" role="group" aria-label="View mode">
          <button onClick={() => setView("grid")} aria-pressed={view === "grid"} aria-label="Grid view" className={cn("grid h-9 w-9 place-items-center rounded-full", view === "grid" ? "bg-indigo text-white" : "text-muted")}><LayoutGrid className="h-4 w-4" /></button>
          <button onClick={() => setView("table")} aria-pressed={view === "table"} aria-label="Table view" className={cn("grid h-9 w-9 place-items-center rounded-full", view === "table" ? "bg-indigo text-white" : "text-muted")}><List className="h-4 w-4" /></button>
        </div>
      </div>
      <div className="mb-6"><FilterChips options={["All", ...STATUSES]} value={status} onChange={setStatus} /></div>

      {loading ? <LoadingState rows={4} label="Loading projects" /> : list.length === 0 ? (
        <EmptyState title="No projects found" text={projects.length ? "Try a different search or filter." : "Create your first demo project."} action={projects.length ? <Button variant="secondary" size="sm" onClick={reset}>Clear filters</Button> : <Button size="sm" onClick={() => setCreating(true)}>New project</Button>} />
      ) : view === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          {list.map((p) => <ProjectCard key={p.id} p={p} taskCount={tasks.filter((t) => t.projectId === p.id).length} onEdit={() => setEditing(p)} onDelete={() => setDeleting(p)} onStatus={(s) => { updateProject(p.id, { status: s, progress: s === "Completed" ? 100 : p.progress }); toast("Status updated", `${p.name} → ${s}`); }} />)}
        </div>
      ) : <ProjectTable projects={list} onEdit={setEditing} onDelete={setDeleting} />}

      <Modal open={creating} onClose={() => setCreating(false)} title="Create project" description="Saved locally in your browser (demo).">
        <ProjectForm onCancel={() => setCreating(false)} onSubmit={(p) => { addProject(p); setCreating(false); toast("Project created", `“${p.name}” added.`); }} />
      </Modal>
      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit project">
        {editing && <ProjectForm initial={editing} onCancel={() => setEditing(null)} onSubmit={(p) => { updateProject(editing.id, p); setEditing(null); toast("Project updated"); }} />}
      </Modal>
      <ConfirmDialog open={!!deleting} title="Delete project?" text={`“${deleting?.name}” and its tasks will be removed from your demo workspace. You can restore samples from Settings → Reset demo data.`} onCancel={() => setDeleting(null)} onConfirm={() => { deleteProject(deleting!.id); toast("Project deleted", undefined, "info"); setDeleting(null); }} />
    </>
  );
}

/* ================= PROJECT DETAIL ================= */
export function DemoProjectDetail() {
  const { id } = useParams();
  const { projects, tasks, updateProject, deleteProject, addTask, updateTask, deleteTask, toggleTask } = useDemoData();
  const { toast } = useToast();
  const nav = useNavigate();
  const p = projects.find((x) => x.id === id);
  useSEO(p ? `${p.name} · Demo` : "Project not found");
  const [edit, setEdit] = useState(false);
  const [del, setDel] = useState(false);
  const [taskModal, setTaskModal] = useState<Task | "new" | null>(null);
  if (!p) return <EmptyState title="Project not found" text="It may have been deleted." action={<Button to="/demo/projects" size="sm">Back to projects</Button>} />;
  const pt = tasks.filter((t) => t.projectId === p.id);
  return (
    <>
      <Link to="/demo/projects" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" />All projects</Link>
      <div className="relative mb-6 overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-8">
        <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: p.color }} />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-2xl font-bold text-white" style={{ background: p.color }}>{p.name[0]}</span>
            <div><div className="flex flex-wrap items-center gap-2"><h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">{p.name}</h1><StatusBadge status={p.status} /></div><p className="mt-1 max-w-xl text-muted">{p.description || "No description yet."}</p></div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" onClick={() => setEdit(true)}><Pencil className="h-4 w-4" />Edit</Button>
            <Button variant="secondary" size="sm" onClick={() => setDel(true)} className="hover:!text-rose-500"><Trash2 className="h-4 w-4" />Delete</Button>
          </div>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl bg-soft p-4"><p className="text-xs text-muted">Progress</p><p className="font-display text-2xl font-bold text-ink">{p.progress}%</p><Progress value={p.progress} color={p.color} className="mt-2" /></div>
          <div className="rounded-2xl bg-soft p-4"><p className="text-xs text-muted">Due date</p><p className="mt-1 flex items-center gap-2 font-semibold text-ink"><Calendar className="h-4 w-4 text-indigo" />{formatDate(p.due)}</p></div>
          <div className="rounded-2xl bg-soft p-4"><p className="text-xs text-muted">Tasks</p><p className="font-display text-2xl font-bold text-ink">{pt.filter((t) => t.status === "Done").length}<span className="text-base text-muted">/{pt.length}</span></p></div>
          <div className="rounded-2xl bg-soft p-4"><label htmlFor="pd-status" className="text-xs text-muted">Change status</label><select id="pd-status" value={p.status} onChange={(e) => { updateProject(p.id, { status: e.target.value as Project["status"] }); toast("Status updated"); }} className="mt-1 w-full rounded-lg border border-line bg-surface px-2 py-1.5 text-sm text-ink">{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></div>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-3">
        <Card title={`Tasks (${pt.length})`} className="xl:col-span-2" action={<Button size="sm" onClick={() => setTaskModal("new")}><Plus className="h-4 w-4" />Add task</Button>}>
          {pt.length === 0 ? <EmptyState title="No tasks yet" text="Break this project into actionable tasks." /> : (
            <div className="space-y-2">{pt.map((t) => <TaskCard key={t.id} t={t} onToggle={() => toggleTask(t.id)} onEdit={() => setTaskModal(t)} onDelete={() => { deleteTask(t.id); toast("Task deleted", undefined, "info"); }} onPriority={(pr) => updateTask(t.id, { priority: pr })} />)}</div>
          )}
        </Card>
        <Card title="Team">
          <ul className="space-y-3">{p.members.map((mid) => { const m = memberById(mid); return (
            <li key={mid} className="flex items-center gap-3"><Avatar src={m.avatar} name={m.name} size={38} ring={false} /><div className="flex-1"><p className="text-sm font-semibold text-ink">{m.name}</p><p className="text-xs text-muted">{m.role}</p></div><span className="text-xs text-muted">{pt.filter((t) => t.assignee === mid).length} tasks</span></li>
          ); })}</ul>
        </Card>
      </div>
      <Modal open={edit} onClose={() => setEdit(false)} title="Edit project"><ProjectForm initial={p} onCancel={() => setEdit(false)} onSubmit={(np) => { updateProject(p.id, np); setEdit(false); toast("Project updated"); }} /></Modal>
      <Modal open={!!taskModal} onClose={() => setTaskModal(null)} title={taskModal === "new" ? "Add task" : "Edit task"}>
        {taskModal && <TaskForm initial={taskModal === "new" ? undefined : taskModal} projects={projects} defaultProject={p.id} onCancel={() => setTaskModal(null)} onSubmit={(t) => { if (taskModal === "new") { addTask(t); toast("Task created"); } else { updateTask(taskModal.id, t); toast("Task updated"); } setTaskModal(null); }} />}
      </Modal>
      <ConfirmDialog open={del} title="Delete project?" text={`“${p.name}” and its ${pt.length} tasks will be removed.`} onCancel={() => setDel(false)} onConfirm={() => { deleteProject(p.id); toast("Project deleted", undefined, "info"); nav("/demo/projects"); }} />
    </>
  );
}

/* ================= TASKS ================= */
export function DemoTasks() {
  useSEO("Demo Tasks", "Create, assign, prioritize and complete sample tasks in the Launchly demo.");
  const { tasks, projects, addTask, updateTask, deleteTask, toggleTask } = useDemoData();
  const { toast } = useToast();
  const [params] = useSearchParams();
  const loading = useFakeLoad(350);
  const [q, setQ] = useState(params.get("q") ?? "");
  const [status, setStatus] = useState(params.get("status") ?? "All");
  const [priority, setPriority] = useState("All");
  const [assignee, setAssignee] = useState("All");
  const [project, setProject] = useState("All");
  const [modal, setModal] = useState<Task | "new" | null>(null);
  const [del, setDel] = useState<Task | null>(null);
  const [view, setView] = useState<"list" | "board">(() => storage.get("task-view", "list"));
  const changeView = (v: "list" | "board") => { setView(v); storage.set("task-view", v); };

  const list = useMemo(() => tasks.filter((t) =>
    (status === "All" || t.status === status) && (priority === "All" || t.priority === priority) &&
    (assignee === "All" || memberById(t.assignee).name === assignee) && (project === "All" || projects.find((p) => p.id === t.projectId)?.name === project) &&
    t.title.toLowerCase().includes(q.toLowerCase())
  ).sort((a, b) => (a.status === "Done" ? 1 : 0) - (b.status === "Done" ? 1 : 0) || a.due.localeCompare(b.due)), [tasks, status, priority, assignee, project, q, projects]);

  const counts = (s: string) => (s === "All" ? tasks.length : tasks.filter((t) => t.status === s).length);

  return (
    <>
      <PageTitle title="Tasks" text={`${tasks.filter((t) => t.status !== "Done").length} open · ${tasks.filter((t) => t.status === "Done").length} completed`}>
        <div className="flex rounded-full border border-line bg-surface p-1" role="group" aria-label="Task view">
          <button onClick={() => changeView("list")} aria-pressed={view === "list"} className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold", view === "list" ? "bg-indigo text-white" : "text-muted")}><List className="h-4 w-4" />List</button>
          <button onClick={() => changeView("board")} aria-pressed={view === "board"} className={cn("inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold", view === "board" ? "bg-indigo text-white" : "text-muted")}><LayoutGrid className="h-4 w-4" />Board</button>
        </div>
        <Button onClick={() => setModal("new")} disabled={!projects.length}><Plus className="h-4 w-4" />New task</Button>
      </PageTitle>
      <div className={cn("mb-4 flex gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-1 no-scrollbar", view === "board" && "hidden")} role="tablist" aria-label="Filter by status">
        {["All", "To Do", "In Progress", "Done"].map((s) => (
          <button key={s} role="tab" aria-selected={status === s} onClick={() => setStatus(s)} className={cn("flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition", status === s ? "bg-indigo text-white" : "text-muted hover:text-ink")}>
            {s}<span className={cn("rounded-md px-1.5 text-xs", status === s ? "bg-white/20" : "bg-soft")}>{counts(s)}</span>
          </button>
        ))}
      </div>
      <div className="mb-6 flex flex-col gap-3 lg:flex-row">
        <SearchBar value={q} onChange={setQ} placeholder="Search tasks…" className="lg:w-80" label="Search tasks" />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex">
          <FilterDropdown label="Priority" value={priority} options={["All", ...PRIORITIES]} onChange={setPriority} />
          <FilterDropdown label="Assignee" value={assignee} options={["All", ...MEMBERS.map((m) => m.name)]} onChange={setAssignee} />
          <FilterDropdown label="Project" value={project} options={["All", ...projects.map((p) => p.name)]} onChange={setProject} />
        </div>
      </div>
      {view === "board" && !loading ? (
        <>
          <p className="mb-3 text-xs text-muted">Drag cards between columns (or use the status menu on each card).</p>
          <TaskBoard tasks={tasks.filter((t) => (priority === "All" || t.priority === priority) && (assignee === "All" || memberById(t.assignee).name === assignee) && (project === "All" || projects.find((p) => p.id === t.projectId)?.name === project) && t.title.toLowerCase().includes(q.toLowerCase()))} projects={projects}
            onMove={(id, st) => { const t = tasks.find((x) => x.id === id); if (!t || t.status === st) return; updateTask(id, { status: st }); toast(st === "Done" ? "Task completed 🎉" : `Moved to ${st}`, t.title); }} onEdit={(t) => setModal(t)} />
        </>
      ) : loading ? <LoadingState rows={5} label="Loading tasks" /> : list.length === 0 ? (
        <EmptyState title="No tasks match" text="Adjust filters or create a new task." action={<Button size="sm" variant="secondary" onClick={() => { setQ(""); setStatus("All"); setPriority("All"); setAssignee("All"); setProject("All"); }}>Reset filters</Button>} />
      ) : (
        <div className="space-y-2">{list.map((t) => <TaskCard key={t.id} t={t} project={projects.find((p) => p.id === t.projectId)} onToggle={() => { toggleTask(t.id); toast(t.status === "Done" ? "Task reopened" : "Task completed 🎉", t.title); }} onEdit={() => setModal(t)} onDelete={() => setDel(t)} onPriority={(pr) => { updateTask(t.id, { priority: pr }); toast("Priority updated", `${t.title} → ${pr}`); }} />)}</div>
      )}
      <Modal open={!!modal} onClose={() => setModal(null)} title={modal === "new" ? "Create task" : "Edit task"} description="Changes are saved locally (demo).">
        {modal && <TaskForm initial={modal === "new" ? undefined : modal} projects={projects} onCancel={() => setModal(null)} onSubmit={(t) => { if (modal === "new") { addTask(t); toast("Task created", t.title); } else { updateTask(modal.id, t); toast("Task updated"); } setModal(null); }} />}
      </Modal>
      <ConfirmDialog open={!!del} title="Delete task?" text={`“${del?.title}” will be removed.`} onCancel={() => setDel(null)} onConfirm={() => { deleteTask(del!.id); toast("Task deleted", undefined, "info"); setDel(null); }} />
    </>
  );
}

/* ================= ANALYTICS ================= */
export function DemoAnalytics() {
  useSEO("Demo Analytics", "Sample analytics: weekly activity, task completion and project progress.");
  const { tasks, projects } = useDemoData();
  const [range, setRange] = useState("7d");
  const [loading, setLoading] = useState(false);
  const d = ANALYTICS[range];
  const changeRange = (r: string) => { setLoading(true); setRange(r); setTimeout(() => setLoading(false), 300); };
  const totalC = d.created.reduce((a, b) => a + b, 0), totalD = d.completed.reduce((a, b) => a + b, 0);
  const done = tasks.filter((t) => t.status === "Done").length;
  const byMember = MEMBERS.map((m) => ({ m, total: tasks.filter((t) => t.assignee === m.id).length, done: tasks.filter((t) => t.assignee === m.id && t.status === "Done").length }));
  const maxM = Math.max(1, ...byMember.map((x) => x.total));
  const byPriority = PRIORITIES.map((p) => ({ p, n: tasks.filter((t) => t.priority === p).length }));
  const ranges = [["7d", "7 days"], ["30d", "30 days"], ["90d", "90 days"], ["12m", "12 months"]];
  return (
    <>
      <PageTitle title="Analytics" text="Sample data — switch the date range to update charts.">
        <div className="flex rounded-full border border-line bg-surface p-1" role="radiogroup" aria-label="Date range">
          {ranges.map(([k, l]) => <button key={k} role="radio" aria-checked={range === k} onClick={() => changeRange(k)} className={cn("rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm", range === k ? "bg-indigo text-white" : "text-muted hover:text-ink")}>{l}</button>)}
        </div>
      </PageTitle>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Tasks created" value={totalC.toLocaleString()} delta="+12%" icon={Plus} color="#685BFF" data={d.created} />
        <StatCard label="Tasks completed" value={totalD.toLocaleString()} delta="+18%" icon={CheckCircle2} color="#4ED6A0" data={d.completed} />
        <StatCard label="Completion ratio" value={`${Math.round((totalD / totalC) * 100)}%`} delta="+4.2%" icon={TrendingUp} color="#3A86FF" data={d.completed.map((c, i) => c / d.created[i])} />
        <StatCard label="Avg. cycle time" value={range === "7d" ? "2.1d" : range === "30d" ? "2.4d" : "2.8d"} delta="-8%" icon={Clock} color="#F5B83D" data={[5, 4, 4, 3, 3, 2, 2]} />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-3">
        <Card title="Activity" className="xl:col-span-2">{loading ? <div className="skeleton h-64 rounded-2xl" /> : <AnalyticsChart labels={d.labels} series={[d.created, d.completed]} height={260} />}</Card>
        <Card title="Task completion (live demo data)">
          <div className="flex flex-col items-center"><DonutChart value={tasks.length ? (done / tasks.length) * 100 : 0} label="Done" size={150} stroke={16} color="#4ED6A0" /></div>
          <div className="mt-6 space-y-2">{byPriority.map(({ p, n }) => (
            <div key={p} className="flex items-center gap-3 text-sm"><span className="w-16 text-muted">{p}</span><div className="h-2 flex-1 rounded-full bg-soft"><div className="h-full rounded-full bg-indigo transition-all duration-700" style={{ width: `${tasks.length ? (n / tasks.length) * 100 : 0}%` }} /></div><span className="w-6 text-right font-semibold text-ink">{n}</span></div>
          ))}</div>
        </Card>
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Project progress">
          <div className="space-y-4">{projects.length === 0 && <p className="text-sm text-muted">No projects.</p>}{projects.map((p) => (
            <Link to={`/demo/projects/${p.id}`} key={p.id} className="block"><div className="mb-1.5 flex justify-between text-sm"><span className="font-medium text-ink">{p.name}</span><span className="text-muted">{p.progress}%</span></div><Progress value={p.progress} color={p.color} /></Link>
          ))}</div>
        </Card>
        <Card title="Workload by team member">
          <div className="space-y-4">{byMember.map(({ m, total, done }) => (
            <div key={m.id} className="flex items-center gap-3"><Avatar src={m.avatar} name={m.name} size={32} ring={false} /><div className="flex-1"><div className="mb-1 flex justify-between text-sm"><span className="font-medium text-ink">{m.name}</span><span className="text-xs text-muted">{done}/{total} done</span></div>
              <div className="relative h-2.5 rounded-full bg-soft"><div className="absolute inset-y-0 left-0 rounded-full bg-violet/60 transition-all duration-700" style={{ width: `${(total / maxM) * 100}%` }} /><div className="absolute inset-y-0 left-0 rounded-full bg-indigo transition-all duration-700" style={{ width: `${(done / maxM) * 100}%` }} /></div></div></div>
          ))}</div>
        </Card>
      </div>
    </>
  );
}

/* ================= TEAM ================= */
export function DemoTeam() {
  useSEO("Demo Team", "Sample team members, activity and notifications.");
  const { tasks, notifications, markNotification, dismissNotification, markAllRead } = useDemoData();
  const { toast } = useToast();
  const [q, setQ] = useState("");
  const list = MEMBERS.filter((m) => (m.name + m.role).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageTitle title="Team" text="Six fictional sample team members.">
        <Button onClick={() => toast("Invite sent (demo)", "No real invitation was sent.", "info")}><UserPlus className="h-4 w-4" />Invite member</Button>
      </PageTitle>
      <SearchBar value={q} onChange={setQ} placeholder="Search team…" className="mb-6 max-w-sm" label="Search team" />
      {list.length === 0 ? <EmptyState title="No members found" /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((m) => { const mt = tasks.filter((t) => t.assignee === m.id); const d = mt.filter((t) => t.status === "Done").length; return (
            <div key={m.id} className="rounded-3xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
              <div className="flex items-center gap-4">
                <div className="relative"><Avatar src={m.avatar} name={m.name} size={56} ring={false} /><span className={cn("absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-surface", m.online ? "bg-mint" : "bg-slate-400")} /></div>
                <div className="min-w-0"><p className="font-semibold text-ink">{m.name}</p><p className="text-sm text-muted">{m.role}</p><p className="text-xs text-muted">{m.online ? "Online" : "Away"}</p></div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-soft p-2"><p className="font-display text-lg font-bold text-ink">{mt.length}</p><p className="text-[11px] text-muted">Tasks</p></div>
                <div className="rounded-xl bg-soft p-2"><p className="font-display text-lg font-bold text-ink">{d}</p><p className="text-[11px] text-muted">Done</p></div>
                <div className="rounded-xl bg-soft p-2"><p className="font-display text-lg font-bold text-ink">{mt.length ? Math.round((d / mt.length) * 100) : 0}%</p><p className="text-[11px] text-muted">Rate</p></div>
              </div>
              <div className="mt-4 flex gap-2">
                <Link to={`/demo/tasks`} className="flex-1 rounded-full border border-line py-2 text-center text-sm font-medium text-ink hover:border-indigo hover:text-indigo">View tasks</Link>
                <button onClick={() => toast(`Message to ${m.name.split(" ")[0]} (demo)`, "Messaging is simulated.", "info")} aria-label={`Message ${m.name}`} className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted hover:text-indigo"><Mail className="h-4 w-4" /></button>
              </div>
            </div>
          ); })}
        </div>
      )}
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Recent activity"><ActivityTimeline items={ACTIVITY} /></Card>
        <Card title="Notifications" action={<button onClick={markAllRead} className="text-sm font-semibold text-indigo">Mark all read</button>}>
          <div className="space-y-2">{notifications.length === 0 && <EmptyState title="All caught up" text="No notifications right now." />}
            {notifications.map((n) => (
              <div key={n.id} className={cn("flex items-start gap-3 rounded-2xl border p-4", n.read ? "border-line" : "border-indigo/25 bg-tint/60")}>
                <span className={cn("mt-1 h-2.5 w-2.5 shrink-0 rounded-full", n.read ? "bg-line" : "bg-indigo")} />
                <div className="flex-1"><p className="text-sm font-semibold text-ink">{n.title}</p><p className="text-sm text-muted">{n.text}</p><p className="mt-1 text-xs text-muted">{n.time} ago</p></div>
                <div className="flex flex-col gap-1">{!n.read && <button onClick={() => markNotification(n.id)} className="rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-indigo border border-line">Mark read</button>}<button onClick={() => dismissNotification(n.id)} className="rounded-full px-2.5 py-1 text-xs text-muted hover:text-rose-500">Dismiss</button></div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
}

/* ================= CALENDAR ================= */
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export function DemoCalendar() {
  useSEO("Demo Calendar", "See sample tasks by due date in a monthly calendar.");
  const { tasks, projects, addTask, toggleTask } = useDemoData();
  const { toast } = useToast();
  const initial = useMemo(() => { const open = [...tasks].filter((t) => t.status !== "Done").sort((a, b) => a.due.localeCompare(b.due))[0]; const d = open ? new Date(open.due + "T00:00") : new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); }, []); // eslint-disable-line
  const [month, setMonth] = useState(initial);
  const [selected, setSelected] = useState<string>(() => { const open = [...tasks].filter((t) => t.status !== "Done").sort((a, b) => a.due.localeCompare(b.due))[0]; return open?.due ?? iso(new Date()); });
  const [adding, setAdding] = useState(false);
  const todayIso = iso(new Date());
  const start = new Date(month); start.setDate(1 - ((month.getDay() + 6) % 7));
  const cells = Array.from({ length: 42 }, (_, i) => { const d = new Date(start); d.setDate(start.getDate() + i); return d; });
  const byDay = useMemo(() => { const m: Record<string, Task[]> = {}; tasks.forEach((t) => { (m[t.due] ||= []).push(t); }); return m; }, [tasks]);
  const dayTasks = byDay[selected] ?? [];
  const monthCount = tasks.filter((t) => t.due.startsWith(iso(month).slice(0, 7))).length;
  const shift = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));
  const pColor = (id: string) => projects.find((p) => p.id === id)?.color ?? "#685BFF";
  return (
    <>
      <PageTitle title="Calendar" text={`${monthCount} tasks due in ${month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}`}>
        <div className="flex items-center gap-1 rounded-full border border-line bg-surface p-1">
          <button onClick={() => shift(-1)} aria-label="Previous month" className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-soft hover:text-ink"><ChevronLeft className="h-4 w-4" /></button>
          <span className="min-w-36 text-center font-display text-sm font-semibold text-ink">{month.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
          <button onClick={() => shift(1)} aria-label="Next month" className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-soft hover:text-ink"><ChevronRight className="h-4 w-4" /></button>
        </div>
        <Button variant="secondary" onClick={() => { const n = new Date(); setMonth(new Date(n.getFullYear(), n.getMonth(), 1)); setSelected(todayIso); }}>Today</Button>
      </PageTitle>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="overflow-hidden rounded-3xl border border-line bg-surface">
          <div className="grid grid-cols-7 border-b border-line bg-soft/60">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d} className="py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted">{d}</div>)}</div>
          <div className="grid grid-cols-7">
            {cells.map((d) => { const k = iso(d); const inMonth = d.getMonth() === month.getMonth(); const list = byDay[k] ?? []; const sel = k === selected; return (
              <button key={k} onClick={() => setSelected(k)} aria-label={`${d.toDateString()}, ${list.length} tasks`} aria-pressed={sel}
                className={cn("group relative min-h-16 border-b border-r border-line p-1.5 text-left transition sm:min-h-28 sm:p-2 [&:nth-child(7n)]:border-r-0", inMonth ? "bg-surface" : "bg-soft/50", sel ? "bg-tint ring-2 ring-inset ring-indigo" : "hover:bg-soft")}>
                <span className={cn("grid h-7 w-7 place-items-center rounded-full text-xs font-semibold", k === todayIso ? "bg-indigo text-white" : inMonth ? "text-ink" : "text-muted/60")}>{d.getDate()}</span>
                <div className="mt-1 hidden space-y-1 sm:block">
                  {list.slice(0, 2).map((t) => <span key={t.id} className={cn("block truncate rounded-md px-1.5 py-0.5 text-[11px] font-medium", t.status === "Done" && "line-through opacity-60")} style={{ background: pColor(t.projectId) + "1f", color: pColor(t.projectId) }}>{t.title}</span>)}
                  {list.length > 2 && <span className="block px-1.5 text-[11px] font-medium text-muted">+{list.length - 2} more</span>}
                </div>
                {list.length > 0 && <div className="mt-1 flex gap-0.5 sm:hidden">{list.slice(0, 3).map((t) => <span key={t.id} className="h-1.5 w-1.5 rounded-full" style={{ background: pColor(t.projectId) }} />)}</div>}
              </button>
            ); })}
          </div>
        </div>
        <Card title={new Date(selected + "T00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })} action={<Button size="sm" onClick={() => setAdding(true)} disabled={!projects.length}><Plus className="h-4 w-4" />Add</Button>}>
          {dayTasks.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-center"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-tint text-indigo"><CalendarDays className="h-5 w-5" /></span><p className="mt-3 text-sm font-medium text-ink">Nothing due</p><p className="text-xs text-muted">Add a task for this day.</p></div>
          ) : (
            <ul className="space-y-2">{dayTasks.map((t) => { const m = memberById(t.assignee); return (
              <li key={t.id} className="flex items-center gap-3 rounded-2xl border border-line p-3">
                <button onClick={() => toggleTask(t.id)} aria-label={t.status === "Done" ? "Mark as not done" : "Mark as done"} className="text-muted hover:text-mint">{t.status === "Done" ? <CheckCircle2 className="h-5 w-5 text-mint" /> : <span className="block h-5 w-5 rounded-full border-2 border-line" />}</button>
                <div className="min-w-0 flex-1"><p className={cn("truncate text-sm font-medium text-ink", t.status === "Done" && "text-muted line-through")}>{t.title}</p><p className="flex items-center gap-1.5 text-xs text-muted"><span className="h-2 w-2 rounded-full" style={{ background: pColor(t.projectId) }} />{projects.find((p) => p.id === t.projectId)?.name}</p></div>
                <Avatar src={m.avatar} name={m.name} size={26} ring={false} />
              </li>
            ); })}</ul>
          )}
          <div className="mt-6 border-t border-line pt-4"><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">Projects</p><div className="flex flex-wrap gap-2">{projects.slice(0, 6).map((p) => <span key={p.id} className="flex items-center gap-1.5 rounded-full bg-soft px-2.5 py-1 text-xs text-ink"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name}</span>)}</div></div>
        </Card>
      </div>
      <Modal open={adding} onClose={() => setAdding(false)} title="Add task" description={`Due ${formatDate(selected)}`}>
        <TaskForm projects={projects} defaultDue={selected} onCancel={() => setAdding(false)} onSubmit={(t) => { addTask(t); setAdding(false); setSelected(t.due); toast("Task scheduled", `${t.title} · ${formatDate(t.due)}`); }} />
      </Modal>
    </>
  );
}
