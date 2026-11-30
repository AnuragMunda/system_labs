// Site footer for the landing page — brand blurb and real auth destinations.
import Link from "next/link";
import { Terminal } from "lucide-react";

// SiteFooter — renders the brand block, auth links, and the copyright bar.
export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto max-w-[1600px] px-6 py-14">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <Terminal className="size-4 text-primary" aria-hidden="true" />
              <span className="font-mono text-sm font-medium text-foreground">
                system<span className="text-muted-foreground">_</span>labs
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              An interactive distributed-systems architecture and simulation
              platform.
            </p>
          </div>

          <nav className="flex items-center gap-6 text-sm" aria-label="Account">
            <Link
              href="/login"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Get started
            </Link>
          </nav>
        </div>

        <div className="mt-12 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} System Labs.
        </div>
      </div>
    </footer>
  );
}
