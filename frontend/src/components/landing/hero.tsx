// Landing hero section — the top banner of the page introducing the product
// with a headline, CTAs, and a live architecture/telemetry preview.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchitectureCanvas } from "./architecture-canvas";
import { TelemetryStrip } from "./ui/telemetry-strip";

// Hero — renders the product pitch, primary/secondary CTAs, and the embedded
// live architecture canvas with its telemetry strip.
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-grid">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 45% at 50% 20%, color-mix(in srgb, var(--color-primary) 10%, transparent), transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1600px] px-6 pb-20 pt-16 lg:pt-24">
        <h1
          className="animate-rise max-w-3xl text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          style={{ animationDelay: "0.05s" }}
        >
          Build systems.{" "}
          <span className="text-primary text-glow">Break systems.</span>{" "}
          Understand systems.
        </h1>

        <p
          className="animate-rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground"
          style={{ animationDelay: "0.1s" }}
        >
          Design distributed architectures, simulate configurable traffic and
          failures, and understand how your systems behave under pressure.
        </p>

        <div
          className="animate-rise mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "0.15s" }}
        >
          <Link
            href="/signup"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Start Building
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="animate-rise mt-14" style={{ animationDelay: "0.2s" }}>
          <div className="mb-3 flex items-center justify-between font-mono text-xs text-muted-foreground">
            <span>architecture.preview · sample topology</span>
            <span>illustrative</span>
          </div>
          <ArchitectureCanvas />
          <TelemetryStrip />
        </div>
      </div>
    </section>
  );
}
