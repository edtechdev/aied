---
title: "Harnessing generative AI to assess clinical reasoning: a cognitive model approach to multiple-choice question generation"
created: "2026-12-13T10:20:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
doi: "10.1186/s12909-026-11022-y"
source_url: "https://doi.org/10.1186/s12909-026-11022-y"
sources: ['raw/papers/pugh-cognitive-model-mcq-clinical-reasoning-2026.md']
confidence: medium
evidence_context: educational
research_method: [instrument development]
discipline: [medical education]
audience: [instructors, assessment designers, researchers]
technology: [generative-ai, llm]
assessment: [assessment-validity, automated-question-generation, formative-assessment]
methods: [quantitative-research]
foundations: [human-ai-collaboration]
page_kind: [evaluation]
source_depth: full text
connected_concepts: [automated-question-generation, assessment-validity, formative-assessment, human-ai-collaboration, medical-education]
connected_articles: [assessing-quality-ai-generated-exams-field-2025, baudin-ai-generated-mcq-psychology-exams-2025, item-writing-flaws-irt-difficulty-2026, generate-then-validate-question-gen]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Pugh, Guo, and Alves (2026) tested whether a [[generative-ai|generative model]] writes better clinical-reasoning questions when it is asked to lay out a differential diagnosis first. They compared questions built that way with questions from a plain prompt and with existing questions from a national licensing bank. The cognitive-model questions matched human ones on overall quality and were judged more often to test application rather than recall. Human writers kept the advantage on the two things that decide fairness — one unambiguously correct answer and plausible wrong options — and their items held together better as a test. Expert review discarded a third of the generated questions, so the workable arrangement is a division of labor: models draft at volume, experts decide what survives. The work was done inside a single licensing body, on one voluntary preparatory exam, so the pass rate for generated items reflects that program's standards and reviewers.

## Key Findings

1. **Asking the model for the reasoning first did not cost quality.** Questions built from a generated differential diagnosis were rated about as good as human-written ones; questions from a plain prompt scored lower on several criteria.
2. **Human writers kept the two criteria that protect fairness.** Their items were more often judged to have a single defensible answer and plausible wrong options, which is where the generated questions fell short.
3. **AI questions looked more like applied reasoning than recall.** Blinded experts judged generated items, of either kind, more likely to ask candidates to interpret data or apply knowledge than the licensing-bank items.
4. **Difficulty and discrimination looked alike across the three sets.** Generated items, once reviewed, were neither easier nor harder and separated strong from weak candidates about as well as human items did.
5. **Reliability told a different story.** Human items held together best as a test, hybrid items next, plain-prompt items worst, and the order survived adjusting for test length.
6. **Reviewers rejected about a third of the generated questions.** They kept 36 of 50 hybrid items and 30 of 50 plain-prompt items, far below the retention usual for human-written items.
7. **Hybrid items carried slightly fewer quality flags.** About four in five were free of any statistical warning, a little better than human or plain-prompt items.

## How the questions were made

The workflow copied the early stages of human [[automated-question-generation|item writing]]: choose a topic, write down the reasoning, draft the question, then check it against the rules. Prompts to [[llm|GPT-4 and Llama-3]] produced a subtopic such as chest pain, then a cognitive model — in practice a differential diagnosis based on current guidelines — and only then the question and its options. Each wrong option corresponded to a plausible diagnosis, which is why the authors expected better distractors. A retrieval step matched laboratory values to standard ranges, and a further prompt checked the draft against licensing-exam item-writing guidelines.

Three sets of 50 questions were then compared, all pitched at the level of a graduate entering supervised practice: the hybrid set, a plain-prompt set, and a sample drawn from the licensing bank. Seven blinded experts rated all 150 on six criteria and on cognitive complexity, before any revision.

## What experts and candidates saw

The experts split their verdict. On overall quality and freedom from obvious flaws, hybrid items matched human items, and both AI methods were rated more often appropriate for the exam. On the criteria that decide whether a question is fair, human items won: a single unambiguously correct answer and plausible distractors. On cognitive complexity the direction reversed — generated items were more often judged to test application or data interpretation, and more often tagged as diagnosis or management rather than information gathering.

Then the surviving items went into a real preparatory [[summative-assessment|examination]]. Sixty-six generated items survived review and joined 49 human items, and around five hundred candidates sat the full form. Difficulty was statistically indistinguishable. So was discrimination, and the human items' small edge there was not significant. Reliability separated them clearly: human items held together best, hybrid next, plain prompt last, and standardizing the test to the same length did not change the order. Human items were also the hardest to replace: about 95 of 100 human-written items survive expert review under this program's own quality assurance, against 66 of 100 generated ones.

## Where the saving is, and where it is not

Generating 100 questions took about 20 minutes of staff time. Reviewing them did not: four half-day sessions, 30 experts and roughly 211 hours of staff time to keep 66. The cost per retained item is the number to carry into a budget. The authors conclude that AI can augment expert item writers but not replace them, and they place the fairness gap and the reliability gap on the same list: generated questions do not reliably carry the clinical nuance that tells a writer which answer a candidate could defend and which wrong option a clinician would actually consider. A test measures consistently when its items cohere, and items drawn separately from generated topics cohere less than items written to one blueprint. Because this was [[formative-assessment|formative assessment]], candidates may have treated it differently than a high-stakes sitting. Read alongside field studies of iterative refinement, the pattern is a [[human-ai-collaboration|human–AI collaboration]] claim rather than an automation claim, and for [[medical-education|medical education]] the interesting part is that a structural prompt moved items toward application with no expert present at generation time.

## What this means for practice

- **Instructors.** Ask for the differential or reasoning chain before the item and keep both. It costs one extra prompt and was the step that distinguished the stronger generated set.
- **Assessment designers.** Budget the review, not the generation. Generating at speed is almost free; the four review sessions were the cost, and the retention rate sets the real price of a usable item.
- **Medical educators.** Do not accept a generated item because its difficulty looks right. Difficulty and discrimination were statistically indistinguishable across methods, while answer clarity was not, so screen first for one defensible answer.
- **Assessment teams building a form.** Expect a reliability penalty when items come from many generated topics. Human items held together better, and matching test length did not close the gap.
- **Researchers.** Report retention beside [[educational-measurement|psychometrics]] and record why items were rejected. A retention number changes what a favorable difficulty result means, and this study did not classify its failures.

## Limitations

- The models were GPT-4 and Llama-3 as available in May 2024; the authors note that newer models reason better, so the results may understate current capability.
- The psychometric analyses used only items that passed review and revision, so they describe the pipeline plus its editors, not raw output.
- The examination was optional preparation rather than a high-stakes sitting.
- Reasons for discarding generated items were not systematically recorded, so the failure modes behind the retention rate are undescribed.
- All three authors work for the Medical Council of Canada, and the study draws on one program's item bank and review process.

## Citation

Pugh, D., Guo, Q., & Alves, C. (2026). [*Harnessing generative AI to assess clinical reasoning: a cognitive model approach to multiple-choice question generation*](https://doi.org/10.1186/s12909-026-11022-y). *BMC Medical Education*.
