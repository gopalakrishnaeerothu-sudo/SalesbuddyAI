import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  TrendingUp,
  Sparkles,
  PhoneCall,
  Mail,
  Calendar,
  Trophy,
  Bot,
  Mic,
  Users,
  Target,
  DollarSign,
  Percent,
  Flame,
} from "lucide-react";
import { getSalesSnapshot, initialSalesData } from "@/lib/sales-backend";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

const KPI_STYLES = [
  { icon: Users, gradient: "var(--gradient-blue)" },
  { icon: Target, gradient: "var(--gradient-emerald)" },
  { icon: PhoneCall, gradient: "var(--gradient-sky)" },
  { icon: Calendar, gradient: "var(--gradient-pink)" },
  { icon: DollarSign, gradient: "var(--gradient-orange)" },
  { icon: Percent, gradient: "var(--gradient-violet)" },
];

function Dashboard() {
  const { data = initialSalesData, isLoading } = useQuery({
    queryKey: ["sales-snapshot"],
    queryFn: () => getSalesSnapshot(),
  });
  const max = Math.max(...data.revenueMonths.map((m) => m.value));
  const hotDeals = data.clients
    .filter((c) => c.priority === "High" && c.stage !== "Won" && c.stage !== "Lost")
    .slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Hero header */}
      <div
        className="relative overflow-hidden rounded-3xl p-6 md:p-10 text-white shadow-[var(--shadow-elevated)] animate-gradient"
        style={{ background: "var(--gradient-hero)", backgroundSize: "200% 200%" }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              "radial-gradient(circle at 85% 20%, rgba(255,255,255,0.25), transparent 40%)",
          }}
        />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-md ring-1 ring-white/20">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
            {isLoading ? "Connecting to backend..." : `${data.databaseProvider} database connected`}
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">
            Good morning, Ravi — <span className="text-white/90">3 hot deals</span> need you today.
          </h1>
          <p className="mt-2 text-sm text-white/80 md:text-base">
            Your pipeline is up <b className="text-white">18%</b> this month. AI Copilot drafted{" "}
            <b className="text-white">12 follow-ups</b> overnight.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Link
              to="/copilot"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-indigo-600 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
            >
              <Mic className="h-4 w-4" /> Launch AI Copilot
            </Link>
            <Link
              to="/pipeline"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-white/25"
            >
              View pipeline <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
        <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-white/15 blur-3xl animate-float-slow" />
        <div
          className="pointer-events-none absolute -bottom-24 right-10 h-80 w-80 rounded-full bg-cyan-300/20 blur-3xl animate-float-slow"
          style={{ animationDelay: "2s" }}
        />
        <div className="pointer-events-none absolute bottom-6 right-6 hidden opacity-30 md:block">
          <Sparkles className="h-24 w-24" />
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {data.kpis.map((k, i) => {
          const style = KPI_STYLES[i % KPI_STYLES.length];
          const Icon = style.icon;
          return (
            <div
              key={k.label}
              className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-4 shadow-[var(--shadow-card)] card-hover"
            >
              <div
                className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-15 blur-2xl transition-opacity group-hover:opacity-30"
                style={{ background: style.gradient }}
              />
              <div className="flex items-start justify-between">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md"
                  style={{ background: style.gradient }}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${k.trend === "up" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-muted text-muted-foreground"}`}
                >
                  {k.trend === "up" && <TrendingUp className="h-2.5 w-2.5" />} {k.delta}
                </span>
              </div>
              <div className="mt-3 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {k.label}
              </div>
              <div className="mt-0.5 text-2xl font-bold tracking-tight text-foreground">
                {k.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue chart */}
        <div className="lg:col-span-2 rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold tracking-tight">Revenue trend</h2>
              <p className="text-xs text-muted-foreground">Last 10 months · $ in thousands</p>
            </div>
            <div
              className="rounded-full px-3 py-1 text-xs font-semibold text-white shadow"
              style={{ background: "var(--gradient-emerald)" }}
            >
              MTD $486K
            </div>
          </div>
          <div className="mt-6 flex h-56 items-stretch gap-2">
            {data.revenueMonths.map((m, i) => {
              const latest = i === data.revenueMonths.length - 1;
              return (
                <div key={m.month} className="group flex flex-1 flex-col items-center gap-2">
                  <div className="relative flex w-full flex-1 items-end min-h-0">
                    <div
                      className="w-full rounded-t-lg shadow-sm transition-all duration-300 group-hover:brightness-110"
                      style={{
                        height: `${(m.value / max) * 100}%`,
                        background: latest
                          ? "var(--gradient-hero)"
                          : "linear-gradient(180deg, oklch(0.78 0.14 265 / 0.85), oklch(0.62 0.20 265 / 0.9))",
                      }}
                    />
                    <div className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 rounded-md bg-foreground px-1.5 py-0.5 text-[10px] font-semibold text-background opacity-0 transition-opacity group-hover:opacity-100">
                      ${m.value}K
                    </div>
                  </div>
                  <div
                    className={`text-[10px] font-medium ${latest ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {m.month}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Activity feed */}
        <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold tracking-tight">Recent activity</h2>
            <button className="text-xs font-medium text-primary hover:underline">View all</button>
          </div>
          <ul className="mt-4 space-y-4">
            {data.activities.map((a) => {
              const Icon =
                a.type === "won"
                  ? Trophy
                  : a.type === "ai"
                    ? Bot
                    : a.type === "call"
                      ? PhoneCall
                      : a.type === "meeting"
                        ? Calendar
                        : Mail;
              const gradient =
                a.type === "won"
                  ? "var(--gradient-emerald)"
                  : a.type === "ai"
                    ? "var(--gradient-ai)"
                    : a.type === "call"
                      ? "var(--gradient-sky)"
                      : a.type === "meeting"
                        ? "var(--gradient-pink)"
                        : "var(--gradient-indigo)";
              return (
                <li key={a.id} className="flex gap-3">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white shadow-sm"
                    style={{ background: gradient }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm leading-snug text-foreground">
                      <span className="font-semibold">{a.who}</span> {a.what}{" "}
                      <span className="font-semibold">{a.target}</span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {a.value} · {a.when}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Hot deals */}
      <div className="rounded-2xl border border-border/70 bg-card p-6 shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-md"
              style={{ background: "var(--gradient-orange)" }}
            >
              <Flame className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold tracking-tight">Hot deals to prioritize</h2>
              <p className="text-xs text-muted-foreground">
                AI-scored by buying intent & deal size
              </p>
            </div>
          </div>
          <Link to="/clients" className="text-xs font-medium text-primary hover:underline">
            See all clients →
          </Link>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {hotDeals.map((c) => (
            <div
              key={c.id}
              className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-4 card-hover"
            >
              <div
                className="pointer-events-none absolute inset-x-0 -top-px h-0.5 opacity-80"
                style={{ background: "var(--gradient-hero)" }}
              />
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-sm font-semibold text-white shadow-md"
                  style={{ background: c.avatarColor }}
                >
                  {c.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{c.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{c.company}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold text-primary">
                  {c.stage}
                </span>
                <span className="text-sm font-bold text-gradient">
                  ${(c.value / 1000).toFixed(0)}K
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
