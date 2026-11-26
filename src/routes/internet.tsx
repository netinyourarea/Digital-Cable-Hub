import { createFileRoute } from "@tanstack/react-router";

import { InternetPage } from "@/components/site/site-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/internet")({
  head: () => pageHead("Internet help", "Guidance on home internet speeds, Wi-Fi coverage, setup and troubleshooting."),
  component: InternetPage,
});
