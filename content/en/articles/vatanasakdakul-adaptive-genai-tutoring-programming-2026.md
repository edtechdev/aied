---
title: "Adaptive generative AI tutoring in programming education: a cognitive apprenticeship approach"
created: "2026-12-23T09:15:00-05:00"
updated: "2026-12-23T09:15:00-05:00"
type: article
authors: ["Vatanasakdakul, S.", "Al Mansoori, L.", "Aoun, C.", "Defiandry, F."]
published: "2026-12-22"
venue: "Cogent Education"
source_url: "https://doi.org/10.1080/2331186X.2026.2781052"
doi: "10.1080/2331186X.2026.2781052"
sources: ['raw/papers/vatanasakdakul-adaptive-genai-tutoring-programming-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
discipline: [cs education]
level: [higher ed, adult learning]
audience: [instructors, educational technology developers, researchers]
pedagogy: [cognitive-apprenticeship, student-engagement, worked-examples]
technology: [intelligent-tutoring, generative-ai, llm, adaptive-learning]
methods: [quantitative-research]
assessment: [self-report-measures]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
---

> **Synthesis:** Vatanasakdakul et al. (2026) built a GPT-4o [[cs-education|programming]] tutor around three [[cognitive-apprenticeship|cognitive apprenticeship]] moves — coaching with hints, modeling through a [[worked-examples|worked example]], and articulation prompts asking learners to explain their reasoning — and compared post-use survey responses from 137 novice learners in Qatar with a scripted rule-based tutor. In the [[generative-ai|GenAI]] group, perceived coaching and modeling were positively associated with both emotional and cognitive engagement, and through them with perceived learning effectiveness; cognitive engagement carried the stronger link. Articulation showed no association with either dimension. The authors are explicit that the design is correlational: allocation was not randomized, the groups were 111 and 26, every construct came from one questionnaire, and correlations between engagement and perceived learning were high enough to leave construct overlap open. Their contribution is a theory-guided design and a hypothesis-generating model, not evidence that an [[intelligent-tutoring|AI tutor]] caused better learning.

## Key Findings
1. **Two of three apprenticeship moves carried the model.** Perceived coaching and modeling were associated with both engagement dimensions; articulation, prompting learners to explain their reasoning, showed no association with either.
2. **Cognitive engagement mattered most.** Its path to perceived learning was stronger than emotional engagement's and carried the largest effect size in the model.
3. **Indirect paths ran through engagement.** Coaching and modeling were associated with perceived learning through both dimensions, more strongly through cognitive engagement than emotional.
4. **The static baseline behaved differently.** With 26 learners only three paths were supported, including modeling to cognitive engagement and emotional engagement to perceived learning.
5. **Task completion differed descriptively.** Just over three-quarters of the GenAI group completed the exercise against about half of the static group, a gap the authors refuse to read as a benefit.
6. **Constructs overlap.** Correlations between cognitive engagement and its neighbours approached 0.90, cautioning against reading the paths as distinct effects.

## Designing a tutor on cognitive apprenticeship

The study ran in two phases. Design science produced two web tutors that shared an interface, a single Java exercise (print odd or even for a list of numbers) and the same textbook-derived topic sequence. The GenAI tutor, accessed through the OpenAI API, operationalized three [[cognitive-apprenticeship|apprenticeship]] methods: coaching through task-specific hints and [[feedback|feedback]], modeling through a worked explanation of a similar example, and articulation through prompts asking learners to explain their reasoning. It was refined over three build-test-refine cycles after early prompts produced answers that were too detailed or off-topic. The comparison tutor was rule-based: a fixed sequence of explanations with keyword and sentiment rules deciding whether to advance or offer a scripted alternative. Because the two differ in both response generation and context sensitivity, the study cannot isolate the contribution of either property — and the authors note that the original GPT-4o prompt and settings are no longer available for replication.

## What the post-use survey showed

The analytical sample was 111 GenAI users and 26 static users, recruited by QR code and link and allocated without randomization. All constructs were measured after use on a seven-point scale analyzed with partial least squares structural equation modeling. In the GenAI group, coaching was associated with emotional engagement (β = 0.380) and cognitive engagement (β = 0.422), and modeling with emotional engagement (β = 0.505) and cognitive engagement (β = 0.436). Cognitive engagement had the stronger association with perceived learning effectiveness (β = 0.600) than emotional engagement (β = 0.320), and the indirect paths through cognitive engagement were larger than those through emotional engagement. Articulation's paths were close to zero. The model explained 68% of the variance in cognitive engagement and 77% in perceived learning effectiveness, but the authors treat the standard errors of a single-source survey as a ceiling on what those numbers mean.

## A baseline too small to compare

The static group was a descriptive baseline, not a test of superiority. With 26 learners the model could reliably detect only large paths, three met the significance criterion, and two indirect paths gave conflicting answers depending on whether percentile intervals or bootstrap p-values were read. Baseline comparisons on four demographic characteristics did not rule out unmeasured confounding, and route-specific recruitment and dropout counts were not recorded. The authors also note that differences in significance between conditions are not tests of difference between conditions, and that no measurement-invariance or multi-group analysis was run. The larger GenAI sample is the basis for the theory test; the static group is reported so readers can see what a scripted tutor produced, not to claim GenAI tutoring outperformed it.

## Where the evidence stops

Two results qualify the design story. The articulation null is the more useful for practice: in a short task with novices, a bare prompt to explain reasoning may need more [[scaffolding|scaffolding]], such as sentence starters or guided comparisons, before it does any work. The second is measurement. Cognitive engagement correlated at 0.895 with perceived learning effectiveness and 0.857 with emotional engagement, which is close enough to suggest that learners were not sharply distinguishing them, and common-method bias from one post-use questionnaire is plausible. The authors' recommendation is concrete: log tutor behavior, assess programming skill independently, measure pre-use covariates and run randomized designs before treating coaching and modeling as the active ingredients of an [[adaptive-learning|adaptive tutor]].

## What this means for practice
- **Instructors.** If you configure a programming tutor, give it explicit coaching moves and a worked example to reach for; those two were what learners reported noticing, while a bare "explain your reasoning" prompt did nothing measurable here.
- **Instructional designers.** Add sentence starters or structured comparisons when you ask novices to articulate reasoning; a one-line articulation prompt in a short task is not the same intervention as a scaffolded one.
- **Educational technology developers.** Design for logged behavior and independent skill checks from the start; a post-use questionnaire cannot separate engagement from perceived learning.
- **Researchers.** Treat a non-randomized two-group comparison with a 111-versus-26 split as a design illustration and report effect sizes and confidence intervals rather than significance alone.

## Limitations
- Allocation was not randomized (111 GenAI, 26 static), groups were unequal, and route-level recruitment and attrition counts were not recorded.
- All constructs came from one post-use questionnaire with HTMT ratios near 0.90 and no marker-variable test, measurement invariance or multi-group comparison.
- Participants completed a single exercise in up to 30 minutes, so learning and [[transfer-of-learning|transfer]] were not assessed.
- The original GPT-4o prompt, snapshot and generation settings are unavailable, so exact replication is impossible.

## Citation
Vatanasakdakul, S., Al Mansoori, L., Aoun, C., & Defiandry, F. (2026). [*Adaptive generative AI tutoring in programming education: a cognitive apprenticeship approach*](https://doi.org/10.1080/2331186X.2026.2781052). *Cogent Education*, 13(1), Article 2781052.
