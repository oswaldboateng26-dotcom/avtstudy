import { createFileRoute } from "@tanstack/react-router";
import LeaderboardPage from "@/components/app/LeaderboardPage";

export const Route = createFileRoute("/_authed/leaderboard/")({
  component: () => <LeaderboardPage scope="global" />,
});