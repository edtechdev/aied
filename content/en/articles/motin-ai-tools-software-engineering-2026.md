---
title: "The Impact of AI Tools on Software Engineering Studies and Learning to Program"
created: "2026-12-29T06:56:14-05:00"
updated: "2026-12-29T06:56:14-05:00"
published: "2026-11-06"
type: article
authors: ["Artur Motin"]
venue: "Theseus"
doi: ""
source_url: "https://www.theseus.fi/items/4d3439fe-aa3f-46aa-8a6b-a15e54267825"
sources: ["raw/papers/motin-ai-tools-software-engineering-2026.md"]
evidence_context: educational
page_kind: [evaluation]
research_method: [interviews, survey]
methods: [qualitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, curriculum designers, administrators, researchers]
foundations: [critical-thinking, cognitive-offloading]
pedagogy: [metacognition]
technology: [generative-ai, llm, vibe-coding]
assessment: [assessment]
institutions: []
ethics: []
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-29"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Motin (2026) reports a Finnish bachelor's thesis on how AI tools affect software-engineering studies, drawing on 23 written survey responses and five interviews with industry professionals who recruit or mentor graduates. Respondents described heavy AI use among juniors, declining manual debugging and architectural understanding, and a shift in hiring toward scenario-based and “why” questions. The thesis argues that [[vibe-coding|vibe coding]] and early over-reliance on [[generative-ai|generative AI]] and [[llm|large language models]] encourage [[cognitive-offloading|cognitive offloading]] and surface learning, weakening the [[critical-thinking|critical thinking]] and [[assessment|assessment]] practices needed for production work. It recommends teaching manual coding and debugging first, then adding structured agentic workflows, and warns that graduates must be able to explain their systems. The evidence comes from industry perceptions, not direct measurement of student learning.

*This page summarizes a bachelor's thesis with a small industry sample. It reports perceptual evidence, not a controlled study of student learning.*

## Key Findings

1. **Industry respondents, not students, supplied the evidence.** The thesis combines 23 open-ended survey responses with five interviews, for 28 experienced professionals involved in recruiting or mentoring graduates.
2. **Junior AI use was described as routine.** Respondents said juniors often use assistants or agents for whole features, not only boilerplate, while seniors described a more architecture-first workflow.
3. **Manual debugging was the most consistent concern.** Respondents reported that juniors often paste errors directly into AI before inspecting the code, and some described weaker understanding of algorithms and stack traces.
4. **Code quality and architecture were recurring worries.** Participants described bloated changes, duplicated functions, weakened deployment knowledge, and difficulty explaining why a system was built a certain way.
5. **Hiring has adapted rather than banned AI.** Companies described harder AI-allowed assignments, scenario-based problem solving, “why” questions, and portfolio defenses that test understanding.
6. **The curriculum recommendation is sequencing.** Respondents favored manual coding, debugging, and architecture fundamentals before structured work with agents, with later courses covering specification, context management, and testing of agentic workflows.

## What the thesis studied

The thesis combines a literature review on LLMs, coding assistants, agentic work, and “vibe coding” with an empirical study of employer perspectives. The author deliberately chose industry professionals over students to reduce self-report bias among students who may overestimate their competence. Twenty-three people answered a five-question written survey through LinkedIn; five took part in 20–30 minute video interviews. Participants included senior engineers, architects, team leads, and hiring managers.

The recorded interviews were transcribed and combined with survey answers. Personal and company details were removed, and the material was analyzed thematically around four topics: foundational skills and architecture, debugging, changes to technical interviews, and advice for universities. The thesis is explicit that its aim is to examine industry expectations and perceived changes, not to estimate causal effects of AI on learning.

## What industry respondents reported

Respondents described AI use as pervasive among junior developers. One team lead estimated that bachelor-level juniors relied on LLMs for 80% to 100% of tasks, while PhD-level researchers used them for 20% to 30% of work, mostly for prototyping. Seniors were also heavy users, but respondents distinguished their approach: experienced developers planned architecture, wrote specifications, and compared options, whereas some juniors delegated whole tasks before understanding the system.

The strongest shared concern was debugging. Respondents across the survey and interviews said recent graduates struggled to debug AI-generated code manually. Some described juniors pasting errors into AI as their first move, or asking AI to rewrite a whole algorithm when a few lines needed adjustment. Others described “AI grenades”: small tickets that turn into large, hard-to-review changes, duplicated functions, or misleading comments. Senior respondents also described AI's genuine strengths: reading large logs, spotting anomalies, and handling isolated bugs quickly. They were less confident when a bug crossed systems or depended on local business rules or uncommon infrastructure.

These observations are perceptions from a small sample, but they give concrete examples of the gap between producing working code and understanding it. Respondents linked that gap to [[metacognition|metacognitive]] habits: encountering the error, forming a hypothesis, checking the stack trace, and comparing approaches before asking for help. They also warned that using AI as a shortcut can turn study into surface learning and weaken [[self-regulated-learning|self-regulated learning]].

## Hiring and curriculum implications

Respondents described three hiring adaptations. Some companies made assignments harder and explicitly allowed AI, then tested whether candidates could explain and defend their work; one respondent said insufficient AI proficiency had become a disqualifier. Others moved away from coding tests toward scenario-based problem solving and reasoning about trade-offs. Several asked “why” questions about design choices, deployment, and code quality to distinguish comprehension from generated output.

For universities, the thesis recommends four changes: teach root-level coding and hardware awareness before AI; add explicit debugging and stack-trace practice; emphasize system architecture, deployment costs, and business context; and add later courses or labs for agentic workflows. These recommendations are consistent with calls for [[scaffolding|scaffolding]] foundational skills before tool use and for [[authentic-assessment|authentic assessment]] that asks students to explain and defend decisions. They also imply a [[feedback|feedback]] loop in which students attempt the work, compare with AI, and revise with reasons.

## What this means for practice

- **Instructors.** Require an unaided attempt before AI use in early programming courses; grade explanations, debugging traces, and architectural trade-offs, not only working output.
- **Curriculum designers.** Sequence manual coding and debugging before agentic workflows, then teach context management, specification, and review in upper-level courses.
- **Administrators.** Treat AI access as an equity issue as well as an academic one; respondents noted that students may rely on weaker free models unless institutions provide suitable tools or labs.
- **Career services.** Prepare students to explain portfolio projects and defend design choices in AI-assisted interviews; completion alone no longer demonstrates [[career-development-and-readiness|career readiness]].

## Limitations

- Bachelor's thesis with a small convenience sample of 28 industry professionals; responses reflect employer perceptions, not measured student learning or a representative survey.
- The survey and interviews asked participants to recall and interpret trends; no baseline, comparison group, or causal design was used.
- The empirical analysis relies on thematic interpretation, and the thesis does not report inter-rater reliability or a full qualitative audit trail.
- The literature review is selective and the findings come mainly from Finnish and international software-industry contexts; transfer to other disciplines and regions needs study.

## Citation

Motin, A. (2026). [*The Impact of AI Tools on Software Engineering Studies and Learning to Program*](https://www.theseus.fi/items/4d3439fe-aa3f-46aa-8a6b-a15e54267825). Theseus. https://www.theseus.fi/items/4d3439fe-aa3f-46aa-8a6b-a15e54267825
