---
title: "How AI literacy influences student satisfaction: The roles of self-efficacy, effective use, and information quality"
created: "2026-12-02T03:35:00-05:00"
updated: "2026-12-02T03:35:00-05:00"
type: article
foundations: [ai-literacy]
pedagogy: [self-efficacy, student-experience]
technology: [generative-ai, llm]
assessment: [self-report-measures]
methods: [quantitative-research]
sources: ['raw/papers/mulyana-ai-literacy-student-satisfaction-2026.md']
source_url: "https://doi.org/10.17977/um031v13i32026p222"
doi: "10.17977/um031v13i32026p222"
source_depth: full text
confidence: high
evidence_context: educational
research_method: [structural equation modeling]
discipline: []
level: [higher ed, undergraduate]
audience: [instructors, faculty developers, administrators, researchers]
page_kind: [evaluation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Mulyana and Purwita (2026) asked why students on the same [[generative-ai|generative AI]] platform report different satisfaction, testing a five-construct post-[[technology-acceptance-model|adoption model]] on 310 undergraduates in Surabaya with partial least squares structural equation modeling. Perceived information quality was the strongest correlate of satisfaction while effective use was not significantly related to it, and the cross-sectional design cannot show that [[ai-literacy|literacy]] caused satisfaction.

## Key Findings

1. **AI literacy was associated with better use, more confidence and better-perceived output.** Students who understood GenAI's workings used it more deliberately, felt more capable, and judged its output better.
2. **Confidence was a stronger route to output quality than literacy.** Self-efficacy's direct association with perceived information quality was larger than literacy's.
3. **Effective use improved perceived output quality, but only slightly.** Verification and prompt refinement carried the weakest supported path.
4. **Effective use did not translate into satisfaction.** Its direct path was not significant, and its effect size fell below the threshold for a small effect.
5. **Perceived information quality was the strongest correlate of satisfaction.** Students who judged output accurate, relevant, complete, clear and directly usable were the most satisfied.
6. **The model explained satisfaction moderately.** Over two-fifths of satisfaction's variance and close to half of information quality's were accounted for, least of all for self-efficacy.
7. **Satisfaction tracked evaluation of output, not fluency of use.** The authors read it as a judgment about what the tool produced, not how smoothly it went.

## A post-adoption model of literacy, confidence, use and output

The model deliberately skips adoption: the five constructs mark what happens afterwards. AI literacy is the upstream capability, adapted from Ng et al. (2021) and Wang et al. (2023); [[self-efficacy|AI self-efficacy]] is confidence to act on it; effective AI use is goal-directed, iterative, verified interaction (Burton-Jones & Grange, 2013); information quality is the perceived quality of output; satisfaction is the overall evaluation (DeLone & McLean, 2003).

Of 311 responses, one was removed because the respondent studied outside Surabaya, leaving 310 active undergraduates recruited purposively from Surabaya universities. The initial target of 220 came from a 10-times heuristic on 22 statements, reported as a planning guideline, not a power analysis. The instrument held 22 indicators — literacy 5, self-efficacy 4, effective use 4, information quality 5, satisfaction 4 — on a five-level Likert scale. Analysis used SmartPLS version 4, with bootstrapping of 5,000 subsamples at a 5% significance level.

## What the coefficients show

On the main sample, outer loadings ran from 0.733 to 0.804, AVE from 0.596 to 0.624 and composite reliability from 0.858 to 0.887, with HTMT ratios between 0.407 and 0.773. Seven of the eight paths were significant. AI literacy predicted effective use (β=0.461, t=7.133, p<0.001), self-efficacy (β=0.340, t=5.496, p<0.001) and information quality (β=0.279, t=5.075, p<0.001). Self-efficacy predicted effective use (β=0.263, t=3.629, p<0.001) and information quality (β=0.456, t=10.824, p<0.001); effective use predicted information quality (β=0.137, t=2.487, p=0.013) but not satisfaction (β=0.117, t=1.709, p=0.087), while information quality predicted satisfaction most strongly (β=0.577, t=10.452, p<0.001). R² was 11.5% for self-efficacy, 36.4% for effective use, 48.5% for information quality and 41.1% for satisfaction. Effect sizes were large only for information quality to satisfaction (f²=0.434) and absent for effective use to satisfaction (f²=0.018), and every Q²predict value exceeded zero.

## Why output quality, not quality of use, carried satisfaction

The authors read the failed path substantively: prompt refinement and source comparison cost time and effort, and under deadline pressure students may experience them as extra work while judging GenAI by whether the answer is immediately usable. That reading is a possibility only: perceived effort, workload and time pressure were not measured, and the null is not proof of absence. The positive pattern fits earlier work. Bećirović et al. (2025) found AI-literacy dimensions relate unevenly to self-efficacy and output quality; Berényi et al. (2025), with 466 students and the same model, also found information quality the main driver of satisfaction, though their use measure was frequency of asking ChatGPT. The contribution here is testing quality of use and quality of output against satisfaction at once; the output won.

## What this means for practice

- **Instructors.** Require students to record what they compared an AI answer against and what they changed, making verification visible work.
- **Faculty developers.** Build sessions around output evaluation — accuracy, relevance, completeness, fit to task — since those judgments, not prompt fluency, tracked satisfaction.
- **Administrators.** Treat GenAI competence as more than platform training: the authors propose a term-long pilot combining orientation, verification workshops and guided output evaluation.
- **Researchers.** Model effective use and information quality separately rather than as frequency of use, and measure perceived effort and workload to test the authors' explanation for the missing path.

## Limitations

The design is cross-sectional and every measure is [[self-report-measures|self-reported]], so the paths are associations at one point in time. Nothing here shows that AI literacy caused satisfaction, or that information quality caused it; satisfied students rating output more generously fits the data equally well. The sample is purposive and drawn only from Surabaya universities, 66.8% from one institution, so external validity is limited. No minimum frequency or duration of GenAI use was required: 26 respondents (8.4%) had used GenAI once or twice in the previous 12 months and 21 (6.8%) for less than three months, so some responses may record first impressions.

The pilot on 39 respondents produced Cronbach's alpha of 0.621 for AI literacy and 0.644 for self-efficacy, below 0.70, with AL2 (r=0.309) and AL4 (r=0.185) under the r-table value of 0.316 and an HTMT of 0.970 for the self-efficacy to satisfaction pair; the authors kept all 22 items, and the main sample met the criteria. AI literacy is also modeled as one construct, so the dimension-specific pattern Bećirović et al. (2025) reported cannot be detected. Satisfaction is measured, not observed: no interaction logs, performance-based literacy test or independent rating of output quality was collected.

## Citation

Mulyana, R. A., & Purwita, A. W. (2026). [How AI literacy influences student satisfaction: The roles of self-efficacy, effective use, and information quality](https://doi.org/10.17977/um031v13i32026p222). *Jurnal Inovasi dan Teknologi Pembelajaran*, *13*(3), 222-238.
