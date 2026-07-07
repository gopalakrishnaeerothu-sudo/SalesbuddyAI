import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/calendar")({
  component: () => (
    <ComingSoon
      title="Calendar"
      description="Calls, meetings, follow-ups and deadlines in one unified view."
      features={[
        "Day, week, month, and agenda views",
        "Sync with Google & Outlook",
        "AI-suggested follow-up timing",
        "Team availability overlays",
        "One-click meeting scheduling",
        "Deadline & task reminders",
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Calendar — SalesPilot AI" }] }),
});