---
title: "How cognitive–motivational profiles relate to self-regulated language learning with LLM chatbots: an epistemic network analysis"
created: "2026-12-10T09:10:07-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Zhang, F.", "Hao, C."]
published: "2026-12-09"
venue: "Frontiers in Psychology 17:1979237"
source_url: "https://doi.org/10.3389/fpsyg.2026.1979237"
doi: "10.3389/fpsyg.2026.1979237"
sources: ['raw/papers/zhang-cognitive-motivational-profiles-srll-chatbot-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [survey]
discipline: [language learning]
level: [undergraduate]
audience: [instructors, researchers]
pedagogy: [self-regulated-learning]
technology: [conversational-ai, llm]
methods: [quantitative-research]
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers, links]
---

> **Synthesis:** Zhang and Hao (2026) ask whether [[learners|learners]] using the same [[conversational-ai|LLM chatbot]] regulate their [[self-regulated-learning|self-regulated learning]] in different ways, and whether those differences track a combination of [[cognitive-load-theory|cognitive load]] and [[motivation|motivational]] [[self-determination-theory|need satisfaction]]. Chinese EFL [[undergraduate-education|undergraduates]] used DeepSeek for a ten-week grammar module, and their logged turns were coded for planning, monitoring, explicit and implicit knowledge strategies, corrective feedback, and [[self-assessment|self-evaluation]]. [[quantitative-research|K-means clustering]] produced three profiles: a high-load, low-need-satisfaction group; a high-germane-investment group with moderate need satisfaction; and a small low-load, high-satisfaction group. Only the middle profile showed a full [[metacognition|monitoring]]-centered cycle that returned from corrective feedback to explicit knowledge work, which suggests that the same tool can support different regulatory patterns. The study did not measure learning outcomes, so it cannot show that a profile-matched scaffold improves grammar achievement; the authors present the scaffolding suggestions as hypotheses that need experimental validation, and they measured load and need satisfaction only at the end of the module.

## Key Findings

1. **The largest profile carried high load and low need satisfaction.** The largest group of learners reported the highest combined intrinsic and extraneous load with the lowest basic psychological need satisfaction.
2. **A second profile invested more and used strategies most.** A second group combined the highest germane cognitive investment with moderate need satisfaction and used learning strategies most often.
3. **A small third profile was lightly engaged.** The smallest group reported the lowest load and highest need satisfaction but also the lowest germane investment and sparse strategy use.
4. **Strategy use differed across profiles.** The high-germane group used strategies more often than the high-load group and far more than the small low-load group.
5. **The high-germane profile showed a monitoring-centered network.** That network formed a closed cycle running from explicit knowledge to monitoring, implicit knowledge, corrective feedback, and back to explicit knowledge.
6. **The other profiles showed looser or narrower patterns.** The high-load profile showed a tighter loop between implicit practice and corrective feedback, while the low-load profile was planning-centered and sparse.
7. **Monitoring was the only strategy that varied mainly within learners.** The other strategy indicators showed stable between-learner differences rather than within-learner change over time.

## A ten-week grammar module

The study ran in one intact class of 55 first-year [[language-learning|English majors]] at a private [[higher-ed|higher education]] institute in China, as an out-of-class module attached to a compulsory English Grammar course. Students used DeepSeek, chosen because it was accessible in mainland China and supported explanations, practice, and corrective [[feedback|feedback]]. An orientation introduced Zimmerman's three-phase self-regulated learning model and Pawlak's grammar learning strategy taxonomy, and students received an optional set of 21 prompts covering planning, monitoring, self-evaluation, explicit knowledge, implicit knowledge, and corrective feedback. Each week they worked toward grammar objectives outside class, with faded guidance and completion problems intended to reduce unnecessary load. Conversation histories were shared through links, and 4,930 student turns were coded by four trained coders with a Fleiss kappa of 0.82. Cognitive load and need satisfaction were measured once, at the end of the ten weeks.

