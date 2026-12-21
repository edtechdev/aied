---
title: "The influence of socratic dialogue within GenAI on critical thinking and technology perception"
created: "2026-12-21T03:12:24-05:00"
updated: "2026-12-21T03:12:24-05:00"
published: "2026-09-05"
type: article
authors: ["Aleksandra Bereznikova", "Emily Theophilou", "Davinia Hernández-Leo"]
venue: "Educational technology research and development"
doi: "10.1007/s11423-026-10693-0"
source_url: "https://doi.org/10.1007/s11423-026-10693-0"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [critical-thinking, ai-literacy]
pedagogy: [socratic-method]
technology: [generative-ai]
ethics: [trust]
sources: ["raw/papers/bereznikova-influence-socratic-dialogue-genai-thinking-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-thinking, generative-ai, higher-ed, prior-knowledge, prompt-engineering, quantitative-research, self-efficacy, socratic-method, trust, trust-calibration]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bereznikova, Theophilou, and Hernández-Leo (2026) tested whether a [[socratic-method|Socratic dialogue]] delivered through [[generative-ai]], as an [[ai-literacy]] intervention, strengthens [[critical-thinking]] and shifts learners' [[trust]] in the technology, and whether aligning the dialogue with a learner's own field matters. Eighty [[higher-ed|higher education]] students and teachers took part in a workshop-based, within-subjects study: six minutes of Socratic prompting on a general topic, then six minutes on a topic of their own expertise, with self-reported questionnaires after each. Perceived critical thinking rose more after the domain-specific dialogue, and the gain held for teachers and undergraduates but not graduate students. Perceived technical competence and trust did not change under either condition, which the authors trace to the absence of a contrastive comparison. The design was a [[quantitative-research|quantitative]] paired comparison with no control group, short self-report scales, and a retained sample of 66 after outlier removal, so the result speaks to confidence about thinking rather than assessed thinking, and cannot isolate the Socratic prompt from practice effects.

## Key Findings
1. Socratic prompting on a topic learners know improved self-rated critical thinking more than prompting on a general topic.
2. Teachers and undergraduate students recorded that improvement, while graduate students did not.
3. Perceived technical competence stayed flat across the two conditions.
4. Faith and trust in technology also stayed flat.
5. The unchanged trust scores contradicted the authors' expectation that seeing the model's limits would lower confidence.
6. Outside-domain dialogues generated analogies from baking, storytelling and construction that some participants found engaging and others too simple.

## Why domain alignment matters
The study treats the Socratic method as a structured dialogue of probing questions that surface assumptions and separate what is known from what remains uncertain. Its central bet is that the method's payoff depends on [[prior-knowledge]]: critical thinking is a higher-order skill built on conceptual understanding, so a dialogue about a topic a learner cannot discuss has little material.

The prompts themselves carried the treatment. Participants pasted an instruction into ChatGPT asking it to teach generative AI through a Socratic dialogue on a simple, non-AI topic, then repeated it on a subject of their own expertise. Early trials showed the model drifting into didactic monologues, so the team iterated on the wording and steered analogies away from AI and philosophy. This places the study close to [[prompt-engineering]]: the pedagogy lives in the instruction text, and the analogies the model chooses are only partly under the designer's control.

## What the workshop found, and for whom
Eighty participants attended across six workshops over about five months: 41 undergraduate students, 27 graduate students, and 12 teachers in professional development. Outlier screening at a Z-score threshold of plus or minus 2 removed 14 cases, leaving 66 for analysis. Five items from the 27-item Critical Thinking Toolkit and ten adapted Technology Trust Protocol items were rated on a 7-point scale; because difference scores failed Shapiro-Wilk tests, the team used Wilcoxon signed-rank tests.

Across all participants, mean critical thinking rose from 27.8 (SD = 2.6) out-of-domain to 30.0 (SD = 2.7) within-domain (W = 76.0, p < 0.001). Teachers moved from 25.67 to 28.33 (W = 0.0, p = 0.004) and undergraduates from 28.0 to 31.0 (W = 65.5, p < 0.001), while graduate students went from 28.16 to 29.83 (W = 23.0, p = 0.064). Perceived technical competence barely moved, 23.4 (SD = 5.6) to 23.5 (SD = 6.5), W = 575.0, p = 0.894; trust went 13.6 (SD = 4.3) to 13.4 (SD = 4.8), W = 520.5, p = 0.644. The authors explain the graduate gap by cohesion: teachers shared a pedagogical background and undergraduates came from one course, while the graduate cohort was interdisciplinary. They read these outcomes as self-perceptions: a rating of one's own thinking sits closer to a [[self-efficacy]] judgment than to a score on a reasoning test.

## Why trust did not move
The authors expected trust and perceived competence to fall once participants saw the model's limits. Neither moved in any group, which they attribute to the absence of a comparison point. Participants never saw correct and incorrect output side by side or had a chance to critique a response, so nothing prompted a revised view of the system. Work on automation [[trust-calibration]] treats comparison and critique as the mechanism through which people adjust reliance (Lee & See, 2004; Yin et al., 2019). Interviews a month later added a measurement problem: participants were unsure whether the questions asked about their own confidence, the model's competence, or trust in technology.

## What this means for practice
- **Instructors.** Run the Socratic prompt twice, once on a shared general topic and once on a subject each learner already knows well.
- **Instructional designers.** Make domain choice an explicit step, since the gain appeared only when participants supplied their own topic.
- **Faculty developers.** Use a Socratic genAI activity as a short AI literacy exercise for teachers, and state that the evidence covers self-perceived thinking, not measured reasoning.
- **Assessment designers.** Pair any self-report scale with a task that requires learners to evaluate actual model output, since short confidence items are easy to misread.
- **Researchers.** Add a non-Socratic comparison condition and an objective reasoning measure before treating domain-aligned dialogue as an established intervention.

## Limitations
- No control group interacted with a non-Socratic version of the model, so the Socratic effect cannot be separated from general interaction or practice effects.
- All outcomes are self-reported; only five of the 27 toolkit items were used, and follow-up interviews indicated participants were unsure what the trust and competence items were asking.
- Outlier removal cut the sample from 80 to 66, and the absence of demographic data blocked analysis by age, gender or disciplinary background.
- Sessions ran over roughly five months while the model changed between GPT-3.5 and GPT-4; a temporal check found similar patterns, but version effects were not controlled.
- One participant's interaction departed from the intended dialogue format, and no tutor-led Socratic dialogue was run for comparison.

## Citation

Bereznikova, A., Theophilou, E., & Hernández-Leo, D. (2026). [The influence of socratic dialogue within GenAI on critical thinking and technology perception](https://doi.org/10.1007/s11423-026-10693-0). Educational technology research and development.
