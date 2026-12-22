---
title: "Exploring the interplay of intrinsic motivation, digital literacy, and academic integrity in generative AI–driven education"
created: "2026-12-21T23:02:09-05:00"
updated: "2026-12-21T23:02:09-05:00"
published: "2026-12-14"
type: article
authors: ["Muhammad Farrukh Shahzad", "Faizan Ahmad", "Nimra Younas", "Harun Elkiran", "Jawad Rasheed", "Ahmad Raza Bilal"]
venue: "Frontiers in Psychology"
doi: "10.3389/fpsyg.2026.1982894"
source_url: "https://doi.org/10.3389/fpsyg.2026.1982894"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, researchers, administrators]
pedagogy: [motivation, self-determination-theory, self-efficacy]
technology: [generative-ai]
assessment: [academic-integrity, self-report-measures]
ethics: [trust]
sources: ["raw/papers/shahzad-exploring-interplay-intrinsic-motivation-digital-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, generative-ai, governance, motivation, prompt-engineering, quantitative-research, self-determination-theory, self-efficacy, self-regulated-learning, self-report-measures, student-ai-interaction, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Shahzad et al. (2026) ask whether intrinsic [[motivation]], [[self-efficacy|academic self-efficacy]], and digital literacy carry the association between [[generative-ai|generative AI]] experiences and perceived learning performance, and whether [[academic-integrity|academic integrity]] conditions those paths. Drawing on [[self-determination-theory|self-determination theory]], they analyze a cross-sectional [[quantitative-research|quantitative]] survey of 511 university students and teachers in Pakistan with partial least squares structural equation modeling. All three mediators were positively associated with perceived learning performance. Academic self-efficacy carried the strongest indirect pathway, ahead of digital literacy and intrinsic motivation, and academic integrity, which the authors frame as an internalized ethical orientation resting on honesty and [[trust]], positively moderated each relationship. The moderation was clearest at high integrity: at low integrity, none of the three associations was statistically significant. Because the data are [[self-report-measures|self-reported]] and cross-sectional, and the measures describe Gen-AI-specific perceptions rather than objective achievement, the authors present the results as associations and caution against reading them as causal effects or a direct test of self-determination theory.

## Key Findings

1. Gen-AI learning experiences were positively associated with intrinsic motivation, academic self-efficacy, digital literacy, and perceived learning performance.
2. Academic self-efficacy carried the strongest indirect pathway from Gen-AI experiences to perceived learning performance.
3. Intrinsic motivation mediated the association but produced the weakest of the three indirect pathways.
4. Digital literacy mediated the association, stronger than intrinsic motivation and weaker than academic self-efficacy.
5. Academic integrity strengthened each of the three relationships with perceived learning performance, most strongly for academic self-efficacy.
6. The three relationships were not statistically significant at low academic integrity but were positive at mean and high integrity levels.
7. Students and teachers did not differ on any structural path after multiple-comparison correction, though one digital literacy difference was nominally significant.

## How the study was run

The authors surveyed students and teachers at ten [[higher-ed|universities]] in Punjab, Pakistan, selecting institutions purposively and recruiting by convenience through on-campus distribution, Google Forms, and institutional channels. Participation was limited to people with prior experience using generative AI for educational purposes. Of 600 questionnaires distributed, 545 were returned and 511 were complete and eligible, comprising 293 students and 218 teachers. Instruments were adapted from earlier scales, back-translated into Urdu, and piloted with 30 participants on a five-point Likert scale.

The model was estimated in SmartPLS 4 with 5,000 bootstrap resamples, and a power calculation set the minimum required sample at 160 respondents. All 30 indicators loaded above the 0.70 threshold, and Harman's single-factor test attributed 32.18% of variance to the first component. The authors note that the Gen-AI scale indexes perceived utility, the self-efficacy items capture perceived technological assistance, and learning performance is perceived, not objectively assessed.

## Which pathway carries the association

The model explained 17.4% of the variance in intrinsic motivation, 21.4% in academic self-efficacy, 20.1% in digital literacy, and 50.3% in perceived learning performance. [[student-ai-interaction|Gen-AI learning experiences]] showed positive direct associations with intrinsic motivation (β = 0.418), academic self-efficacy (β = 0.462), digital literacy (β = 0.449), and perceived learning performance (β = 0.285). Each mediator was associated with perceived learning performance, with academic self-efficacy the largest (β = 0.252), followed by digital literacy (β = 0.176) and intrinsic motivation (β = 0.127). Indirect coefficients were 0.116 for academic self-efficacy, 0.079 for digital literacy, and 0.053 for intrinsic motivation; the total association was 0.534.

Effect sizes point the same way: Gen-AI experiences contributed more to academic self-efficacy (f2 = 0.272), digital literacy (f2 = 0.252), and intrinsic motivation (f2 = 0.211) than the individual mediators contributed to perceived performance (f2 = 0.019 to 0.098).

## Why integrity is the boundary condition

Academic integrity was not only directly associated with perceived learning performance (β = 0.167); it also moderated all three mediator-performance relationships. The interactions were 0.103 for intrinsic motivation, 0.180 for academic self-efficacy, and 0.126 for digital literacy. At low integrity, the coefficients were 0.024 for intrinsic motivation, 0.072 for academic self-efficacy, and 0.050 for digital literacy, none statistically significant. At high integrity they rose to 0.230, 0.432, and 0.301.

The authors read this as an ethical self-regulatory context, not an external control, tying academic integrity to [[self-regulated-learning]]: students who internalize honesty expectations appear better able to convert interest, confidence, and digital skill into perceived learning. Across students and teachers, ten of eleven path comparisons were not significant, and the single nominal digital literacy difference (0.097 for students against 0.272 for teachers, p = 0.024) did not survive Bonferroni correction. Measurement invariance was incomplete for intrinsic motivation (p = 0.021), so group comparisons on that construct remain tentative.

## What this means for practice

- **Instructors.** Build Gen-AI tasks around explanation, summarization and guided brainstorming, where academic self-efficacy carried the strongest indirect pathway.
- **Instructors.** State integrity expectations explicitly; the links between motivation, confidence, digital skill and perceived learning were not statistically significant at low integrity.
- **Curriculum designers.** Teach Gen-AI digital literacy as a capability: evaluating outputs, formulating [[prompt-engineering|prompts]], checking sources and recognizing tool limits.
- **Institutions.** Pair Gen-AI integration with explicit rules, redesigned assessments and reflective assignments, and support teachers as facilitators; see [[governance]].
- **Researchers.** Move beyond single-time self-report to longitudinal designs, objective performance indicators, and cluster-adjusted models that retain institutional identifiers.

## Limitations

- **Cross-sectional self-report.** One questionnaire at one time cannot establish temporal ordering or causation, and learning performance is perceived rather than measured through scores or grades.
- **Sampling.** Ten purposively chosen universities in Punjab and convenience-based recruitment produced a non-representative sample of existing Gen-AI users.
- **Shared method and item content.** Gen-AI, self-efficacy, digital literacy and performance items overlap conceptually; discriminant validity passed, but common method variance and criterion contamination cannot be excluded.
- **Unmodeled clustering.** Institutional identifiers were not retained, so standard errors assume independent observations and may be too narrow.
- **Incomplete invariance.** Intrinsic motivation failed compositional invariance (p = 0.021) and academic self-efficacy showed only partial invariance, limiting student-teacher comparisons.
- **Theory scope.** Autonomy, competence and relatedness were not measured, so SDT functions as an interpretive lens rather than a tested model.

## Citation

Shahzad, M. F., Ahmad, F., Younas, N., Elkiran, H., Rasheed, J., & Bilal, A. R. (2026). [Exploring the interplay of intrinsic motivation, digital literacy, and academic integrity in generative AI–driven education](https://doi.org/10.3389/fpsyg.2026.1982894). Frontiers in Psychology, 17, 1982894.
