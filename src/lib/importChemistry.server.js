import {
  components as contentComponents,
  papers as contentPapers,
  resources as contentResources,
  topics as contentTopics,
  courseMeta,
} from "@/lib/content/chemistry";

const items = (page) => (Array.isArray(page) ? page : page?.items || []);
const todayISO = () => new Date().toISOString().slice(0, 10);

/**
 * Loads the existing AQA 7405 course into the database. Safe to rerun: every
 * record is matched on its natural key first, and only missing rows are
 * inserted — nothing existing is updated or deleted.
 */
export async function importChemistry(base44) {
  const today = todayISO();
  const created = { subject: 0, specification: 0, components: 0, topics: 0, flashcards: 0, questions: 0, resources: 0, papers: 0 };
  const kept = { subject: 0, specification: 0, components: 0, topics: 0, flashcards: 0, questions: 0, resources: 0, papers: 0 };

  let subject = items(await base44.entities.Subject.filter({ slug: "a-level-chemistry" }, { limit: 1 }))[0];
  if (!subject) {
    subject = await base44.entities.Subject.create({
      name: "Chemistry",
      slug: "a-level-chemistry",
      qualification_type: "a_level",
      route_area: "Science",
      status: "active",
      summary: courseMeta.summary,
      sort_order: 10,
    });
    created.subject += 1;
  } else kept.subject += 1;

  const specMatches = items(
    await base44.entities.Specification.filter({ code: courseMeta.code, awarding_body: courseMeta.awardingBody }, { limit: 10 }),
  );
  let spec = specMatches.find((s) => s.qualification_type === "a_level");
  if (!spec) {
    spec = await base44.entities.Specification.create({
      subject_id: subject.id,
      subject_name: "Chemistry",
      qualification_type: "a_level",
      awarding_body: courseMeta.awardingBody,
      code: courseMeta.code,
      title: courseMeta.title,
      exam_series: courseMeta.examSeries,
      spec_url: contentResources.find((r) => r.kind === "specification")?.url || "",
      content_url: contentResources.find((r) => r.url?.includes("subject-content"))?.url || "",
      last_verified: today,
      verification_status: "published",
      lifecycle: "active",
      summary: courseMeta.summary,
      content_note: courseMeta.contentNote,
    });
    created.specification += 1;
  } else kept.specification += 1;

  const componentByName = {};
  items(await base44.entities.SpecComponent.filter({ specification_id: spec.id }, { limit: 50 })).forEach((c) => {
    componentByName[c.name] = c;
  });
  for (const component of contentComponents) {
    if (componentByName[component.name]) {
      kept.components += 1;
      continue;
    }
    componentByName[component.name] = await base44.entities.SpecComponent.create({
      ...component,
      specification_id: spec.id,
    });
    created.components += 1;
  }

  const topicKey = (ref, title) => `${ref}||${title}`;
  const topicByKey = {};
  items(await base44.entities.Topic.filter({ specification_id: spec.id }, { limit: 500 })).forEach((t) => {
    topicByKey[`${t.spec_ref}||${t.title}`] = t;
  });

  const importedTopics = [];
  for (let i = 0; i < contentTopics.length; i += 1) {
    const source = contentTopics[i];
    const key = topicKey(source.ref, source.title);
    let topic = topicByKey[key];
    if (topic) {
      kept.topics += 1;
    } else {
      topic = await base44.entities.Topic.create({
        specification_id: spec.id,
        component_id: componentByName[source.component]?.id || "",
        component_name: source.component || "",
        title: source.title,
        spec_ref: source.ref,
        sort_order: i + 1,
        status: "published",
        summary: source.summary || "",
        notes: source.notes || "",
        learning_objectives: source.objectives || [],
        key_terms: source.keyTerms || [],
        misconceptions: source.misconceptions || [],
        exam_tips: source.examTips || [],
        assessment_objectives: [],
        estimated_minutes: source.minutes || 30,
        last_verified: today,
      });
      topicByKey[key] = topic;
      created.topics += 1;
    }
    importedTopics.push({ topic, source });
  }

  const seenCards = new Set(
    items(await base44.entities.Flashcard.filter({ specification_id: spec.id }, { limit: 400 })).map((c) => `${c.topic_id}||${c.front}`),
  );
  const cardRows = [];
  for (const { topic, source } of importedTopics) {
    for (const card of source.cards || []) {
      const key = `${topic.id}||${card.front}`;
      if (seenCards.has(key)) {
        kept.flashcards += 1;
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
  if (cardRows.length) created.flashcards += items(await base44.entities.Flashcard.bulkCreate(cardRows)).length;

  const seenQuestions = new Set(
    items(await base44.entities.Question.filter({ specification_id: spec.id }, { limit: 300 })).map((q) => `${q.topic_id}||${q.prompt}`),
  );
  const questionRows = [];
  for (const { topic, source } of importedTopics) {
    for (const q of source.questions || []) {
      const key = `${topic.id}||${q.prompt}`;
      if (seenQuestions.has(key)) {
        kept.questions += 1;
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
        answer: q.answer,
        explanation: q.explanation || "",
        mark_points: q.markPoints || [],
        marks: q.marks || 0,
        assessment_objective: q.ao || "",
        spec_ref: topic.spec_ref,
        source: "platform_written",
      });
    }
  }
  if (questionRows.length) created.questions += items(await base44.entities.Question.bulkCreate(questionRows)).length;

  const seenResources = new Set(
    items(await base44.entities.OfficialResource.filter({ specification_id: spec.id }, { limit: 50 })).map((r) => r.url),
  );
  const resourceRows = [];
  for (const resource of contentResources) {
    if (seenResources.has(resource.url)) {
      kept.resources += 1;
      continue;
    }
    seenResources.add(resource.url);
    resourceRows.push({
      specification_id: spec.id,
      title: resource.title,
      kind: resource.kind,
      url: resource.url,
      note: resource.note || "",
      last_verified: today,
    });
  }
  if (resourceRows.length) created.resources += items(await base44.entities.OfficialResource.bulkCreate(resourceRows)).length;

  // Paper entries carry no date: every paper stays "not yet confirmed".
  const seenPapers = new Set(
    items(await base44.entities.ExamEntry.filter({ specification_id: spec.id }, { limit: 50 })).map((e) => e.paper_code),
  );
  const paperRows = [];
  for (const paper of contentPapers) {
    if (seenPapers.has(paper.paper_code)) {
      kept.papers += 1;
      continue;
    }
    seenPapers.add(paper.paper_code);
    paperRows.push({
      specification_id: spec.id,
      qualification_type: "a_level",
      subject_name: "Chemistry",
      awarding_body: courseMeta.awardingBody,
      spec_code: courseMeta.code,
      series: courseMeta.examSeries,
      paper: paper.paper,
      paper_code: paper.paper_code,
      assessment_type: "written_exam",
      exam_date: "",
      duration_minutes: paper.duration_minutes,
      timezone: "Europe/London",
      status: "not_confirmed",
      sort_order: paper.sort_order,
    });
  }
  if (paperRows.length) created.papers += items(await base44.entities.ExamEntry.bulkCreate(paperRows)).length;

  return { created, kept, specification_id: spec.id, subject_id: subject.id };
}