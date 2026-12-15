---
title: "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
doi: "10.1007/s00146-025-02422-7"
published: "2025"
sources: ['raw/papers/automation-bias-human-ai-review-2025.md']
confidence: high
contributors: [editor]
foundations: [human-ai-collaboration]
ethics: [automation-bias, explainable-ai]
technology: [human-in-the-loop-ai]
methods: [meta-analysis-systematic-review]
research_method: [literature review]
audience: [researchers, educational technology developers]
page_kind: [synthesis]
discipline: []
evidence_context: non_educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Romeo and Conti (2025) review experiments on [[automation-bias|automation bias]] in [[human-ai-collaboration|human–AI collaboration]] and argue that two different failures are being measured under one name. In commission errors, a person acts on a wrong recommendation; in omission errors, a person fails to act because a silent system did not alert them. Professional experience reduces the first but not the second, which helps explain why explanations sometimes improve accuracy and sometimes leave it unchanged. An explanation attaches to a recommendation and can prompt a check, but it has nothing to attach to when the system says nothing. The authors conclude that verification behavior, not transparency, is the more reliable point of intervention; the review treats [[explainable-ai|explanations]] as useful only when they prompt an actual check. The review covers experiments in medicine, security, finance, and public administration, mostly with professionals rather than students, so its lessons for classrooms are analogies rather than tested classroom findings.

## Key Findings

1. **Automation bias takes two forms.** Commission errors follow a wrong recommendation; omission errors happen when a person takes no action because a quiet system neither informed nor alerted them.
2. **Experience protects against one form only.** More experienced professionals were less likely to follow incorrect advice, while errors of omission were similar across experience levels.
3. **Explanations often raised trust without raising accuracy.** Heatmaps, local explanations, and multiple formats left wrong recommendations about as likely to be accepted; [[trust-calibration|trust-calibration]] [[feedback|feedback]] did not help.
4. **Forcing a check worked better than explaining.** Interfaces that made users commit to a judgment before seeing the advice reduced [[cognitive-offloading|overreliance]], even though users preferred the simpler systems.
5. **Verification effort tracked accuracy; accountability did not.** Thorough review improved decisions, warning users that the system could err increased checking, and assigning responsibility for the outcome did not.
6. **AI literacy related to overreliance in a curve.** Users with little background tended to reject the system, those with moderate background over-relied most, and those with extensive background showed balanced reliance.
7. **The evidence base is experimental and mostly clinical.** Studies came from medicine, security, finance, and public administration, with few classroom samples and almost no student participants.

## What the review covered

The authors followed [[meta-analysis-systematic-review|PRISMA 2020]] and searched four databases for peer-reviewed English-language experiments published from 2015 to April 2025. They kept studies that measured automation bias or over-reliance directly and excluded preprints, conference papers, theses, reviews, [[qualitative-research|qualitative work]], and trust-calibration studies that did not address the bias. Two screeners worked independently and resolved disagreements by discussion.

The final set covered 35 studies from 21 journals and 19,774 participants. Healthcare supplied the largest share, followed by national security, finance, public administration, human resources, and mental healthcare. Measurement varied: some studies counted agreement with an incorrect recommendation, some counted answer switching, and some used weight of advice. That heterogeneity is why the review pools no effect sizes and instead reads consistency across experiments.

## Why explanations miss one kind of error

An explanation attaches to a recommendation: it says why the system advised something. Commission errors occur where such advice exists, so there is something to explain and a check that could catch it. Cognitive forcing functions reduced reliance on wrong advice in several studies, and what separated them from ordinary explainable AI explanations was whether the interface made the user commit to a judgment first. Verification intensity behaved the same way: thorough review improved decisions, while an aggregated dashboard score shortened review without improving it. Short decision windows increased anchoring on the AI; longer observation windows increased trust in one's own judgment.

Omission errors have no such handle. They arise when the user is not informed or alerted by the aid, so there is no advisory to explain; the interface is silent and an explanation has nothing to attach to. Expertise, the strongest protective factor against commission errors, leaves omission errors largely untouched. Users also detect a model's misses less readily than its false alarms. That is a prompting problem rather than an explanatory one, which is why the review places verification engagement at the center.

## Trust and training

[[trust|Trust]] mediates reliance without explaining it. Situational trust predicts reliance, while dispositional trust can push the other way, and learned trust can carry from one AI system to the next in a way interpersonal trust does not. A plausible interface can therefore produce confidence in a recommendation without producing a check. The review also connects its findings to [[cognitive-load-theory|cognitive load]]: checking the AI adds work, and explanations that are too dense or too thin become one more heuristic.

The studies point to guided training that shows both correct and incorrect outputs, with hands-on experience of the interface. [[ai-literacy|AI literacy]] did not protect in a straight line: people with little background tended to reject the tool, those with moderate background were the most over-reliant, and those with extensive background were more balanced. For novice professionals, the review flags a [[deskilling|deskilling]] risk, because a tool can support a trainee or replace the judgment the training was meant to build. For [[medical-education|medical education]] and [[professional-training|professional training]], the design advice is best grounded; most of the reviewed studies observe professionals in clinical or other high-stakes settings.

## What this means for practice

- **Instructors.** Teach the two failure modes separately: practice checking a recommendation against evidence, and practice noticing what a silent system did not flag.
- **Instructional designers.** Where the task allows, have [[learners|learners]] record their own judgment before showing the AI's suggestion; the forced commitment is the active ingredient.
- **Administrators.** Judge decision-support tools on accuracy when the advice is wrong, not on user satisfaction; users tend to prefer the interface that asks less of them.
- **Faculty developers.** Move AI literacy past the moderate-familiarity peak with hands-on exposure to both correct and incorrect outputs, not one-off warnings.
- **Researchers.** Test these designs with students and classroom tasks; most of the reviewed evidence comes from clinical and professional settings.

## Limitations

- English-language peer-reviewed experiments from 2015 onward; earlier work, preprints, and non-English settings are absent.
- Experimental designs only; qualitative and [[mixed-methods-research|mixed-methods]] work and much human-computer interaction conference research were excluded.
- Studies of acceptability or trust calibration were excluded unless tied to automation bias.
- The authors say their search lacked sensitivity and missed records through indexing and terminology variation.
- Cultural and socioeconomic factors could not be examined; gender and age were the only demographics available.
- No effect sizes are pooled, so confidence rests on consistency across heterogeneous experiments.

## Citation

Romeo, G., & Conti, D. (2025). [*Exploring automation bias in human–AI collaboration: a review and implications for explainable AI*](https://doi.org/10.1007/s00146-025-02422-7). *AI & Society, 41*(1), 259–278.
