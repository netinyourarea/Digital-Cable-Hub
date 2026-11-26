import { createFileRoute } from "@tanstack/react-router";

import { CableTvPage } from "@/components/site/site-pages";
import { pageHead } from "@/components/site/site-meta";

export const Route = createFileRoute("/cable-tv")({
  head: () => pageHead("TV & streaming help", "Help with TV line-ups, DVR, remotes and streaming setup."),
  component: CableTvPage,
});
