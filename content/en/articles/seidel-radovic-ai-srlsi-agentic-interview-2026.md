---
title: "Measuring and Promoting Self-Regulation with Agentic AI and Learning Analytics"
created: "2027-01-01T07:25:07-05:00"
updated: "2027-01-01T08:05:00-05:00"
published: "2026-04-01"
type: article
authors: ["Seidel, N.", "Radović, S."]
venue: "Companion Proceedings, 16th International Conference on Learning Analytics & Knowledge (LAK26)"
source_url: "https://solaresearch.org/wp-content/uploads/2026/04/LAK26_Companion_Proceedings.pdf"
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
methods: [mixed-methods-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [agentic-ai]
pedagogy: [self-regulated-learning]
technology: [llm]
assessment: []
ethics: []
sources: ["raw/papers/seidel-radovic-ai-srlsi-agentic-interview-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Seidel and Radović (2026) test whether a [[generative-ai|generative AI]] chat agent can conduct Zimmerman and Martinez-Pons's [[self-regulated-learning|Self-Regulated Learning Structured Interview]]. Their AI-SRLSI system uses a Discord front end, a retrieval-augmented backend, and a Llama 3 model to ask learners about strategy use across six learning contexts and classify their answers. In a pilot with 13 [[higher-ed|higher education]] students, 11 interviews were completed and analyzed. The agent averaged 29 minutes per interview, classified strategies with 90.4% accuracy, and received positive usability ratings; half of the participants still found its final recommendations too general. The paper is a short feasibility report from a conference companion, not a validation against human interviewers.

## Key Findings

1. **A structured interview can be automated at least in part.** Most pilot participants completed the AI-SRLSI conversation, and the transcripts yielded strategy codes across the six learning contexts.
2. **Strategy classification reached a high level in this pilot.** Average accuracy was 90.4%, with a reported interrater reliability of 0.97, although the paper does not report a full human-versus-agent validation study.
3. **Completion required about half an hour.** Completed sessions averaged 29 minutes of active dialogue, which is shorter than a trained interviewer's full workflow but still substantial for routine use.
4. **Students rated the conversation positively.** Mean ratings were 4.58 for ease of communication, 4.25 for contextual coherence, and 4.40 for response accuracy on a five-point scale.
5. **Personalized recommendations were the weak point.** About half of the students said the agent's final recommendations were too general, even when the interview itself felt coherent.
6. **The system is a measurement prototype.** AI-SRLSI was designed to elicit reflections on goal setting, strategy use, monitoring, and self-evaluation, not to deliver a standalone intervention.
7. **Triangulation remains necessary.** The authors recommend comparing agent summaries with questionnaires, trace data, and traditional interviews before treating the system as an assessment.

## Design of AI-SRLSI

The system addresses a familiar measurement problem. Questionnaires are easy to administer but suffer from self-report bias. Digital traces capture behavior but often miss metacognitive and motivational processes. The structured interview reaches those processes but requires trained interviewers and manual coding, so it is rarely used at scale. AI-SRLSI tries to keep the interview protocol while lowering the delivery and coding burden.

The pilot used a three-tier architecture: a Discord front end, an API-based backend, and a [[llm|Llama 3 70B model]]. Retrieval-augmented generation supplied protocol guidance and improved strategy classification; structured JSON output stored the recognized strategies and ratings. The agent moved through six learning contexts and asked learners to describe what they did, why, and how it worked. The paper reports high conversational coherence but also deviations such as skipped summaries and an overly positive tone, which are plausible failure modes for an agent trained to be supportive.

## What the pilot measured

The evaluation combined completion and dialogue measures with a usability questionnaire. Eleven of 13 participants completed the interview, and the agent averaged nine learning strategies per session, with a range from seven to 13. Classification accuracy averaged 90.4%, though the report does not explain how the gold-standard codes were produced or how disagreements were resolved. The high reliability figure and the accuracy range suggest a coding study rather than an independent field trial.

Students found the agent easy to talk to and contextually coherent. The weaker result is more instructive for [[self-regulated-learning|self-regulated learning]] support: a conversation can feel accurate while its recommendations remain generic. That gap matters because the purpose of an SRL interview is to produce actionable insight, not only a well-classified transcript. The [[agentic-ai|agentic]] prototype also leaves open whether learners would change their strategies after seeing the summary.

## What this means for practice

- **Instructors.** Use an AI interview as a diagnostic prompt, then check the summary against work products before acting on it.
- **Learning analytics designers.** Treat classification accuracy and user satisfaction as separate outcomes; a coherent chat can still produce generic advice.
- **Administrators.** Do not replace human interviews or trace data with an agent interview until it has been validated on the outcomes you care about.
- **Researchers.** Report the human gold standard, the coding procedure, and disagreement resolution when evaluating an agent that codes SRL strategies.

## Limitations

- The pilot includes 13 students and analyzes 11 interviews at one institution; estimates are unstable and may not generalize.
- The evaluation does not compare AI-SRLSI with a human interviewer or with established SRL questionnaires in the same sample.
- Accuracy depends on the reference coding, which the short paper does not describe in enough detail to judge.
- Satisfaction is self-reported immediately after the conversation; the study does not measure strategy change or learning outcomes.
- This is a three-page conference companion paper, not a full peer-reviewed validation study.

## Citation

Seidel, N., & Radović, S. (2026). [*Measuring and Promoting Self-Regulation with Agentic AI and Learning Analytics*](https://solaresearch.org/wp-content/uploads/2026/04/LAK26_Companion_Proceedings.pdf). In *Companion Proceedings, 16th International Conference on Learning Analytics & Knowledge (LAK26)* (pp. 194–196). Society for Learning Analytics Research.
