/**
 * The official pages exam dates are published on. Every link here is an
 * awarding organisation or JCQ page — never a third-party timetable site.
 */
export const JCQ_TIMETABLES = "https://www.jcq.org.uk/exams-office/key-dates-and-timetables/";

export const BOARD_TIMETABLES = [
  { match: ["AQA"], label: "AQA exam timetables", url: "https://www.aqa.org.uk/exams-administration/exams-timetables" },
  {
    match: ["Pearson", "Edexcel"],
    label: "Pearson Edexcel exam timetables",
    url: "https://qualifications.pearson.com/en/support/support-topics/exams/exam-timetables.html",
  },
  { match: ["OCR"], label: "OCR key dates and timetables", url: "https://www.ocr.org.uk/administration/key-dates-and-timetables/" },
  { match: ["WJEC", "Eduqas"], label: "WJEC Eduqas key dates and timetables", url: "https://www.wjec.co.uk/home/administration/key-dates-and-timetables/" },
  {
    match: ["City & Guilds", "City and Guilds"],
    label: "City & Guilds technical qualifications resource hub",
    url: "https://www.cityandguilds.com/technical/resources-and-support",
  },
];

/** The sources relevant to a student's boards, always including JCQ. */
export function timetableSources(bodies = []) {
  const found = BOARD_TIMETABLES.filter((b) =>
    bodies.some((body) => body && b.match.some((m) => body.toLowerCase().includes(m.toLowerCase()))),
  );
  return [{ label: "JCQ key dates and timetables", url: JCQ_TIMETABLES }, ...found];
}