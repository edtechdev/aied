---
title: "Do Undergraduates Trust Information More from Humans or GenAI? An Experimental Study"
created: "2026-12-20T04:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-10-05"
type: article
authors: ["Mattison, T.", "Conrad, J."]
venue: "Open Praxis"
doi: "10.55982/openpraxis.18.4.1271"
source_url: "https://doi.org/10.55982/openpraxis.18.4.1271"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
level: [higher ed]
audience: [instructors, researchers]
technology: [generative-ai]
ethics: [trust-calibration]
sources: ["raw/papers/mattison-undergraduates-trust-humans-genai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-avatars-and-synthetic-instructors, generative-ai, higher-ed, open-education, self-report-measures, technology-acceptance-model, trust, undergraduate-education, video-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mattison and Conrad (2026) ask whether [[undergraduate-education|undergraduates]] trust information more when they believe a human, rather than a [[generative-ai]] program, produced it. In a true experiment at a Midwestern four-year [[higher-ed|university]], 79 first-year students watched the same two 10-minute documentaries — both actually scripted by an [[video-education|AI video]] generator — after hearing that humans wrote both scripts, that one was human and one machine-written, or nothing about authorship. Trust was measured with a 10-item scale of the authors' own design built on a developmental account of interpersonal [[trust]] rather than the [[technology-acceptance-model]], because they argue human-like sources call for human-like trust measures. Students told humans wrote both scripts reported significantly higher trust than students told nothing, while students told one script was human-written did not differ overall from the no-information group. The study is small and single-site, the sample was mostly White, non-Hispanic first-year students, and the scale fell just short of the conventional reliability threshold, so the result is preliminary evidence about trust in authorship, not about learning.

## Key Findings
1. **Disclosing human authorship raised trust above saying nothing.** Students told that humans wrote both scripts reported significantly more trust than the control group, which heard no authorship information.
2. **Partial human authorship did not raise trust overall.** Students told one script was human-written and the other GenAI-written did not differ from the no-information group in the main comparisons.
3. **GenAI authorship lowered trust relative to no information.** Bayesian analyses placed trust below the control group when a video was described as GenAI-written.
4. **Trust separated between the two videos in the partial-authorship group.** Participants told that one script was human-written and one machine-written rated the human-labeled video higher, although both scripts were machine-written.
5. **The trust scale was borderline and narrow.** Reliability fell just short of the conventional threshold, two harm-related items depressed it, and the authors say the measure did not cover the full construct.

## How the experiment worked

The 79 participants came from three freshman course sections at a Midwestern four-year university, randomly assigned to conditions of 26, 26 and 27 students; they averaged 19 years old and 65 were White. Each section watched the same two 10-minute videos, on the history of paper and on bioluminescent jellyfish, both generated with Invideo AI. The authors treat the videos as [[open-education|open educational resources]] addressing whether universities could hand direct instruction to instructional video or [[ai-avatars-and-synthetic-instructors|synthetic instructors]]. The treatment was the disclosure, not the video: Treatment Group 1 heard that a GenAI program wrote one script and a human the other, Treatment Group 2 that humans wrote both, and the control heard nothing. Both treatments heard that the narrators were GenAI programs, and both scripts were machine-written, so both involved deception.

Trust was measured with a 10-item, four-point [[self-report-measures|self-report]] scale built on a developmental framework of interpersonal trust, chosen over the [[technology-acceptance-model]] because the authors argue human-like sources call for human-like trust measures. Internal consistency was 0.697, just below the 0.70 threshold; removing item 10 raised it to 0.793 and removing item 18 to 0.814.

## What the trust ratings showed

Classical one-way ANOVAs found differences across the three groups on seven of the ten items. Tukey comparisons placed them mainly between the control group and Treatment Group 2, the group told humans wrote both scripts; no control-versus-Treatment 1 comparison reached significance, and only one comparison between the two treatment groups did (item 13, "I trust the information in this video"). After Bonferroni correction, seven of the nine pairwise comparisons remained significant.

The Bayesian ANOVAs agreed on direction but graded strength more weakly: against the control group, four items gave anecdotal evidence for Treatment Group 2, two moderate and one extreme, and five control-versus-Treatment 1 differences appeared that the classical tests had not detected, four anecdotal and one strong. On item 16, "The creator of this video did not attempt to deceive me," the Bayes factor was 371.9 for Treatment Group 2 and 20.17 for Treatment Group 1, each against control. The Bayesian means ordered trust control, then Treatment Group 1, then Treatment Group 2.

## What the result means for generated teaching

The authors conclude that students formed different trust in the same machine-written content depending on the human authorship disclosed, that they can compartmentalize trust between human and GenAI authors, and that making a GenAI program more human-like is unlikely by itself to earn trust. Partial human involvement was not a halo: learning that one of two scripts was human-written did not lift trust to the level of full human authorship. The authors present this as preliminary and caution against generalizing to other student populations.

## What this means for practice

- **Instructors.** If you assign AI-generated video or readings, label what the AI wrote and what a human wrote. In this study students' trust tracked that label.
- **Administrators.** Treat student trust as a cost when replacing direct instruction with GenAI-produced resources, and disclose authorship in the open educational resources you adopt.
- **Educational technology developers.** Human-like voices and avatars are not the lever: even with AI narration throughout, the script-authorship disclosure moved trust. Surface provenance where students encounter the material.
- **Researchers.** Replicate with an explicit arm told both scripts were GenAI-written and with a check on whether participants believed the disclosure; the authors note their design lacked both.

## Limitations

- Seventy-nine first-year students at one Midwestern university; the sample was mostly White, non-Hispanic and had higher family incomes, so results may not extend to underrepresented groups or upper-level students.
- The design was powered only for moderate-to-large differences (a medium effect would have required 158 participants), raising the risk of missed smaller effects.
- Trust was measured immediately after viewing, with no delayed measure and no learning outcome.
- Scale reliability was 0.697; the two items that depressed it concerned emotional discomfort, and the authors say the measure missed part of the construct.
- The methods text gives Likert anchors opposite to the appendix (4 = strongly agree there, 1 = strongly agree in the appendix); reported directions follow the appendix.
- Participants were deceived about authorship and asked orally, not in writing, to keep the experiment confidential; prior GenAI experience was not collected.

## Citation

Mattison, T., & Conrad, J. (2026). [Do Undergraduates Trust Information More from Humans or GenAI? An Experimental Study](https://doi.org/10.55982/openpraxis.18.4.1271). *Open Praxis, 18*(4), 741–760.
