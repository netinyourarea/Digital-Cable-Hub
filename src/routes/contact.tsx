import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "@/components/site/site-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", "Request help or speak with Digital Cable Hub support about home internet, TV and streaming."),
  component: ContactPage,
});
