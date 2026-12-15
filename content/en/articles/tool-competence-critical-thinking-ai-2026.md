---
title: "Tool Competence and Judgement -- Critical Thinking as an Educational Goal in the Age of AI"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Kunkel, J."]
published: "2026-11"
venue: "arXiv preprint"
source_url: "https://arxiv.org/abs/2612.08935"
foundations: [critical-thinking, ai-literacy, philosophy-of-ai-in-education, critiques-of-ai-in-education]
pedagogy: [problem-solving, reflection, transfer-of-learning]
technology: [generative-ai, llm]
assessment: [assessment, assessment-validity, process-oriented-assessment, formative-assessment, feedback, academic-integrity]
institutions: [governance, institutional-ai-infrastructure, shadow-ai]
ethics: [ai-sycophancy, accessibility]
level: [higher ed]
audience: [instructors, researchers]
research_method: [theoretical analysis]
page_kind: [commentary]
sources: ['raw/papers/tool-competence-critical-thinking-ai-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Kunkel (2026) argues that the question facing universities is not whether to teach AI tools but what academic education is for once routine text production, coding, data analysis, and search can be delegated to machines. His answer is a distinction: isolated tool training produces consumers, while questioning competence, [[critical-thinking|critical thinking]], judgment, common sense, and responsibility produce shapers who can decide what a result is worth. The paper reads navigation, calculators, and word processing as a redistribution of competence rather than loss, and locates the danger in the delegation of judgment itself -- most sharply in experimental design, where the reviewer role presupposes experience that delegation removes. It then translates this into teaching and [[assessment|assessment]] design, where learning outcomes name the what and formats are only the how. Scenarios and six recommendations follow on institutional rules, technological sovereignty, and the cost of doing nothing.

## Key Findings

1. **The thesis is a contrast between two educational aims.** Isolated application training produces consumers, while questioning competence, critical thinking, judgment, common sense, and responsibility produce shapers who can judge whether a result is worth anything.
2. **Technology shifts competences rather than deleting them.** Navigation replaced map reading with route checking, calculators replaced arithmetic with estimation, and text tools replace formulation with source checking and authorship, each carrying a new failure mode.
3. **Four capacities are defined separately and used separately.** Judgment decides under uncertainty, critical thinking examines assumptions methodically, questioning competence makes a problem workable, and common sense tests orders of magnitude and consequences.
4. **The sharpest delegation risk runs through experimental design.** When a model proposes designs, doctoral researchers and postdocs see less of the reasoning they must learn, and [[human-in-the-loop-ai|human-in-the-loop]] oversight becomes a formality.
5. **Assessment should separate the outcome from its evidence format.** Product evidence is paired with drafts, defense, reproduction audits, and portfolios, and accessibility becomes a design principle rather than a retrospective adjustment.
6. **Institutions lag behind their students.** Only 15% of surveyed teaching-support units reported an institutional AI strategy and 43% an adapted examination regulation, while economics and [[legal-education|law students]] used AI daily and rated the offerings at 3.3 out of 5.

## Competence shifts, it does not vanish

The paper opens by rejecting a debate that oscillates between utopia and dystopia and fixates on tools, productivity, and cheating. The question worth asking is what academic education means when routine activities -- drafting text, writing code, running standard analyses, searching the literature -- can be handed to a machine. Kunkel distinguishes a tool course, which can serve an education aimed at judgment, from isolated tool training, which educates consumers. The historical cases carry the argument: navigation devices removed map-to-road matching but left the need to judge whether the route fits reality; calculators removed mental arithmetic but left estimation and plausibility; word processing removed the mechanics of formulation but not the checking of sources or the ownership of a claim. Each shift produces a new failure mode -- blind following, false precision, superficiality -- and a new scarce competence. The pattern is redistribution, not loss, and the new competences are not automatically present.

## Judgment is not abstinence

Judgment is the capacity to examine assumptions under uncertainty, weigh evidence, and reach a justified decision; critical thinking is the methodical practice of that examination; questioning competence formulates a problem so that it becomes workable. Because [[generative-ai|AI output]] is plausible without being true, the paper proposes a sentence for academic education's foundation: an AI output is a suggestion, not a proof. That does not imply refusal: an educated person excludes no source or opinion, and avoidance confuses judgment with abstinence. The productive use is as a sparring partner -- collecting objections, rehearsing a defense -- but the benefit depends on the student's own stance, because [[llm|language models]] tend to agree with their interlocutor, a tendency studied as [[ai-sycophancy|sycophancy]], and a partner that only confirms trains nothing. The same caution applies to the tool: asking a model poses the question differently than drawing a sample does, so tool criticism belongs to questioning competence. General [[prompt-engineering|prompt training]] cannot substitute, because selecting which question deserves the effort remains disciplinary, and [[problem-solving|problem solving]] shifts toward decomposition, modeling, and testing rather than disappearing.

## The what and the how of assessment

The teaching consequences are worked out through constructive alignment. A learning outcome describes what a student can do -- analyze a source and justify an interpretation -- while the examination format is only the route by which that competence becomes visible. The illustrative master's module asks students to document a data workflow so a third person can reproduce it, then assesses a reproduction audit, a [[reflection|reflection]] report, and a defense, with [[feedback|feedback]] between audit and defense. [[process-oriented-assessment|Process evidence]] is not the opposite of product evidence: an artifact persuades only when its genesis and justification are traceable, so examinations should be AI-reflective rather than AI-proof. [[transfer-of-learning|Transfer]] is the test -- a task that does not follow the pattern of the exercise. The design constraint is [[assessment-validity|construct validity]]: some outcomes are the performance itself, while for many cognitive outcomes the format is interchangeable, which is a disciplinary judgment rather than an automatism. Every format also creates barriers, so [[accessibility|accessible]] alternatives belong in the design and [[formative-assessment|formative]] formats carry much of the load.

## The institution and the cost of inaction

Practice lags use. In a CHE survey of 28,584 students at 194 German and eight Austrian institutions, 47% of economics and law students used AI daily, four out of five at least weekly, and they rated their institutions' AI competence offerings at 3.3 out of 5; 70% wanted clear rules. The HFD KI Monitor, drawing on 93 teaching-support units, found 15% reporting an institutional AI strategy, 97% engaged with examinations, and 43% with an adapted examination regulation. A [[conversational-ai|chatbot]] license is not a [[educational-policy-ai|policy]]: [[governance|governance]] has to connect curricula, examination law, [[academic-integrity|integrity rules]], [[educational-development|staff development]], and [[institutional-ai-infrastructure|infrastructure]], and the [[regulation|AI Act]] treats systems that assess learning outcomes as high-risk. Against provider dependence he sets technological sovereignty: operating, adapting, and if necessary replacing a service. Against prohibition, which only pushes use into [[shadow-ai|unreported practice]], he sets a code of conduct and a regulation with consequences. Three scenarios frame the choice -- minimal adaptation, transformation, disappearance -- and he judges transformation most plausible over a five-to-ten-year horizon, with provider dependence as a cross-cutting risk. [[critiques-of-ai-in-education|The critical objections]] get room: Purser's charge that partnerships carry budget cuts and recast teaching as an efficiency problem; the unreliability of [[ai-detection|AI detectors]], tested on twelve public and two commercial tools; and Richardson's point that blaming AI for the loss of critical thinking is a weak defense for institutions that never measured it.

## What this means for practice

- **Instructors.** Write the learning outcome as what a student can do with a source, dataset, or design, then choose the evidence format afterwards; do not let an examination format quietly become the outcome.
- **Instructors.** Require students to document tool choice -- model, version, assumptions -- and to defend one discarded alternative, so that checking leaves a trace.
- **Administrators.** Put permitted tools, disclosure rules, standard alternatives, and appeal routes into the examination regulation, and budget the assessment load that process evidence creates.
- **Faculty developers.** Build [[ai-literacy|AI literacy]] -- [[statistics-and-data-science-education|data literacy]], model limits, copyright, bias -- into existing modules through disciplinary cases, and credit coaching and [[eportfolio|portfolio assessment]] against teaching load.
- **Researchers.** Protect the design conversation where judgment forms: have doctoral researchers document and defend design decisions even when a model proposed them.

## Limitations

- This is a single-author position paper: the empirical base is selective rather than a [[meta-analysis-systematic-review|systematic review]], and the recommendations are normative and untested.
- The figures come from heterogeneous sources the paper itself qualifies: the monitor of 93 teaching-support units is not representative of institutions, and the student survey covers only economics and law students.
- The perspective is German public, research-intensive [[higher-ed|higher education]]; the author coordinates an AI service center whose infrastructure model the paper recommends.
- Judgment is only indirectly measurable, and the proposed formats -- reproduction audits, defense, portfolios -- come without validation or inter-rater data.
- The three scenarios and the five-to-ten-year forecast are explicitly figures of thought bound to three stated assumptions; the paper reports no indicator data.
- Drafting was assisted by DeepSeek V4.1, as the acknowledgments disclose; selection and responsibility remain with the author.

## Citation

Kunkel, J. (2026). [*Tool Competence and Judgement -- Critical Thinking as an Educational Goal in the Age of AI*](https://arxiv.org/abs/2612.08935). arXiv preprint.
