---
title: "Generative AI-based digital storytelling enhances cross-cultural symbol learning through learning engagement"
created: "2026-12-27T04:31:00-05:00"
updated: "2026-12-27T04:31:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/yang-genai-storytelling-cultural-symbols-2026.md"]
authors: ["Min Yang"]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1882907"
source_url: "https://doi.org/10.3389/fpsyg.2026.1882907"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, survey, structural equation modeling]
methods: [quantitative-research, rct]
discipline: [humanities education, learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [learning-design]
pedagogy: [storytelling-in-education, student-engagement, scaffolding, transfer-of-learning]
technology: [generative-ai, adaptive-learning, llm]
assessment: [self-report-measures, learning-gains]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Yang (2026) combined a randomized experiment with 276 university students and a survey of 487 different students to test whether [[generative-ai|generative AI]]-based [[storytelling-in-education|digital storytelling]] improves cross-cultural learning of traditional Chinese cultural symbols. The AI condition kept the same researcher-selected images and narrative core as the comparison formats and added only GPT-4o text clarification inside a bounded prompt protocol. It produced higher [[student-engagement|learning engagement]] and higher scores on a composite of self-report, applied quiz, and transfer tasks than either expository text or fixed digital storytelling. Engagement partly mediated the advantage. The survey repeated the pathway at the latent level, but the author calls it convergent mechanism evidence rather than causal proof.

## Key Findings

1. Learning engagement was highest in the AI storytelling condition, at a mean of 5.18 on a seven-point scale, and lowest for expository text.
2. The composite cross-cultural learning outcome followed the same order, with the AI condition above fixed storytelling and both above expository text.
3. Applied quiz scores and transfer responses scored blind to condition showed the same advantage, so the gain was not confined to self-reported learning.
4. Engagement partially mediated the AI advantage, and the direct effect remained significant.
5. Emotional and cognitive engagement carried more of the indirect effect than behavioral engagement.
6. In the survey, perceived quality of the AI-supported story predicted engagement, which in turn predicted learning outcomes.
7. The direction of the GenAI contrast held for students with a first language other than Chinese, for international or exchange students, and for those with lower prior cultural familiarity.

## Comparing adaptive storytelling with fixed formats

The experiment tested whether adaptivity, not storytelling alone, produced the gain. All 276 students saw the same four researcher-selected images: a dragon motif, Peking opera facial masks, traditional knotting patterns, and a Mid-Autumn moon motif. They also received the same approved core of origin, visual form, social meaning, and contemporary use. The formats were informational passages with an embedded image, a fixed multimedia story with voiceover and transitions, and the same narrative inside a conversational interface.

In the AI condition, GPT-4o generated text only. The images were not generated or chosen by the model. A [[scaffolding|scaffold]] bounded the output: fixed prompt blocks preserved the cultural knowledge core, responses were capped at 250 tokens, and the API temperature was set at 0.30. Learners could ask up to three clarifying questions. Two instructors screened 96 generated responses; 93 passed first review (κ = 0.88). Participants rated the AI condition more adaptive (5.63 against 4.79).

## Engagement as the pathway

Engagement rose across all three dimensions, from a mean of 4.02 for expository text to 4.61 for fixed digital storytelling and 5.18 for the AI condition. Emotional engagement showed the largest condition difference, followed by cognitive and behavioral engagement. Learning outcomes followed the same order on the composite, the eight-item quiz, and the scored transfer vignettes. The AI condition outperformed the fixed story on the composite (d = 0.48) and on engagement (d = 0.74). Its advantage over text was larger, at d = 0.90 and 1.46. Fixed storytelling also beat text (d = 0.43), so part of the benefit came from narrative alone.

A bootstrapped mediation model coded the AI condition against both alternatives. The indirect effect through engagement was 0.32, and the direct effect shrank to 0.27 but stayed significant, indicating partial mediation. With the three dimensions entered in parallel, emotional and cognitive indirect effects were larger than the behavioral one. A blind-scored [[transfer-of-learning|transfer]] task reproduced the pattern, arguing the finding was not confined to self-report.

## What the survey adds, and what it cannot settle

Study 2 surveyed 487 students from different course sections who had recently completed AI-supported cultural learning activities; none had taken part in the experiment. A structural equation model on self-reported data fit acceptably. Perceived quality of the AI-supported story predicted engagement (β = 0.61), engagement predicted learning outcomes (β = 0.47), and the direct path remained (β = 0.23). The indirect effect was 0.29. The model explained 39% of the variance in engagement and 54% of the variance in outcomes. Adding demographic controls, prior cultural familiarity, AI literacy, and course interest changed the estimates only modestly. The author states plainly that a cross-sectional [[self-report-measures|self-report]] survey supplies convergent mechanism evidence rather than causal replication.

Two constraints narrow the claim. The AI condition was a package: dialogic clarification, adjustable depth, brief multilingual restatement, analogies, and reflective prompts arrived together, so no single feature can be credited. One [[llm|large language model]], GPT-4o, was tested on four clusters of traditional Chinese symbols, so the result should not be read as model-invariant or culture-invariant.

## What this means for practice

- **Instructors.** Use bounded AI dialogue to supply layered explanations of culturally dense symbols, but keep the narrative, images, and knowledge core under instructor control rather than asking the model to invent them.
- **Instructional designers.** Treat adaptivity as a designed scaffold: cap response length, restrict what the model may claim, and allow clarification only inside an approved knowledge boundary.
- **Educational technology developers.** Compare adaptive storytelling against a strong fixed-story condition, not only against text; the gain over fixed narrative was smaller.
- **Researchers.** Separate the bundled features with a factorial design and add delayed retention and independent raters; a cross-sectional survey cannot establish the causal order.

## Limitations

- Both studies drew on young adult university students at one institution, and a single author led the work, leaving experimenter-dependence partly mitigated.
- The study was not designed to compare cultural or language groups as populations, so the subgroup checks support direction but not group-specific conclusions.
- Study 2 is cross-sectional and entirely self-report; procedural and statistical remedies for common-method bias do not remove the single-source problem.
- The GenAI condition bundled dialogue, explanation depth, multilingual restatement, analogy, and reflection, so no individual feature can be credited.
- The experiment used one model and four Chinese symbol clusters with a short exposure window and immediate measures, limiting claims about longer-term retention.

## Citation

Yang, M. (2026). [*Generative AI-based digital storytelling enhances cross-cultural symbol learning through learning engagement*](https://doi.org/10.3389/fpsyg.2026.1882907). *Frontiers in Psychology, 17*, 1882907. https://doi.org/10.3389/fpsyg.2026.1882907
