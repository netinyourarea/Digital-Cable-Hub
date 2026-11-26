import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site/site-shell";

function NotFoundComponent() {
  return (
    <section className="not-found-page site-container">
      <p className="eyebrow">DIGITAL CABLE HUB</p>
      <h1>That page isn’t connected.</h1>
      <p>The address may have changed. Return to the home page to find internet and TV services.</p>
      <Button asChild>
        <Link to="/">
          Back to home <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <section className="not-found-page site-container">
      <p className="eyebrow">SOMETHING WENT WRONG</p>
      <h1>This page didn’t load.</h1>
      <p>You can try again, or head back to the home page.</p>
      <div className="hero-actions">
        <Button
          onClick={() => {
            router.invalidate();
            reset();
          }}
        >
          Try again
        </Button>
        <Button asChild variant="outline">
          <Link to="/">Go home</Link>
        </Button>
      </div>
    </section>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { title: "Digital Cable Hub | Internet, TV & Streaming Help" },
      {
        name: "description",
        content: "Friendly help with home internet, TV and streaming.",
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <HeadContent />
      <SiteFrame>
        <Outlet />
      </SiteFrame>
    </QueryClientProvider>
  );
}
