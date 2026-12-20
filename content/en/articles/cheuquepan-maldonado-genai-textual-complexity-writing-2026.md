---
title: "Exploring the Influence of Generative Artificial Intelligence on Textual Complexity in an Academic Writing Task Within a Virtual Forum"
created: "2026-12-20T05:57:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-12-04"
type: article
authors: ["Cheuquepán-Maldonado, D.", "Chourio-Acevedo, L."]
venue: "The International Review of Research in Open and Distributed Learning"
doi: "10.19173/irrodl.v27i4.9540"
source_url: "https://doi.org/10.19173/irrodl.v27i4.9540"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed]
audience: [instructors, researchers, instructional designers]
foundations: [cognitive-offloading, critical-thinking]
pedagogy: [metacognition, online-teaching-and-learning]
technology: [generative-ai, educational-nlp]
assessment: [ai-feedback-quality]
sources: ["raw/papers/cheuquepan-maldonado-genai-textual-complexity-writing-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, cognitive-offloading, critical-thinking, educational-nlp, feedback, generative-ai, metacognition, online-teaching-and-learning, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Cheuquepán-Maldonado and Chourio-Acevedo (2026) ask whether [[ai-feedback-quality|automated feedback]] from a [[generative-ai|GenAI]] assistant changes the textual complexity of student posts in an online course. In a quasi-experiment at a technical-professional institution in Chile, 105 students in an online communication skills course were assigned by intact section to a traditional forum or to a forum where a GenAI assistant, MentorU, gave [[feedback|feedback]] before posting; 52 received the feedback and 53 did not. Nine linguistic indicators were computed with a Spanish adaptation of Coh-Metrix. Four differed, all with small effects: supported posts used more text connectives and showed greater lexical diversity in all words, while scoring lower on two measures of referential cohesion; syntactic complexity and pattern density did not differ. Because sections were not randomly assigned and only one task, tool and institution were studied, the design cannot separate the tool's suggestions from students' uptake, or show that the indicators reflect better [[writing-education|writing]] or lasting skill.

## Key Findings

1. **Four of nine indicators shifted, all modestly.** The differences were reliable at the conventional threshold but small, so their practical meaning is uncertain.
2. **Supported posts used more connectives and a wider vocabulary, but were shorter and less varied in length.** All-words lexical diversity and connectives rose; content-word diversity was only marginal. Length clustered more tightly around lower medians.
3. **Referential cohesion moved the other way.** Supported posts had less noun and stem overlap between sentences, consistent with the trade-off between repetition and lexical variety.
4. **Syntactic complexity and pattern density did not change.** The authors suggest the short reflective task and familiar topic did not demand complex sentence structure.
5. **Improved metrics do not establish improved writing.** Students could ignore suggestions, no expert quality ratings were collected, and gains may reflect overreliance rather than skill.

## How the comparison was built

At a technical-professional institution in Chile, 182 students consented; 29 declined data use, and because not all who agreed posted, the final sample was 105 forum responses: 53 (50.5%) in the traditional forum and 52 (49.5%) in the GenAI-powered one, in an [[online-teaching-and-learning|online communication skills course]] in the second semester of 2024 (August–December). Participants were 82 women (78.1%) and 23 men (21.9%). Each pre-existing section was assigned to one condition without random assignment; sections came from different regions and degree programs; the authors treat them as equivalent because the course was standardized.

The task was a two-week debate forum at the end of a unit on cohesion and coherence; a tutor sent reminders. Students answered an open question about their strategies for keeping a text coherent. The GenAI group used MentorU, whose feedback named strengths and gaps against the instructions before a post could be published; students could revise or post the original. The comparison group posted directly. Texts were analyzed with PUCP-Metrix, a Spanish [[educational-nlp|computational text-analysis]] tool built on Coh-Metrix, across five dimensions and nine indicators.

## What the nine indicators showed

Four indicators differed reliably. On referential cohesion, the supported group's median noun overlap was 0.0000 against 0.2857, and stem overlap 0.0000 against 0.3333. Supported posts scored higher on text connectives (85.8258 against 72.4638) and lexical diversity for all words (0.7913 against 0.7463).

Syntactic complexity (modifiers per noun phrase and left embeddedness) showed no reliable group difference; left embeddedness was closer to the threshold and, if anything, favored the control group. Noun- and verb-phrase density also showed no clear difference, though the authors flag the verb-phrase figure for follow-up.

Text length differed descriptively. Supported posts had a median of 55 words (range 12 to 257, mean 64.31); control posts had 69 words (range 9 to 297, mean 84.26). The control distribution was longer and more variable, which the authors read as possible standardization under feedback.

## Reading the trade-off

The pattern is coherent. Higher type-to-token ratios mean less word repetition, which lowers overlap between adjacent sentences—the inverse relationship between lexical diversity and referential cohesion the authors describe. They note that lower local cohesion does not imply lower quality, since vocabulary diversity and some syntactic features often matter more. More text connectives suggest explicit marking of discourse relations, so supported texts may use connectors in place of repeated wording.

Why these did not move is less clear. The authors point to the short reflective task on a familiar topic, which may not demand dense noun phrases or complex subordination.

Their caution is central. More connectives and varied vocabulary do not necessarily make a text better, and a metric change does not show that students learned to write complex texts unaided. They raise the possibility of [[cognitive-offloading|overreliance]] on the tool, which could limit later unaided writing, and recommend treating GenAI as transitional support toward writing autonomy, with further study of how it can foster [[critical-thinking|critical thinking]].

## What this means for practice

- **Instructors.** Use feedback on drafts as a revision prompt, not a substitute for revision. Ask students to say which suggestions they accepted or rejected and why, an approach the authors connect to strengthening [[metacognition|metacognition]] about writing.
- **Instructional designers.** Build the review-before-post step into forum workflows and preserve original and revised posts so instructors can see how suggestions were used.
- **Researchers.** Pair computational complexity metrics with expert quality ratings and delayed unaided writing tasks, measure whether and how students use feedback, and compare models, tasks and genres.
- **Administrators.** Treat a small shift in linguistic indicators as a signal to investigate, not evidence of learning gains; require evaluation of text quality and dependence before scaling.

## Limitations

- Sections were not randomly assigned; pre-existing sections from different regions and degree programs were assigned to conditions, and no baseline equivalence check is reported.
- Students could revise or ignore the suggestions, so the effect of specific feedback cannot be isolated, and uptake was not measured.
- Textual complexity is not text quality or writing skill: no expert rubric or quality rating was collected, and the authors state that increases do not confirm improved skill or quality.
- The task was a single short reflective forum post on a familiar topic in one course; results may not hold for essays, reports or longer academic tasks.
- One GenAI model (MentorU), one institution in Chile and one analysis tool (PUCP-Metrix) limit generalization; the groups also differed in text length, which was not adjusted for.

## Citation

Cheuquepán-Maldonado, D., & Chourio-Acevedo, L. (2026). [Exploring the Influence of Generative Artificial Intelligence on Textual Complexity in an Academic Writing Task Within a Virtual Forum](https://doi.org/10.19173/irrodl.v27i4.9540). *International Review of Research in Open and Distributed Learning, 27*(4), 1–20.
