---
title: Mapping the Emerging Curriculum for AI-Assisted Software Engineering via Syllabus Analysis
created: "2026-08-07T04:33:04-04:00"
updated: "2026-12-10T07:18:37-05:00"
type: article
foundations: [ai-education, curriculum-design, learning-design]
technology: [ai-technologies, generative-ai]
methods: [qualitative-research]
ethics: [ethics]
research_method: [secondary analysis]
level: [higher ed]
sources: ['raw/papers/2608.05898.md']
confidence: medium
discipline: [cs education]
audience: [curriculum designers, instructors]
contributors: [editor]
ai_assist:
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
---

> **Synthesis:** Geng and colleagues analyzed 23 publicly available syllabi and course materials from U.S. upper-division, credit-bearing courses in which [[generative-ai|generative AI]] was required for graded software engineering work, coding each course's learning objectives, [[assessment|assessment]] structure, topics and named tools through iterative [[qualitative-research|qualitative analysis]]. The courses were built on familiar software engineering foundations — project work, programming, debugging, design, deployment — with AI-mediated practices layered on top: prompting, agentic development, context management and evaluation of AI output. Grading was practice-based rather than exam-based: participation appeared in all 14 conventional percentage-based courses, project or capstone work in 12, and proctored assessment in only 3. The authors conclude that AI-assisted software engineering is still a [[curriculum-design|design space]] rather than a settled curriculum.

## Key Findings

1. **The corpus is young, small and bounded by design.** Structured searches in March 2026 produced 32 institutionally eligible U.S. courses, and 23 survived screening for GenAI framing, lifecycle coverage and GenAI in graded work.
2. **Objectives centered on collaborating with AI rather than on generating code.** Across the 12 courses with public objectives, [[human-ai-collaboration|human-AI collaboration]] was the dominant theme — "apply AI best practices" was the most frequent label — followed by building software with AI tools and evaluating software and AI artifacts.
3. **Grades rested on ongoing practice, not examinations.** Participation or engagement appeared in all 14 conventional percentage-based courses and project or capstone work in 12, while proctored assessment appeared in only 3.
4. **AI-required work was the spine of the grade.** AI-required work carried a median 70% of the grade and programming work the same median, so assessed work was routinely work done with the tool.
5. **Topics combined AI/ML fundamentals with AI-assisted practice.** AI/ML fundamentals was the most documented topic, in 12 of the 18 courses with public topic lists, ahead of testing and agentic development at 10 each.
6. **The tool landscape is fragmented and thinly documented.** Only 9 of the 23 courses named any tool publicly, and those nine named 16 distinct ones, clustered around developer-facing agents rather than chat.
7. **Responsible AI and user-centered design were the thin edges.** [[ethics|AI ethics]] and responsibility appeared as a topic in 6 of 18 courses, but only 2 of the 12 objective sets named analyzing AI ethics or responsibility.

## Building the map, and what the artifacts can bear

The authors searched rather than sampled institutions, because these courses are rare and not reliably listed in catalogues; material turned up on instructor sites, GitHub repositories and departmental pages as often as in a syllabus. A first screen kept only U.S.-based, credit-bearing, upper-division courses, discarding commercial training pages, non-credit offerings and unverifiable repositories, leaving 32 candidates. A manual second screen required three things — explicit GenAI framing, at least two software development lifecycle domains, and GenAI required in graded labs, assignments or projects — leaving 23.

Coding effort varied by dimension, and the paper says so. Three authors labeled all 86 extracted learning objectives by open coding and negotiated agreement, reviewing every objective rather than splitting the set because labels kept emerging, so no separate reliability statistic is reported. Topics were coded more conventionally: of 211 entries, 93 were open-coded in three rounds until the codebook stabilized and inter-coder agreement, measured with Fleiss' κ, reached 0.80, after which the remaining 118 were divided among the three coders. Assessment categories, weights and tools were extracted by one author against agreed decision rules, and a feature was recorded only when the materials stated it; ambiguous cases were left unlabeled rather than inferred. Every denominator is a documentation denominator: 12 of 23 courses published objectives, 14 used conventional percentage grading, 18 published topic lists, 9 named tools. A course that taught well but described it vaguely does not count.

## The assessment tension: authentic work against individual evidence

