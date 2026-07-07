import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/calls")({
  component: () => (
    <ComingSoon
      title="Call History"
      description="Every call, recorded, transcribed, and summarized by AI."
      features={[
        "Auto-recording with speaker diarization",
        "AI executive summaries in seconds",
        "Search across transcripts",
        "Sentiment & objection tracking",
        "Playback with timestamped notes",
        "Follow-up reminders auto-suggested",
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Call History — SalesPilot AI" }] }),
});