import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { MoreHorizontal, Pencil, Trash2, Calendar, CheckCircle2, Circle, MessageSquare, FilePlus, ArrowRightLeft, UserPlus, Upload, Sparkles, type LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";
import { Avatar, Field, inputCls, Button, Modal } from "../ui";
import { Sparkline } from "../charts";
import { MEMBERS, STATUSES, PRIORITIES, TASK_STATUSES, CATEGORIES, type Project, type Task, type ProjectStatus, type Priority } from "../../data/dashboard";
import { formatDate } from "../../utils/storage";

export const memberById = (id: string) => MEMBERS.find((m) => m.id === id) ?? MEMBERS[0];

const STATUS_STYLE: Record<string, string> = {
  Planning: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "In Progress": "bg-indigo/10 text-indigo dark:text-violet",
  Review: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  Completed: "bg-mint/15 text-emerald-600 dark:text-mint",
  "On Hold": "bg-slate-500/10 text-slate-500 dark:text-slate-300",
  "To Do": "bg-slate-500/10 text-slate-500 dark:text-slate-300",
  Done: "bg-mint/15 text-emerald-600 dark:text-mint",
};
const PRIORITY_STYLE: Record<Priority, string> = {
  Low: "bg-mint/15 text-emerald-600 dark:text-mint",
  Medium: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  High: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  Urgent: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};
export function StatusBadge({ status }: { status: string }) {
  return <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold", STATUS_STYLE[status])}><span className="h-1.5 w-1.5 rounded-full bg-current" />{status}</span>;
}
export function PriorityBadge({ priority }: { priority: Priority }) {
  return <span className={cn("inline-flex whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-semibold", PRIORITY_STYLE[priority])}>{priority}</span>;
}
export function Progress({ value, color = "#685BFF", className }: { value: number; color?: string; className?: string }) {
  return <div className={cn("h-2 overflow-hidden rounded-full bg-soft", className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: color }} /></div>;
}

export function Card({ children, className, title, action }: { children: ReactNode; className?: string; title?: string; action?: ReactNode }) {
  return (
    <section className={cn("rounded-3xl border border-line bg-surface p-5 sm:p-6", className)}>
      {title && <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-base font-semibold text-ink">{title}</h2>{action}</div>}
      {children}
    </section>
  );
}

export function StatCard({ label, value, delta, icon: Icon, color, data }: { label: string; value: string | number; delta: string; icon: LucideIcon; color: string; data: number[] }) {
  const up = !delta.startsWith("-");
  return (
    <div className="group rounded-3xl border border-line bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex items-start justify-between">
        <div><p className="text-sm text-muted">{label}</p><p className="mt-2 font-display text-3xl font-bold text-ink">{value}</p></div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl transition group-hover:scale-110" style={{ background: color + "1a", color }}><Icon className="h-5 w-5" /></span>
      </div>
      <div className="mt-3 flex items-end justify-between gap-3">
        <span className={cn("rounded-md px-1.5 py-0.5 text-xs font-semibold", up ? "bg-mint/15 text-emerald-600 dark:text-mint" : "bg-rose-500/10 text-rose-500")}>{delta}</span>
        <Sparkline data={data} color={color} className="h-8 w-24" />
      </div>
    </div>
  );
}

function Menu({ items }: { items: { label: string; icon: LucideIcon; onClick: () => void; danger?: boolean }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button onClick={(e) => { e.preventDefault(); setOpen(!open); }} aria-label="More actions" aria-expanded={open} className="grid h-8 w-8 place-items-center rounded-lg text-muted hover:bg-soft hover:text-ink"><MoreHorizontal className="h-4 w-4" /></button>
      {open && (
        <div className="animate-scale-in absolute right-0 top-9 z-20 w-44 rounded-xl border border-line bg-surface p-1 shadow-2xl">
          {items.map((i) => <button key={i.label} onClick={(e) => { e.preventDefault(); setOpen(false); i.onClick(); }} className={cn("flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-soft", i.danger ? "text-rose-500" : "text-ink")}><i.icon className="h-4 w-4" />{i.label}</button>)}
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ p, taskCount, onEdit, onDelete, onStatus }: { p: Project; taskCount: number; onEdit: () => void; onDelete: () => void; onStatus: (s: ProjectStatus) => void }) {
  return (
    <div className="group flex flex-col rounded-3xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:border-indigo/30 hover:shadow-soft">
      <div className="flex items-start justify-between gap-2">
        <span className="grid h-11 w-11 place-items-center rounded-2xl font-display text-lg font-bold text-white" style={{ background: p.color }}>{p.name[0]}</span>
        <Menu items={[{ label: "Edit project", icon: Pencil, onClick: onEdit }, { label: "Delete", icon: Trash2, onClick: onDelete, danger: true }]} />
      </div>
      <Link to={`/demo/projects/${p.id}`} className="mt-4 block">
        <h3 className="font-semibold text-ink transition group-hover:text-indigo">{p.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{p.description}</p>
      </Link>
      <div className="mt-4 flex items-center justify-between text-xs"><span className="text-muted">Progress</span><span className="font-semibold text-ink">{p.progress}%</span></div>
      <Progress value={p.progress} color={p.color} className="mt-1.5" />
      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex -space-x-2">{p.members.slice(0, 3).map((m) => <Avatar key={m} src={memberById(m).avatar} name={memberById(m).name} size={28} />)}</div>
        <span className="flex items-center gap-1 text-xs text-muted"><Calendar className="h-3.5 w-3.5" />{formatDate(p.due)}</span>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
        <label className="sr-only" htmlFor={`st-${p.id}`}>Status</label>
        <select id={`st-${p.id}`} value={p.status} onChange={(e) => onStatus(e.target.value as ProjectStatus)} className={cn("cursor-pointer rounded-full border-0 px-2.5 py-1 text-xs font-semibold outline-none", STATUS_STYLE[p.status])}>
          {STATUSES.map((s) => <option key={s} value={s} className="bg-surface text-ink">{s}</option>)}
        </select>
        <span className="text-xs text-muted">{taskCount} tasks</span>
      </div>
    </div>
  );
}

export function ProjectTable({ projects, onEdit, onDelete }: { projects: Project[]; onEdit: (p: Project) => void; onDelete: (p: Project) => void }) {
  return (
    <div className="overflow-x-auto rounded-3xl border border-line bg-surface">
      <table className="w-full min-w-[720px] text-sm">
        <thead><tr className="border-b border-line text-left text-xs uppercase tracking-wider text-muted"><th className="px-5 py-3 font-semibold">Project</th><th className="px-3 py-3 font-semibold">Status</th><th className="px-3 py-3 font-semibold">Progress</th><th className="px-3 py-3 font-semibold">Team</th><th className="px-3 py-3 font-semibold">Due</th><th className="px-3 py-3"><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {projects.map((p) => (
            <tr key={p.id} className="border-b border-line last:border-0 hover:bg-soft/60">
              <td className="px-5 py-3"><Link to={`/demo/projects/${p.id}`} className="flex items-center gap-3"><span className="h-8 w-8 shrink-0 rounded-lg" style={{ background: p.color }} /><span><span className="block font-semibold text-ink hover:text-indigo">{p.name}</span><span className="text-xs text-muted">{p.category}</span></span></Link></td>
              <td className="px-3 py-3"><StatusBadge status={p.status} /></td>
              <td className="px-3 py-3"><div className="flex items-center gap-2"><Progress value={p.progress} color={p.color} className="w-24" /><span className="text-xs text-muted">{p.progress}%</span></div></td>
              <td className="px-3 py-3"><div className="flex -space-x-2">{p.members.map((m) => <Avatar key={m} src={memberById(m).avatar} name={memberById(m).name} size={26} />)}</div></td>
              <td className="px-3 py-3 text-muted whitespace-nowrap">{formatDate(p.due)}</td>
              <td className="px-3 py-3"><div className="flex justify-end gap-1"><button onClick={() => onEdit(p)} aria-label={`Edit ${p.name}`} className="rounded-lg p-2 text-muted hover:bg-surface hover:text-ink"><Pencil className="h-4 w-4" /></button><button onClick={() => onDelete(p)} aria-label={`Delete ${p.name}`} className="rounded-lg p-2 text-muted hover:bg-surface hover:text-rose-500"><Trash2 className="h-4 w-4" /></button></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const COLORS = ["#685BFF", "#3A86FF", "#4ED6A0", "#F5B83D", "#FF8A5B", "#E63E8C", "#A99CFF", "#2EC4B6"];
export function ProjectForm({ initial, onSubmit, onCancel }: { initial?: Project; onSubmit: (p: Omit<Project, "id">) => void; onCancel: () => void }) {
  const [f, setF] = useState<Omit<Project, "id">>(initial ? { ...initial } : { name: "", description: "", status: "Planning", progress: 0, due: new Date(Date.now() + 30 * 864e5).toISOString().slice(0, 10), members: ["m1"], color: COLORS[0], category: CATEGORIES[0] });
  const [err, setErr] = useState<Record<string, string>>({});
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.name.trim().length < 3) er.name = "Project name must be at least 3 characters.";
    if (!f.due) er.due = "Please choose a due date.";
    if (!f.members.length) er.members = "Assign at least one team member.";
    setErr(er); if (Object.keys(er).length) return;
    onSubmit({ ...f, name: f.name.trim() });
  };
  const toggleMember = (id: string) => setF((x) => ({ ...x, members: x.members.includes(id) ? x.members.filter((m) => m !== id) : [...x.members, id] }));
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field id="pname" label="Project name" error={err.name}><input id="pname" className={inputCls(err.name)} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="e.g. Website Redesign" aria-invalid={!!err.name} /></Field>
      <Field id="pdesc" label="Description"><textarea id="pdesc" rows={3} className={inputCls()} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} placeholder="What is this project about?" /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="pstatus" label="Status"><select id="pstatus" className={inputCls()} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value as ProjectStatus })}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field id="pcat" label="Category"><select id="pcat" className={inputCls()} value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })}>{CATEGORIES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field id="pdue" label="Due date" error={err.due}><input id="pdue" type="date" className={inputCls(err.due)} value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} /></Field>
        <Field id="pprog" label={`Progress · ${f.progress}%`}><input id="pprog" type="range" min={0} max={100} step={5} value={f.progress} onChange={(e) => setF({ ...f, progress: +e.target.value })} className="mt-3 w-full accent-indigo" /></Field>
      </div>
      <div><p className="mb-1.5 text-sm font-medium text-ink">Color</p><div className="flex flex-wrap gap-2">{COLORS.map((c) => <button type="button" key={c} onClick={() => setF({ ...f, color: c })} aria-label={`Color ${c}`} aria-pressed={f.color === c} className={cn("h-8 w-8 rounded-full transition", f.color === c && "ring-2 ring-offset-2 ring-indigo ring-offset-surface scale-110")} style={{ background: c }} />)}</div></div>
      <div>
        <p className="mb-1.5 text-sm font-medium text-ink">Team members</p>
        <div className="flex flex-wrap gap-2">{MEMBERS.map((m) => (
          <button type="button" key={m.id} onClick={() => toggleMember(m.id)} aria-pressed={f.members.includes(m.id)} className={cn("flex items-center gap-2 rounded-full border py-1 pl-1 pr-3 text-xs font-medium transition", f.members.includes(m.id) ? "border-indigo bg-tint text-indigo" : "border-line text-muted")}>
            <Avatar src={m.avatar} name={m.name} size={22} ring={false} />{m.name.split(" ")[0]}
          </button>
        ))}</div>
        {err.members && <p className="mt-1.5 text-xs font-medium text-rose-500">{err.members}</p>}
      </div>
      <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button><Button type="submit">{initial ? "Save changes" : "Create project"}</Button></div>
    </form>
  );
}

