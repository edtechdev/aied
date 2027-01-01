---
title: "How Much or How? Generative AI Use Intensity, Uncritical Offloading, and Perceived Ownership of Undergraduate Theses"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-29"
type: article
authors: ["Halim, A.", "Widyastuti, G.", "Ibrahim"]
venue: "International Journal of Post Axial: Futuristic Teaching and Learning"
source_url: "https://journal.amorfati.id/index.php/postaxial/article/download/3068/2008"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [writing education]
level: [higher ed]
audience: [instructors, researchers]
foundations: []
pedagogy: []
technology: [generative-ai]
assessment: []
ethics: []
sources: ["raw/papers/halim-genai-intensity-uncritical-offloading-thesis-ownership-2026.md"]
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

> **Synthesis:** Halim, Widyastuti, and Ibrahim (2026) asked whether the amount of AI a thesis writer uses predicts how much the thesis feels like their own, or whether the way the tool is used matters more. Forty-two undergraduates from nine study programs at one Indonesian university completed a cross-sectional survey of use intensity, offloading, uncritical offloading (accepting output without checking it), and perceived ownership. Students used AI heavily and still reported high ownership, and intensity was unrelated to ownership, a null the authors could rule out at moderate effect sizes. Uncritical offloading carried the largest negative association, mostly with the sense that the text belongs to the student, but it was not statistically significant. **The study is small and exploratory**: a convenience sample from one university, self-reported on both sides, with power to detect only moderate-to-large correlations.

## Key Findings

1. **How much students used AI did not predict ownership.** Use intensity was unrelated to ownership, and an equivalence check ruled out a moderate association in either direction.
2. **Heavy use sat alongside high ownership.** Most students used AI for thesis work almost every day or more, yet mean ownership was near the top of the scale.
3. **Accepting output without checking carried the largest negative association.** Uncritical offloading showed the strongest link to lower ownership, mostly with possession, though the estimate was not significant and did not survive correction.
4. **Control held steady while authorship thinned.** Control was the strongest ownership facet and was barely touched by any AI variable; authorship was weakest, and disagreements concentrated on whether the text carried the student's own voice.
5. **Delegation and exposure came apart.** Total offloading correlated only weakly with intensity, and handing over structure and organization went with lower ownership on every facet while handing over argumentation leaned the other way.
6. **Self-reports may flatter heavy users.** The authors note that frequent AI users tend to overrate their own share of a text, so high ownership scores may reflect how students wish to see the thesis.
7. **Most students paraphrased to manage similarity.** Three in five often used AI to paraphrase text so it would look less like its sources, which complicates reading a low similarity index as originality.

## How the survey was built

Participants were 42 undergraduates at Universitas Muhammadiyah Kalimantan Timur writing a thesis in the odd semester of 2026/2027. Recruitment ran through student groups between 24 October and 29 November 2026; of 61 responses, 19 were dropped for declined consent, ineligibility, duplicate submissions, or straight-lining. Twenty-five of the 42 (59.5%) came from English Language Education, and 83% were in their seventh semester. ChatGPT was the main tool for 59.5% and Claude for 35.7%.

The design was correlational and cross-sectional, with [[quantitative-research|survey]] measures built for this study. Intensity was an index of three behavioral items (frequency, days per week, time per day). Cognitive offloading used the COQ-TW, an 18-item total plus two items about accepting AI output without checking it, which formed the uncritical offloading score (r = .64). Perceived ownership used seven items after a negatively worded item was dropped for a corrected item-total correlation of .09. Analyses were Spearman correlations with bootstrap confidence intervals, Holm correction within test families, and a hierarchical regression with robust standard errors.

## What the numbers showed

Thirty-two of 42 students (76%) used AI for thesis work almost every day or more, and ownership averaged 3.87 of 5 (SD = 0.70), with 83% in the high or very high band. The [[generative-ai|generative AI]] intensity index correlated ρ = −.04 with ownership, 95% CI [−.37, .29]. Its 90% interval, [−.31, .23], fell inside the ±.35 bound the authors set, so a moderate association could be rejected. Students in the lowest, middle, and highest thirds of intensity reported almost identical ownership (3.85, 4.07, 3.69).

Offloading scores moved more but stayed short of significance. Uncritical offloading correlated ρ = −.28 (p = .074) with ownership and structure offloading ρ = −.30 (p = .054); the regression added .084 to R² (p = .192), with uncritical offloading the largest coefficient in the final model (β = −.34). At the facet level, uncritical offloading went with weaker possession (ρ = −.39, 95% CI [−.63, −.11]), a link that held with controls but reached only p = .089 after Holm correction across the nine facet tests. Students scoring 3.5 or above on uncritical offloading averaged 3.50 on possession, against 4.10 for those at 2 or below. Sensitivity checks moved the picture: with the eight-item ownership scale the correlation was −.38, and among English Language Education students alone it was −.42, with −.60 for possession. Among the other programs it was effectively zero.

## Why control and possession diverge

[[higher-ed|Higher education]] thesis writing is organized around supervision, outlines, and faculty templates, which keep decisions about structure with the student whatever happens to the sentences. That matches the facet pattern: 81% agreed they control the content, 71% that they decide which arguments go in, while 64% said the ideas come from them and 67% that the thesis carries their voice. In the authors' reading, checking and reworking AI output is how a writer invests the self in the text; accepting it unchecked skips that step and leaves control without authorship. A rival reading is that heavy users simply overestimate what they wrote. The [[cognitive-offloading|offloading]] measures could not settle this, because both ownership and checking came from the same questionnaire, and the design cannot say whether students who feel less ownership later check less or the reverse.

## What this means for practice

- **Supervisors.** Ask what a student did with a piece of AI output — checked it, changed it, argued with it, or kept it — rather than how many hours or days they used AI, because intensity carried no signal about ownership here.
- **Instructional designers.** Build thesis-writing support around the check-and-rework step: prompt students to verify claims and rewrite wording, and record what they changed. Uncritical acceptance was the variable most associated with weaker ownership, though the estimate was not significant.
- **Administrators.** Rules and declaration forms that count minutes aim at a measure unrelated to ownership in this sample. A supervision conversation about one AI-assisted paragraph is likely to be more informative.
- **Researchers.** Treat the uncritical offloading lead as a hypothesis for a larger, multi-site sample with confirmatory factor analysis and process logs. This study could detect only correlations around .42 or larger.

## Limitations

- The sample is 42 volunteers at one university, 60% from a single study program, so it cannot stand for undergraduate thesis writers generally; the authors call the study exploratory.
- All variables are self-reported on one questionnaire, which invites common-method bias and social desirability; the direction of the links is open in a cross-sectional design.
- Both instruments are new to this population, and the uncritical offloading result depended on the decision to drop one ownership item; it was also stronger among English Language Education students.
- Power was low: with N = 42 the design could reliably detect only |ρ| ≈ .42, and the study did not measure thesis quality, so actual writing produced nothing to check reports against.
- Publication status: the journal is young (volume 4, 2026) and the article carries no DOI; the same sample is used in a companion study on offloading patterns, which the authors disclose.

## Citation

Halim, A., Widyastuti, G., & Ibrahim. (2026). [*How Much or How? Generative AI Use Intensity, Uncritical Offloading, and Perceived Ownership of Undergraduate Theses*](https://journal.amorfati.id/index.php/postaxial/article/download/3068/2008). *International Journal of Post Axial: Futuristic Teaching and Learning*, 4(4), 8133–8146.
