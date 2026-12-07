import { createFileRoute } from "@tanstack/react-router";
import LeaderboardPage from "@/components/app/LeaderboardPage";

function LeaderboardRoute() {
  const { scope } = Route.useParams();
  return <LeaderboardPage scope={scope} />;
}

export const Route = createFileRoute("/_authed/leaderboard/$scope")({
  component: LeaderboardRoute,
});