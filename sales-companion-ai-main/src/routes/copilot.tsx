import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Mic, MicOff, Sparkles, Send, AlertTriangle, ThumbsUp, Volume2, Copy } from "lucide-react";
import { getSalesSnapshot, initialSalesData } from "@/lib/sales-backend";

export const Route = createFileRoute("/copilot")({
  component: CopilotPage,
  head: () => ({ meta: [{ title: "AI Copilot — SalesPilot AI" }] }),
});

function CopilotPage() {
  const { data = initialSalesData } = useQuery({
    queryKey: ["sales-snapshot"],
    queryFn: () => getSalesSnapshot(),
  });
  const [live, setLive] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">AI Voice Copilot</h1>
          <p className="text-sm text-muted-foreground">
            Live call with <b>Marcus Chen</b> · Halcyon Studios · 08:42
          </p>
        </div>
        <button
          onClick={() => setLive(!live)}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium shadow-sm transition ${live ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"}`}
        >
          {live ? (
            <>
              <MicOff className="h-4 w-4" /> End listening
            </>
          ) : (
            <>
              <Mic className="h-4 w-4" /> Start listening
            </>
          )}
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Transcript */}
        <div className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">Live transcript</h2>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
              </span>
              Recording
            </span>
          </div>
          <div className="mt-4 space-y-4 max-h-[420px] overflow-y-auto pr-2">
            {data.callTranscript.map((t, i) => (
              <div
                key={i}
                className={`flex ${t.speaker === "You" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${t.speaker === "You" ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}
                >
                  <div
                    className={`mb-0.5 text-[10px] font-semibold uppercase tracking-wide ${t.speaker === "You" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                  >
                    {t.speaker}
                  </div>
                  {t.text}
                </div>
              </div>
            ))}
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl bg-secondary px-4 py-2.5 text-sm text-muted-foreground">
                <span className="inline-flex gap-1">
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: "0ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: "150ms" }}
                  />
                  <span
                    className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: "300ms" }}
                  />
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* AI panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Sentiment
              </div>
              <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs font-medium text-success">
                Positive · 78%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full rounded-full"
                style={{ width: "78%", background: "var(--gradient-hero)" }}
              />
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-secondary/60 p-3">
                <div className="text-muted-foreground">Budget</div>
                <div className="mt-0.5 font-semibold text-foreground">~$2K/mo</div>
              </div>
              <div className="rounded-lg bg-secondary/60 p-3">
                <div className="text-muted-foreground">Team size</div>
                <div className="mt-0.5 font-semibold text-foreground">40 people</div>
              </div>
            </div>
            <div className="mt-3 flex items-start gap-2 rounded-lg bg-warning/10 p-3 text-xs">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warning" />
              <span className="text-foreground">
                <b>Objection detected:</b> price sensitivity. Address with ROI framing.
              </span>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles className="h-4 w-4 text-primary" /> AI suggested replies
            </div>
            <div className="mt-3 space-y-3">
              {data.suggestedReplies.map((r, i) => (
                <div
                  key={i}
                  className="group rounded-xl border border-border p-3 transition hover:border-primary/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary">
                      {r.tone}
                    </span>
                    <div className="flex items-center gap-1 opacity-60 transition group-hover:opacity-100">
                      <button className="rounded p-1 hover:bg-secondary" title="Read aloud">
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                      <button className="rounded p-1 hover:bg-secondary" title="Copy">
                        <Copy className="h-3.5 w-3.5" />
                      </button>
                      <button className="rounded p-1 hover:bg-secondary" title="Insert">
                        <Send className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">{r.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <ThumbsUp className="h-4 w-4 text-success" /> Recommended next action
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Send a tailored 40-seat quote plus ROI one-pager within 24h. AI Copilot can draft &
              schedule it for you.
            </p>
            <button className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:opacity-90">
              <Sparkles className="h-4 w-4" /> Draft follow-up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
