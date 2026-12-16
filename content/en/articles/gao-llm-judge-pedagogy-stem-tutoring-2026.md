---
title: "Can LLMs Judge Pedagogy? Assessing Conversational AI STEM Tutoring with AI-as-a-Judge"
created: "2026-12-16T15:16:00-05:00"
updated: "2026-12-16T15:16:00-05:00"
type: article
authors: ["Xintian Gao", "Qian Shen", "Xin Li"]
venue: "Proceedings of the Artificial Intelligence in Measurement and Education Conference (AIME-Con): Full Papers"
published: "2026-10"
source_url: "https://aclanthology.org/2026.aimecon-main.69/"
sources: ["raw/papers/gao-llm-judge-pedagogy-stem-tutoring-2026.md"]
confidence: high
evidence_context: educational
pedagogy: [socratic-method]
technology: [llm, intelligent-tutoring, educational-nlp]
assessment: [assessment-validity, educational-measurement]
methods: [quantitative-research]
discipline: [stem education]
level: [k 12]
audience: [researchers, assessment professionals, educational technology developers]
page_kind: [evaluation]
research_method: [instrument development]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Gao, Shen, and Li (2026) ask whether [[llm|LLM]] judges can measure the pedagogical quality of an [[intelligent-tutoring|AI tutor's]] response to a K–12 STEM student question, rather than only score its factual correctness. Using 360 student inquiries across elementary, middle, and high school and three science subjects, they generate Socratic-style responses and have two former K–12 educators rate them on a four-dimension rubric adapted from a classroom observation instrument. Two open-weight LLM scorers are compared with the human ratings under a chance-corrected reliability framework. Agreement is stronger for observable features such as cognitive demand and weaker for interpretive dimensions such as encouraging metacognition and differentiation; a heavily skewed score distribution also makes one dimension look reliable in raw agreement while chance-corrected agreement is near zero. The paper is an evaluation-and-measurement study of AI-as-a-judge, documenting both the promise of automated pedagogical scoring and the limits that require human calibration and oversight.

## Key Findings

1. **LLM judges approximate some pedagogical dimensions better than others.** Human and model scores align more closely on Cognitive Demand than on Encouraging Metacognition, Learner Agency, or Differentiation.
2. **Raw agreement can mislead.** Differentiation looked nearly unanimous in raw percentages, but chance-corrected reliability was near zero because almost every response received the same label.
3. **The two LLM scorers are not interchangeable.** A mixed-effects analysis found a systematic difference between the scorers, with larger divergence on elementary-school items.
4. **Human reliability is not uniform either.** Expert raters were highly consistent on some dimensions and only moderate on Learner Agency and Differentiation, so the human reference itself has measurement limits.
5. **Socratic responses sometimes break their own instruction.** Some generated replies briefly acknowledged the instruction to avoid direct answers, then explained the answer directly before returning to a question.
6. **The codebook is newly constructed, not a validated transplant.** Adapting a classroom-practice instrument to single tutor responses changes the unit of analysis and meaning of the scores, so the original validity evidence does not transfer automatically.

## What the study measures

The authors sampled 120 student questions per educational level from an open K–12 [[stem-education|STEM]] inquiry dataset, giving 360 questions across elementary, middle, and high school and three subjects (biology, physics, and chemistry). A Llama-3.3-70B-Instruct model generated a Socratic-style response to each question using a fixed prompt guided by four Socratic phases. Two former K–12 educators served as human raters; they first calibrated on 30 shared responses, then independently scored the remaining 330, and adjudicated disagreements to create final ratings for all 360 responses.

The scoring codebook adapts the Questioning and Thinking subscale of the Classroom Practices Survey-Revised, regrouping its items into Encouraging Metacognition, Cognitive Demand, and Learner Agency and adding a Differentiation dimension for appropriate grade-band vocabulary and scaffolding depth. The first three dimensions use a three-level ordinal scale; Differentiation is binary. Two LLM scorers, Nemotron-3-Super-120B-A12B and GPT-OSS-120B, scored the same responses with deterministic decoding and the full codebook. The authors measure agreement with linearly weighted Cohen's kappa and ordinal Krippendorff's alpha, then model human–LLM discrepancies with mixed-effects models in an [[educational-measurement|educational measurement]] framework.

## What the agreement analysis shows

The human raters were highly consistent on Encouraging Metacognition and Cognitive Demand but only moderate on Learner Agency and weak on Differentiation. Model disagreement with the human consensus was generally centered near zero, with a mild tendency for the LLMs to rate below the expert mean; Nemotron scored lower than GPT-OSS on average. Dimension was the largest source of discrepancy: Cognitive Demand and Differentiation produced significantly more positive discrepancies than Encouraging Metacognition in the ordinal model, and the scorer differences were larger on elementary-level items.

The Differentiation result is the clearest [[assessment-validity|validity]] warning. Nearly all responses fell into one category, producing extremely high raw agreement but near-zero chance-corrected reliability. That pattern reflects the base rate of the category, not discriminating power. The authors also documented qualitative breakdowns in the generated tutoring responses: some outputs acknowledged the instruction to avoid direct answers but then supplied a direct explanation in the same turn. The analysis therefore separates two questions that are easy to merge: whether automated judges can approximate human scores, and whether the underlying human rubric is stable enough to serve as a reference.

## Validity and interpretation limits

Each item is one student inquiry paired with one tutor response, so the study measures single-turn pedagogical quality rather than sustained dialogue. Constructs that depend on uptake over turns, such as building on a student's idea or redirecting an inquiry, can only be scored as invitations in a response. The codebook was regrouped and extended from an instrument validated for teachers' classroom practice, not for scoring a single tutor turn; the authors did not conduct expert review, cognitive interviews, or pilot testing, and they explicitly treat it as a new coding scheme. Only two human raters scored the responses, and they were members of the research team. The open-weight scorers are two models among many, so the ranking or absolute reliability may not transfer to other judges, prompts, or grade levels.

## What this means for practice

- **Assessment professionals.** Do not adopt an AI judge for pedagogical quality on the basis of raw agreement. Report chance-corrected reliability by dimension and inspect score distributions for base-rate effects.
- **Educational technology developers.** Use an LLM judge for observable features such as whether a response asks a question or demands reasoning, but route interpretive judgments about metacognition, agency, and differentiation to human calibration or adjudication.
- **Instructors.** Check generated Socratic responses for answer leakage even when a model has been instructed to avoid it. A response can pass a score-based rubric while briefly revealing the answer.
- **Researchers.** Validate the rubric itself before treating human ratings as ground truth, and test whether judge agreement holds in multi-turn tutoring and across student grade levels.

## Limitations

- The study covers single-turn responses to 360 questions, not multi-turn tutoring or student learning outcomes.
- The rubric is a newly regrouped adaptation of a classroom-practice instrument, without expert review, cognitive interviews, or pilot validation.
- Human scoring comes from two research-team raters, and the LLM judges are two open-weight models scored under one prompt.
- The generated tutoring responses come from one base model and one Socratic prompt, so prompt-adherence failures may not generalize to other systems.

## Citation

Gao, X., Shen, Q., & Li, X. (2026). [*Can LLMs Judge Pedagogy? Assessing Conversational AI STEM Tutoring with AI-as-a-Judge*](https://aclanthology.org/2026.aimecon-main.69/). In *Proceedings of the Artificial Intelligence in Measurement and Education Conference (AIME-Con): Full Papers*, 612–621. National Council on Measurement in Education.
