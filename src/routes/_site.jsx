import { createFileRoute, Outlet } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import SkipLink from "@/components/site/SkipLink";
import ScrollProgress from "@/components/site/ScrollProgress";
import { AmbientBackdrop, LiveTicker } from "@/components/motion/Ambient";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-background">
      <SkipLink />
      <AmbientBackdrop />
      <SiteHeader />
      <LiveTicker />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollProgress />
    </div>
  );
}