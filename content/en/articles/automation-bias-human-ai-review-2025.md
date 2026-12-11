---
title: "Exploring automation bias in human–AI collaboration: a review and implications for explainable AI"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-11T12:51:54-05:00"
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
---

> **Synthesis:** Romeo and Conti (2025) reviewed 35 peer-reviewed studies published between January 2015 and April 2025, covering 19,774 participants, to establish how [[automation-bias]] operates in [[human-ai-collaboration]] rather than with older computer-based aids. Following PRISMA 2020, they split the phenomenon into two errors with different causes: acting on incorrect advice (commission) and failing to act when the system stayed silent (omission). Professional experience sharply reduces the first and leaves the second largely unchanged, which is why [[explainable-ai]] raises accuracy in some studies and changes nothing in others.

## Key Findings

### Two failures, not one

1. **The review's organizing distinction is between acting on bad advice and failing to act without it.** Commission errors occur when a decision-maker follows an incorrect automated suggestion without verifying it; omission errors occur when no action is taken because the aid neither informed nor alerted the user.
2. **Experience reduced commission errors but not omission errors.** Among 27 radiologists given incorrect AI BI-RADS mammogram suggestions, less experienced readers made more commission errors while omission errors were similar across all groups, and accuracy in that group fell from 79.7 to 19.8%. In a separate experiment, participants detected AI misses less readily than false alarms.

### Explanations move trust more reliably than accuracy

3. **Explanations frequently raised trust without raising accuracy.** Heatmaps, local explanations, and multiple explanation formats left incorrect recommendations about as likely to be accepted; local explanations produced stronger bias after a positive first impression, and trust-calibration feedback did not help.
4. **Where explanations helped, the gain came from forcing a check, not from explanation content.** Cognitive forcing functions cut overreliance on incorrect advice relative to simple explainable AI, yet participants preferred and trusted the simpler systems more, so preference and performance diverged.
5. **Explanation quality has a narrow working range.** The simplest explanations were the most misleading when the AI was wrong, complex explanations added enough load to impair processing, and a single aggregated dashboard score shortened verification without improving decisions.

### What actually protects

6. **Verification effort, not transparency, tracked decision accuracy.** Higher verification intensity improved decisions, warning users that the system could err increased verification, and assigning responsibility for the outcome did not.
7. **AI literacy related to overreliance non-linearly.** Users with minimal AI background leaned toward rejecting the system, those with moderate background were the most over-reliant in a pattern consistent with the Dunning–Kruger effect, and those with extensive background showed the most balanced reliance.

## Study Design & Method

The authors followed PRISMA 2020, searching SCOPUS, ScienceDirect, PubMed, and Google Scholar in May 2025 with database-specific Boolean strings built on a PICo frame. Inclusion required peer-reviewed English-language journal articles from January 2015 to April 2025 using quantitative and experimental designs and addressing automation bias or over-reliance; preprints, conference proceedings, theses, reviews, and qualitative studies were excluded, as were trust-calibration or acceptability studies that did not address automation bias directly. Two independent screeners reached a 0.95 Cohen's kappa before resolving disagreements by discussion.

The final set comprises 35 studies from 21 journals and 19,774 participants across cognitive psychology, human factors engineering, human–computer interaction, and healthcare. Healthcare was the most studied domain at 11 of 35 studies, or 31.4%, followed by national security, finance, public administration, human resources, and mental healthcare. Measurement was heterogeneous: agreement with an incorrect recommendation, answer switching, and weight of advice all served as operational definitions. Five research questions covered causal and mediating factors, co-occurring biases, explainability, AI literacy, and individual differences.

## Why explanations repair commission errors and cannot repair omission errors

