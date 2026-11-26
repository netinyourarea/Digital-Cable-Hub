import { createFileRoute } from "@tanstack/react-router";

import { FaqPage } from "@/components/site/site-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/faq")({
  head: () => pageHead("FAQ", "Answers about how Digital Cable Hub assists with home internet, TV and streaming, our fees and refunds."),
  component: FaqPage,
});
