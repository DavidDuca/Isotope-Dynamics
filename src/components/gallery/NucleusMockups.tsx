import { Activity, AlertTriangle, Atom, CheckCircle2, Cpu, Database, Gauge, Radio, ShieldCheck, Signal, Thermometer, Zap } from "lucide-react";

/* Shared chrome — a faux app window so each mockup feels like a real product screenshot */
function WindowChrome({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="absolute inset-0 flex min-h-0 flex-col bg-[#070907] text-foreground">
      <div className="flex shrink-0 items-center gap-2 border-b border-border/60 bg-background/80 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-rose-500/80" />
        <span className="h-2 w-2 rounded-full bg-amber-400/80" />
        <span className="h-2 w-2 rounded-full bg-primary/80" />
        <span className="ml-3 truncate font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
          {title}
        </span>
        <span className="ml-auto flex shrink-0 items-center gap-1 font-mono text-[9px] text-primary">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
          LIVE
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/* 1 — Operator Control Dashboard */
export function ControlDashboard() {
  return (
    <WindowChrome title="nucleus-core / reactor-01 / overview">
      <div className="grid h-full min-h-0 grid-cols-2 gap-2 p-2 sm:grid-cols-[1fr_1.4fr] sm:p-3">
        {/* Left rail KPIs */}
        <div className="flex min-h-0 flex-col gap-1.5 overflow-hidden">
          {[
            { l: "Core Temp", v: "612°C", i: Thermometer, ok: true },
            { l: "Output", v: "342 MW", i: Zap, ok: true },
            { l: "Pressure", v: "15.4 MPa", i: Gauge, ok: true },
            { l: "Coolant Δ", v: "+0.3 K/s", i: Activity, ok: false },
          ].map((k) => (
            <div key={k.l} className="min-h-0 flex-1 rounded-md border border-border/60 bg-card/60 p-1.5">
              <div className="flex items-center justify-between">
                <span className="truncate font-mono text-[8px] uppercase tracking-widest text-muted-foreground">{k.l}</span>
                <k.i className={`h-3 w-3 shrink-0 ${k.ok ? "text-primary" : "text-amber-400"}`} />
              </div>
              <div className={`mt-1 font-mono text-xs font-semibold sm:text-sm ${k.ok ? "text-primary" : "text-amber-400"}`}>{k.v}</div>
              <div className="mt-1 h-1 overflow-hidden rounded bg-border/60">
                <div className={`h-full ${k.ok ? "bg-primary" : "bg-amber-400"}`} style={{ width: k.ok ? "68%" : "82%" }} />
              </div>
            </div>
          ))}
        </div>
        {/* Right: telemetry chart + status */}
        <div className="flex min-h-0 flex-col gap-2">
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-md border border-border/60 bg-card/40 p-2">
            <div className="flex shrink-0 items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-widest text-primary">Neutron Flux · 60s</span>
              <span className="font-mono text-[8px] text-muted-foreground">nₜₕ/cm²·s</span>
            </div>
            <svg viewBox="0 0 200 80" preserveAspectRatio="none" className="mt-1 min-h-0 w-full flex-1">
              <defs>
                <linearGradient id="fluxFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--uranium)" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="var(--uranium)" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[16, 32, 48, 64].map((y) => (
                <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="currentColor" strokeOpacity="0.08" />
              ))}
              <path
                d="M0,55 L15,48 L30,52 L45,40 L60,44 L75,30 L90,36 L105,22 L120,28 L135,18 L150,24 L165,14 L180,20 L200,12 L200,80 L0,80 Z"
                fill="url(#fluxFill)"
              />
              <path
                d="M0,55 L15,48 L30,52 L45,40 L60,44 L75,30 L90,36 L105,22 L120,28 L135,18 L150,24 L165,14 L180,20 L200,12"
                fill="none"
                stroke="var(--uranium)"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <div className="shrink-0 rounded-md border border-border/60 bg-card/40 p-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-widest text-primary">Subsystems</span>
              <CheckCircle2 className="h-3 w-3 text-primary" />
            </div>
            <div className="mt-1.5 grid grid-cols-4 gap-1">
              {["RCS", "ECCS", "RPS", "CVCS", "RHR", "MSS", "FWS", "EDG"].map((s, i) => (
                <div key={s} className={`rounded border px-1 py-0.5 text-center font-mono text-[8px] ${i === 5 ? "border-amber-400/50 text-amber-400" : "border-primary/40 text-primary"}`}>
                  {s}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

/* 2 — 3D Atomic Visualization (animated SVG) */
export function AtomicViz() {
  return (
    <WindowChrome title="nucleus-core / viz / isotope-uranium-235">
      <div className="relative h-full w-full">
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <svg viewBox="-100 -100 200 200" className="h-full w-full max-h-full">
            <circle cx="0" cy="0" r="18" fill="var(--uranium)" opacity="0.18" />
            <circle cx="0" cy="0" r="10" fill="var(--uranium)" opacity="0.35" />
            <circle cx="0" cy="0" r="6" fill="var(--uranium)" />
            {[
              { rx: 40, ry: 14, rot: 0 },
              { rx: 60, ry: 20, rot: 60 },
              { rx: 78, ry: 26, rot: 120 },
              { rx: 92, ry: 32, rot: 30 },
            ].map((o, i) => (
              <g key={i} transform={`rotate(${o.rot})`}>
                <ellipse cx="0" cy="0" rx={o.rx} ry={o.ry} fill="none" stroke="var(--uranium)" strokeOpacity="0.3" strokeWidth="0.6" />
                <circle r="2.2" fill="var(--uranium)">
                  <animateMotion dur={`${3 + i}s`} repeatCount="indefinite" path={`M ${o.rx} 0 A ${o.rx} ${o.ry} 0 1 1 -${o.rx} 0 A ${o.rx} ${o.ry} 0 1 1 ${o.rx} 0`} />
                </circle>
              </g>
            ))}
          </svg>
        </div>
        <div className="absolute left-3 top-3 space-y-1 font-mono text-[8px] uppercase tracking-widest text-primary">
          <div>ISOTOPE · U-235</div>
          <div className="text-muted-foreground">PROTONS 92 · NEUTRONS 143</div>
          <div className="text-muted-foreground">HALF-LIFE 7.04×10⁸ y</div>
        </div>
        <div className="absolute right-3 bottom-3 rounded border border-primary/40 bg-background/70 px-2 py-1 font-mono text-[8px] text-primary backdrop-blur">
          fission ready · k = 1.002
        </div>
      </div>
    </WindowChrome>
  );
}

/* 3 — Fleet Telemetry Mesh */
export function FleetTelemetry() {
  const sites = [
    { x: 18, y: 38, name: "Bruce-A" },
    { x: 28, y: 42, name: "Vogtle-3" },
    { x: 48, y: 35, name: "Olkiluoto" },
    { x: 54, y: 44, name: "Civaux" },
    { x: 68, y: 48, name: "Kashiwazaki" },
    { x: 73, y: 56, name: "Barakah-2" },
    { x: 82, y: 64, name: "Shidao" },
  ];
  return (
    <WindowChrome title="nucleus-core / fleet / global-mesh">
      <div className="flex h-full min-h-0 w-full flex-col gap-2 p-3">
        <div className="flex shrink-0 items-center justify-between">
          <span className="truncate font-mono text-[9px] uppercase tracking-widest text-primary">7 Sites · 19 Reactors Online</span>
          <span className="flex shrink-0 items-center gap-1 font-mono text-[8px] text-muted-foreground">
            <Signal className="h-3 w-3 text-primary" /> 14ms p50
          </span>
        </div>
        <div className="relative min-h-0 w-full flex-1 overflow-hidden rounded-md border border-border/60 bg-card/40">
          <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <defs>
              <pattern id="dots" width="2" height="2" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.35" fill="var(--uranium)" opacity="0.25" />
              </pattern>
            </defs>
            <rect width="100" height="60" fill="url(#dots)" />
            {sites.slice(1).map((s, i) => {
              const a = sites[0];
              return (
                <path
                  key={i}
                  d={`M ${a.x} ${a.y} Q ${(a.x + s.x) / 2} ${Math.min(a.y, s.y) - 10} ${s.x} ${s.y}`}
                  fill="none"
                  stroke="var(--uranium)"
                  strokeOpacity="0.3"
                  strokeWidth="0.3"
                  strokeDasharray="1 1"
                />
              );
            })}
            {sites.map((s) => (
              <g key={s.name}>
                <circle cx={s.x} cy={s.y} r="2.5" fill="var(--uranium)" opacity="0.25">
                  <animate attributeName="r" values="2;5;2" dur="2.4s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" />
                </circle>
                <circle cx={s.x} cy={s.y} r="1.1" fill="var(--uranium)" />
              </g>
            ))}
          </svg>
        </div>
        <div className="grid shrink-0 grid-cols-3 gap-2 font-mono text-[8px]">
          <div className="rounded border border-border/60 bg-card/40 px-2 py-1">
            <div className="truncate text-muted-foreground">FLEET OUTPUT</div>
            <div className="text-primary text-xs sm:text-sm">6.42 GW</div>
          </div>
          <div className="rounded border border-border/60 bg-card/40 px-2 py-1">
            <div className="truncate text-muted-foreground">CAPACITY</div>
            <div className="text-primary text-xs sm:text-sm">93.1%</div>
          </div>
          <div className="rounded border border-amber-400/40 bg-card/40 px-2 py-1">
            <div className="truncate text-muted-foreground">ALERTS</div>
            <div className="text-amber-400 text-xs sm:text-sm">2 adv.</div>
          </div>
        </div>
      </div>
    </WindowChrome>
  );
}

/* 4 — Edge Gateway Rack */
export function EdgeGateway() {
  return (
    <WindowChrome title="nucleus-core / edge / gateway-rack-render">
      <div className="relative flex h-full w-full items-stretch justify-center p-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="relative flex h-full w-[55%] min-w-[140px] flex-col rounded-lg border border-primary/40 bg-gradient-to-b from-[#0d0f0d] to-[#050605] p-2 shadow-[0_0_60px_-10px_var(--uranium)]">
          <div className="flex min-h-0 flex-1 flex-col gap-1 overflow-hidden">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className="flex min-h-0 flex-1 items-center gap-2 rounded-sm border border-border/70 bg-card/60 px-2"
              >
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary uranium-glow" />
                  <span className={`h-1.5 w-1.5 rounded-full ${i === 3 ? "bg-amber-400" : "bg-primary/40"}`} />
                </div>
                <div className="flex flex-1 gap-0.5 overflow-hidden">
                  {Array.from({ length: 10 }).map((__, j) => (
                    <span key={j} className="h-2 w-1 rounded-sm bg-border/80" />
                  ))}
                </div>
                <span className="font-mono text-[7px] uppercase text-muted-foreground">NX-{i + 1}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex shrink-0 items-center justify-between border-t border-border/60 pt-2 font-mono text-[8px] uppercase text-primary">
            <span className="flex items-center gap-1"><Cpu className="h-3 w-3" /> EDGE</span>
            <span>v4.2</span>
          </div>
        </div>
        <div className="absolute right-3 top-3 space-y-0.5 font-mono text-[8px] uppercase text-muted-foreground">
          <div className="text-primary">SPEC</div>
          <div>· 64-core ARM</div>
          <div>· 512GB ECC</div>
          <div>· Class 1E</div>
          <div>· -40/+85°C</div>
        </div>
      </div>
    </WindowChrome>
  );
}

/* 5 — Verified Material Ledger */
export function MaterialLedger() {
  const rows = [
    { id: "U235-0042", from: "Cameco·CA", to: "Vogtle-3", status: "VERIFIED" },
    { id: "U235-0043", from: "Orano·FR", to: "Civaux", status: "VERIFIED" },
    { id: "U235-0044", from: "Kazatom·KZ", to: "Barakah-2", status: "PENDING" },
    { id: "U235-0045", from: "Cameco·CA", to: "Bruce-A", status: "VERIFIED" },
    { id: "U235-0046", from: "Urenco·UK", to: "Olkiluoto", status: "VERIFIED" },
  ];
  return (
    <WindowChrome title="nucleus-core / compliance / chain-of-custody">
      <div className="flex h-full min-h-0 flex-col p-3">
        <div className="mb-2 flex shrink-0 items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-primary">
            <ShieldCheck className="h-3 w-3 shrink-0" /> <span className="truncate">Material Ledger</span>
          </span>
          <span className="shrink-0 font-mono text-[8px] text-muted-foreground">#284,901</span>
        </div>
        <div className="grid shrink-0 grid-cols-[1.1fr_1.2fr_1fr_0.9fr] gap-2 border-b border-border/60 pb-1 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">
          <span>BATCH</span><span>ORIGIN</span><span>DEST</span><span>STATUS</span>
        </div>
        <div className="min-h-0 flex-1 overflow-hidden">
          {rows.map((r) => (
            <div key={r.id} className="grid grid-cols-[1.1fr_1.2fr_1fr_0.9fr] gap-2 border-b border-border/40 py-1 font-mono text-[9px]">
              <span className="truncate text-primary">{r.id}</span>
              <span className="truncate text-foreground/80">{r.from}</span>
              <span className="truncate text-foreground/80">{r.to}</span>
              <span className={`flex items-center gap-1 ${r.status === "VERIFIED" ? "text-primary" : "text-amber-400"}`}>
                {r.status === "VERIFIED" ? <CheckCircle2 className="h-2.5 w-2.5 shrink-0" /> : <AlertTriangle className="h-2.5 w-2.5 shrink-0" />}
                <span className="truncate">{r.status}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="mt-2 flex shrink-0 items-center justify-between gap-2 rounded-md border border-primary/40 bg-primary/5 px-2 py-1.5 font-mono text-[8px] uppercase text-primary">
          <span className="truncate">HASH 0x9af3…b21e</span>
          <span className="shrink-0">SIGNED · IAEA</span>
        </div>
      </div>
    </WindowChrome>
  );
}

/* 6 — Data Lake architecture diagram */
export function DataLake() {
  const Box = ({ x, y, w, h, label, sub }: { x: number; y: number; w: number; h: number; label: string; sub?: string }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" fill="var(--card)" stroke="var(--uranium)" strokeOpacity="0.5" strokeWidth="0.4" />
      <text x={x + w / 2} y={y + h / 2 - 1} textAnchor="middle" fill="var(--uranium)" fontSize="3.2" fontFamily="monospace">{label}</text>
      {sub && <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" fill="currentColor" opacity="0.5" fontSize="2.4" fontFamily="monospace">{sub}</text>}
    </g>
  );
  return (
    <WindowChrome title="nucleus-core / architecture / time-series-lake">
      <div className="flex h-full min-h-0 w-full flex-col p-3">
        <div className="mb-1 flex shrink-0 items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-primary">
            <Database className="h-3 w-3" /> Petabyte Time-Series Store
          </span>
          <span className="font-mono text-[8px] text-muted-foreground">retention 30y</span>
        </div>
        <svg viewBox="0 0 100 65" preserveAspectRatio="xMidYMid meet" className="min-h-0 w-full flex-1">
          {[14, 28, 42].map((y) => (
            <line key={y} x1="22" y1={y} x2="38" y2={y} stroke="var(--uranium)" strokeOpacity="0.45" strokeDasharray="1 1" strokeWidth="0.3" />
          ))}
          <line x1="22" y1="55" x2="38" y2="48" stroke="var(--uranium)" strokeOpacity="0.45" strokeDasharray="1 1" strokeWidth="0.3" />
          <line x1="62" y1="28" x2="78" y2="28" stroke="var(--uranium)" strokeOpacity="0.45" strokeDasharray="1 1" strokeWidth="0.3" />
          <line x1="50" y1="35" x2="50" y2="44" stroke="var(--uranium)" strokeOpacity="0.45" strokeDasharray="1 1" strokeWidth="0.3" />

          <Box x={2} y={10} w={20} h={8} label="SCADA" sub="2.4M pts/s" />
          <Box x={2} y={24} w={20} h={8} label="SENSORS" sub="118K nodes" />
          <Box x={2} y={38} w={20} h={8} label="VIDEO" sub="4K streams" />
          <Box x={2} y={52} w={20} h={6} label="LOGS" />

          <Box x={38} y={22} w={24} h={14} label="INGEST" sub="kafka · 1M/s" />
          <Box x={78} y={22} w={20} h={14} label="LAKE" sub="14.2 PB" />
          <Box x={38} y={44} w={24} h={9} label="AI PREDICTIONS" sub="anomaly · forecast" />
        </svg>
      </div>
    </WindowChrome>
  );
}

/* 7 — Live Alerts feed */
export function AlertsConsole() {
  const items = [
    { t: "12:04:18", lvl: "INFO", msg: "Reactor-04 secondary loop nominal", c: "text-primary" },
    { t: "12:04:09", lvl: "WARN", msg: "Coolant ΔT trending +0.3 K/s", c: "text-amber-400" },
    { t: "12:03:51", lvl: "INFO", msg: "Maintenance scheduled · Vogtle-3", c: "text-primary" },
    { t: "12:03:22", lvl: "OK", msg: "Model retrained · accuracy 99.7%", c: "text-primary" },
    { t: "12:02:47", lvl: "INFO", msg: "Operator S. Chen authenticated", c: "text-primary" },
    { t: "12:02:11", lvl: "WARN", msg: "Pump-B vibration above 3σ", c: "text-amber-400" },
  ];
  return (
    <WindowChrome title="nucleus-core / ops / live-alerts">
      <div className="flex h-full min-h-0 flex-col p-3">
        <div className="mb-2 flex shrink-0 items-center gap-2">
          <Radio className="h-3 w-3 shrink-0 text-primary" />
          <span className="truncate font-mono text-[9px] uppercase tracking-widest text-primary">Live Alert Stream</span>
          <span className="ml-auto shrink-0 font-mono text-[8px] text-muted-foreground">240/min</span>
        </div>
        <div className="min-h-0 flex-1 space-y-1 overflow-hidden font-mono text-[9px]">
          {items.map((i, idx) => (
            <div key={idx} className="flex items-start gap-2 rounded border border-border/40 bg-card/40 px-2 py-1">
              <span className="shrink-0 text-muted-foreground">{i.t}</span>
              <span className={`w-9 shrink-0 ${i.c}`}>{i.lvl}</span>
              <span className="truncate text-foreground/80">{i.msg}</span>
            </div>
          ))}
        </div>
      </div>
    </WindowChrome>
  );
}

/* 8 — Predictive Maintenance card */
export function PredictiveMaintenance() {
  return (
    <WindowChrome title="nucleus-core / ai / predictive-maintenance">
      <div className="flex h-full min-h-0 flex-col gap-2 p-3">
        <div className="flex shrink-0 items-center justify-between gap-2">
          <span className="truncate font-mono text-[9px] uppercase tracking-widest text-primary">Pump-B Health</span>
          <span className="shrink-0 rounded border border-amber-400/50 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[8px] uppercase text-amber-400">action soon</span>
        </div>
        <div className="grid shrink-0 grid-cols-3 gap-2">
          {[
            { l: "Fail prob 30d", v: "12.4%" },
            { l: "Action", v: "Inspect" },
            { l: "Confidence", v: "97%" },
          ].map((s) => (
            <div key={s.l} className="rounded border border-border/60 bg-card/40 p-1.5">
              <div className="truncate font-mono text-[7px] uppercase text-muted-foreground">{s.l}</div>
              <div className="mt-0.5 truncate font-mono text-[11px] text-primary">{s.v}</div>
            </div>
          ))}
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-md border border-border/60 bg-card/40 p-2">
          <span className="shrink-0 font-mono text-[8px] uppercase tracking-widest text-muted-foreground">Vibration · 24h</span>
          <svg viewBox="0 0 200 70" preserveAspectRatio="none" className="mt-1 min-h-0 w-full flex-1">
            {Array.from({ length: 40 }).map((_, i) => {
              const h = 10 + Math.sin(i * 0.6) * 6 + (i > 28 ? (i - 28) * 1.6 : 0);
              return <rect key={i} x={i * 5} y={60 - h} width="3.4" height={h} fill="var(--uranium)" opacity={i > 32 ? 1 : 0.4} />;
            })}
            <line x1="0" y1="40" x2="200" y2="40" stroke="rgb(245 158 11)" strokeOpacity="0.5" strokeDasharray="2 2" strokeWidth="0.5" />
            <text x="2" y="38" fill="rgb(245 158 11)" fontSize="5" fontFamily="monospace">3σ threshold</text>
          </svg>
        </div>
      </div>
    </WindowChrome>
  );
}

/* Hero promotional card */
export function NucleusHero() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#0a0d0a] via-background to-[#050605]">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative flex h-full min-h-0 flex-col justify-between gap-3 p-4 sm:p-5">
        <div className="flex shrink-0 items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Atom className="h-5 w-5 shrink-0 text-primary" />
            <span className="truncate font-mono text-[10px] uppercase tracking-widest text-primary">Nucleus Core™</span>
          </div>
          <span className="shrink-0 rounded-full border border-primary/40 bg-background/60 px-2 py-0.5 font-mono text-[8px] uppercase text-primary backdrop-blur">v4.2 · stable</span>
        </div>
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-tight tracking-tight sm:text-2xl">
            The operating system for{" "}
            <span className="text-primary text-glow">civil nuclear power.</span>
          </h3>
          <p className="mt-2 max-w-md text-[11px] text-muted-foreground sm:text-xs">
            One platform unifying telemetry, predictive AI, regulator-ready compliance,
            and operator interfaces — across every reactor in the fleet.
          </p>
        </div>
        <div className="grid shrink-0 grid-cols-4 gap-2 font-mono text-[9px]">
          {[
            { l: "UPTIME", v: "99.999%" },
            { l: "SITES", v: "7" },
            { l: "DATA", v: "14.2 PB" },
            { l: "LATENCY", v: "14ms" },
          ].map((s) => (
            <div key={s.l} className="rounded border border-border/60 bg-card/40 p-1.5">
              <div className="truncate text-muted-foreground">{s.l}</div>
              <div className="truncate text-primary text-xs sm:text-sm">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Lookup map */
export const NucleusMockups = {
  hero: NucleusHero,
  dashboard: ControlDashboard,
  atom: AtomicViz,
  fleet: FleetTelemetry,
  edge: EdgeGateway,
  ledger: MaterialLedger,
  lake: DataLake,
  alerts: AlertsConsole,
  maintenance: PredictiveMaintenance,
} as const;

export type MockupKey = keyof typeof NucleusMockups;
