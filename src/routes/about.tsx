import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "@/components/site/site-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/about")({
  head: () => pageHead("About us", "Meet Digital Cable Hub, a startup launched in 2026 to make home internet and TV easier to understand."),
  component: AboutPage,
});
