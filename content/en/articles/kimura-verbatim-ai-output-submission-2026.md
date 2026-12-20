---
title: "Attitudinal and Behavioral Correlates of Verbatim AI-Output Submission: A Survey of 535 Japanese University Students"
created: "2026-12-18T09:07:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
authors: ["Kimura, S.", "Ishikawa, S."]
venue: "arXiv preprint (cs.CY)"
published: "2026-12-17"
doi: "10.48550/arXiv.2612.27893"
source_url: "https://arxiv.org/abs/2612.27893"
evidence_context: educational
foundations: [ai-literacy, cognitive-offloading, critical-thinking]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm]
assessment: [academic-integrity, process-oriented-assessment, self-report-measures]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, researchers, curriculum designers]
page_kind: [evaluation]
research_method: [survey]
sources: ["raw/papers/kimura-verbatim-ai-output-submission-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Kimura and Ishikawa (2026) surveyed 535 Japanese [[higher-ed|university]] students who had used [[generative-ai|generative AI]] for [[language-learning|foreign language learning]] and found that 36.3% had submitted unedited AI output as an assignment answer at least once. In a logistic regression of complete cases, greater [[trust|trust in AI]] output, more frequent comparison of outputs across tools, and [[anxiety-and-stress|anxiety]] when AI was unavailable were each independently associated with higher odds of verbatim submission, while usage volume was not. The comparison finding is the counterintuitive one: students who shopped across tools were more likely to trust AI and more likely to submit its output untouched, suggesting comparison can serve as output selection rather than [[critical-thinking|critical evaluation]]. Students explained the behavior by time pressure, the absence of an explicit prohibition, and difficulty doing the work independently, which points to assignment design, clear [[academic-integrity|AI-use rules]], and [[process-oriented-assessment|process-based assessment]] as levers against [[cognitive-offloading|offloading]] the assignment itself.

## Key Findings

1. **More than a third submitted AI output verbatim.** Of 535 foreign language learners, 36.3% reported turning in unedited AI output at least once, the highest rate among comparable surveys, though samples and wording differ.
2. **Trust predicts verbatim submission.** Each step up the trust scale raised the odds of submitting AI output unedited, consistent with miscalibrated [[trust-calibration|trust]] rather than heavy use alone as the driver.
3. **Comparing tools did not signal scrutiny.** Frequent comparison across AI tools was independently associated with more verbatim submission among trusting students; comparison appears to select a preferred output rather than test one.
4. **Anxiety about losing AI access matters.** Students who felt anxious when AI was unavailable had higher odds of verbatim submission, pointing to emotional dependence on ready access.
5. **Time pressure is the stated reason.** Students blamed limited time, the lack of an explicit prohibition, and assignments too hard to finish alone; explicit bans were the second most common reason for not doing it.
6. **Stronger students submitted less.** Higher foreign language grades and longer independent study hours were associated with lower rates, as was weekly study time above ten hours.
7. **Most AI use was for coursework.** 70.8% had used AI for foreign language homework, and AI accounted for roughly three quarters of their weekly language study time.

## What the survey measured

An anonymous online panel survey ran from August 1 to 5, 2025, through a Japanese research company, with 34 items covering AI use, acceptance, dependence, and study habits. Respondents were 535 Japanese university students who had used generative AI for language learning and were studying English plus at least one other foreign language; most were female (64.9%) and drawn from social sciences and humanities. The focal outcome was a single question: whether the respondent had ever submitted AI-generated output without modification as a foreign language assignment answer. The analysis paired exploratory cross-tabulations with a binary logistic regression on ten explanatory variables, which retained 296 complete cases. Because the instrument relied entirely on [[self-report-measures|self-report]], the authors note that a voluntary anonymous survey was the only feasible way to ask about conduct that may count as misconduct.

## Trust, comparison, and anxiety

In the adjusted model, three variables stayed significant: AI trust (OR = 1.53), comparison of multiple AI outputs (OR = 1.34), and anxiety about AI unavailability (OR = 1.31). Usage hours, perceived cognitive decline, and study habits that were significant bivariate associates lost significance once the others were controlled, suggesting they are interrelated rather than independent. The comparison result surprised the authors. Comparing tools is commonly treated as evidence of critical engagement, but here trusting students who usually compared outputs submitted verbatim at 47.8%, against 13.8% among those who did not trust AI and rarely compared. One reading is that comparison has become a way to pick the most acceptable output for direct submission, an action that looks like scrutiny while streamlining acceptance. The survey did not ask why students compared, so the authors present this as a hypothesis, not a finding.

## Why students submit AI output unedited

[[ai-literacy|AI literacy]] advice has long told students to compare outputs across tools; these results suggest that instruction alone is insufficient unless comparison is embedded in a task that demands independent reasoning. Open-ended reasons also show a capability gap: 45.6% of students who used AI for homework said they could not understand or solve the problems themselves, and 31.0% said asking AI was easier than asking their instructor. Fewer than a fifth cited a ban as a reason not to submit. The authors read the higher rate in language assignments as partly domain-specific, since producing an answer in a foreign language is harder than in one's native tongue, and they caution that the cross-linguistic comparison to general coursework is illustrative rather than statistical.

## What this means for practice

- **Instructors.** Make the process the assessable artifact: in-class writing, staged drafts, oral checks, and short explanation tasks, so an unedited AI answer cannot earn the credit.
- **Instructors.** State the AI rule explicitly for each assignment, including what is permitted and how, since "not prohibited" was a leading reason given for verbatim submission.
- **Curriculum designers.** Calibrate task difficulty to the enrolled cohort and stagger deadlines across courses, because students cite time pressure and assignments they cannot complete alone.
- **Administrators.** Watch for signs of dependency such as anxiety when AI is unavailable, and route students toward learning support rather than relying on detection tools alone.
- **Researchers.** Measure why students compare AI outputs, since the same behavior may serve either verification or output selection.

## Limitations

- All measures are self-reported in an anonymous online panel, so social desirability may suppress reporting and the sample excludes non-users of AI.
- The regression used listwise deletion, retaining 296 of 535 complete cases; the outcome rate was similar in the subsample but selection on other characteristics cannot be ruled out.
- Trust, anxiety, and comparison were each measured with a single item rather than validated multi-item scales.
- The cross-sectional design cannot establish direction: students who already rely on AI may develop both greater trust and greater anxiety.
- The study covers one domain (foreign language learning) in one country, and did not measure assignment type or perceived detection risk.
- Exploratory cross-tabulations carried no correction for multiple comparisons, so near-threshold bivariate results are fragile.

## Citation

Kimura, S., & Ishikawa, S. (2026). [*Attitudinal and Behavioral Correlates of Verbatim AI-Output Submission: A Survey of 535 Japanese University Students*](https://arxiv.org/abs/2612.27893). arXiv:2612.27893.
