import { createFileRoute } from "@tanstack/react-router";

import { DisclaimerPage } from "@/components/site/site-legal-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/disclaimer")({
  head: () => pageHead("Disclaimer", "Important information about the assistance Digital Cable Hub provides."),
  component: DisclaimerPage,
});
