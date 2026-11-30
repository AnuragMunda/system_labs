// Sidebar navigation for the dashboard shell. Only shipped destinations are
// listed: the dashboard home and the project library. Collapsible to an
// icon-only rail on desktop.
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ChevronsLeft,
  ChevronsRight,
  FolderKanban,
  Home,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/dashboard", icon: Home },
  { label: "Projects", href: "/projects", icon: FolderKanban },
];

// True when `pathname` is the item's route or a nested sub-route (e.g. a project
// workspace under /projects keeps "Projects" highlighted).
function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(href + "/");
}

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // Restore the last collapsed state without a hydration mismatch (localStorage
  // is only readable on the client). This is a deliberate external-state sync.
  useEffect(() => {
    const saved = window.localStorage.getItem("sidebar:collapsed");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "1") setCollapsed(true);
  }, []);

  function toggle() {
    setCollapsed((current) => {
      const next = !current;
      window.localStorage.setItem("sidebar:collapsed", next ? "1" : "0");
      return next;
    });
  }

  return (
    <aside
      className={`hidden h-full shrink-0 flex-col overflow-hidden border-r border-border bg-background md:flex ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      {collapsed ? (
        <div className="flex h-14 items-center justify-center border-b border-border px-2">
          <button
            type="button"
            onClick={toggle}
            aria-label="Expand sidebar"
            aria-pressed={collapsed}
            title="Expand sidebar"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
          >
            <ChevronsRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <div
        className={`flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto py-5 ${
          collapsed ? "px-1" : "px-3"
        }`}
      >
        {collapsed ? null : (
          <div className="flex items-center justify-between px-2.5 pb-1">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground/70">
              Workspace
            </p>
            <button
              type="button"
              onClick={toggle}
              aria-label="Collapse sidebar"
              aria-pressed={collapsed}
              title="Collapse sidebar"
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-card hover:text-foreground"
            >
              <ChevronsLeft className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}

        <nav className="flex flex-col gap-0.5" aria-label="Workspace">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.label}
                href={item.href}
                title={collapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center rounded-sm py-1.5 text-sm transition-colors ${
                  collapsed ? "justify-center px-0" : "gap-2.5 px-2.5"
                } ${
                  active
                    ? "bg-card text-foreground"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                }`}
              >
                <Icon
                  className={`size-4 ${
                    active
                      ? "text-primary"
                      : "text-muted-foreground group-hover:text-foreground"
                  }`}
                  aria-hidden="true"
                />
                {collapsed ? null : item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