## Three cognitive-motivational profiles

K-means clustering used three inputs: a combined intrinsic-plus-extraneous load score, germane load, and basic psychological need satisfaction. The three-cluster solution was chosen over four because the four-cluster version produced a two-person cluster and improved the silhouette score by only 0.015. Profile 1 (n = 28) had the highest combined load and the lowest need satisfaction. Profile 2 (n = 23) had the highest germane load and moderate need satisfaction. Profile 3 (n = 4) had the lowest load and the highest need satisfaction but the lowest germane investment. The authors are careful about the third profile because of its size. They read it as a possible sign of limited task engagement rather than efficient resource management: learners who engage less deeply may encounter fewer demands and therefore report lower load.

## Strategy networks and the closed loop

Total strategy use differed significantly across profiles, with the high-germane group using strategies more often than both other groups. The [[network-analysis|network analysis]] showed that the difference was not just frequency but organization. Profile 2 had stronger connections involving monitoring, including monitoring to explicit knowledge, monitoring to implicit knowledge, and monitoring to corrective feedback. Its ordered network formed a closed cycle from explicit knowledge to monitoring to implicit knowledge to corrective feedback and back to explicit knowledge. Profile 1 showed a shorter feedback-initiated pathway from corrective feedback to implicit knowledge, consistent with heavier reliance on the chatbot's corrections under high load. Profile 3 showed a narrow planning-centered sequence from explicit knowledge to planning to implicit knowledge, with little monitoring or feedback. The authors argue that the critical distinction is whether successive strategies form a closed regulatory loop, not whether any single strategy is present.

## What the profiles mean for scaffolding

The practical implication is that a uniform chatbot requirement is unlikely to serve all learners. The authors suggest brief check-ins on perceived difficulty, friction during chatbot use, effort investment, and need satisfaction to identify learners who may be overloaded or disengaged. For the high-load, low-need-satisfaction group, they propose reducing unnecessary load, breaking weekly objectives into smaller steps, providing [[worked-examples|worked examples]] and completion problems, and offering a prompt routine that follows the explicit-knowledge, monitoring, implicit-knowledge, corrective-feedback cycle. For the high-germane group, the cycle is already present and the task is to sustain it. The recommendations are hypotheses derived from correlational data, and the authors say they require experimental validation. The study also did not measure learning outcomes, so it cannot show that a profile-sensitive scaffold improves grammar [[learning-gains|achievement]].

## What this means for practice

- **Instructors.** Run a short check-in on difficulty, effort, and need satisfaction before assuming all students benefit from the same chatbot routine.
- **Instructors.** Teach the closed strategy cycle explicitly, especially the return from corrective feedback to explicit knowledge work, rather than leaving strategy use to emerge from tool access.
- **Curriculum designers.** Build faded guidance and completion problems into chatbot-supported grammar modules so that learners with high perceived load are not asked to manage full [[problem-solving|problem solving]] and self-regulation at once.
- **Educational technology developers.** Let learners request explanations and feedback in a sequence, and make monitoring prompts part of the scaffold rather than an optional add-on.

## Limitations

- The study used one intact class of 55 first-year English majors at one private Chinese university, so generalization to other learners and settings is limited.
- Profile 3 contained only four learners, and its network pattern should be treated as exploratory.
- Cognitive load and need satisfaction were measured once at the end of the intervention, while the behavioral traces accumulated over ten weeks.
- The study used one chatbot, DeepSeek, and one optional prompt set; model updates or different [[scaffolding|scaffolds]] may produce different profiles.
- Learners' prior AI proficiency and comfort with chatbots were not measured, and the study did not link profiles to grammar learning outcomes.

## Citation

Zhang, F., & Hao, C. (2026). [*How cognitive–motivational profiles relate to self-regulated language learning with LLM chatbots: an epistemic network analysis*](https://doi.org/10.3389/fpsyg.2026.1979237). Frontiers in Psychology, 17, 1979237.
