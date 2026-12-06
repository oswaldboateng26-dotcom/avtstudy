/**
 * Splits a lesson's practise text into activities.
 *
 * Each activity is a "## Activity" heading followed by the task, then a
 * "**Model answer**" line and the answer. The task and the answer are returned
 * separately so the answer can stay hidden until the student has attempted it.
 */
export function splitPractise(markdown) {
  if (!markdown) return [];

  const lines = markdown.split("\n");
  const groups = [];
  let current = null;

  lines.forEach((line) => {
    if (/^##\s+/.test(line)) {
      current = { title: line.replace(/^##\s+/, "").trim(), lines: [] };
      groups.push(current);
    } else if (current) {
      current.lines.push(line);
    }
  });

  const activities = groups.map((group) => {
    const body = group.lines.join("\n");
    const match = body.match(/^\s*\*\*Model answers?\*\*\s*$/im);
    if (!match) {
      return { title: group.title, task: body.trim(), answer: "" };
    }
    return {
      title: group.title,
      task: body.slice(0, match.index).trim(),
      answer: body.slice(match.index + match[0].length).trim(),
    };
  }).filter((a) => a.task || a.answer);

  // A practise section written without activity headings still has to be usable.
  if (!activities.length) return [{ title: "Activity", task: markdown.trim(), answer: "" }];
  return activities;
}