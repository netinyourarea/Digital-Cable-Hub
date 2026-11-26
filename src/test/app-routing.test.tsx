import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { NAVIGATION } from "@/components/site/site-data";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it.each([
    "/",
    "/about",
    "/internet",
    "/cable-tv",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/faq",
    "/refund-policy",
    "/disclaimer",
  ])("matches the requested content page at %s", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("keeps the main navigation focused on five core pages", () => {
    expect(NAVIGATION.map((item) => item.to)).toEqual([
      "/",
      "/internet",
      "/cable-tv",
      "/about",
      "/contact",
    ]);
  });
});
