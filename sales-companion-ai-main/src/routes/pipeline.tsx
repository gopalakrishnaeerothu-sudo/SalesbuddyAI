import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";
import { type Client, type PipelineStage } from "@/lib/mock-data";
import { getSalesSnapshot, initialSalesData } from "@/lib/sales-backend";

export const Route = createFileRoute("/pipeline")({
  component: PipelinePage,
  head: () => ({ meta: [{ title: "Pipeline - SalesPilot AI" }] }),
});

function PipelinePage() {
  const { data = initialSalesData } = useQuery({
    queryKey: ["sales-snapshot"],
    queryFn: () => getSalesSnapshot(),
  });
  const total = data.clients.filter((c) => c.stage !== "Lost").reduce((s, c) => s + c.value, 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Sales pipeline</h1>
          <p className="text-sm text-muted-foreground">
            Drag deals across stages - {data.clients.length} deals in play
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 shadow-[var(--shadow-card)]">
          <TrendingUp className="h-4 w-4 text-success" />
          <div className="text-xs text-muted-foreground">Pipeline value</div>
          <div className="text-sm font-semibold">${(total / 1000).toFixed(0)}K</div>
        </div>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {data.stages.map((stage) => {
          const items = data.clients.filter((c) => c.stage === stage);
          const value = items.reduce((s, c) => s + c.value, 0);
          return <Column key={stage} stage={stage} items={items} value={value} />;
        })}
      </div>
    </div>
  );
}

const STAGE_GRADIENTS: Record<PipelineStage, string> = {
  "New Lead": "var(--gradient-sky)",
  Contacted: "var(--gradient-blue)",
  Qualified: "var(--gradient-indigo)",
  "Demo Scheduled": "var(--gradient-violet)",
  "Proposal Sent": "var(--gradient-pink)",
  Negotiation: "var(--gradient-orange)",
  Won: "var(--gradient-emerald)",
  Lost: "linear-gradient(135deg, #64748b, #475569)",
};

function Column({ stage, items, value }: { stage: PipelineStage; items: Client[]; value: number }) {
  const gradient = STAGE_GRADIENTS[stage];
  return (
    <div className="flex w-72 shrink-0 flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-[var(--shadow-card)]">
      <div className="h-1 w-full" style={{ background: gradient }} />
      <div className="flex items-center justify-between px-3 py-3">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full shadow" style={{ background: gradient }} />
          <span className="text-sm font-semibold text-foreground">{stage}</span>
          <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
            {items.length}
          </span>
        </div>
        <span className="text-xs font-bold text-foreground">${(value / 1000).toFixed(0)}K</span>
      </div>
      <div className="flex flex-col gap-2 bg-secondary/30 px-2 py-3">
        {items.map((c) => (
          <div
            key={c.id}
            className="group cursor-grab rounded-xl border border-border/70 bg-card p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/40"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-foreground">{c.company}</div>
                <div className="truncate text-xs text-muted-foreground">
                  {c.name} - {c.industry}
                </div>
              </div>
              <div
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-semibold text-white shadow"
                style={{ background: c.avatarColor }}
              >
                {c.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-base font-bold text-gradient">
                ${(c.value / 1000).toFixed(0)}K
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.priority === "High" ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : c.priority === "Medium" ? "bg-amber-500/10 text-amber-600 dark:text-amber-400" : "bg-muted text-muted-foreground"}`}
              >
                {c.priority}
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
              <span>{c.owner}</span>
              <span>{c.lastContact}</span>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="px-2 py-6 text-center text-xs text-muted-foreground">No deals</div>
        )}
      </div>
    </div>
  );
}
