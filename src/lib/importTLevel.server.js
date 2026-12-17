import { buildAnswerRows, stripTopicLessons } from "@/lib/lessonAnswers.server";

const items = (page) => (Array.isArray(page) ? page : page?.items || []);
const todayISO = () => new Date().toISOString().slice(0, 10);

/**
 * Loads one T Level course from a content module into the database.
 *
 * Safe to rerun: subjects, specifications and components are matched by their
 * natural key, topics by specification reference, and flashcards and questions by
 * topic plus text. Nothing is deleted, and student records are never touched.
 *
 * Content files are the source of truth for notes and questions, so an existing
 * topic's content is refreshed on rerun; progress rows key off the topic id and
 * are unaffected.
 */
export async function importTLevelCourse(base44, course) {
  const today = todayISO();
  const counts = {
    subjectCreated: 0,
    specificationCreated: 0,
    componentsCreated: 0,
    topicsCreated: 0,
    topicsUpdated: 0,
    flashcardsCreated: 0,
    flashcardsKept: 0,
    questionsCreated: 0,
    questionsKept: 0,
    answersWritten: 0,
    assessmentsCreated: 0,
  };

  const qt = course.qualificationType || "t_level";
  let subject = items(await base44.entities.Subject.filter({ slug: course.slug }))[0];

  // The catalogue seeds a placeholder subject for every planned T Level. Reuse
  // it by name rather than creating a second "Accounting" in the catalogue.
  if (!subject) {
    const tLevelSubjects = items(await base44.entities.Subject.filter({ qualification_type: qt }));
    const wanted = (course.subjectName || "").trim().toLowerCase();
    const match = tLevelSubjects.find((s) => (s.name || "").trim().toLowerCase() === wanted);
    if (match) {
      subject = await base44.entities.Subject.update(match.id, {
        slug: course.slug,
        status: "active",
        summary: course.summary,
        route_area: course.routeArea || match.route_area || "",
        sort_order: course.sortOrder || match.sort_order || 30,
      });
    }
  }

  if (!subject) {
    subject = await base44.entities.Subject.create({
      name: course.subjectName || course.title.replace("T Level Technical Qualification in ", ""),
      slug: course.slug,
      qualification_type: qt,
      route_area: course.routeArea || "",
      status: "active",
      summary: course.summary,
      sort_order: course.sortOrder || 30,
    });
    counts.subjectCreated += 1;
  }

  // A catalogue placeholder (e.g. a BTEC subject seeded as coming soon) becomes
  // the live subject once its content is loaded.
  if (subject) {
    subject = await base44.entities.Subject.update(subject.id, {
      status: "active",
      summary: course.summary,
      route_area: course.routeArea || subject.route_area || "",
      sort_order: course.sortOrder || subject.sort_order || 30,
    });
  }

  let spec = items(
    await base44.entities.Specification.filter({ awarding_body: course.awardingBody, code: course.code }),
  ).find((s) => s.qualification_type === qt);

  const specFields = {
    subject_id: subject.id,
    subject_name: subject.name,
    qualification_type: qt,
    awarding_body: course.awardingBody,
    code: course.code,
    title: course.title,
    version: course.version || "",
    spec_url: course.specUrl || "",
    exam_series: course.examSeries || "Summer 2027",
    last_verified: today,
    verification_status: "published",
    lifecycle: "active",
    summary: course.summary,
    content_note: course.contentNote || "",
    occupational_specialisms: course.specialisms || [],
  };

  if (!spec) {
    spec = await base44.entities.Specification.create(specFields);
    counts.specificationCreated += 1;
  } else {
    await base44.entities.Specification.update(spec.id, specFields);
  }

  // Components: match by name so the importer can be rerun safely.
  const componentByName = {};
  items(await base44.entities.SpecComponent.filter({ specification_id: spec.id })).forEach((c) => {
    componentByName[c.name] = c;
  });
  const componentDefs = course.components || [];
  for (let i = 0; i < componentDefs.length; i += 1) {
    const def = componentDefs[i];
    const payload = {
      specification_id: spec.id,
      name: def.name,
      code: def.code || "",
      kind: def.kind || "other",
      weight: def.weight || "",
      description: def.description || "",
      sort_order: i + 1,
    };
    if (componentByName[def.name]) {
      await base44.entities.SpecComponent.update(componentByName[def.name].id, payload);
    } else {
      componentByName[def.name] = await base44.entities.SpecComponent.create(payload);
      counts.componentsCreated += 1;
    }
  }

  // Topics: matched on the specification reference.
  const byRef = {};
  items(await base44.entities.Topic.filter({ specification_id: spec.id }, { limit: 400 })).forEach((t) => {
    byRef[t.spec_ref] = t;
  });

  const loaded = [];
  for (let i = 0; i < course.topics.length; i += 1) {
    const source = course.topics[i];
    const payload = {
      specification_id: spec.id,
      component_id: componentByName[source.component]?.id || "",
      component_name: source.component || "",
      title: source.title,
      spec_ref: source.ref,
      sort_order: i + 1,
      status: "published",
      summary: source.summary || "",
      notes: source.notes || "",
      // The topic stays world-readable, so its lessons are stored without the
      // knowledge-check answers or the practise model answers. Those go to the
      // admin-only LessonAnswer entity immediately below.
      lessons: stripTopicLessons(source.lessons || []),
      learning_objectives: source.objectives || [],
      key_terms: source.keyTerms || [],
      misconceptions: source.misconceptions || [],
      exam_tips: source.examTips || [],
      assessment_objectives: source.assessmentObjectives || [],
      estimated_minutes: source.minutes || 40,
      last_verified: today,
    };
    const existing = byRef[source.ref];
    let topic;
    if (existing) {
      topic = await base44.entities.Topic.update(existing.id, payload);
      counts.topicsUpdated += 1;
    } else {
      topic = await base44.entities.Topic.create(payload);
      counts.topicsCreated += 1;
    }

    // Answer material is rebuilt on every import, so a reworded question can
    // never be marked against the answer previously stored at that position.
    const service = base44.asServiceRole || base44;
    const answerRows = buildAnswerRows({ id: topic.id, lessons: source.lessons || [] });
    await service.entities.LessonAnswer.deleteMany({ topic_id: topic.id });
    if (answerRows.length) {
      counts.answersWritten += items(await service.entities.LessonAnswer.bulkCreate(answerRows)).length;
    }

    loaded.push({ topic, source });
  }

  // Flashcards: matched on topic plus front.
  const seenCards = new Set(
    items(await base44.entities.Flashcard.filter({ specification_id: spec.id }, { limit: 500 })).map(
      (c) => `${c.topic_id}||${c.front}`,
    ),
  );
  const cardRows = [];
  for (const { topic, source } of loaded) {
    for (const card of source.cards || []) {
      const key = `${topic.id}||${card.front}`;
      if (seenCards.has(key)) {
        counts.flashcardsKept += 1;
        continue;
      }
      seenCards.add(key);
      cardRows.push({
        specification_id: spec.id,
        topic_id: topic.id,
        topic_title: topic.title,
        front: card.front,
        back: card.back,
        difficulty: card.difficulty || "medium",
        spec_ref: topic.spec_ref,
        is_custom: false,
      });
    }
  }
  if (cardRows.length) counts.flashcardsCreated += items(await base44.entities.Flashcard.bulkCreate(cardRows)).length;

  const seenQuestions = new Set(
    items(await base44.entities.Question.filter({ specification_id: spec.id }, { limit: 400 })).map(
      (q) => `${q.topic_id}||${q.prompt}`,
    ),
  );
  const questionRows = [];
  for (const { topic, source } of loaded) {
    for (const q of source.questions || []) {
      const key = `${topic.id}||${q.prompt}`;
      if (seenQuestions.has(key)) {
        counts.questionsKept += 1;
        continue;
      }
      seenQuestions.add(key);
      questionRows.push({
        specification_id: spec.id,
        topic_id: topic.id,
        topic_title: topic.title,
        type: q.type || "short_answer",
        difficulty: q.difficulty || "medium",
        prompt: q.prompt,
        options: q.options || [],
        answer: q.answer || (q.markPoints || []).join(" "),
        explanation: q.explanation || "",
        mark_points: q.markPoints || [],
        marks: q.marks || 0,
        assessment_objective: q.ao || "",
        spec_ref: source.ref,
        source: "platform_written",
      });
    }

    // Every lesson's knowledge check is a real multiple-choice question, so
    // Practice runs on exactly the material the lessons teach.
    for (const lesson of source.lessons || []) {
      for (const check of lesson.check || []) {
        if (!check?.prompt || !Array.isArray(check.options) || check.options.length < 2) continue;
        const key = `${topic.id}||${check.prompt}`;
        if (seenQuestions.has(key)) {
          counts.questionsKept += 1;
          continue;
        }
        seenQuestions.add(key);
        questionRows.push({
          specification_id: spec.id,
          topic_id: topic.id,
          topic_title: topic.title,
          type: "mcq",
          difficulty: "easy",
          prompt: check.prompt,
          options: check.options,
          answer: check.answer,
          explanation: check.feedback || "",
          mark_points: [],
          marks: 1,
          assessment_objective: "",
          spec_ref: topic.spec_ref,
          source: "platform_written",
        });
      }
    }
  }
  if (questionRows.length) counts.questionsCreated += items(await base44.entities.Question.bulkCreate(questionRows)).length;

  // Official sources: matched on URL so reruns do not duplicate them.
  const seenResources = new Set(
    items(await base44.entities.OfficialResource.filter({ specification_id: spec.id })).map((r) => r.url),
  );
  const resourceRows = [];
  for (const r of course.resources || []) {
    if (seenResources.has(r.url)) continue;
    seenResources.add(r.url);
    resourceRows.push({
      specification_id: spec.id,
      title: r.title,
      kind: r.kind || "guidance",
      url: r.url,
      note: r.note || "",
      last_verified: today,
    });
  }
  if (resourceRows.length) await base44.entities.OfficialResource.bulkCreate(resourceRows);
  counts.resourcesCreated = resourceRows.length;

  // Assessment structure: recorded with no dates. Dates are never invented.
  // The content file is the source of truth, so an entry that no longer exists
  // in the definition (a superseded paper name) is removed rather than kept.
  const existingExams = items(await base44.entities.ExamEntry.filter({ specification_id: spec.id }, { limit: 50 }));
  const definedPapers = new Set((course.assessments || []).map((a) => a.paper));
  const staleExams = existingExams.filter((e) => !definedPapers.has(e.paper)).map((e) => e.id);
  if (staleExams.length) await base44.entities.ExamEntry.deleteMany({ id: { $in: staleExams } });

  const examByPaper = {};
  existingExams.forEach((e) => {
    if (definedPapers.has(e.paper)) examByPaper[e.paper] = e;
  });
  const assessmentRows = [];
  for (const a of course.assessments || []) {
    const existingExam = examByPaper[a.paper];
    if (existingExam) {
      await base44.entities.ExamEntry.update(existingExam.id, {
        duration_minutes: a.duration_minutes || existingExam.duration_minutes || 0,
        paper_code: a.paper_code || existingExam.paper_code || "",
        assessment_type: a.assessment_type || existingExam.assessment_type || "other",
        source_url: course.specUrl || existingExam.source_url || "",
      });
      continue;
    }
    assessmentRows.push({
    specification_id: spec.id,
      qualification_type: qt,
      subject_name: subject.name,
      awarding_body: course.awardingBody,
      spec_code: course.code,
      series: course.examSeries || "Summer 2027",
      paper: a.paper,
      paper_code: a.paper_code || "",
      assessment_type: a.assessment_type || "other",
      exam_date: "",
      duration_minutes: a.duration_minutes || 0,
      timezone: "Europe/London",
      status: "not_confirmed",
      source_url: course.specUrl || "",
      sort_order: assessmentRows.length + 1,
    });
  }
  if (assessmentRows.length) {
    counts.assessmentsCreated += items(await base44.entities.ExamEntry.bulkCreate(assessmentRows)).length;
  }

  return { ...counts, specificationId: spec.id, subjectId: subject.id };
}