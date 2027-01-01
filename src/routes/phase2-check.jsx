import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { managementAndAdministration as course } from "@/lib/content/tlevel-management";
import { LESSON_VISUALS } from "@/lib/lessonVisuals";
import { toPublicTopic } from "@/lib/lessonLogic";
import Notes from "@/components/app/Notes";
import LessonVisuals from "@/components/app/LessonVisuals";
import LessonCheck from "@/components/app/LessonCheck";
import LessonPractise from "@/components/app/LessonPractise";

export const Route = createFileRoute("/phase2-check")({ ssr: false, component: Page });

const all = course.topics.flatMap((t) => {
  const answers = Object.fromEntries((t.lessons || []).map((l) => [l.key, new Set(Array.from({ length: 9 }, (_, i) => `practise:${i}`))]));
  const pub = toPublicTopic({ id: "x".repeat(12), spec_ref: t.ref, ...t }, answers);
  return pub.lessons.map((lesson, i) => ({ ref: t.ref, lesson, raw: t.lessons[i] }));
});
const tick = () => new Promise((r) => setTimeout(r, 25));
const btn = (root, test) => [...root.querySelectorAll("button")].find((b) => test(b));
const click = async (el) => { if (!el) throw new Error("control missing"); el.click(); await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0))); await tick(); };
const starts = (s) => (b) => b.textContent.trim().startsWith(s);
const need = (root, text) => { if (!root.textContent.includes(text)) throw new Error(`no "${text}" got "${root.querySelector("[role=status]")?.textContent}"`); };

async function drive(s, v) {
  const check = () => click(btn(s, (b) => b.textContent.startsWith("Check")));
  if (v.type === "place-on-grid" || v.type === "sorter" || v.type === "analysis-builder") {
    const targets = v.cells || v.buckets;
    const put = async (wrong) => {
      for (const i of v.items) {
        const right = v.cells ? i.quadrant : targets.findIndex((b) => b.id === i.bucket);
        await click(btn(s, (b) => b.hasAttribute("aria-pressed") && b.textContent.startsWith(i.label)));
        await click(btn(s, (b) => !b.hasAttribute("aria-pressed") && b.textContent.startsWith(targets[wrong ? (right + 1) % targets.length : right].label)));
      }
      await check();
    };
    await put(true); need(s, `0 of ${v.items.length}`);
    await put(false); need(s, `All ${v.items.length}`);
    if (v.recommendation) {
      await click(s.querySelectorAll("input[type=radio]")[v.recommendation.options.findIndex((o) => o.correct)]);
      need(s, "That is the strongest answer");
    }
  } else if (v.type === "stage-order") {
    await check(); need(s, `of ${v.stages.length} stages`);
    for (let t = 0; t < v.stages.length; t++) for (let g = 0; g < 9; g++) {
      const li = [...s.querySelectorAll("ol > li")].filter((l) => l.querySelector("button"));
      const at = li.findIndex((l) => l.querySelector(`[aria-label="Move ${v.stages[t].label} earlier"]`));
      if (at <= t) break;
      await click(li[at].querySelector("button"));
    }
    await check(); need(s, "The whole sequence is right");
  } else if (v.type === "process-stepper") {
    await click(btn(s, starts("Start")));
    for (let i = 2; i < v.steps.length; i++) await click(btn(s, starts("Next")));
    need(s, `Step ${v.steps.length} of ${v.steps.length}`);
  } else if (v.type === "model-selector") {
    for (const fits of [false, true]) { const m = v.models.find((x) => x.fits === fits); await click(btn(s, starts(m.label))); await check(); need(s, fits ? "is the best fit here" : "is not the best fit"); }
  } else if (v.type === "dashboard-reader") {
    const r = s.querySelectorAll("input[type=radio]");
    await click(r[(v.questions[0].correctIndex + 1) % 3]); await check(); need(s, "0 of 1");
    await click(r[v.questions[0].correctIndex]); await check(); need(s, "1 of 1");
  } else if (v.type === "t-account") {
    for (let i = 0; i < v.entries.length; i++) await click(btn(s, (b) => /post/i.test(b.textContent)));
    need(s, "£4,700"); need(s, "Balanced");
  } else {
    const before = s.textContent, r = s.querySelector("input[type=range]");
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(r, r.max);
    r.dispatchEvent(new Event("input", { bubbles: true })); await tick();
    if (s.textContent === before) throw new Error("slider does nothing");
  }
  await click(btn(s, starts("Start again")));
}

const rgba = (c) => { const m = c.match(/[\d.]+/g)?.map(Number) || [0, 0, 0, 0]; return m.length < 4 ? [...m, 1] : m; };
const mix = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3]));
const lum = (c) => c.map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }).reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
function bg(el) { if (!el) return [255, 255, 255]; const c = rgba(getComputedStyle(el).backgroundColor); return c[3] >= 1 ? c.slice(0, 3) : c[3] === 0 ? bg(el.parentElement) : mix(c, bg(el.parentElement)); }
function lowContrast(root) {
  const bad = new Map();
  root.querySelectorAll("*").forEach((el) => {
    if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) || el.closest("button:disabled") || el.closest("svg rect")) return;
    const cs = getComputedStyle(el), f = rgba(el.closest("svg") ? cs.fill : cs.color);
    if (f[3] === 0 || cs.display === "none") return;
    const b = bg(el.closest("svg")?.parentElement || el), a = lum(mix(f, b)), c = lum(b), r = (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05);
    const big = parseFloat(cs.fontSize) >= 24 || (parseFloat(cs.fontSize) >= 18.66 && +cs.fontWeight >= 700);
    if (r < (big ? 3 : 4.5)) bad.set(el.textContent.trim().slice(0, 22), r.toFixed(1));
  });
  return [...bad].slice(0, 3).map((x) => x.join(" ")).join("; ");
}