export function TaskForm({ initial, projects, defaultProject, defaultDue, onSubmit, onCancel }: { initial?: Task; projects: Project[]; defaultProject?: string; defaultDue?: string; onSubmit: (t: Omit<Task, "id">) => void; onCancel: () => void }) {
  const [f, setF] = useState<Omit<Task, "id">>(initial ? { ...initial } : { title: "", projectId: defaultProject ?? projects[0]?.id ?? "", assignee: "m1", priority: "Medium", status: "To Do", due: defaultDue ?? new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10) });
  const [err, setErr] = useState<Record<string, string>>({});
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (f.title.trim().length < 3) er.title = "Task title must be at least 3 characters.";
    if (!f.projectId) er.projectId = "Please select a project (create one first).";
    setErr(er); if (Object.keys(er).length) return;
    onSubmit({ ...f, title: f.title.trim() });
  };
  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <Field id="ttitle" label="Task title" error={err.title}><input id="ttitle" className={inputCls(err.title)} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="e.g. Draft launch email" aria-invalid={!!err.title} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="tproj" label="Project" error={err.projectId}><select id="tproj" className={inputCls(err.projectId)} value={f.projectId} onChange={(e) => setF({ ...f, projectId: e.target.value })}>{projects.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field>
        <Field id="tass" label="Assignee"><select id="tass" className={inputCls()} value={f.assignee} onChange={(e) => setF({ ...f, assignee: e.target.value })}>{MEMBERS.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}</select></Field>
        <Field id="tstat" label="Status"><select id="tstat" className={inputCls()} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value as Task["status"] })}>{TASK_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field id="tdue" label="Due date"><input id="tdue" type="date" className={inputCls()} value={f.due} onChange={(e) => setF({ ...f, due: e.target.value })} /></Field>
      </div>
      <div><p className="mb-1.5 text-sm font-medium text-ink">Priority</p><div className="grid grid-cols-4 gap-2">{PRIORITIES.map((p) => <button type="button" key={p} onClick={() => setF({ ...f, priority: p })} aria-pressed={f.priority === p} className={cn("rounded-xl border py-2 text-xs font-semibold transition", f.priority === p ? "border-indigo bg-indigo text-white" : "border-line text-muted hover:text-ink")}>{p}</button>)}</div></div>
      <div className="flex justify-end gap-2 pt-2"><Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button><Button type="submit">{initial ? "Save task" : "Create task"}</Button></div>
    </form>
  );
}

