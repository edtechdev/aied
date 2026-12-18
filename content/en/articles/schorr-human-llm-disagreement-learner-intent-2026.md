---
title: "When Humans and LLMs Disagree: Understanding Human-LLM Disagreement in Learner Intent Annotation for Educational Chatbot Dialogues"
created: "2026-12-16T15:39:00-05:00"
updated: "2026-12-18T04:12:50-05:00"
type: article
authors: ["Isabel Schorr", "Lisa Bardach", "Haoxiang Gao", "Enkelejda Kasneci"]
venue: "Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing"
published: "2026-10"
doi: "10.18653/2026.emnlp-main.499"
source_url: "https://aclanthology.org/2026.emnlp-main.499/"
sources: ["raw/papers/schorr-human-llm-disagreement-learner-intent-2026.md"]
confidence: high
evidence_context: educational
technology: [llm, generative-ai, conversational-ai, learning-analytics]
pedagogy: [help-seeking]
assessment: [educational-measurement, assessment-validity]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [researchers, learning analytics designers, educational technology developers]
page_kind: [evaluation, framework]
research_method: [secondary analysis]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Schorr et al. (2026) ask whether [[llm|LLMs]] can reliably annotate what learners are trying to do in educational chatbot dialogues. They develop a learning-theory-informed scheme that separates solution seeking, knowledge seeking, cognitive engagement, and mental-model expression, then manually apply it to 2,393 learner-chatbot interactions from an undergraduate [[cs-education|programming]] course. Two zero-shot LLMs agree with each other about as well as human coders do on the final label, yet their agreement with the human reference is substantially lower. Qualitative review of disagreements finds ambiguous intent, competing valid interpretations, and human variation, not only model error. The paper is a measurement caution for [[learning-analytics|learning analytics]]: automated labels for learner intent should be treated as weak supervision, not ground truth.

## Key Findings

1. **Human–human agreement is bounded.** On the final intent label, the two human coders reached a Cohen's κ of 0.73, below the threshold often treated as reliable.
2. **LLM–LLM agreement can look healthy.** The two zero-shot models reached a κ of 0.67 with each other, close to the human–human level.
3. **Human–LLM agreement is lower.** Agreement between either model and the human reference was κ ≤ 0.53, showing that high model-model agreement does not imply valid labels.
4. **Ambiguity is a source of disagreement.** Exploratory coding found unclear learner intent, multiple defensible interpretations, and variation between human annotators.
5. **Annotations are weak supervision.** The authors recommend treating human and model labels as complementary signals that can flag underspecified cases rather than forcing a single answer.
6. **The dataset is narrower than the claim.** The analysis uses one undergraduate AI course and a subset of dialogues, so transfer to K–12, other platforms, and other languages is untested.

## What the study annotates

The data come from the StudyChat dataset, a collection of real student interactions with a ChatGPT-like assistant in an undergraduate artificial intelligence course at the University of Massachusetts Amherst. The authors restrict analysis to the Spring 2025 subset to keep course context and assignment structure consistent. The full dataset contains 9,709 learner utterances; the study manually labels 2,393 of them, with 408 double-coded by trained annotators. The content includes student messages about assignments and course topics, with assignment files available to help human coders understand context.

The annotation scheme operationalizes learning-theory constructs in a hierarchical decision process. Coders distinguish solution seeking, knowledge seeking, cognitive engagement, and mental-model expression through intermediate decisions, then assign a final intent label. This is a more granular coding than simply asking whether a message is "on task." The manual annotation is the reference against which two LLMs are evaluated in zero-shot mode. The comparison covers human–human agreement, LLM–LLM agreement, and human–LLM agreement at both the intermediate decisions and the final label. The design lets the authors inspect where disagreements arise, not only whether agreement is high.

## What the analyses show

The numerical pattern is compact: human coders agree with each other at κ = 0.73, the two LLMs agree with each other at κ = 0.67, but each LLM agrees with the human reference at κ ≤ 0.53. A reader who evaluated the automatic annotator only by self-consistency would conclude it is nearly human-level. The human-reference comparison shows otherwise. The paper argues that these are different questions: model–model agreement measures stability, while human–model agreement measures [[assessment-validity|validity]] against a representation of learner intent.

The qualitative analysis explains why the gap is not simply "the model is wrong." Coders found cases where the learner's message did not clearly specify an intent, where two interpretations were both defensible, and where human coders applied the codebook differently. Some disagreements concentrated in low-support categories such as mental-model expression. The authors therefore propose routing uncertain categories to expert review and allowing annotators to flag underspecified cases rather than forcing a choice. For [[help-seeking|help-seeking]] research, the practical implication is that an LLM label can be a useful triage signal, but it should not be used alone to classify students or make consequential instructional decisions.

## Scope and open questions

The study is based on one dataset from one university course and uses two zero-shot LLMs. It does not test fine-tuning, few-shot prompting, retrieval, or human-in-the-loop annotation, which the authors explicitly identify as separate future questions. Only a subset of the utterances is double-coded, and the annotation scheme is one operationalization of constructs that are inherently ambiguous. The authors also caution that LLM annotations may be treated as objective ground truth when they are not. These limitations mean the paper is best read as a diagnostic of annotation validity and a set of design suggestions for annotation pipelines, not as a ranking of model families or a complete theory of learner intent.

## What this means for practice

- **Learning analytics designers.** Report human–model agreement alongside model–model agreement, and route low-support or ambiguous categories to expert review.
- **Educational technology developers.** Treat LLM intent labels as weak supervision that flags uncertainty, not as definitive classifications of what students want.
- **Researchers.** Allow annotators to mark ambiguous cases and compare human and model labels at intermediate decision points, not only at the final label.
- **Instructors and administrators.** Do not use automated learner-intent labels for grading or intervention decisions without human validation in the local context.

## Limitations

- The study uses one undergraduate AI course and the Spring 2025 subset of one dialogue dataset.
- Only two zero-shot LLMs are compared; fine-tuning, prompting strategies, and context ablations are not tested.
- The coding scheme is one operationalization of ambiguous constructs, and only part of the data is double-coded.
- Human–LLM agreement is measured on a single dataset and course context, limiting generalization.

## Citation

Schorr, I., Bardach, L., Gao, H., & Kasneci, E. (2026). [*When Humans and LLMs Disagree: Understanding Human-LLM Disagreement in Learner Intent Annotation for Educational Chatbot Dialogues*](https://aclanthology.org/2026.emnlp-main.499/). In *Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing*, 11462–11487. Association for Computational Linguistics.
