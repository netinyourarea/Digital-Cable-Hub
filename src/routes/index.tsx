import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/site/site-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/")({
  head: () => pageHead("Home", "Friendly help understanding, setting up and troubleshooting home internet, TV and streaming."),
  component: HomePage,
});
