---
title: "Let LLM Tutors Ask First: Proactive LLM-Based Tutoring at Scale in a 1,500-Student Online Classroom"
created: "2026-12-16T15:16:00-05:00"
updated: "2026-12-16T15:16:00-05:00"
type: article
authors: ["Jonghoon Lee", "Geonjae Youn", "Seongmin Lee", "Chaemoon Im", "Joongheon Kim", "Chuck Yoo"]
venue: "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 6: Industry Track)"
published: "2026-07"
doi: "10.18653/v1/2026.acl-industry.107"
source_url: "https://aclanthology.org/2026.acl-industry.107/"
sources: ["raw/papers/lee-let-llm-tutors-ask-first-2026.md"]
confidence: high
evidence_context: educational
pedagogy: [help-seeking]
technology: [llm, conversational-ai, intelligent-tutoring, edtech-platform]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed, undergraduate]
audience: [instructors, educational technology developers, researchers, administrators]
page_kind: [implementation, design case]
research_method: [design and evaluation study]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Lee et al. (2026) describe SCALA, an [[llm|LLM]]-based teaching assistant that asks first: before each lecture it generates likely student questions and answers, then presents those predicted queries as entry points in the same chat interface where students can ask their own questions. The design addresses a problem in large [[cs-education|computer science]] courses, where students may not know how to formulate a question and staff cannot provide individual support at scale. In a semester-long deployment in an undergraduate Python course with more than 1,500 students, preset questions were frequently selected, student queries rose sharply compared with prior email support, and students preferred SCALA's replies to GPT-4o in a side-by-side evaluation. The evidence comes from interaction logs, human and LLM-judge comparisons, and a pre/post course survey; it documents a real deployment and student experience rather than a randomized learning trial. The contribution is a concrete [[help-seeking|help-seeking]] design and an early evaluation of proactive tutoring at scale.

## Key Findings

1. **Proactive prompts lower the barrier to asking for help.** More than half of chat sessions began through a preset question, suggesting that suggested queries give students a way into help without requiring them to articulate a problem first.
2. **Students used the system for substantive help.** The deployment processed 2,608 queries, far above prior email-based support, and over half of conversations continued beyond one turn; conceptual questions, assignment clarification, and code debugging dominated.
3. **Predicted questions overlapped with real questions.** Adding an LLM debate among student, instructor, and teaching-assistant roles raised the share of generated preset questions that matched real student questions, compared with straightforward GPT-4o generation.
4. **Students rated SCALA's answers above GPT-4o's.** In a side-by-side human evaluation of sampled student queries, SCALA won 68.5% of comparisons against 14.5% for GPT-4o; an LLM-judge evaluation also favored SCALA across several quality criteria.
5. **Course feedback shifted in a favorable direction.** Across two semesters with the same instructor and content, students reported lower perceived difficulty, higher sense of achievement, and a higher recommendation rate after SCALA was deployed.
6. **The evidence is deployment evidence, not a learning-gain experiment.** The survey is self-report, and the comparison is a pre/post two-semester design rather than a randomized trial of learning outcomes.

## A proactive assistant for a large classroom

SCALA is built around the observation that many students in large introductory programming courses do not initiate help, even when they are struggling. An ordinary chat assistant waits for a well-formed query; a student who does not yet know what to ask gets no support. SCALA's predictive query management generates a set of likely questions and answers ahead of each lecture. The system uses multiple LLM roles—student, instructor, and teaching-assistant agents—to propose and debate candidate questions, keeping the ones the simulated roles agree are likely to matter.

In the interface, students see a list of predicted questions and can either open a pre-generated answer or ask their own query. Incoming questions are routed: a language model decides whether the query concerns Python or the course, and off-topic queries are redirected to a course rule-based FAQ instead of consuming the tutor's attention. The assistant is grounded in lecture materials and course context. The design is a concrete implementation of [[conversational-ai|conversational AI]] as a first-line support layer in an [[edtech-platform|online course]] rather than a replacement for instructors.

