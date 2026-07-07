import { createFileRoute } from "@tanstack/react-router";
import { ComingSoon } from "@/components/coming-soon";

export const Route = createFileRoute("/knowledge")({
  component: () => (
    <ComingSoon
      title="Knowledge Base"
      description="Upload docs, brochures, pricing — your AI answers from your content first."
      features={[
        "Upload PDF, DOCX, PPTX, TXT",
        "Semantic search powered by vector embeddings",
        "Auto-indexing & version control",
        "Categories, tags, permissions",
        "Cited answers in AI Copilot replies",
        "FAQ & SOP libraries",
      ]}
    />
  ),
  head: () => ({ meta: [{ title: "Knowledge Base — SalesPilot AI" }] }),
});