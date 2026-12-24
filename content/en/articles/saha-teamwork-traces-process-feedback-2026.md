---
title: "Making teamwork visible: Using routine traces to support process-focused feedback in project-based learning"
created: "2026-12-24T06:12:25-05:00"
updated: "2026-12-24T06:12:25-05:00"
published: "2026"
type: article
authors: ["Manika Saha", "Eehui Lim", "Zihang Xu", "Sulaiman Al Sheibani", "Sanaz Nikfalazar"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3351"
source_url: "https://doi.org/10.65106/apubs.2026.3351"
evidence_context: educational
page_kind: [design case]
research_method: [case study]
methods: [qualitative-research, quantitative-research]
discipline: [cs education]
level: [undergraduate]
audience: [instructors, instructional designers, assessment designers, learning analytics designers, researchers]
foundations: [learning-design]
pedagogy: [collaborative-learning, project-based-learning]
technology: [learning-analytics, generative-ai, human-in-the-loop-ai]
assessment: [feedback, formative-assessment, process-oriented-assessment, feedback-literacy]
ethics: [neurodiversity, inclusive-learning, equity-in-ai-education]
sources: ["raw/papers/saha-teamwork-traces-process-feedback-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Saha et al. (2026) report a design case study in which the check-in notes teaching assistants already write became the evidence for [[learning-analytics|learning analytics]]–supported [[feedback|feedback]] on how student teams were collaborating. The work began with interviews with [[neurodiversity|neurodivergent students]], who described teamwork difficulties that stayed invisible until they escalated. A prototype assembled the check-in records, assignment brief and rubric, then used a large language model to draft team-level feedback that teaching assistants could review, adapt or withhold. An exploratory evaluation with 32 students and four teaching assistants found the drafts broadly seen as relevant, aligned, actionable and appropriate, with [[human-in-the-loop-ai|educator mediation]] judged essential for tone, context and sensitive issues. The authors propose teamwork visibility as a pedagogical design condition: making collaboration discussable while a project runs depends less on new technology than on keeping usable evidence from ordinary teaching.

## Key Findings
1. **Teamwork problems surfaced only after they had escalated.** Disengagement, contribution imbalance and communication breakdown became apparent around key milestones.
2. **Students did not know what fair contribution looked like.** Interviewees could not tell whether they were doing too much or teammates too little, and had never discussed shared expectations.
3. **Raising a concern felt risky.** Students were unsure whether a difficulty was normal friction or worth a teaching assistant's time, and some raised issues privately rather than in the team check-in.
4. **Teams that looked fine got the least support.** Check-in time went to struggling teams, leaving smooth-running teams with general encouragement instead of process guidance.
5. **Self-report misread team functioning.** Teams convinced they were on track had left their own sections unfinished and could not monitor others' progress.
6. **Drafts were rated positively on every dimension.** Students and assistants both judged the human-reviewed drafts relevant, aligned, actionable and appropriate.
7. **Trace coverage decided who the feedback was about.** Students present at the first check-in recognized their team; a student absent that week said the draft did not reflect them.

## Where teamwork stays invisible
Teamwork in [[project-based-learning|project-based learning]] is meant to be developmental: socially shared regulation theory holds that groups must set goals, monitor collective progress and adapt how they work; this rarely emerges without structured support. Educators usually meet [[collaborative-learning|collaboration]] through artifacts instead: a peer assessment near submission, a final reflection. By then the window for developmental feedback has often closed. The authors call the missing condition teamwork visibility: the extent to which collaboration becomes available for pedagogical action while a project is still running.

That gap is not felt evenly. Interviews with seven neurodivergent students described uncertainty about team expectations, difficulty reading unwritten communication norms and a high cost to raising problems. Read through the [[neurodiversity|neurodiversity]] paradigm, this makes [[inclusive-learning|inclusive learning]] a design starting point rather than an add-on: support built for students who find teamwork hardest tends to help every team.

## Turning existing check-ins into drafts
In a six-week intensive undergraduate IT project management course of 155 students in roughly 45 teams, 10 teaching assistants already held bi-weekly in-class check-ins and recorded structured observations of progress, concerns, collaboration issues and follow-up guidance. That existing practice was the [[learning-design|design]] lever: the prototype added no sensors or platform, treating material produced in normal teaching as its evidence base. The evaluation used Week 1 observations, the assignment brief and the rubric, with identifiers removed.

One structured prompt sent those inputs to GPT-4o and asked for team-level feedback that acknowledged progress, tied comments to evidence, named one collaboration process needing attention and suggested one next step, without ranking students or judging individual contribution. Three commitments followed: use traces ordinary activity already produces, frame feedback as [[formative-assessment|formative]] and process-focused, and keep educators in the loop. A researcher checked each draft against the records and corrected unsupported statements; assistants could then adapt or withhold it. Students therefore rated [[generative-ai|generative AI]] drafts a human had passed, not raw model output.

## What students and teaching assistants noticed
Students present for the check-in tended to recognize their team in the draft; one said it captured the discussion and gave a concrete thing to work on. A student who missed the first class wrote that the draft made sense for others but did not reflect them. The authors read this as a coverage problem, not a volume problem: more of the same traces would not help a student never observed. That links [[process-oriented-assessment|process-focused assessment]] to [[equity-in-ai-education|equity]], since students least visible in team interactions are least represented in the record.

Accuracy did not guarantee uptake. Open comments named repetition and length, a shift from warm encouragement to cold, robotic criticism, and a genre mismatch, since some students expected comments on the project plan rather than on how the team was working. The authors suggest process-focused feedback is a distinct genre students need introducing to, making its purpose part of [[feedback-literacy|feedback literacy]]. Assistants treated drafts as starting points and adjusted wording; workload saving was not measured.

## What this means for practice
- **Instructors.** Put a short structured check-in on the calendar and record it as you go; that record, not a new platform, makes process feedback possible.
- **Instructional designers.** Decide in advance how collaboration traces are captured, who sees them and what students are told about their purpose.
- **Learning analytics designers.** Build for partial evidence and route drafts through tutor review.
- **Assessment designers.** Frame teamwork feedback as its own genre and keep wording short and consistently developmental.

## Limitations
- Single six-week intensive course at one institution, so the study supports no causal or generalizable claims.
- Seven interview participants and five neurodivergent survey respondents are too few to examine differential effects.
- Perception was measured at one time point with a limited set of traces, not behavior change or project outcomes.
- Student responses came from 32 volunteers in nine teams and are not independent; no inter-rater agreement was calculated for assistant ratings.
- Students rated drafts already checked by researchers, so the findings describe the mediated workflow, not the model alone.

## Citation

Saha, M., Lim, E., Xu, Z., Sheibani, S. A., & Nikfalazar, S. (2026). [*Making teamwork visible: Using routine traces to support process-focused feedback in project-based learning*](https://doi.org/10.65106/apubs.2026.3351). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 332–342).
