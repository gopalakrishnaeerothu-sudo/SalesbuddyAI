import { Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Users,
  KanbanSquare,
  Mic,
  BookOpen,
  PhoneCall,
  Calendar,
  Settings,
  Search,
  Bell,
  Sparkles,
  Moon,
  Sun,
  Command,
} from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, gradient: "var(--gradient-blue)" },
  { to: "/clients", label: "Clients", icon: Users, gradient: "var(--gradient-emerald)" },
  { to: "/pipeline", label: "Pipeline", icon: KanbanSquare, gradient: "var(--gradient-orange)" },
  { to: "/copilot", label: "AI Copilot", icon: Mic, gradient: "var(--gradient-ai)" },
  { to: "/calls", label: "Call History", icon: PhoneCall, gradient: "var(--gradient-sky)" },
  { to: "/knowledge", label: "Knowledge Base", icon: BookOpen, gradient: "var(--gradient-violet)" },
  { to: "/calendar", label: "Calendar", icon: Calendar, gradient: "var(--gradient-pink)" },
  { to: "/settings", label: "Settings", icon: Settings, gradient: "var(--gradient-indigo)" },
] as const;

export function AppShell() {
  const location = useLocation();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Ambient mesh backdrop */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-70 dark:opacity-40"
        style={{ background: "var(--gradient-mesh)" }}
      />
      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-sidebar text-sidebar-foreground md:flex">
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(circle at 20% 0%, oklch(0.55 0.22 265 / 0.35), transparent 50%), radial-gradient(circle at 80% 100%, oklch(0.60 0.22 320 / 0.25), transparent 50%)",
            }}
          />
          <div className="relative flex items-center gap-2.5 px-5 py-5">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-lg animate-gradient"
              style={{ background: "var(--gradient-hero)", backgroundSize: "200% 200%" }}
            >
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">SalesPilot</div>
              <div className="text-[11px] text-sidebar-foreground/60">AI Sales Copilot</div>
            </div>
          </div>
          <nav className="relative mt-2 flex-1 space-y-1 px-3">
            {nav.map((item) => {
              const active =
                item.to === "/" ? location.pathname === "/" : location.pathname.startsWith(item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "group relative flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-medium transition-all",
                    active
                      ? "bg-white/[0.06] text-white shadow-inner"
                      : "text-sidebar-foreground/70 hover:bg-white/[0.04] hover:text-white",
                  )}
                >
                  {active && (
                    <span
                      className="absolute inset-y-1.5 -left-1 w-1 rounded-r-full"
                      style={{ background: item.gradient }}
                    />
                  )}
                  <span
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-lg transition-all",
                      active
                        ? "text-white shadow-md"
                        : "bg-white/[0.04] text-sidebar-foreground/80 group-hover:scale-105",
                    )}
                    style={active ? { background: item.gradient } : undefined}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div
            className="relative m-3 overflow-hidden rounded-2xl p-4 text-white shadow-lg"
            style={{ background: "var(--gradient-ai)", backgroundSize: "200% 200%" }}
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/20 blur-2xl" />
            <div className="relative flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wide">
              <Sparkles className="h-3.5 w-3.5" /> AI Insight
            </div>
            <p className="relative mt-2 text-xs leading-relaxed text-white/90">
              3 deals show high buying intent this week. Prioritize <b>Orbital Health</b> today.
            </p>
            <button className="relative mt-3 inline-flex items-center gap-1 rounded-lg bg-white/20 px-2.5 py-1 text-[11px] font-medium backdrop-blur transition hover:bg-white/30">
              View insights →
            </button>
          </div>
        </aside>

        {/* Main */}
        <div className="flex min-h-screen flex-1 flex-col md:pl-64">
          <header className="sticky top-0 z-30 border-b border-border/60 glass">
            <div className="flex h-16 items-center gap-3 px-4 md:px-8">
              <div className="relative flex-1 max-w-xl">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  placeholder="Search clients, calls, notes…"
                  className="h-10 w-full rounded-xl border border-border/70 bg-secondary/40 pl-10 pr-16 text-sm outline-none transition-all focus:border-ring focus:bg-background focus:shadow-[0_0_0_4px_oklch(0.60_0.22_265_/_0.10)]"
                />
                <kbd className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground md:inline-flex">
                  <Command className="h-3 w-3" /> K
                </kbd>
              </div>
              <button
                onClick={() => setDark((v) => !v)}
                className="rounded-xl border border-border/70 bg-card/60 p-2 text-muted-foreground transition hover:text-foreground hover:shadow-sm"
                title="Toggle theme"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
              <button className="relative rounded-xl border border-border/70 bg-card/60 p-2 text-muted-foreground transition hover:text-foreground hover:shadow-sm">
                <Bell className="h-4 w-4" />
                <span
                  className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full ring-2 ring-background"
                  style={{ background: "var(--gradient-pink)" }}
                />
              </button>
              <div className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-card/60 px-2.5 py-1.5 shadow-sm">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-semibold text-white shadow"
                  style={{ background: "var(--gradient-hero)" }}
                >
                  RK
                </div>
                <div className="hidden text-left text-xs leading-tight md:block">
                  <div className="font-semibold text-foreground">Ravi Kumar</div>
                  <div className="text-muted-foreground">Sales Manager</div>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 px-4 py-6 md:px-8 md:py-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
