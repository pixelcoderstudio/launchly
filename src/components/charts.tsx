import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

/** Animated grouped bar chart + optional trend line. Pure SVG, no dependencies. */
export function AnalyticsChart({ labels, series, height = 240, className, colors = ["#685BFF", "#4ED6A0"], names = ["Created", "Completed"], showLine = true }:
  { labels: string[]; series: number[][]; height?: number; className?: string; colors?: string[]; names?: string[]; showLine?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  useEffect(() => { setMounted(false); const t = setTimeout(() => setMounted(true), 30); return () => clearTimeout(t); }, [labels.join(), series.flat().join()]);
  const max = Math.max(...series.flat()) * 1.15 || 1;
  const W = 600, H = height, pad = { l: 34, r: 8, t: 12, b: 28 };
  const cw = (W - pad.l - pad.r) / labels.length;
  const bw = Math.min(18, (cw * 0.6) / series.length);
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - (mounted ? v : 0) / max);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((p) => Math.round(max * p));
  const last = series[series.length - 1];
  const linePts = last.map((v, i) => `${pad.l + cw * i + cw / 2},${y(v)}`).join(" ");
  return (
    <div className={cn("relative w-full", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible" role="img" aria-label={`Chart of ${names.join(" and ")}`}>
        {ticks.map((t) => { const yy = pad.t + (H - pad.t - pad.b) * (1 - t / max); return (
          <g key={t}><line x1={pad.l} x2={W - pad.r} y1={yy} y2={yy} stroke="currentColor" className="text-line" strokeDasharray="3 4" /><text x={pad.l - 8} y={yy + 4} textAnchor="end" className="fill-muted text-[10px]">{t}</text></g>
        ); })}
        {labels.map((l, i) => (
          <g key={l + i} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
            <rect x={pad.l + cw * i} y={pad.t} width={cw} height={H - pad.t - pad.b} fill={hover === i ? "rgba(104,91,255,.06)" : "transparent"} rx={8} />
            {series.map((s, si) => { const x = pad.l + cw * i + cw / 2 - (bw * series.length) / 2 + si * bw + 1; return (
              <rect key={si} x={x} width={bw - 3} y={y(s[i])} height={H - pad.b - y(s[i])} rx={4} fill={colors[si]} opacity={si === 0 ? 0.9 : 0.85} style={{ transition: `all .8s cubic-bezier(.2,.7,.2,1) ${i * 40}ms` }} />
            ); })}
            <text x={pad.l + cw * i + cw / 2} y={H - 8} textAnchor="middle" className="fill-muted text-[10px]">{l}</text>
          </g>
        ))}
        {showLine && <polyline points={linePts} fill="none" stroke="#A99CFF" strokeWidth={2} strokeLinejoin="round" style={{ transition: "all .8s ease" }} opacity={0.9} />}
      </svg>
      {hover !== null && (
        <div className="pointer-events-none absolute top-0 rounded-xl bg-midnight px-3 py-2 text-xs text-white shadow-xl" style={{ left: `${((pad.l + cw * hover + cw / 2) / W) * 100}%`, transform: "translateX(-50%)" }}>
          <p className="font-semibold">{labels[hover]}</p>
          {series.map((s, si) => <p key={si} className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: colors[si] }} />{names[si]}: {s[hover]}</p>)}
        </div>
      )}
      <div className="mt-2 flex gap-4 text-xs text-muted">{names.map((n, i) => <span key={n} className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: colors[i] }} />{n}</span>)}</div>
    </div>
  );
}

export function DonutChart({ value, size = 120, stroke = 12, color = "#685BFF", label }: { value: number; size?: number; stroke?: number; color?: string; label?: string }) {
  const [v, setV] = useState(0);
  useEffect(() => { const t = setTimeout(() => setV(value), 60); return () => clearTimeout(t); }, [value]);
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return (
    <div className="relative inline-grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden>
        <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" className="text-line" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v / 100)} style={{ transition: "stroke-dashoffset 1.1s cubic-bezier(.2,.7,.2,1)" }} />
      </svg>
      <div className="absolute text-center"><p className="font-display text-2xl font-bold text-ink">{Math.round(value)}%</p>{label && <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>}</div>
    </div>
  );
}

export function Sparkline({ data, color = "#685BFF", className }: { data: number[]; color?: string; className?: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((d, i) => `${(i / (data.length - 1)) * 100},${30 - ((d - min) / (max - min || 1)) * 26 - 2}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" preserveAspectRatio="none" className={cn("h-8 w-full", className)} aria-hidden>
      <defs><linearGradient id={`sg${color.slice(1)}`} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={color} stopOpacity=".35" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <polygon points={`0,30 ${pts} 100,30`} fill={`url(#sg${color.slice(1)})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
