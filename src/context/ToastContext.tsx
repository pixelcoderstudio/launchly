import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

type Tone = "success" | "error" | "info";
type Toast = { id: number; title: string; text?: string; tone: Tone };
type Ctx = { toast: (title: string, text?: string, tone?: Tone) => void };
const ToastContext = createContext<Ctx>({ toast: () => {} });

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const dismiss = (id: number) => setToasts((t) => t.filter((x) => x.id !== id));
  const toast = useCallback((title: string, text?: string, tone: Tone = "success") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t.slice(-3), { id, title, text, tone }]);
    setTimeout(() => dismiss(id), 3800);
  }, []);

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <ToastNotification toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function ToastNotification({ toasts, onDismiss }: { toasts: Toast[]; onDismiss: (id: number) => void }) {
  const icon = { success: <CheckCircle2 className="h-5 w-5 text-mint" />, error: <AlertCircle className="h-5 w-5 text-rose-500" />, info: <Info className="h-5 w-5 text-indigo" /> };
  return (
    <div aria-live="polite" className="fixed bottom-4 right-4 left-4 sm:left-auto z-[100] flex flex-col gap-2 sm:w-96">
      {toasts.map((t) => (
        <div key={t.id} role="status" className="animate-scale-in flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft">
          {icon[t.tone]}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-ink">{t.title}</p>
            {t.text && <p className="mt-0.5 text-sm text-muted">{t.text}</p>}
          </div>
          <button onClick={() => onDismiss(t.id)} aria-label="Dismiss notification" className="text-muted hover:text-ink"><X className="h-4 w-4" /></button>
        </div>
      ))}
    </div>
  );
}
export const useToast = () => useContext(ToastContext);