The distinction reads as bookkeeping until it predicts where an explanation can land. An explanation attaches to a recommendation: it says why the system advised it. Commission errors occur where such advice exists, so there is something to explain, and the mechanism is the cost of verifying it. Cognitive forcing functions reduced reliance on incorrect recommendations where simple explanations and uncertainty displays did not (Buçinca et al. 2021), and what separated them was whether the interface made users commit to a judgment before seeing the advice. Verification intensity behaved the same way in personnel selection: thorough review improved accuracy, while a single aggregated matching score shortened review without improving decisions (Kupfer et al. 2023). Time pointed the same direction: shorter decision windows increased anchoring on the AI, longer observation windows increased trust in one's own judgment (Cao et al. 2023).

Omission errors have no such handle. They arise when the user is "not informed or alerted by the decision aid," so the situation contains no advisory to explain; the interface is silent and an explanation has nothing to attach to. Nothing in the reviewed literature shows an explanation restoring an action that was never prompted. What the review does show is that professional expertise, the strongest protective factor against commission errors, leaves omission errors untouched (Dratsch et al. 2023), and that users detect a model's misses less readily than its false alarms (Matzen et al. 2024).

This reading also dissolves the apparent contradiction in the explainable AI literature. Buçinca et al. (2021) found that greater cognitive demand fostered critical engagement, while Vasconcelos et al. (2023) argued that easier explanations carry higher utility in harder tasks. Both are claims about the commission pathway, and both depend on the explanation being processed at the moment of decision. Where it is not, because it is too thin to carry uncertainty or too dense to read under load, it becomes one more heuristic: radiologists read heatmaps as visual cues and over-diagnosed when the advice was wrong (Rezazade Mehrizi et al. 2023).

Trust mediates this without explaining it. Trust accounted for up to 24.1% of the variance in reliant behavior, appropriate or not (Küper et al. 2025), and learned trust carries from one AI system to the next in a way interpersonal trust does not (Duan et al. 2024), which is why overreliance appears with AI teammates and not with human ones. Trust sets how much checking a user will do; it does not tell the user that a check was owed. That is the omission problem, and it is a prompting problem, not an explanatory one.

## Connection to the broader knowledge base

The review gives [[trust-calibration]] an empirical spine: reliance should track actual reliability, and the two errors sit on either side of that target. Verification cost connects to [[cognitive-load-theory]], since the load of checking the AI, rather than of the task itself, is what this review and its predecessors converge on. The preference results mark a boundary for [[cognitive-offloading]]: users choose the system that asks less of them, and the forcing-function studies show what that costs. For novices, accuracy gains from AI support carry a [[deskilling]] risk, placing the findings in [[medical-education]] and [[professional-training]], where the same tool can scaffold a trainee or replace the judgment it was meant to build.

## What this means for practice

- **Clinical and professional educators.** Train the two failure modes separately. Commission errors need practice verifying advice under time pressure; omission errors need drills on what a silent system means.
- **Instructional designers.** Where the task allows, put the human decision before the AI recommendation and treat forced commitment as the debiasing feature.
- **Tool owners and procurement leads.** Judge decision support on accuracy under incorrect advice, not user satisfaction; users reliably prefer the interface that makes them check less.
- **Program administrators.** Build AI literacy past the moderate-familiarity peak and pair briefing with hands-on exposure.

## Limitations

- Peer-reviewed English-language journal articles from 2015 onward only, excluding earlier foundational work, current preprints, and research from non-English-speaking settings.
- Experimental designs only, so qualitative and mixed-methods work is absent, and excluding conference proceedings, theses, and reviews removes much human–computer interaction research.
- Studies of acceptability or trust calibration were dropped unless tied to automation bias, narrowing the view of adjacent constructs.
- The authors report that their search string lacked sensitivity and missed records through indexing gaps and terminology variation.
- Cultural and socio-demographic factors could not be examined: cross-cultural studies were largely absent, leaving gender and age as the only demographic variables.
- No effect sizes are pooled, so the weight of any factor rests on consistency across heterogeneous experiments.

## Citation

Romeo, G., & Conti, D. (2025). [*Exploring automation bias in human–AI collaboration: a review and implications for explainable AI*](https://doi.org/10.1007/s00146-025-02422-7). *AI & Society, 41*(1), 259–278.
