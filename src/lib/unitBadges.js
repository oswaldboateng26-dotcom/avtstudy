import { BookOpenCheck, Flame, GraduationCap, Library, Star } from "lucide-react";
import { lessonCompletion } from "@/lib/lessons";

/**
 * Badges for finished revision units, a seven-day streak or a completed course,
 * read from data the platform already records. The keys are the ones already
 * stored on students' Achievement records: changing one would award it twice.
 */
export const UNIT_BADGES = [
  {
    key: "festive_finisher",
    title: "Unit Finisher",
    description: "Complete a revision unit — every lesson in one topic.",
    xp: 20,
    icon: BookOpenCheck,
    check: (s) => s.units >= 1,
  },
  {
    key: "christmas_star",
    title: "Five Units",
    description: "Complete five revision units.",
    xp: 50,
    icon: Star,
    check: (s) => s.units >= 5,
  },
  {
    key: "gift_of_knowledge",
    title: "Ten Units",
    description: "Complete ten revision units.",
    xp: 80,
    icon: Library,
    check: (s) => s.units >= 10,
  },
  {
    key: "winter_streak",
    title: "Seven-Day Streak",
    description: "Revise on seven days in a row.",
    xp: 70,
    icon: Flame,
    check: (s) => s.streak >= 7,
  },
  {
    key: "reindeer_scholar",
    title: "Course Scholar",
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