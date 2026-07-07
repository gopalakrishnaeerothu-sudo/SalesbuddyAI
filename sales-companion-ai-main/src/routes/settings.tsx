import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/settings")({
  component: () => (
    <ComingSoon
      title="Settings"
      description="Workspace, team roles, integrations, and AI configuration."
      features={[
        "Team members & role-based permissions",
        "Integrations: email, calendar, WhatsApp, Zoom",
        "AI provider & API key management",
        "Notification preferences",
        "Security: 2FA, SSO, audit logs",
        "Billing & subscription",
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Settings — SalesPilot AI" }] }),
});