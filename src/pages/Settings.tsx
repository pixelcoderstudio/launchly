import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { User, Palette, Bell, CreditCard, RotateCcw, LogOut, Sun, Moon, Monitor, Check, LogIn } from "lucide-react";
import { useSEO } from "../hooks";
import { Avatar, Button, DemoLabel, Field, inputCls, Modal, Toggle } from "../components/ui";
import { Container } from "../components/marketing";
import { useAuth, DEMO_GUEST, type Prefs } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useDemoData } from "../context/DemoDataContext";
import { useToast } from "../context/ToastContext";
import { PORTRAITS } from "../data/images";
import { PLANS } from "../data/content";
import { planPrice } from "../components/marketing";
import { storage } from "../utils/storage";
import { cn } from "../utils/cn";

const SECTIONS = [["profile", "Profile", User], ["appearance", "Appearance", Palette], ["notifications", "Notifications", Bell], ["plan", "Plan", CreditCard], ["data", "Demo data", RotateCcw]] as const;

export default function Settings() {
  useSEO("Account Settings", "Manage your Launchly demo profile, theme, notifications and plan.");
  const { user, updateUser, plan, billing, setPlan, prefs, setPrefs, signOut, resetAccount } = useAuth();
  const { theme, setTheme } = useTheme();
  const { resetDemo } = useDemoData();
  const { toast } = useToast();
  const nav = useNavigate();
  const me = user ?? DEMO_GUEST;
  const [name, setName] = useState(me.name);
  const [avatar, setAvatar] = useState(me.avatar);
  const [nameErr, setNameErr] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [section, setSection] = useState("profile");

  const saveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) { setNameErr("Display name must be at least 2 characters."); return; }
    setNameErr(""); updateUser({ name: name.trim(), avatar });
    toast("Profile saved", "Stored locally in your browser.");
  };
  const prefLabels: [keyof Prefs, string, string][] = [["emailDigest", "Daily email digest", "A summary of activity each morning"], ["mentions", "Mentions & comments", "When someone @mentions you"], ["deadlines", "Deadline reminders", "24 hours before tasks are due"], ["weeklyReport", "Weekly performance report", "Every Monday morning"], ["productNews", "Product news", "New features and tips"]];

  return (
    <section className="bg-soft pb-24 pt-32 sm:pt-40">
      <Container className="max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div><DemoLabel>Demo account settings</DemoLabel><h1 className="mt-3 text-3xl font-bold text-ink sm:text-4xl">Settings</h1><p className="mt-1 text-muted">Non-sensitive preferences are saved to LocalStorage. Passwords are never stored.</p></div>
          {!user && <Button to="/signin" variant="secondary"><LogIn className="h-4 w-4" />Demo sign in</Button>}
        </div>
        <div className="grid gap-6 lg:grid-cols-12">
          <nav aria-label="Settings sections" className="lg:col-span-3">
            <div className="flex gap-1 overflow-x-auto rounded-2xl border border-line bg-surface p-2 no-scrollbar lg:sticky lg:top-28 lg:flex-col">
              {SECTIONS.map(([id, l, I]) => <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); setSection(id); document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }} className={cn("flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition", section === id ? "bg-tint text-indigo" : "text-muted hover:text-ink")}><I className="h-4 w-4" />{l}</a>)}
              <button onClick={() => { signOut(); toast("Signed out", "Your demo session has ended.", "info"); nav("/"); }} disabled={!user} className="flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-500 hover:bg-rose-500/5 disabled:opacity-40"><LogOut className="h-4 w-4" />Sign out</button>
            </div>
          </nav>
          <div className="space-y-6 lg:col-span-9">
            <form id="profile" onSubmit={saveProfile} className="scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8" noValidate>
              <h2 className="text-xl font-bold text-ink">Profile</h2><p className="text-sm text-muted">How you appear in the demo workspace.</p>
              <div className="mt-6 flex items-center gap-4"><Avatar src={PORTRAITS[avatar]} name={name || "U"} size={72} ring={false} /><div><p className="font-semibold text-ink">{name || "—"}</p><p className="text-sm text-muted">{me.email}</p></div></div>
              <p className="mb-2 mt-6 text-sm font-medium text-ink">Choose avatar</p>
              <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Avatar">
                {PORTRAITS.slice(0, 8).map((p, i) => <button type="button" key={i} role="radio" aria-checked={avatar === i} onClick={() => setAvatar(i)} className={cn("relative rounded-full transition", avatar === i ? "ring-4 ring-indigo ring-offset-2 ring-offset-surface" : "opacity-70 hover:opacity-100")}><Avatar src={p} name={`Avatar ${i + 1}`} size={52} ring={false} />{avatar === i && <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-indigo text-white"><Check className="h-3 w-3" /></span>}</button>)}
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field id="s-name" label="Display name" error={nameErr}><input id="s-name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls(nameErr)} /></Field>
                <Field id="s-email" label="Email" hint="Email is display-only in the demo."><input id="s-email" value={me.email} readOnly className={cn(inputCls(), "cursor-not-allowed bg-soft text-muted")} /></Field>
              </div>
              <div className="mt-6 flex justify-end"><Button type="submit">Save profile</Button></div>
            </form>

            <div id="appearance" className="scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink">Theme preference</h2><p className="text-sm text-muted">Applies across the website and dashboard.</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3" role="radiogroup" aria-label="Theme">
                {([["light", "Light", Sun], ["dark", "Dark", Moon], ["system", "System", Monitor]] as const).map(([k, l, I]) => (
                  <button key={k} role="radio" aria-checked={theme === k} onClick={() => { setTheme(k); toast(`Theme: ${l}`); }} className={cn("overflow-hidden rounded-2xl border-2 text-left transition", theme === k ? "border-indigo" : "border-line hover:border-indigo/30")}>
                    <div className={cn("h-20 p-3", k === "light" ? "bg-[#f6f7fb]" : k === "dark" ? "bg-[#111329]" : "bg-gradient-to-r from-[#f6f7fb] to-[#111329]")}><div className={cn("h-full w-2/3 rounded-lg", k === "dark" ? "bg-[#191b3a]" : "bg-white shadow")} /></div>
                    <div className="flex items-center gap-2 p-3 text-sm font-semibold text-ink"><I className="h-4 w-4" />{l}{theme === k && <Check className="ml-auto h-4 w-4 text-indigo" />}</div>
                  </button>
                ))}
              </div>
            </div>

            <div id="notifications" className="scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink">Notification preferences</h2><p className="text-sm text-muted">Demo preferences — no real emails are sent.</p>
              <ul className="mt-4 divide-y divide-line">
                {prefLabels.map(([k, l, d]) => <li key={k} className="flex items-center justify-between gap-4 py-4"><div><p className="font-medium text-ink">{l}</p><p className="text-sm text-muted">{d}</p></div><Toggle checked={prefs[k]} onChange={(v) => { setPrefs({ ...prefs, [k]: v }); toast("Preference saved"); }} label={l} /></li>)}
              </ul>
            </div>

            <div id="plan" className="scroll-mt-28 rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-bold text-ink">Subscription plan</h2><p className="text-sm text-muted">Demo selection — no payment involved.</p></div><Button to="/pricing" variant="secondary" size="sm">Compare plans</Button></div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {PLANS.map((p) => (
                  <button key={p.id} onClick={() => { setPlan(p.id); toast(`${p.name} plan selected`, "Saved to your demo account."); }} aria-pressed={plan === p.id} className={cn("rounded-2xl border-2 p-4 text-left transition", plan === p.id ? "border-indigo bg-tint" : "border-line hover:border-indigo/30")}>
                    <div className="flex items-center justify-between"><p className="font-display font-bold text-ink">{p.name}</p>{plan === p.id && <span className="grid h-5 w-5 place-items-center rounded-full bg-indigo text-white"><Check className="h-3 w-3" /></span>}</div>
                    <p className="mt-1 text-2xl font-bold text-ink">${planPrice(p, billing)}<span className="text-xs font-normal text-muted">/user/mo</span></p>
                    <p className="text-xs text-muted capitalize">{billing} billing (demo)</p>
                  </button>
                ))}
              </div>
            </div>

            <div id="data" className="scroll-mt-28 rounded-3xl border border-rose-300/40 bg-surface p-6 sm:p-8">
              <h2 className="text-xl font-bold text-ink">Reset demo data</h2>
              <p className="mt-1 text-sm text-muted">Restore the original sample projects, tasks, integrations, notifications and preferences. Your session stays active.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button onClick={() => setConfirm(true)} className="inline-flex h-11 items-center gap-2 rounded-full bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-600"><RotateCcw className="h-4 w-4" />Reset demo data</button>
                <Button variant="secondary" onClick={() => { signOut(); nav("/signin"); }} disabled={!user}><LogOut className="h-4 w-4" />Sign out</Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Reset all demo data?" size="sm">
        <p className="text-sm text-muted">This restores all sample content and default preferences. Any projects or tasks you created will be removed.</p>
        <div className="mt-6 flex justify-end gap-2"><Button variant="secondary" onClick={() => setConfirm(false)}>Cancel</Button><button onClick={() => { resetDemo(); resetAccount(); storage.set("theme", "light"); setTheme("light"); setAvatar(0); setConfirm(false); toast("Demo data reset", "Sample content restored."); }} className="h-11 rounded-full bg-rose-500 px-5 text-sm font-semibold text-white hover:bg-rose-600">Reset</button></div>
      </Modal>
    </section>
  );
}
