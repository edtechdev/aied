---
title: "AI for adaptive science teaching: strengthening teacher self-efficacy and perceived usefulness"
created: "2026-12-21T16:41:21-05:00"
updated: "2026-12-21T16:41:21-05:00"
published: "2026-03-04"
type: article
authors: ["Mathea Brückner", "Christoph Thyssen", "Johannes Huwer"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1759274"
source_url: "https://doi.org/10.3389/feduc.2026.1759274"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [science education, teacher education]
level: [secondary]
audience: [instructors, researchers]
foundations: [teacher-ai-competency]
pedagogy: [self-efficacy]
technology: [adaptive-learning, technology-acceptance-model]
assessment: [assessment, feedback]
sources: ["raw/papers/bruckner-adaptive-science-teaching-strengthening-teacher-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, assessment, feedback, formative-assessment, personalized-learning, prompt-engineering, quantitative-research, science-education, self-efficacy, self-report-measures, teacher-ai-competency, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Brückner, Thyssen, and Huwer (2026) report a pilot evaluation of a short, hands-on professional development workshop for German lower [[secondary-education|secondary]] science teachers who serve as multipliers. The study asks whether a brief intervention can raise teachers' [[self-efficacy|AI self-efficacy expectations]] and perceived usefulness for [[adaptive-learning|adaptive teaching with AI]], and how teachers themselves describe [[assessment]], [[feedback]], and adaptivity. A [[quantitative-research|quantitative]] single-group pre-post design embedded a one-hour workshop in a two-day conference, with an input phase, four [[prompt-engineering|prompting strategies]], supervised hands-on work, and a closing discussion. Teachers also supplied descriptive terms for the three core concepts, which were coded inductively. Both outcomes rose significantly, and the two beliefs were strongly associated afterward. Teachers' descriptions clustered around evaluation and diagnostic uses of assessment, the definition and purpose of feedback, and adaptation and individualization as the core of adaptivity, while diagnostic and iterative features drew fewer mentions. The authors frame the results with the [[technology-acceptance-model|Technology Acceptance Model]] and DiKoLANAI [[teacher-ai-competency|teacher AI competencies]], and qualify them as short-term self-reports.

## Key Findings
1. A one-hour hands-on workshop raised science teachers' perceived usefulness of AI for adaptive teaching.
2. Teachers also reported significantly stronger AI self-efficacy expectations for assessment, feedback, and adaptivity competencies.
3. Perceived usefulness and AI self-efficacy expectations were strongly associated after the workshop, more so than before it.
4. Teachers described assessment mainly as data evaluation and diagnosis of student performance.
5. Teachers described feedback mainly through its definition and its purpose of supporting further learning.
6. Teachers described adaptivity mainly as adaptation and individualization, with little mention of continuous diagnosis or technology.
7. Male teachers rated AI usefulness higher before the workshop, and that gender difference was no longer significant afterward.

## The workshop and its immediate effects

The pilot ran inside a two-day professional development event for science teachers in Baden-Württemberg who act as official multipliers for STEM in grades 5 to 10. The workshop combined a ten-minute input phase on AI in science teaching, ten minutes on four prompting strategies (Zero-Shot, Few-Shot, Chain-Of-Thought, and Ask-Before-Answer), thirty minutes of hands-on work, and a ten-minute discussion. Teachers built a tutor bot on poe.com or used an LLM of their choice on a current teaching topic.

Thirty-nine teachers attended; matched questionnaires were available from 16 for perceived usefulness (PU) and from 13 for AI self-efficacy expectation (AISEE). PU used a seven-point scale adapted from Holden and Rada (2011); AISEE used ten-point items tied to DiKoLANAI assessment, feedback, and adaptivity competencies. Reliability was high (Cronbach's alpha 0.879 and 0.899 for PU; 0.913 and 0.971 for AISEE).

PU rose from 4.50 (SD = 1.07) to 5.15 (SD = 1.03), t(15) = 2.65, p = 0.009, d = 0.66. AISEE rose from 4.94 (SD = 1.77) to 6.13 (SD = 1.62), t(12) = 3.15, p = 0.004, d = 0.87. One-tailed tests were used because the workshop was designed to raise both outcomes, and Wilcoxon signed-rank tests gave the same pattern.

## How teachers described the three concepts

Word-cloud responses came from a lecture at the same event, attended by 61 teachers, and were inductively coded. Assessment produced 63 valid terms, led by data evaluation (n = 17) and diagnostic process and format (n = 16). Feedback produced 80 entries, led by definition (n = 26) and goal of feedback (n = 16). Adaptivity produced 71 valid terms, dominated by adaptation (n = 46).

Teachers' assessment vocabulary leaned toward judging performance, though the educational response category (n = 10) named support or exchange; the study did not ask how often they use [[formative-assessment]] in daily teaching. Adaptivity was understood as adaptation and individualization, while the iterative loop of diagnosis, feedback, and adjustment was almost absent: diagnosis drew n = 2 mentions and tools n = 2. That gap matters for [[personalized-learning]] proposals that assume teachers will read continuous diagnostic data.

## Why both beliefs moved, and what the pilot cannot show

Both outcomes moved as predicted, but the design cannot say why. In the Technology Acceptance Model, perceived usefulness directly predicts behavioral intention, while self-efficacy usually acts on perceived ease of use. The authors could not measure ease of use uniformly because teachers chose different AI systems. The two constructs were moderately correlated before the workshop (r = 0.54, p = 0.055, not significant) and strongly correlated afterward (r = 0.93, p < 0.001; Spearman rho = 0.76). Higher confidence and higher usefulness may simply co-move in [[self-report-measures|self-reports]] after a shared experience.

Two patterns complicate a simple success story. Men reported higher PU than women before the workshop (r = 0.60, p = 0.015); afterward the gender correlation was not significant (r = 0.33, p = 0.218), though the authors call that analysis exploratory. Participants were volunteering [[science-education|science education]] multiplier teachers, so their baseline interest likely exceeds a representative sample. The study collected no follow-up, classroom observation, or measure of whether teachers used AI with students.

## What this means for practice

- **Faculty developers.** Keep workshops short but practical: this one paired a brief conceptual input with thirty minutes of trying a tool on a topic teachers were currently teaching.
- **Instructors.** Ask teachers to define assessment, feedback, and adaptivity before introducing AI tools, because the word clouds show that diagnostic and iterative elements are least salient.
- **Researchers.** Measure perceived ease of use, behavioral intention, and classroom behavior alongside self-report scales, and add a comparison group or delayed follow-up before claiming transfer.

## Limitations

- Complete matched data came from only 16 teachers for perceived usefulness and 13 for self-efficacy, which limits precision and generalizability.
- Participation was voluntary, and the single-group pre-post design had no control condition, so gains cannot be attributed to the workshop rather than to testing, novelty, or social desirability.
- The study measured only two Technology Acceptance Model constructs and relied on self-report, with no follow-up, observation, or behavioral intention measure.
- The word-cloud task suffered from ambiguous instructions and input limits, and one-tailed tests are less conservative, with no comparative values for the DiKoLANAI scale.

## Citation

Brückner, M., Thyssen, C., & Huwer, J. (2026). [AI for adaptive science teaching: strengthening teacher self-efficacy and perceived usefulness](https://doi.org/10.3389/feduc.2026.1759274). Frontiers in Education, 11, 1759274.