The grading tables describe a consistent shape. Project or capstone work was the largest component where it existed — 12 courses, median 50% of the grade, range 30% to 85% — and coding assignments added a median 20% in the 9 courses using them. Participation or engagement was universal but modest at a median 17.5%, ranging from 5% to 46%. Written and research-oriented categories were supplements: [[reflection|review or reflection]] in 6 courses at a median 19%, paper presentation in 4 at a median 20%, quiz or exam in 4 at a median 15%.

The feature table cuts the same material by what sits inside a graded component. AI-required work and programming work each appeared in all 14 courses at a median 70% of the grade, AI-required work ranging from 20% to 100% and programming from 20% to 95%. In-class work also appeared in all 14 at a median 31%, and group work in 12 at a median 55%. Proctored assessment appeared in only 3 courses, at a median 20%.

That last number is where the discussion sharpens. Earlier instructor surveys — by Lau and Guo, by Prather and colleagues, and by the 2026 ACM task force — found instructors moving toward process-based assessment, oral examinations and proctoring. These course materials show a different balance: heavy project and programming work with proctoring rare. The authors read this as a tension between realistic AI-assisted workflows and the need to see individual reasoning, and propose keeping the authentic project while making the thinking visible inside it — process logs, code reviews, oral defenses, individual reflections, in-class checkpoints — rather than retreating to examinations.

## Layering new practices onto old foundations

The topic distribution carries the paper's central descriptive claim. What is most visible in these courses is not new: project work, programming, debugging (7 of 18 courses), software design (6), backend development (6), deployment (5) and frontend development (5) are ordinary software engineering coursework. The genuinely new layer is AI-mediated practice — [[prompt-engineering|prompting]] in 9 courses, agentic development in 10, AI development environments in 8, [[ai-ed-evaluation|AI evaluation]] in 7.

Foundational AI knowledge was not a black box: AI/ML fundamentals was the most documented topic, at 12 of 18 courses. Lifecycle coverage, by contrast, was selective. Implementation, testing, evaluation, design, deployment and planning were visible; documentation (3 courses), brownfield development (2) and general software engineering fundamentals (2) were not. The authors read that as selective emphasis rather than uniform coverage, and say future designs must clarify which concepts should complement tool practice.

Here [[critical-thinking|critical evaluation]] becomes the study's normative thread. Kam and colleagues' analysis of professional practice concludes that new competencies in using GenAI sit alongside durable pre-GenAI competencies, including communication and collaboration. The map is consistent: courses treated collaboration with an AI partner as a practice to be learned, and put evaluation and testing alongside prompting.

Tool documentation points the same way. The nine courses that named tools listed 16 between them: Claude Code led at 6, Cursor and GitHub Copilot at 3 each, Claude Web and OpenAI Codex at 2 each, and eleven more named once. Repeated names suggest a preference for tools embedded in development workflows over standalone chat, but the long tail means no stack is standard. Project weight ranging from 30% to 85% and that fragmented toolscape support the authors' description of a design space rather than a model curriculum.

## What this means for practice

- **Instructors.** Keep the AI-required project but add an individual evidence layer — a code review, oral defense, process log or in-class checkpoint — since proctored assessment appeared in only 3 of 14 courses.
- **Faculty developers.** Decompose "apply AI best practices" into observable behaviors; in this sample the most common objective was broad and rarely specified as assessable competencies.
- **Instructional designers.** Design for transfer rather than for a stack: sixteen tools across nine courses, eleven named once, is evidence no tool choice will stay current.
- **Administrators.** Treat a new course as a curricular decision about scope, prerequisites, assessment and placement in the sequence, not a procurement decision about which assistant to license.
- **Researchers.** Respect the published denominators — 12 courses for objectives, 14 for grading, 18 for topics, 9 for tools — when comparing new designs against this baseline.

## Limitations

- The study covers publicly documented U.S. upper-division courses only; courses behind login systems, with unpublished materials, non-indexed pages or different terminology are missing, so it describes public artifacts rather than prevalence.
- Inclusion required generative AI to be central to graded work, so nothing here generalises to courses where AI is optional, peripheral, or handled only as a policy question.
- Public documentation varied and each analysis used only the subset with relevant material, so counts describe what was documented rather than everything taught, assigned or used.
- Coding was not uniform — objectives and topics were team-coded, assessments and tools single-coded — and course-material analysis cannot show how courses were enacted, how students used AI, or whether learning improved.

## Citation

Geng, Francis et al. (2026). [Mapping the Emerging Curriculum for AI-Assisted Software Engineering via Syllabus Analysis](https://arxiv.org/abs/2608.05898).
