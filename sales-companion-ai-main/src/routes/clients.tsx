import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Search, Plus, Filter, Download, Phone, Mail } from "lucide-react";
import {
  createClient,
  getSalesSnapshot,
  initialSalesData,
  type ClientInput,
} from "@/lib/sales-backend";

export const Route = createFileRoute("/clients")({
  component: ClientsPage,
  head: () => ({ meta: [{ title: "Clients - SalesPilot AI" }] }),
});

const emptyClientForm: ClientInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  industry: "",
  value: 0,
  stage: "New Lead",
  owner: "Ravi K.",
  priority: "Medium",
  source: "App",
};

function ClientsPage() {
  const queryClient = useQueryClient();
  const { data = initialSalesData, isLoading } = useQuery({
    queryKey: ["sales-snapshot"],
    queryFn: () => getSalesSnapshot(),
  });
  const [q, setQ] = useState("");
  const [stage, setStage] = useState<string>("All");
  const [showAddForm, setShowAddForm] = useState(false);
  const [form, setForm] = useState<ClientInput>(emptyClientForm);
  const addClient = useMutation({
    mutationFn: (payload: ClientInput) => createClient({ data: payload }),
    onSuccess: async () => {
      setForm(emptyClientForm);
      setShowAddForm(false);
      await queryClient.invalidateQueries({ queryKey: ["sales-snapshot"] });
    },
  });

  const rows = useMemo(() => {
    return data.clients.filter((c) => {
      if (stage !== "All" && c.stage !== stage) return false;
      if (!q) return true;
      const s = q.toLowerCase();
      return [c.name, c.company, c.email, c.industry].some((v) => v.toLowerCase().includes(s));
    });
  }, [data.clients, q, stage]);

  const updateForm = (field: keyof ClientInput, value: string | number) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Clients</h1>
          <p className="text-sm text-muted-foreground">
            {data.clients.length} total - {rows.length} shown -{" "}
            {isLoading ? "connecting..." : `${data.databaseProvider} database live`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-sm hover:bg-secondary">
            <Download className="h-4 w-4" /> Export
          </button>
          <button
            onClick={() => setShowAddForm((open) => !open)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90"
          >
            <Plus className="h-4 w-4" /> Add client
          </button>
        </div>
      </div>

      {showAddForm && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            addClient.mutate(form);
          }}
          className="grid gap-3 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)] md:grid-cols-4"
        >
          <input
            required
            value={form.name}
            onChange={(e) => updateForm("name", e.target.value)}
            placeholder="Contact name"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <input
            required
            value={form.company}
            onChange={(e) => updateForm("company", e.target.value)}
            placeholder="Company"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => updateForm("email", e.target.value)}
            placeholder="Email"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <input
            required
            value={form.phone}
            onChange={(e) => updateForm("phone", e.target.value)}
            placeholder="Phone"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <input
            required
            value={form.industry}
            onChange={(e) => updateForm("industry", e.target.value)}
            placeholder="Industry"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <input
            required
            type="number"
            min="0"
            value={form.value}
            onChange={(e) => updateForm("value", Number(e.target.value))}
            placeholder="Deal value"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <select
            value={form.stage}
            onChange={(e) => updateForm("stage", e.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          >
            {data.stages.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <select
            value={form.priority}
            onChange={(e) => updateForm("priority", e.target.value)}
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
          <input
            required
            value={form.owner}
            onChange={(e) => updateForm("owner", e.target.value)}
            placeholder="Owner"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <input
            required
            value={form.source}
            onChange={(e) => updateForm("source", e.target.value)}
            placeholder="Source"
            className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
          />
          <button
            disabled={addClient.isPending}
            className="h-10 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90 disabled:opacity-60"
          >
            {addClient.isPending ? "Saving..." : "Save to database"}
          </button>
          {addClient.isError && (
            <div className="self-center text-sm text-destructive">
              {addClient.error instanceof Error
                ? addClient.error.message
                : "Could not save this client. Check the fields and try again."}
            </div>
          )}
        </form>
      )}

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card p-3 shadow-[var(--shadow-card)]">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name, company, email, industry..."
            className="h-10 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm outline-none focus:border-ring"
          />
        </div>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Filter className="h-4 w-4" /> Stage:
        </div>
        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
          className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-ring"
        >
          <option>All</option>
          {data.stages.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3 font-medium">Client</th>
                <th className="px-4 py-3 font-medium">Industry</th>
                <th className="px-4 py-3 font-medium">Stage</th>
                <th className="px-4 py-3 font-medium">Value</th>
                <th className="px-4 py-3 font-medium">Owner</th>
                <th className="px-4 py-3 font-medium">Last contact</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.id} className="border-t border-border transition hover:bg-secondary/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold text-white"
                        style={{ background: c.avatarColor }}
                      >
                        {c.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-medium text-foreground">{c.name}</div>
                        <div className="text-xs text-muted-foreground">{c.company}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{c.industry}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-medium text-primary">
                      {c.stage}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-medium">${(c.value / 1000).toFixed(0)}K</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.owner}</td>
                  <td className="px-4 py-3 text-muted-foreground">{c.lastContact}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <button className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <Phone className="h-4 w-4" />
                      </button>
                      <button className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground">
                        <Mail className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm text-muted-foreground">
                    No clients match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
