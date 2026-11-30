// Landing "interface" section — three mocked product screens (editor,
// metrics, failure analysis) to showcase the look and feel of the app.
import { AlertTriangle, Cpu, Network, Terminal } from "lucide-react";
import { BRAND_ACCENTS } from "@/lib/constants";

const SCREENS = [
  {
    title: "Architecture Editor",
    desc: "A visual canvas with the density and keyboard ergonomics of a real IDE.",
    icon: Network,
    accent: BRAND_ACCENTS.primary,
    mock: "editor",
  },
  {
    title: "Run Metrics",
    desc: "Request, latency, queue, and failure metrics from your simulation runs.",
    icon: Cpu,
    accent: BRAND_ACCENTS.cyan,
    mock: "observability",
  },
  {
    title: "Failure Analysis",
    desc: "Inspect component health and failure breakdowns after a run.",
    icon: AlertTriangle,
    accent: BRAND_ACCENTS.warning,
    mock: "chaos",
  },
];

function MockEditor() {
  return (
    <div className="flex h-full">
      {/* left panel */}
      <div className="w-36 border-r border-border bg-card p-2 space-y-1">
        {[
          "Load Balancer",
          "API Gateway",
          "Service",
          "Database",
          "Cache",
          "Queue",
          "Worker",
          "Object Storage",
          "External API",
        ].map((n, i) => (
          <div
            key={n}
            className={`flex items-center gap-1.5 px-2 py-1 rounded text-[10px] font-mono ${
              i === 2
                ? "bg-primary/10 border border-primary/30 text-primary"
                : "text-muted-foreground hover:bg-muted border border-transparent"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-sm border border-border-strong" />
            {n}
          </div>
        ))}
      </div>
      {/* canvas */}
        <div className="flex-1 relative bg-grid">
        <svg className="absolute inset-0 w-full h-full">
          <line
            x1="60"
            y1="50"
            x2="140"
            y2="50"
            stroke="#2a2a32"
            strokeWidth="1"
          />
          <line
            x1="140"
            y1="50"
            x2="220"
            y2="30"
            stroke="#2a2a32"
            strokeWidth="1"
          />
          <line
            x1="140"
            y1="50"
            x2="220"
            y2="70"
            stroke="#2a2a32"
            strokeWidth="1"
          />
          <line
            x1="220"
            y1="30"
            x2="300"
            y2="30"
            stroke="#2a2a32"
            strokeWidth="1"
          />
          <line
            x1="220"
            y1="70"
            x2="300"
            y2="70"
            stroke="#2a2a32"
            strokeWidth="1"
          />
        </svg>
        {[
          { x: 20, y: 35, label: "LB", c: BRAND_ACCENTS.primary },
          { x: 100, y: 35, label: "GW", c: BRAND_ACCENTS.primary },
          { x: 180, y: 15, label: "svc", c: BRAND_ACCENTS.primary },
          { x: 180, y: 55, label: "svc", c: BRAND_ACCENTS.warning },
          { x: 260, y: 15, label: "db", c: BRAND_ACCENTS.primary },
          { x: 260, y: 55, label: "cache", c: BRAND_ACCENTS.primary },
        ].map((n, i) => (
          <div
            key={i}
            className="absolute w-12 h-8 bg-card border border-border rounded text-[8px] font-mono flex items-center justify-center"
            style={{ left: n.x, top: n.y, borderColor: n.c }}
          >
            <span
              className="w-1 h-1 rounded-full mr-1"
              style={{ background: n.c }}
            />
            {n.label}
          </div>
        ))}
      </div>
      {/* right panel */}
      <div className="w-32 border-l border-border bg-card p-2">
        <div className="text-[8px] font-mono text-muted-foreground mb-1.5 uppercase">
          Properties
        </div>
        {[
          ["type", "c5.2xlarge"],
          ["replicas", "4"],
          ["cpu", "72%"],
          ["mem", "61%"],
          ["pool", "48/50"],
        ].map(([k, v]) => (
          <div
            key={k}
            className="flex justify-between text-[9px] font-mono py-0.5"
          >
            <span className="text-muted-foreground">{k}</span>
            <span className="text-foreground">{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockObservability() {
  const bars = [
    40, 65, 52, 78, 45, 82, 60, 71, 55, 88, 63, 74, 50, 67, 80, 58, 72, 45, 66,
    79,
  ];
  return (
    <div className="p-3 space-y-2 h-full">
      <div className="grid grid-cols-4 gap-2">
        {[
          { l: "rps", v: "12.4k", c: BRAND_ACCENTS.primary },
          { l: "p99", v: "48ms", c: BRAND_ACCENTS.warning },
          { l: "err", v: "0.3%", c: BRAND_ACCENTS.danger },
          { l: "sat", v: "67%", c: BRAND_ACCENTS.cyan },
        ].map((m) => (
          <div
            key={m.l}
            className="bg-card border border-border rounded px-2 py-1.5"
          >
            <div className="text-[8px] font-mono text-muted-foreground">{m.l}</div>
            <div
              className="text-sm font-mono font-semibold"
              style={{ color: m.c }}
            >
              {m.v}
            </div>
          </div>
        ))}
      </div>
      {/* chart */}
      <div className="bg-card border border-border rounded p-2 h-24">
        <div className="text-[8px] font-mono text-muted-foreground mb-1">
          throughput / 60s
        </div>
        <div className="flex items-end gap-px h-14">
          {bars.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
                style={{
                  height: `${h}%`,
                  background: `linear-gradient(to top, ${BRAND_ACCENTS.primary}55, ${BRAND_ACCENTS.primary})`,
                }}
            />
          ))}
        </div>
      </div>
      {/* sparklines */}
      <div className="grid grid-cols-2 gap-2">
        {["cpu.utilization", "mem.utilization"].map((l) => (
          <div key={l} className="bg-card border border-border rounded p-2">
            <div className="text-[8px] font-mono text-muted-foreground mb-1">{l}</div>
            <svg className="w-full h-8" viewBox="0 0 100 32">
              <polyline
                fill="none"
                stroke={BRAND_ACCENTS.cyan}
                strokeWidth="1"
                points="0,20 10,15 20,18 30,10 40,14 50,8 60,12 70,6 80,10 90,4 100,8"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockFailures() {
  return (
    <div className="p-3 h-full font-mono text-[10px]">
      <div className="flex items-center gap-1.5 mb-2">
        <Terminal className="w-3 h-3 text-accent" />
        <span className="text-muted-foreground">simulation@run:~$</span>
      </div>
      <div className="space-y-0.5 text-muted-foreground">
          <div className="text-primary">
            $ observe --run latest --breakdown failures
        </div>
        <div className="text-muted-foreground">
          {" "}
          → run completed (seed 42)
        </div>
        <div className="text-muted-foreground"> → summarising component health...</div>
        <div className="text-accent">
          {" "}
          ⚠ payments-svc p95 rose (142ms → 380ms)
        </div>
        <div className="text-danger">
          {" "}
          ✗ queue backlog growing: 1.2k → 4.8k msgs
        </div>
        <div className="text-danger">
          {" "}
          ✗ worker pool saturated: 6/6 replicas at 94% cpu
        </div>
        <div className="text-accent">
          {" "}
          ⚠ autoscaler triggered: scaling workers 6 → 9
        </div>
          <div className="text-primary"> ✓ recovery detected after 47s</div>
        <div className="text-muted-foreground">
          {" "}
          → failure breakdown ready
        </div>
        <div className="text-muted-foreground mt-1">
          $ <span className="animate-blink">█</span>
        </div>
      </div>
    </div>
  );
}

// ArchitecturePreview — renders the section header and the grid of mocked
// product screens, each rendered by its own mock component.
export function ArchitecturePreview() {
  return (
    <section id="architectures" className="relative py-24 border-t border-border">
      <div className="max-w-[1600px] mx-auto px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground mb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-primary">
                Interface
              </span>
          </div>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built like the tools you already trust.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {SCREENS.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="bg-card border border-border rounded-lg overflow-hidden group hover:border-border-strong transition-colors"
              >
                {/* window chrome */}
                <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-card">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-muted" />
                    <span className="w-2.5 h-2.5 rounded-full bg-muted" />
                    <span className="w-2.5 h-2.5 rounded-full bg-muted" />
                  </div>
                  <div className="flex items-center gap-1.5 ml-2 text-[10px] font-mono text-muted-foreground">
                    <Icon className="w-3 h-3" style={{ color: s.accent }} />
                    {s.title}
                  </div>
                  <span className="ml-auto text-[9px] font-mono text-muted-foreground">
                    ⌘1
                  </span>
                </div>
                {/* mock content */}
                <div className="h-56 bg-card">
                  {s.mock === "editor" && <MockEditor />}
                  {s.mock === "observability" && <MockObservability />}
                  {s.mock === "chaos" && <MockFailures />}
                </div>
                {/* footer */}
                <div className="px-3 py-2.5 border-t border-border">
                  <p className="text-[12px] text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