export function TaskCard({ t, project, onToggle, onEdit, onDelete, onPriority }: { t: Task; project?: Project; onToggle: () => void; onEdit: () => void; onDelete: () => void; onPriority: (p: Priority) => void }) {
  const m = memberById(t.assignee);
  const done = t.status === "Done";
  const overdue = !done && new Date(t.due) < new Date();
  return (
    <div className={cn("group flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:border-indigo/30 sm:flex-row sm:items-center", done && "opacity-70")}>
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <button onClick={onToggle} aria-label={done ? "Mark as not done" : "Mark as done"} className="mt-0.5 shrink-0 text-muted transition hover:scale-110 hover:text-mint">{done ? <CheckCircle2 className="h-5 w-5 text-mint" /> : <Circle className="h-5 w-5" />}</button>
        <div className="min-w-0">
          <p className={cn("font-medium text-ink", done && "line-through text-muted")}>{t.title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
            {project && <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: project.color }} />{project.name}</span>}
            <span className={cn("inline-flex items-center gap-1", overdue && "text-rose-500 font-medium")}><Calendar className="h-3 w-3" />{formatDate(t.due)}{overdue && " · overdue"}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 pl-8 sm:pl-0">
        <StatusBadge status={t.status} />
        <label className="sr-only" htmlFor={`pr-${t.id}`}>Priority</label>
        <select id={`pr-${t.id}`} value={t.priority} onChange={(e) => onPriority(e.target.value as Priority)} className={cn("cursor-pointer rounded-md border-0 px-2 py-1 text-xs font-semibold outline-none", PRIORITY_STYLE[t.priority])}>{PRIORITIES.map((p) => <option key={p} className="bg-surface text-ink">{p}</option>)}</select>
        <span title={m.name}><Avatar src={m.avatar} name={m.name} size={28} ring={false} /></span>
        <div className="ml-auto flex sm:ml-0">
          <button onClick={onEdit} aria-label="Edit task" className="rounded-lg p-2 text-muted hover:bg-soft hover:text-ink"><Pencil className="h-4 w-4" /></button>
          <button onClick={onDelete} aria-label="Delete task" className="rounded-lg p-2 text-muted hover:bg-soft hover:text-rose-500"><Trash2 className="h-4 w-4" /></button>
        </div>
      </div>
    </div>
  );
}