## What the deployment showed

The deployment ran for a full semester in an undergraduate Python course with 1,508 enrolled students. The system processed 2,608 student queries, compared with 21 logged email interactions in a prior semester, and 1,389 conversations (53.3%) had at least two turns; 454 lasted at least three turns. Preset questions initiated 51.2% of sessions. Manual coding put conceptual course-content questions at 39.0% of queries, assignment clarification at 21.5%, and code debugging at 20.4%, suggesting students used the assistant for explanation and iteration rather than only quick answers.

The predictive-query component was evaluated against real student questions. Across 120 generated preset questions from 12 lectures, the agent-debate pipeline reached a hit ratio of 0.617 versus 0.183 for straightforward GPT-4o generation, and a higher SoftKeyScore. Of the 120 proposals, 88 (73.3%) were accepted after debate. For response quality, the authors sampled 40 real student queries and compared SCALA with GPT-4o; a voluntary student survey of more than 150 responses gave SCALA a 68.5% win rate, and an LLM-as-a-judge evaluation gave a 61.4% aggregate win rate. These results are conditionally positive: students and a judge preferred SCALA's answers when both systems had access to course materials, but the judge is itself an LLM and the student sample is self-selected.

The pre/post course survey collected over 930 anonymous responses across two semesters taught by the same instructor with identical content. Perceived difficulty fell from 2.44 to 1.74 on a five-point scale, sense of achievement rose from 3.54 to 3.83, and the recommendation rate rose from 60.54% to 75.73%. The authors present these as proxies for a better learning experience. Because the survey is self-report and the comparison is not randomized, they do not establish that SCALA caused higher achievement or learning.

## What a deployment can and cannot show

SCALA's strongest evidence is behavioral: students chose predicted questions, asked follow-ups, and returned across the semester. That matters for [[help-seeking|help-seeking]] design because it shows that a proactive interface can reduce the social and cognitive cost of starting a help interaction. The response-quality comparison adds evidence that grounding answers in course materials can outperform a general assistant on student queries. The learning claims are weaker: mood and difficulty ratings are self-report, the two-semester comparison could reflect other cohort or course changes, and the study does not include a randomized control group or a direct learning-outcome measure. The authors also note that the system was deployed in one course at one institution, with one instructor and a particular Python curriculum.

## What this means for practice

- **Instructors.** In a large course, do not wait for students to formulate perfect questions. Publish likely questions and answers ahead of class, and make them part of the same help interface where students can ask follow-ups.
- **Educational technology developers.** Treat a proactive suggested question as a scaffold for help-seeking, not as a substitute for the student's own query. Route off-topic requests away, ground answers in course materials, and make it easy to start and continue a conversation.
- **Administrators.** Evaluate assistants on usage and help-seeking patterns as well as satisfaction; require a controlled comparison before claiming learning gains from a pre/post survey.
- **Researchers.** Run randomized or matched comparisons of proactive and reactive tutoring interfaces, and measure learning outcomes and equity of access, especially for students who are least likely to ask for help.

## Limitations

- The primary deployment is one undergraduate Python course at one institution; results may differ in other subjects, course sizes, and student populations.
- The survey-based course comparison is self-report and pre/post across two semesters, not a randomized trial of learning outcomes.
- The response-quality human evaluation relies on a voluntary sample of enrolled students, and the LLM-as-a-judge comparison uses a model evaluator.
- The paper does not isolate which design element—preset questions, debate-based generation, routing, or course grounding—produced the observed usage or preference gains.

## Citation

Lee, J., Youn, G., Lee, S., Im, C., Kim, J., & Yoo, C. (2026). [*Let LLM Tutors Ask First: Proactive LLM-Based Tutoring at Scale in a 1,500-Student Online Classroom*](https://aclanthology.org/2026.acl-industry.107/). In *Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 6: Industry Track)*, 1541–1554. Association for Computational Linguistics.