function Page() {
  const q = new URLSearchParams(window.location.search);
  const from = +(q.get("from") || 0), n = +(q.get("n") || 50), report = !q.has("from"), theme = q.get("theme") || "";
  const refs = useRef({});
  const [rows, setRows] = useState(null);
  useEffect(() => {
    const root = document.documentElement;
    if (!report) { root.classList.remove("dark", "contrast-high"); theme.split(",").filter(Boolean).forEach((t) => root.classList.add(t)); return; }
    let live = true;
    (async () => {
      await new Promise((r) => setTimeout(r, 500));
      if (!live || window.__p2) return;
      window.__p2 = true;
      await new Promise((r) => setTimeout(r, 3000));
      const out = [];
      for (const { ref, lesson, raw } of all) {
        const el = refs.current[`${ref}|${lesson.key}`], vis = LESSON_VISUALS[`${ref}|${lesson.key}`], bad = [];
        const box = [...el.querySelectorAll("[data-vis] > div > *")];
        if (box.length !== vis.length) bad.push(`${box.length}/${vis.length} rendered`);
        if (el.textContent.includes("|---") || el.textContent.includes("| ---")) bad.push("raw table");
        if (lesson.check.length !== raw.check.length || !lesson.practise.length) bad.push("check/practise missing");
        if (lesson.check.some((c) => c.answer)) bad.push("answer exposed");
        const right = el.getBoundingClientRect().right;
        const wide = [...el.querySelectorAll("*")].filter((x) => x.getBoundingClientRect().right > right + 1 && !x.closest(".overflow-x-auto") && !x.closest(".sr-only") && !x.classList.contains("overflow-x-auto"));
        if (wide.length) bad.push(`overflow: ${wide[0].tagName} ${wide[0].textContent.slice(0, 20)}`);
        const nameless = [...el.querySelectorAll("button,input[type=range]")].filter((b) => !(b.textContent.trim() || b.getAttribute("aria-label") || b.labels?.length || b.getAttribute("aria-labelledby")));
        if (nameless.length) bad.push(`${nameless.length} unnamed controls`);
        let ok = 0;
        for (let i = 0; i < vis.length; i++) if (vis[i].interactive) { try { await drive(box[i], vis[i]); ok++; } catch (e) { bad.push(`${vis[i].type}: ${e.message}`); } }
        out.push({ id: `${ref.slice(0, 22)} ${lesson.key}`, v: vis.length, i: ok, bad });
      }
      for (const t of ["", "dark", "contrast-high", "dark contrast-high"]) {
        root.classList.remove("dark", "contrast-high"); t.split(" ").filter(Boolean).forEach((c) => root.classList.add(c)); await tick();
        all.forEach(({ ref, lesson }, k) => { const r = lowContrast(refs.current[`${ref}|${lesson.key}`].querySelector("[data-vis]")); if (r) out[k].bad.push(`[${t || "light"}] ${r}`); });
      }
      root.classList.remove("dark", "contrast-high");
      setRows(out);
    })();
    return () => { live = false; };
  }, [report, theme]);

  return (
    <div className="bg-background p-3">
      <style>{"*{transition:none!important;animation:none!important}"}</style>
      {report && (
        <div className="text-[10px] leading-tight">
          <b>{rows ? `DONE ${rows.length} lessons, ${rows.reduce((s, r) => s + r.v, 0)} visuals, ${rows.reduce((s, r) => s + r.i, 0)} interactive passed, ${rows.filter((r) => r.bad.length).length} with issues, page overflow ${document.documentElement.scrollWidth - window.innerWidth}` : "running"}</b>
          {(rows || []).map((r) => <p key={r.id}>{r.bad.length ? "✗" : "✓"} {r.id} · {r.v}v {r.i}i {r.bad.join(" || ")}</p>)}
        </div>
      )}
      <div className={report ? "" : "grid gap-4 lg:grid-cols-2"}>
        {all.slice(from, from + n).map(({ ref, lesson }) => (
          <section key={ref + lesson.key} ref={(el) => { refs.current[`${ref}|${lesson.key}`] = el; }} className="mb-4 min-w-0 rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold">{ref} {lesson.key}: {lesson.title}</h2>
            {report && <Notes>{lesson.understand}</Notes>}
            <div data-vis><LessonVisuals topicRef={ref} lessonKey={lesson.key} step="understand" /></div>
            {report && <><Notes>{lesson.example}</Notes><LessonPractise topicId="x" lessonKey={lesson.key} activities={lesson.practise} /><LessonCheck topicId="x" lessonKey={lesson.key} questions={lesson.check} onComplete={() => {}} /></>}
          </section>
        ))}
      </div>
    </div>
  );
}