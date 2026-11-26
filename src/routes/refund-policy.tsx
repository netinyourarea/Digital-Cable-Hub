import { createFileRoute } from "@tanstack/react-router";

import { RefundPolicyPage } from "@/components/site/site-legal-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/refund-policy")({
  head: () => pageHead("Refund policy", "Refund requests can be submitted within 7 to 15 days, depending on the type of assistance provided."),
  component: RefundPolicyPage,
});
