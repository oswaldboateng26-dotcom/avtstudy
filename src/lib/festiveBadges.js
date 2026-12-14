import { Gift, GraduationCap, Snowflake, Star, TreePine } from "lucide-react";
import { lessonCompletion } from "@/lib/lessons";

/**
 * Seasonal badges.
 *
 * Each one describes something the student genuinely did, using the data the
 * platform already records: a revision unit finished (every lesson in a topic
 * marked complete), five or ten of them, a seven-day streak, or a course whose
 * topics have all been studied. They are stored in the same Achievement table
 * as the year-round badges under their own keys, so nothing is awarded twice.
 */
export const FESTIVE_BADGES = [
  {
    key: "festive_finisher",
    title: "Festive Finisher",
    description: "Complete a revision unit — every lesson in one topic.",
    xp: 20,
    icon: TreePine,
    check: (s) => s.units >= 1,
  },
  {
    key: "christmas_star",
    title: "Christmas Star",
    description: "Complete five revision units.",
    xp: 50,
    icon: Star,
    check: (s) => s.units >= 5,
  },
  {
    key: "gift_of_knowledge",
    title: "Gift of Knowledge",
    description: "Complete ten revision units.",
    xp: 80,
    icon: Gift,
    check: (s) => s.units >= 10,
  },
  {
    key: "winter_streak",
    title: "Winter Streak",
    description: "Revise on seven days in a row.",
    xp: 70,
    icon: Snowflake,
    check: (s) => s.streak >= 7,
  },
  {
    key: "reindeer_scholar",
    title: "Reindeer Scholar",
    description: "Study every topic in one of your courses.",
    xp: 100,
    icon: GraduationCap,
    check: (s) => s.courseComplete,
  },
];

/**
 * Revision units the student has actually finished. A topic counts only when it
 * has lessons and every one of them is marked completed, so opening a topic or
 * reading one lesson never earns a badge.
 */
export function completedUnits({ topics, lessonRows }) {
  return (topics || []).filter((topic) => {
    const rows = (lessonRows || []).filter((r) => r.topic_id === topic.id);
    const { done, total } = lessonCompletion(topic, rows);
    return total > 0 && done === total;
  }).length;
}