const ACT_ICON: Record<string, LucideIcon> = { done: CheckCircle2, comment: MessageSquare, move: ArrowRightLeft, create: FilePlus, file: Upload, invite: UserPlus, auto: Sparkles };
export function ActivityTimeline({ items }: { items: { id: string; member: string; action: string; target: string; time: string; type: string }[] }) {
  return (
    <ol className="relative space-y-5 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-px before:bg-line">
      {items.map((a) => { const m = memberById(a.member); const I = ACT_ICON[a.type] ?? Sparkles; return (
        <li key={a.id} className="relative flex gap-3">
          <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border-4 border-surface" style={{ background: m.color + "22", color: m.color }}><I className="h-4 w-4" /></span>
          <div className="min-w-0 pt-1"><p className="text-sm text-ink"><b className="font-semibold">{m.name.split(" ")[0]}</b> <span className="text-muted">{a.action}</span> <span className="font-medium">{a.target}</span></p><p className="text-xs text-muted">{a.time}</p></div>
        </li>
      ); })}
    </ol>
  );
}

export function ConfirmDialog({ open, title, text, onConfirm, onCancel, confirmLabel = "Delete" }: { open: boolean; title: string; text: string; onConfirm: () => void; onCancel: () => void; confirmLabel?: string }) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm">
      <div className="flex gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-rose-500/10 text-rose-500"><Trash2 className="h-5 w-5" /></span><p className="text-sm text-muted">{text}</p></div>
      <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={onCancel}>Cancel</Button><button onClick={onConfirm} className="h-11 rounded-full bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-600">{confirmLabel}</button></div>
    </Modal>
  );
}

