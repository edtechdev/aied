---
title: "From rules to language models: a comparative study of chatbot learning assistants"
created: "2026-12-21T09:35:25-05:00"
updated: "2026-12-21T09:35:25-05:00"
published: "2026-05-21"
type: article
authors: ["Pavel Smutny", "Petra Schreiberova"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1794807"
source_url: "https://doi.org/10.3389/feduc.2026.1794807"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [engineering education]
level: [higher ed]
audience: [instructors, researchers]
foundations: [human-ai-collaboration]
pedagogy: [self-regulated-learning, student-engagement]
technology: [conversational-ai, llm, generative-ai]
assessment: [learning-gains]
ethics: [privacy]
sources: ["raw/papers/smutny-rules-language-comparative-chatbot-learning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [conversational-ai, generative-ai, human-ai-collaboration, intelligent-tutoring, learning-gains, llm, longitudinal-research, privacy, quantitative-research, scaffolding, self-regulated-learning, student-engagement, student-experience, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Smutny and Schreiberova (2026) report a five-cohort [[quantitative-research|quasi-experimental]] comparison of a decision-tree chatbot and an [[llm|LLM]]-based chatbot deployed as optional supplementary assistants in a first-year [[higher-ed|university]] Excel data processing course. Across the full sample, neither chatbot produced a statistically significant advantage in [[learning-gains|learning gains]]; both groups improved, and control students improved at least as much. Students nonetheless rated both [[conversational-ai|chatbots]] positively, especially for usability, accessibility, and support outside scheduled hours, with the [[generative-ai|generative AI]] version (a custom ChatGPT configured on course materials) showing a modest descriptive edge and greater [[student-engagement|engagement]]. The authors frame the tool as support for [[self-regulated-learning|self-regulated learning]] and [[human-ai-collaboration|human-AI collaboration]] rather than a substitute teacher, and they note that student data were anonymized to protect [[privacy|privacy]]. The design is naturalistic, with cohorts varying by year and a small LLM cohort, so the comparison across architectures is indicative: the clear contribution is evidence that perceived support and measured achievement can diverge.

## Key Findings
1. Chatbot access did not produce a statistically significant improvement in test scores relative to conventional instruction.
2. Both conditions improved from pre-test to post-test, so the gains cannot be attributed to chatbot use alone.
3. Students rated both chatbot versions positively for usability, accessibility, and support outside scheduled hours.
4. The LLM-based version showed a modest descriptive advantage in engagement and personalized support.
5. Most students rejected the idea of a chatbot replacing a human instructor.
6. The decision-tree version remained adequate for structured practice and review, with outcomes comparable to the LLM version.
7. Students in the LLM cohort were more critical of the system's limitations, possibly reflecting higher expectations.

## Design and course context
The intervention ran in a first-year data processing course at a Czech public university, where students learn spreadsheet data processing in Excel. The authors describe a multi-cohort quasi-experiment across five iterations from 2019 to 2024, with 240 students assigned by enrollment: 127 to the chatbot condition and 113 to control. The chatbot operated for five of the fourteen weeks and covered only the Excel fundamentals component. Experimental students received a link by email and a ten-minute introduction, then could use the bot outside lectures and practical exercises. A pre-test of ten multiple-choice items drawn from a 72-item question bank was given in week one and repeated in week five, scored on a 30-point scale. The questionnaire used a 4-point Likert scale, with internal consistency of 0.81, and drew 92 respondents from the rule-based cohorts and 36 from the LLM cohort.

## Achievement gains and student perceptions
The achievement analyses are null. For the rule-based phase, the pre-test p-value was 0.71 and the post-test p-value was 0.16, both above the conventional threshold, with small effect sizes (Cohen's d = 0.05 and 0.25). For the LLM phase, independent-samples tests gave a pre-test p-value of 0.3776 (d = 0.23) and a post-test p-value of 0.9885 (d = 0). Paired tests showed that both groups improved significantly over time (0.0005 for the experimental group and 0.00012 for the control group), so progress in both arms cannot be credited to the chatbot. Descriptively, the LLM cohort's mean improvement was 5.4 points versus 3.9 for controls, with a higher median of 7.5. A direct comparison of the two versions found no significant difference in post-test means (p = 0.3713; d = 0.067) or in gains (p = 0.1334), though the reported effect size of 0.4 hints at an undetected difference. Perception data moved the other way: nearly 90% enjoyed the chatbot, 91% of the rule-based cohort and 97% of the LLM cohort would recommend it for other courses, and rule-based users were far more likely to agree it was usable without limitations (94% compared with 64%).

## Mechanism, tensions, and contribution
The authors attribute the null result to intervention design rather than chatbot architecture. A tool that is optional, confined to one topic, and used outside class may not change final test scores, and the study lacked granular records of how deeply students engaged; brief, convenience-driven queries may not produce deliberate practice. They treat the bot as [[scaffolding]] for reinforcement rather than [[intelligent-tutoring|tutoring]] of new content, since its knowledge base held only existing course materials. They also note a guided decision tree may supply enough structure for well-defined practice, whereas an open-ended model may go underused or distract. The tension is between measured achievement and [[student-experience|experience]]: the LLM version drew more positive engagement judgments and more criticism of its limitations, consistent with higher expectations and the [[technology-acceptance-model|technology acceptance]] logic that satisfaction shapes adoption. The contribution is a carefully qualified [[longitudinal-research|multi-year]] comparison, not a claim that architecture alone governs learning.

## What this means for practice
- **Instructors.** Treat the chatbot as supplementary support for routine questions and practice, and judge it by perceived usefulness as well as test scores.
- **Instructional designers.** Match the architecture to the task: rule-based bots are sufficient for guided review, while LLM bots add value when students need adaptive explanations and open-ended questions.
- **Administrators.** Frame adoption cautiously, fund instructor training, and plan evaluation before scaling, since the evidence favors support functions over achievement claims.
- **Educational technology developers.** Instrument usage (frequency, session duration, question types) so schools can tell whether students engage deeply or only superficially.
- **Researchers.** Randomize where feasible, equalize group sizes, and separate chatbot architecture from cohort and context effects.

## Limitations
- The study ran in one course at one public university in a European context, which limits generalizability.
- Assignment was not randomized, so results are classroom evidence, not proof of causal effects.
- Cohorts differed across academic years, so comparisons between versions are indicative only.
- Group sizes varied and the LLM cohort was small, reducing statistical power to detect modest effects.
- Engagement varied, and LLM usage statistics were unavailable; control students may also have consulted external tools.
- The course instructor was a co-author, although anonymization and consistent teaching reduced the risk of bias.

## Citation

Smutny, P., & Schreiberova, P. (2026). [From rules to language models: a comparative study of chatbot learning assistants](https://doi.org/10.3389/feduc.2026.1794807). Frontiers in Education, 11, 1794807.
