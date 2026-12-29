// DEMO account context. Simulated frontend session only — no real authentication.
// Passwords are never stored anywhere.
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { storage } from "../utils/storage";

export type PlanId = "starter" | "growth" | "scale";
export type DemoUser = { name: string; email: string; avatar: number };
export type Prefs = { emailDigest: boolean; mentions: boolean; deadlines: boolean; productNews: boolean; weeklyReport: boolean };

type Ctx = {
  user: DemoUser | null;
  plan: PlanId;
  billing: "monthly" | "annual";
  prefs: Prefs;
  signIn: (email: string, name?: string, remember?: boolean) => void;
  signOut: () => void;
  updateUser: (u: Partial<DemoUser>) => void;
  setPlan: (p: PlanId, billing?: "monthly" | "annual") => void;
  setPrefs: (p: Prefs) => void;
  resetAccount: () => void;
};

const DEFAULT_PREFS: Prefs = { emailDigest: true, mentions: true, deadlines: true, productNews: false, weeklyReport: true };
const GUEST: DemoUser = { name: "Alex Rivera", email: "alex@demo.launchly", avatar: 0 };
const AuthContext = createContext<Ctx>(null as unknown as Ctx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => storage.get<DemoUser | null>("session", null) ?? (sessionStorage.getItem("launchly:tmp") ? JSON.parse(sessionStorage.getItem("launchly:tmp")!) : null));
  const [plan, setPlanState] = useState<PlanId>(() => storage.get<PlanId>("plan", "growth"));
  const [billing, setBilling] = useState<"monthly" | "annual">(() => storage.get("billing", "annual"));
  const [prefs, setPrefsState] = useState<Prefs>(() => storage.get("prefs", DEFAULT_PREFS));
  const [remember, setRemember] = useState(() => storage.get("remember", true));

  useEffect(() => {
    if (user && remember) storage.set("session", user);
    else storage.remove("session");
    if (user && !remember) sessionStorage.setItem("launchly:tmp", JSON.stringify(user));
    if (!user) sessionStorage.removeItem("launchly:tmp");
  }, [user, remember]);
  useEffect(() => storage.set("plan", plan), [plan]);
  useEffect(() => storage.set("billing", billing), [billing]);
  useEffect(() => storage.set("prefs", prefs), [prefs]);

  const value: Ctx = {
    user, plan, billing, prefs,
    signIn: (email, name, rem = true) => {
      setRemember(rem); storage.set("remember", rem);
      const derived = name || email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      setUser({ name: derived || GUEST.name, email, avatar: user?.avatar ?? 0 });
    },
    signOut: () => setUser(null),
    updateUser: (u) => setUser((prev) => ({ ...(prev ?? GUEST), ...u })),
    setPlan: (p, b) => { setPlanState(p); if (b) setBilling(b); },
    setPrefs: setPrefsState,
    resetAccount: () => { setPlanState("growth"); setBilling("annual"); setPrefsState(DEFAULT_PREFS); setUser((u) => (u ? { ...u, avatar: 0 } : u)); },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
export const DEMO_GUEST = GUEST;