/* ---------- Kanban board with drag & drop ---------- */
export function TaskBoard({ tasks, projects, onMove, onEdit }: { tasks: Task[]; projects: Project[]; onMove: (id: string, status: Task["status"]) => void; onEdit: (t: Task) => void }) {
  const [over, setOver] = useState<string | null>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const cols: { s: Task["status"]; color: string }[] = [{ s: "To Do", color: "#74788B" }, { s: "In Progress", color: "#685BFF" }, { s: "Done", color: "#4ED6A0" }];
  return (
    <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0">
      {cols.map(({ s, color }) => {
        const list = tasks.filter((t) => t.status === s);
        return (
          <section key={s} aria-label={`${s} column`}
            onDragOver={(e) => { e.preventDefault(); setOver(s); }} onDragLeave={() => setOver((o) => (o === s ? null : o))}
            onDrop={(e) => { e.preventDefault(); const id = e.dataTransfer.getData("text/plain"); if (id) onMove(id, s); setOver(null); setDragging(null); }}
            className={cn("flex w-[82vw] shrink-0 snap-start flex-col rounded-3xl border border-line bg-surface/60 p-3 transition sm:w-auto", over === s && "drag-over")}>
            <div className="mb-3 flex items-center justify-between px-2 pt-1">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-ink"><span className="h-2.5 w-2.5 rounded-full" style={{ background: color }} />{s}</h3>
              <span className="rounded-full bg-soft px-2 py-0.5 text-xs font-semibold text-muted">{list.length}</span>
            </div>
            <div className="flex min-h-40 flex-1 flex-col gap-2.5">
              {list.length === 0 && <div className="grid flex-1 place-items-center rounded-2xl border border-dashed border-line p-6 text-center text-xs text-muted">Drop tasks here</div>}
              {list.map((t) => { const m = memberById(t.assignee); const p = projects.find((x) => x.id === t.projectId); return (
                <article key={t.id} draggable onDragStart={(e) => { e.dataTransfer.setData("text/plain", t.id); e.dataTransfer.effectAllowed = "move"; setDragging(t.id); }} onDragEnd={() => setDragging(null)}
                  className={cn("group cursor-grab rounded-2xl border border-line bg-surface p-3.5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo/30 hover:shadow-soft active:cursor-grabbing", dragging === t.id && "rotate-2 opacity-50")}>
                  <div className="flex items-start justify-between gap-2">
                    <PriorityBadge priority={t.priority} />
                    <button onClick={() => onEdit(t)} aria-label={`Edit ${t.title}`} className="rounded-md p-1 text-muted opacity-0 transition hover:text-ink group-hover:opacity-100 focus:opacity-100"><Pencil className="h-3.5 w-3.5" /></button>
                  </div>
                  <p className={cn("mt-2 text-sm font-medium text-ink", t.status === "Done" && "text-muted line-through")}>{t.title}</p>
                  {p && <p className="mt-1 flex items-center gap-1.5 text-xs text-muted"><span className="h-2 w-2 rounded-full" style={{ background: p.color }} />{p.name}</p>}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-line pt-3">
                    <span className="flex items-center gap-1 text-[11px] text-muted"><Calendar className="h-3 w-3" />{formatDate(t.due).replace(/, \d{4}/, "")}</span>
                    <div className="flex items-center gap-1.5">
                      <label className="sr-only" htmlFor={`mv-${t.id}`}>Move task</label>
                      <select id={`mv-${t.id}`} value={t.status} onChange={(e) => onMove(t.id, e.target.value as Task["status"])} className="rounded-md border border-line bg-surface px-1 py-0.5 text-[11px] text-muted outline-none">{TASK_STATUSES.map((x) => <option key={x}>{x}</option>)}</select>
                      <Avatar src={m.avatar} name={m.name} size={24} ring={false} />
                    </div>
                  </div>
                </article>
              ); })}
            </div>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- Onboarding checklist ---------- */
export function OnboardingChecklist({ steps, onDismiss }: { steps: { label: string; done: boolean; to: string }[]; onDismiss: () => void }) {
  const done = steps.filter((s) => s.done).length;
  const pct = Math.round((done / steps.length) * 100);
  return (
    <section className="relative overflow-hidden rounded-3xl border border-indigo/20 bg-gradient-to-br from-tint via-surface to-surface p-5 sm:p-6">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-indigo/15 blur-3xl" aria-hidden />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center">
        <div className="lg:w-64">
          <div className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-indigo" /><h2 className="font-semibold text-ink">Getting started</h2></div>
          <p className="mt-1 text-sm text-muted">{done === steps.length ? "All done — you’re a Launchly pro! 🎉" : `${done} of ${steps.length} steps complete`}</p>
          <Progress value={pct} className="mt-3" />
        </div>
        <ol className="grid flex-1 gap-2 sm:grid-cols-2 xl:grid-cols-5">
          {steps.map((s) => (
            <li key={s.label}><Link to={s.to} className={cn("flex h-full items-center gap-2.5 rounded-2xl border p-3 text-sm transition", s.done ? "border-mint/30 bg-mint/[.07] text-muted" : "border-line bg-surface text-ink hover:border-indigo/40")}>
              {s.done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-mint" /> : <Circle className="h-5 w-5 shrink-0 text-line" />}<span className={cn(s.done && "line-through")}>{s.label}</span>
            </Link></li>
          ))}
        </ol>
        <button onClick={onDismiss} className="self-start text-xs font-medium text-muted hover:text-ink lg:self-center">Dismiss</button>
      </div>
    </section>
  );
}
