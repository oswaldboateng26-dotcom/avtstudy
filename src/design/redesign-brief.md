# AVT Study — The working notebook

## Evidence and limits
Public pages were visited directly. Public demos and product imagery are not authenticated testing; private dashboards, native apps and full mobile workflows remain unverified. Screenshots were inspected for Brilliant, Cognito, Khan Academy and Coursera. No competitor claims about efficacy are adopted.

| Benchmark | Observed surface | Design lesson and opportunity |
| --- | --- | --- |
| [Seneca](https://senecalearning.com/en-GB/) | Student-first landing; course overview, bite-sized lesson and marked-answer imagery | Keep the explanation-to-question distance short; skip the meme and reward layer. |
| [Save My Exams](https://www.savemyexams.com/a-level/) | Subject → board → notes, topical questions, flashcards, tests and papers | Make specification identity persistent; offer a next step rather than an array of equivalent links. |
| [Cognito](https://cognito.org/) | Purple illustrated hero with serif headline and a live-style question; short lessons, quizzes and exam prep grouped by subject | Show a real exercise before registration. Let the task, not XP or unsupported outcome claims, establish credibility. |
| [BBC Bitesize](https://www.bbc.co.uk/bitesize) | Illustrated audience/age entry points, labelled games and quizzes | Clear content labels and obvious student/teacher separation; avoid splitting the study journey across unrelated feeds. |
| [Physics & Maths Tutor](https://www.physicsandmathstutor.com/) | Direct subject links and a document-first index of worksheets, solution banks and papers | Optimise known-item retrieval; connect a resource to the next task rather than ending on a PDF list. |
| [Quizlet](https://quizlet.com/) | Mode-first landing with flashcards, guides, games and material creation previews | Keep recall modes recognisable, but preserve provenance and course context rather than making generated sets the default. |
| [Knowunity](https://knowunity.co.uk/) | Subject shortcuts, app-led tutor positioning, exam plans and public first-activity entry | Show the first task immediately; make the verified course outline more prominent than a general-purpose tutor. |
| [StudySmarter](https://www.studysmarter.co.uk/) | Input-first homepage with staged phone product walk-through: materials, topic sets, plan, flashcards and testing | Connect exam deadlines, next actions and review; do not imply generated exercises are verified or show fictional progress as real. |
| [Brilliant](https://brilliant.org/) | Quiet neutral composition, serif hero and visual problem tiles; product imagery shows a shared canvas and mastery recommendations | Use the visual model to reason and predict; let a low-friction, real simulation demonstrate that promise. |
| [Khan Academy](https://www.khanacademy.org/math/algebra) | Public Algebra course map with videos, articles, exercises, quizzes, unit tests and explicit mastery levels | Separate coverage, accuracy and mastery; layer the course map so depth does not become noise. |
| [Duolingo](https://www.duolingo.com/) | Illustrated mobile-first positioning, short multimodal tasks and habit cues | Borrow task clarity and tight feedback, not mascots, points pressure or punitive streaks. |
| [Coursera](https://www.coursera.org/professional-certificates/google-data-analytics) | Dense blue-accented marketplace; public certificate page shows level, workload, syllabus and applied project | Put scope and workload near entry; avoid carousel-heavy discovery and unsupported credential claims. |
| [FutureLearn](https://www.futurelearn.com/) | Career-led homepage, institutional hierarchy, subjects and explicit access tiers | Give school and public guidance an editorial hierarchy; state what is open without overpromising. |
| [Anki](https://docs.ankiweb.net/studying.html) | Official product screens distinguish new, learning and due; recall precedes rating and next interval | Make due state and rating consequences legible without exposing every scheduler setting. |
| [Brainscape](https://www.brainscape.com/) | Public desktop/mobile previews show classes, decks, confidence rating and separate mastery and effort screens | Decouple persistence from demonstrated understanding. Keep AVT’s existing scheduling and assessment semantics. |
| [Cisco Networking Academy](https://www.cisco.com/site/us/en/learn/training-certifications/training/netacad/index.html) | Course/path distinction, level and duration metadata, simulator onboarding as a course | Structure applied practice around a workplace decision and its consequences, not tool novelty. |

## Direction selection
Rejected **Digital prospectus** (credible and readable, but primarily communicates rather than teaches) and **Command centre** (powerful for administration, too dense and generic for the public site). Selected **The working notebook**: editorial margin notes, ruled sections, figures and numbered exercises. White and paper neutrals carry the layout, navy provides structure and primary action, gold annotates a condition or selected state. No fake dashboard, outcome statistics or claims of endorsement.

## Implementation sequence
1. Checkpoint `29c297e`. Public pages use the site shell, the learner/admin workspace uses the auth-gated shell, and teachers use the separate teacher shell. Preserve routes, loaders, access checks, content and records. Begin at home, qualification discovery, dashboard, lesson and the management shells.
2. Ship a public finance simulation: predict a shortfall, change a receipt date, trace the consequence in the chart and ledger. Keep the existing budget exercise, knowledge check and study journey. No saves or inferred grades.
3. Extend the language to each remaining public itinerary and signed-in flow, then design additional curriculum-matched simulations through the existing independent editorial approval process. Prioritise course map → recall/practice → planner/progress → settings and detailed administration/school views.
4. Independent browser QA in preview: 390/944/1440 widths, keyboard and reduced motion, app route/error and loading coverage, real learner and staff roles in isolated test data, form validation/retry/delivery once integrations are available. No live writes. Do not treat screenshots as regression tests.
