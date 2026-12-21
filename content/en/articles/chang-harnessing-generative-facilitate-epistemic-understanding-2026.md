---
title: "Harnessing Generative AI to Facilitate Epistemic Understanding of Students in Scientific Inquiry"
created: "2026-12-21T16:30:09-05:00"
updated: "2026-12-21T16:30:09-05:00"
published: "2026-03-10"
type: article
authors: ["Jina Chang", "Jisun Park", "Ju Yeon Sim"]
venue: "Journal of Science Education and Technology"
doi: "10.1007/s10956-026-10298-5"
source_url: "https://doi.org/10.1007/s10956-026-10298-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [science education]
level: [primary education]
audience: [instructors, researchers]
pedagogy: [inquiry-based-learning]
technology: [generative-ai, prompt-engineering]
assessment: [formative-assessment, feedback]
sources: ["raw/papers/chang-harnessing-generative-facilitate-epistemic-understanding-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [agency, ai-feedback-quality, assessment-validity, automated-assessment, feedback, formative-assessment, generative-ai, inquiry-based-learning, prompt-engineering, quantitative-research, reflection]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Chang, Park, and Sim (2026) ask whether [[generative-ai|generative AI]] can act as a dialogic partner in [[inquiry-based-learning|inquiry-based learning]], one that scores what [[primary-education|elementary]] students believe about how science works and writes them [[feedback]] that pushes that thinking forward. The team collected 560 responses to seven items of a Korean elementary version of the Views About Scientific Inquiry questionnaire, built [[prompt-engineering|prompt engineering]] sequences that sort each answer as naive, mixed or informed, and had the model produce three-sentence feedback for every response. In a [[quantitative-research|quantitative agreement analysis]] against two human raters, scoring agreement was high and feedback quality averaged near the top of a three-point rubric, strongest where the model echoed a student's own words and asked for more. The study examines scoring reliability and feedback quality rather than learning: the authors collected no pre- and post-data, did not observe students using the feedback, and warn that shared interpretive bias may inflate agreement. Its contribution is a worked design for [[formative-assessment|formative assessment]] of epistemic understanding and evidence that output quality depends on the prompt that requests it.

## Key Findings

1. A rubric-based prompt with worked examples and step-by-step reasoning let ChatGPT-4o classify students' views about inquiry close to trained human raters.
2. Agreement held on every item, though one item on whether a child's investigation counts as science was weaker than the rest.
3. Tightest agreement appeared on items about science starting with a question and conclusions needing to match the data.
4. Feedback scored highest for agency, because the model reused students' own phrasing and invited them to say more.
5. Sensemaking was the weakest dimension, with some feedback compressing answers into abstractions that blurred reasoning.
6. Korean output carried translation artifacts, including nominalized verbs and literal renderings of English prompts, making some comments sound unnatural.
7. Feedback was weakest on the idea that science has multiple methods, which the authors attribute to its conceptual difficulty for children.

## How the design turns a rubric into a prompt

The sample was 80 fourth-grade students at three schools in South Korea, each answering seven VASI-E items, for 560 responses. The authors wrote one Korean prompt per item and ran it in ChatGPT-4o, submitting answers in batches of 15. Each prompt had five parts: role, item, rubric, feedback request and worked examples. The rubric encoded the naive, mixed and informed levels, and borrowed few-shot prompting, chain-of-thought reasoning, and structured and iterative formats. Two researchers first scored 112 responses independently (92.3% agreement), one researcher scored the rest, and the same responses then went to ChatGPT-4o for comparison with Cohen's kappa. Feedback followed a three-sentence template, one sentence each for future impact, sensemaking and agency. The study adds to [[automated-assessment]] by targeting open-ended answers with no single correct form, and by asking whether generated comments can support a student's [[agency]] rather than replace it.

## Agreement is high, with one soft item

Overall agreement was 89.11% and kappa was 0.825 (95% CI [0.765, 0.885]); item-level kappa ranged from 0.606 to 0.923. Item 4a, on whether bouncing a ball counts as science, was weakest, while items 2b, 3a and 4b reached 0.903, 0.923 and 0.908. All kappa values were significant at the p < .001 level by z-tests. Across the five aspects of inquiry, agreement was at least 86.25% and kappa ranged from 0.766 to 0.923. The authors are careful about what this licenses: kappa measures consistency, so [[assessment-validity|validity]] is not established, and raters working from the same rubric could share interpretive habits with the model.

## Feedback quality, agency and the Korean caveat

Two researchers independently rated 112 feedback samples, approximately 20% with 16 responses per item, on a scale for future impact, sensemaking and agency. The overall average was 2.75. Agency scored highest at 2.87 and sensemaking lowest at 2.64; the authors tie the agency result to mirrored vocabulary, where a student saw an idea extended rather than overwritten. Sensemaking lost points when the model compressed an answer into an abstract summary that occasionally misread the student. Across aspects, scores ran from 2.79 for multiple methods to 2.94 for procedures guided by the question and conclusions built from data and prior knowledge. Multiple methods scored lowest because children of this age use the word experiment loosely. These ratings feed [[ai-feedback-quality]]: judges looked at rubric fit and proximity to the student's words, not at whether the comment changed reasoning. The sharpest finding is linguistic: in Korean, the model produced nominalized verb forms and literal renderings of English phrasing, so some comments read unnaturally and obscured what was being praised, making [[reflection]] harder to prompt.

## What this means for practice

- **Instructors.** Start from an anchored rubric and a few scored examples rather than a bare request to grade, since prompt design produced the agreement here.
- **Assessment designers.** Report agreement with a validity caveat, because two raters and a model can converge on the same blind spots.
- **Educational technology developers.** Keep generated feedback to one point per sentence and quote the student's words, the pattern behind the high agency ratings.
- **Instructors.** Read non-English feedback before students do; nominalized phrasing and literal translation hit clarity rather than scoring accuracy.
- **Researchers.** Treat feedback quality ratings as a first step toward classroom trials, since no student here revised an answer.

## Limitations

- The task produced no measure of learning: the authors report no pre- and post-data and never observed student response to the feedback.
- High agreement may reflect shared interpretive biases between the human raters and the model, so kappa is evidence of consistency, not valid assessment.
- One model, ChatGPT-4o, one grade level in three South Korean schools and a Korean-only prompt loop limit generalization to other languages, ages and subjects.
- Only 112 responses and 112 feedback samples were double-scored, leaving the majority scored by a single researcher.
- Reliability varied by item, from 0.606 to 0.923, and test-retest or cross-model stability is not reported.

## Citation

Chang, J., Park, J., & Sim, J. Y. (2026). [Harnessing Generative AI to Facilitate Epistemic Understanding of Students in Scientific Inquiry](https://doi.org/10.1007/s10956-026-10298-5). Journal of Science Education and Technology, 35(4), 1044-1057.
