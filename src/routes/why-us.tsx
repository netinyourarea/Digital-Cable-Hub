import { createFileRoute, redirect } from "@tanstack/react-router";

// Retired page: its content now lives on About.
export const Route = createFileRoute("/why-us")({
  beforeLoad: () => {
    throw redirect({ to: "/about", replace: true });
  },
});
