---
title: "Doctoral students’ interdisciplinary research proposal development supported by generative AI"
created: "2026-12-21T14:19:29-05:00"
updated: "2026-12-21T14:19:29-05:00"
published: "2026-03-17"
type: article
authors: ["Shotaro Naganuma", "Tsubasa Minematsu", "Kana Matsueda", "Jun Oshima"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-13952-y"
source_url: "https://doi.org/10.1007/s10639-026-13952-y"
evidence_context: educational
page_kind: [design case]
research_method: [case study, design and evaluation study]
methods: [design-based-research, network-analysis, qualitative-research]
discipline: [learning sciences]
level: [graduate]
audience: [instructors, researchers]
foundations: [agency]
pedagogy: [collaborative-learning]
technology: [generative-ai]
ethics: [privacy]
sources: ["raw/papers/naganuma-doctoral-students-interdisciplinary-proposal-development-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [activity-theory-aied, agency, collaborative-learning, design-based-research, generative-ai, human-ai-collaboration, llm, network-analysis, privacy, scaffolding, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Naganuma et al. (2026) designed and examined a three-day workshop in which 14 [[graduate-education|doctoral students]] from different fields used [[generative-ai]] tools to build interdisciplinary research proposals together. The study treats GenAI as a boundary broker that supplies joint objects and adaptive support for [[collaborative-learning]], and it asks how students used the tools, how AI outputs entered their discourse, and how collaboration patterns changed. The analysis is a [[design-based-research]] case study that combines [[network-analysis]] of idea links, conversation analysis, and epistemic network analysis of two high-performing teams. Findings indicate that GenAI offered support at group and individual levels, seeded boundary objects that students filtered through promisingness judgments, and was followed by wider use of students' own expertise. The authors argue that epistemic [[agency]] emerged through the interaction instead of being displaced, and they treat [[privacy]] safeguards as a design condition. Because the evidence comes from two selected teams in one workshop, the results describe a possibility rather than an established effect.

## Key Findings

1. Students used the theme generator to create shared objects for the team and the research assistant to refine ideas privately, supporting two levels at once.
2. Every theme-generator output was shared in team discourse, while most research-assistant outputs stayed with the individual who asked.
3. AI-generated research themes served as boundary objects that gave teams a shared problem space during early uncertainty about direction.
4. AI-original ideas contributed to the idea network mostly in the early phases, after which students' own ideas carried the elaboration.
5. Students rated generated themes as high, medium, or low on feasibility and attractiveness, and only a few AI suggestions survived those promisingness judgments.
6. Boundary-crossing patterns broadened after AI outputs arrived, with members contributing their own expertise alongside others' and AI's ideas, and no case appeared in which AI replaced a student's contribution.

## Designing GenAI as a boundary broker

The design draws on expansive learning within cultural-historical activity theory ([[activity-theory-aied]]), where learners build an object that does not yet exist across activity systems, and on promisingness judgment, the appraisal of which preliminary ideas are worth pursuing. Because faculty brokers lose capacity as specialization deepens, the broker role went to GenAI. Two tools were built. The theme generator took each student's name, doctoral research title, and abstract and returned a spreadsheet of seven themes with a proposed role for every member. The research assistant offered a chat interface over literature search, web scraping, and image apps, and both ran through an API that by default does not train on inputs. Across eight sessions of 90 min, students rated themes for feasibility and attractiveness, improved the promising ones, and chose their own teammates. The broker role works as temporary [[scaffolding]] that teams are meant to outgrow.

## How AI ideas moved through the discourse

The authors traced key ideas that reached final presentations, counting an idea as AI-original when the turn where it first appeared quoted or displayed tool output. In Team M seven of the 35 key ideas were AI-original, and in Team H four of the 24 were. Total degree-centrality on the idea network rose sharply when worksheets or drafts were shared: at turn 362 in Team M and turn 149 in Team H, when a worksheet introduced new themes, and at turn 610 and turn 651 when an AI summary integrated prior discussion. Around turn 361, a student uploaded a worksheet and a teammate guessed that two AI ideas came from another member's research keyword; the team revisited them until they merged with human ones after turn 527. After the integrative turn in each team, students' own ideas carried the discourse while AI-original ideas leveled off.

## Shifting boundary-crossing patterns

Epistemic network analysis coded each utterance by whose idea served as source and whose idea was extended, including the [[llm]] as a possible actor, and compared exploration and establishing phases member by member. Students who had extended only teammates' ideas began adding their own; two students who said nothing in the exploration phase started contributing once AI themes were on the table. The authors read the shift as [[human-ai-collaboration]] that widens [[student-ai-interaction]], since the generated problem space sat close enough to students' research for them to see where their expertise fit. Expert scoring agreed: Teams M and H earned the highest mean scores, 9.08 and 8.84, from five experts rating presentations on a 10-point scale. Private research-assistant use tracked low perceived usefulness and weak sharing norms rather than inability.

## What this means for practice

- **Instructors.** Generate candidate interdisciplinary topics from students' abstracts before group work, and have teams rate them for feasibility and attractiveness.
- **Faculty developers.** Train doctoral students to treat AI output as a prompt for discussion; the format needs no infrastructure beyond a shared generator and a chat assistant.
- **Educational technology developers.** Build two modes: a shared generator producing team-level objects everyone sees, and a private assistant for individual preparation; expect the second to be used without sharing.
- **Researchers.** Keep AI-original and human-original ideas separate in discourse records; the phase contrast is where the evidence of agency sits.
- **Administrators.** Protect the data boundary explicitly: state whether the tool vendor trains on inputs and instruct participants to withhold unpublished material.

## Limitations

- The analysis covers two high-performing teams from one workshop, which allows fine-grained tracing but invites success bias and no comparison with lower-performing groups.
- No individual-level learning outcomes were measured, so boundary-crossing competence, interdisciplinary understanding, and knowledge gains remain untested.
- Ideas were attributed to the student who introduced them, not to a discipline, because everyday terms travel across fields and disciplinary origins were hard to establish.
- Disciplinary combinations were not modeled, even though some pairings may afford easier boundary crossing than others.
- Questions of authorship, ownership, and accessibility were not systematically examined, and both tools supported only Japanese and English.
- Data cannot be shared because participants' developing ideas are treated as sensitive intellectual property.

## Citation

Naganuma, S., Minematsu, T., Matsueda, K., & Oshima, J. (2026). [Doctoral students’ interdisciplinary research proposal development supported by generative AI](https://doi.org/10.1007/s10639-026-13952-y). Education and Information Technologies, 31(11), 3743-3779.
