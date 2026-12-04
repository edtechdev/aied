---
title: "Design and first deployment of DepthSTEM: a misconception-anchored learning environment for in-person introductory physics"
created: "2026-12-03T04:06:57-05:00"
updated: "2026-12-03T04:06:57-05:00"
type: article
authors: ["Kamal Benslama"]
venue: "arXiv"
published: "2026"
evidence_context: educational
foundations: [misconceptions]
pedagogy: [active-learning, prior-knowledge, metacognition]
technology: [intelligent-tutoring, generative-ai]
assessment: [formative-assessment, feedback]
methods: [design-based-research]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers]
page_kind: [design case]
research_method: [system development]
sources: ["raw/papers/benslama-depthstem-misconception-anchored-physics-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation]
---

> **Synthesis:** Benslama (2026) argues that introductory [[physics-education|physics]] already has both halves of the problem solved — reliable instruments that name a misconception and classroom practices that measurably confront one — and that what an ordinary course lacks is the plumbing between them. DepthSTEM makes the named [[misconceptions|misconception]] the unit of organization: every item in the bank is written around one, every distractor that encodes one maps to a catalog entry, and that single mapping drives the live class display, the grouping of students for peer discussion in class, the [[feedback|feedback]] a student sees after a wrong answer, and the hint the [[intelligent-tutoring|AI tutor]] is permitted to give. Two instructor-facing loops read the same signal and are kept deliberately separate: a student-regulation loop that scaffolds one learner, and a teaching-regulation loop that reports class-level prevalence so the next meeting can change. The grade stays where a device cannot help — roughly seventy percent on closed-book paper exams in the room — so the platform's tools work where the stakes are low.

*Design paper reporting no learning outcomes: the efficacy study follows an IRB protocol in which consent is collected after final grades by an independent collaborator, and its results are promised separately. Every number below is a property of the system or the deployment, not an effect on learning.*

## Key Findings

1. **The adoption problem is plumbing, not ignorance.** The field's instruments and [[active-learning]] practices are established and measured; what a typical course lacks is a way to make the same diagnosis drive the pre-class check, the clicker question, the homework, and the tutoring conversation on the same day.
2. **A distractor can be a diagnosis rather than a label.** Because every misconception-encoding distractor carries a catalog entry and plain errors carry none, a wrong answer identifies which belief the student holds, and the same server-side grading code serves practice, homework, and quizzes so a distractor means the same thing on every surface.
3. **Two regulation loops must stay separate to be inspectable.** The student loop acts on one learner's evidence; the teaching loop acts on the class's. Merging them into a single verdict is the design error the author names explicitly.
4. **AI-resistance is achieved by where the grade lives, not by detection.** About seventy percent of the mechanics grade sits on closed-book paper exams, fifteen percent on [[virtual-labs|laboratory work]] graded outside the platform, and the remainder on platform work that is mostly completion credit.
5. **The tutor's [[guardrails]] are enforced outside the model.** A classifier screens messages before the expensive model runs, off-topic requests are refused without a call, graded-work requests lead with a refusal, three refusals in a day pause the tutor until tomorrow, and the exam-day lock is computed from the date before any model call.
6. **Framework-versus-instance separation was tested by a second course, not asserted.** The upper-division quantum course was stood up from a new course file and a new catalog with no change to the engines; the catalog, item types, episode cycle, grouping strategies, and hint ladder are written in terms of misconceptions, items, and lectures, and the physics lives entirely in instance files.

## Why plumbing, not knowledge, is the bottleneck

The paper's opening move is to set aside the usual deficit explanation. Conceptual-change research established that a student abandons an alternative conception only after it has been elicited, confronted with something it cannot explain, and replaced with a model that can, and the inventories built on that premise treat a wrong answer as informative only when its distractor encodes a specific alternative. Peer Instruction supplies the in-class cycle, Just-in-Time Teaching the pre-class check, and the assessment-for-learning tradition the class-level evidence loop. The author's claim is that in a typical course the inventory runs in week one and week fifteen, the clicker questions are written the night before, and the tutoring, human or artificial, has no idea which of two dozen known misconceptions a student is carrying.

The design response follows from a single decision: the named misconception is the unit. The catalog holds entries with a fixed schema — a stable identifier, the belief stated as the student would hold it, a family such as impetus or energy, what the belief predicts, the observation that confronts it, a pointer to material that resolves it, a research basis, and the instructor who approved it, since nothing is served unreviewed. The mechanics catalog held 45 entries at the time of writing and the quantum catalog 48, and the mechanics catalog grew by a third during the semester as students' actual errors prompted proposals that a reviewer approved. Students and the tutor receive single entries on demand, never the bulk catalog.

## One taxonomy threaded through every surface

The item bank is where the architecture becomes measurable. The mechanics bank held 263 items in late November, roughly half multiple choice and most of the rest numeric, with graph and multistep types making up the remainder. Parameterized items evaluate each choice as a formula over the same random draw, so the misconception-encoded distractors move with the numbers; a build-time screen rejects any item whose distractor can coincide with the correct answer across the parameter range, and a run-time redraw catches the rest. Answer keys never reach the browser: a server function evaluates the answer expression and, for a wrong numeric response, tests the distractor formulas to decide which named misconception the error most likely reflects.

Five surfaces then read that same tag. The projector shows the distribution of answers and, because the distractors are mapped, the misconception behind each cluster — never a name. The instructor forms groups with one tap by [[pedagogy|pedagogical]] purpose rather than mechanism: mix by disagreement for Peer Instruction, cluster by shared misconception for targeted re-teaching, group nearby seats to minimize walking, or shuffle. The feedback a student sees after a miss names the belief and links the confronting observation and the fix path. The tutor's permitted hint is scoped to the same entry. And the class-level prevalence the instructor reads before the next meeting is an increment from the same mapping.

## Two loops that must stay separate

The student-facing loop is contingent [[scaffolding]]: hints that ladder from a guiding question to a nudge to a partial step, practice that leans toward current material by halving the weight every three lectures back, a readiness view before each exam, and a home page whose centerpiece is the student's own misconception profile rather than a grade. The teaching-facing loop is class-level evidence: per-misconception prevalence across pre-class, in-class, and practice activity, the confident-but-wrong count that names whom a lecture should reach first, and clustered muddiest points so the instructor reads themes rather than forty lines.

Two details make the separation practical rather than nominal. Practice is explicitly a boundary: the instructor sees that a student practiced, never what they answered, and the student is told so on the page — the author's argument is that this is what makes practice data honest. And the pre-class check is graded on completion, not correctness, because its purpose is diagnosis; the quiz and exam machinery is where performance counts.

## Where the grade lives

The [[assessment|assessment design]] is the paper's sharpest departure from AI-integration convention. The platform runs beside the [[edtech-platform|learning management system]] rather than inside it, but its leverage on the grade is deliberately small: three in-class paper exams carry seventy percent of the mechanics grade, the laboratory fifteen percent, and the remaining fifteen percent is spread over pre-class checks, homework, in-class participation, quizzes, and a small calibration credit, most of it completion or participation credit.

What the platform does hold is the integrity of the events it runs. Each student's quiz is assembled at the moment they join, five items drawn from covered lectures with about sixty percent from the two most recent, with fresh numeric parameters per student; a simulation of twenty thousand draws showed about one student in nine would otherwise receive a quiz with no calculation at all, so the draw now enforces a minimum of two numeric items. Exam booklets are printed with a machine-readable code on every page and the name only on a cover that never leaves the room; after scanning, a model proposes a score and a one-line reason per criterion, and the instructor verifies every paper and releases it. The tutor is locked for [[problem-solving|problem solving]] on exam days by date.

## What the first semester changed

The design report's transferable content is its failure log. On the second day the instructor finished a lecture early; because every page keyed off a calendar fixed at build time, the site locked the wrong lecture and dated the next check for the wrong week. The fix was structural: the calendar now has a plan layer (meeting grid, holidays, pinned exams) and a pace layer (which lecture is current, advanced by one tap in class), and every surface resolves dates at view time, with pinned dates never moving and published dates never moving earlier.

A rehearsal before the first quiz caught two defects that would have reached students, one of which would have zeroed the following week's quiz for the entire class because development test windows had marked two term quizzes as already held. Two further defects did reach students and were reported within a day and fixed within a day — a homework page that forgot per-problem checks on reload, and an expression grader that could not parse scientific notation — and the author reads the willingness to report as itself a design outcome, supported by a public mistake-report page whose confirmed fixes are published with credit.

## What this means for practice

- **Instructors.** Let one diagnosis drive every surface. If the pre-class check, the in-class question, and the homework name the same misconception, a wrong answer on Tuesday tells you what to teach on Wednesday, which no single instrument can do from twice a semester.
- **Instructors.** Put the grade where the tool cannot reach it. Closed-book paper exams in the room, with platform work at low stakes and mostly completion credit, buy AI-resistance without a detector and without accusing anyone.
- **Curriculum designers.** Treat the catalog as a live artifact. Entries proposed from students' actual errors, reviewed before they are served, keep a taxonomy honest in a way a fixed instrument cannot.
- **Researchers.** Paired with an IRB design that collects consent after grades are in and analyzes only a de-identified export, the same system that runs the class also produces the research record, which is the only version of [[ai-assisted-educational-research|classroom research]] that does not require a second instrument.

## Limitations

- One instructor, one institution, one section: the author names this as both the point and the limit, since what a second instructor would need is unknown.
- The catalog is one instructor's curation of the literature and was reviewed by no one else at the time of writing.
- The second deployment is a reduced configuration; it tests the framework-instance separation but not the in-class component in a different room.
- Field-agnostic is a claim about the code, not the pedagogy: whether the elicit-confront-resolve structure and distractor-level mapping serve [[chemistry-education|chemistry]] or [[biology-education|biology]] is an empirical question nobody has asked of this system.
- The distractor-to-misconception mapping is a modeling choice the planned efficacy study can test and this paper cannot, and the question the title states — whether integrated plumbing improves learning over its parts — is open.

## Citation

Benslama, K. (2026). [Design and first deployment of DepthSTEM: a misconception-anchored learning environment for in-person introductory physics](https://arxiv.org/abs/2612.02771). *arXiv preprint* arXiv:2612.02771.
