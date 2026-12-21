---
title: "Lost in the middle? examining scoring reliability and position bias in LLM-based automated essay scoring"
created: "2026-12-21T10:33:01-05:00"
updated: "2026-12-21T10:33:01-05:00"
published: "2026-05-05"
type: article
authors: ["Özgür Çelik"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14019-8"
source_url: "https://doi.org/10.1007/s10639-026-14019-8"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed]
audience: [assessment designers, instructors, researchers]
technology: [generative-ai]
assessment: [automated-essay-scoring, assessment-validity]
sources: ["raw/papers/celik-lost-middle-examining-scoring-reliability-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, automated-assessment, automated-essay-scoring, automation-bias, generative-ai, llm, quantitative-research, rubrics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Çelik (2026) asks whether ChatGPT shows position bias when it scores student essays, favoring introductions (primacy) or conclusions (recency) and thereby underweighting the middle. Drawing on the serial position effect from cognitive psychology, the study generated 192 synthetic argumentative essays with controlled combinations of strong and weak introductions, body paragraphs and conclusions at three lengths, then scored them with ChatGPT and compared scores across text versions through [[quantitative-research|non-parametric quantitative analysis]]. The work links [[automated-essay-scoring]], [[generative-ai]] and [[assessment-validity]], treating position bias as a validity threat. The model separated strong from weak sections decisively and penalized errors wherever they appeared. Yet the author finds no consistent evidence of systematic primacy or recency in total scores: weak bodies were sometimes penalized more than weak openings, and a strong introduction did not reliably lift an otherwise weak essay. A modest exception appears in grammar, where the introduction carried extra weight, and longer essays showed small, inconsistent effects. The author reads this as support for cautious, supervised use rather than proof that scores are valid.

## Key Findings

1. ChatGPT distinguished strong from weak essay sections decisively, awarding fully strong essays the highest scores and fully weak essays the lowest.
2. Weak introductions and weak conclusions drew lower scores than strong ones, but that penalty did not translate into a clear primacy or recency advantage in total scores.
3. A weak body paragraph could cost more than a weak introduction, and a strong introduction alone failed to raise the score of an otherwise weak essay.
4. Essay length influenced total scores independently, but the effect of section quality did not depend on length.
5. Longer essays outscored shorter ones in several weak-section versions, but the gaps were small and inconsistent.
6. Grammar and mechanics were the most sensitive domains, responding to errors anywhere in the essay, while content and organization leaned on body quality, style behaved holistically and only grammar showed extra weight on the introduction.

## Design and measures

The corpus was 192 synthetic argumentative essays generated with ChatGPT in temporary chat mode, which blocks memory access. A G*Power 3.1 power analysis (f = 0.40, power 0.85) set that sample. The length categories held 64 essays each: short (average 523 words), medium (851) and long (1181). Each essay appeared in one of eight versions, from all sections strong (SSS) to all sections weak (WWW); manipulation kept the topic sentence and replaced the rest with irrelevant content full of grammatical and mechanical errors. ChatGPT (Model 4o) scored every essay against the analytic [[rubrics|writing rubric]] of Şahan (2019), covering grammar, content, organization, style and mechanics. Because normality tests failed, the analysis used Kruskal-Wallis tests with Dwass-Steel-Critchlow-Fligner post hoc comparisons, a Scheirer-Ray-Hare test with Dunn-Bonferroni follow-ups and Mann-Whitney tests.

## Position effects in total scores

Total scores differed substantially across versions (χ²(7, N = 192) = 124, p < .001, ε² = 0.65), with the all-strong version highest (Mdn = 25) and the all-weak version lowest (Mdn = 15). Post hoc contrasts showed large drops when a strong introduction was removed, while comparisons involving weak bodies were often smaller, such as SSS versus SWS (W = −8.342) against SWS versus SWW (W = −5.323), which hints at a lost-in-the-middle tendency. The medians point the other way, though: SWS (Mdn = 18.5) scored below WSS (Mdn = 21), so a weak body cost more than a weak introduction, and SWW (Mdn = 16) sat just above WWW (Mdn = 15), while WSW (Mdn = 17.5) and WWS (Mdn = 18) gained more from a strong body or conclusion. The author concludes that the model weighs section quality without a systematic edge preference.

## Length and rubric domains

Essay length had a significant main effect (H(2) = 13.56, p = .001), as did version (H(7) = 123.66, p < .001), but the interaction did not (H(14) = 5.42, p = .979). Long essays outscored short essays (p = 0.009), while medium essays differed from neither. Section-wise Mann-Whitney tests reached significance where long essays exceeded short ones, including SWS (Mdn = 20 against 17.5), SWW (17.5 against 15), WWS (18.5 against 16.5) and WWW (17 against 13.5). The author treats these gaps as too small and uneven for a claim of length-dependent position bias.

Domain tests were significant everywhere, with the largest effect sizes for grammar (ε² = 0.622) and mechanics (ε² = 0.614), then organization (0.568), content (0.493) and style (0.438). Grammar leaned on the opening: a weak introduction (WSS, Mdn = 3.50) lowered grammar from the all-strong median of 5.00, yet a weak body (SWS, Mdn = 3.50) was penalized as heavily. Content and organization rewarded strong bodies, with SSS and WSS both at 5.00 for content. Style held 4.00 when two sections were strong, and mechanics penalized errors almost everywhere. Only grammar hints at primacy.

## What this means for practice

- **Assessment designers.** Check rubric domains separately before adopting [[llm]] scoring, since grammar may lean on openings while content and organization reward body argument.
- **Instructors.** Treat chatbot scores as a supporting signal and keep human review, especially where a weak middle may be masked by strong framing.
- **Assessment professionals.** Ask for position-bias evidence across lengths and models; a clean total-score result can hide domain-level asymmetry.
- **Administrators.** Pair any [[automated-assessment|automated grading]] rollout with monitoring for [[automation-bias]], since absence of one bias does not establish valid scores.

## Limitations

- Essays were synthetic and manipulated, describing controlled conditions rather than authentic student [[writing-education|writing]].
- Only ChatGPT Model 4o (November 2024 version) was tested; other architectures and versions may behave differently.
- Intra-model reliability, repeat scoring of the same essay, was not examined.
- Generations and scorings used temporary chat mode, not extended sessions with memory or history.
- The design cannot fully separate position bias from legitimate rhetorical weighting of introductions and conclusions.

## Citation

Çelik, Ö. (2026). [Lost in the middle? examining scoring reliability and position bias in LLM-based automated essay scoring](https://doi.org/10.1007/s10639-026-14019-8). Education and Information Technologies, 31(14), 5761-5779.
