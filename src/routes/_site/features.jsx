import { createFileRoute, redirect } from "@tanstack/react-router";

// The features list is now part of the How it works page. The old address
// redirects there so every existing link keeps working.
export const Route = createFileRoute("/_site/features")({
  beforeLoad: () => {
    throw redirect({ to: "/how-it-works" });
  },
});