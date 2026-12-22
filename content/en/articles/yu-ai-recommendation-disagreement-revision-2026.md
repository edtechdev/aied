---
title: "AI–learner recommendation disagreement and immediate English revision performance: a two-condition experiment"
created: "2026-12-17T09:11:00-05:00"
updated: "2026-12-22T07:40:10-05:00"
type: article
authors: ["Haixia Yu"]
venue: "Frontiers in Psychology, 17, 2020443"
published: "2026-12-15"
doi: "10.3389/fpsyg.2026.2020443"
source_url: "https://doi.org/10.3389/fpsyg.2026.2020443"
sources: ['raw/papers/yu-ai-recommendation-disagreement-revision-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
discipline: [english education]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
pedagogy: [student-ai-interaction]
technology: [generative-ai, llm]
assessment: [feedback, feedback-literacy, feedback-uptake]
methods: [quantitative-research, rct]
foundations: [human-ai-collaboration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
source_depth: full text
verified: [citation, numbers]
connected_faqs: [disagree-with-ai-feedback]
---

> **Synthesis:** Yu (2026) tested whether disagreeing with an AI writing recommendation changes [[feedback-uptake|how students use advice in revision]]. In a randomized experiment at a Beijing university, undergraduates made their own A/B choice on sentence-revision items and then saw a pre-generated GPT-4o recommendation that either matched or contradicted that choice. Students who were contradicted improved more on an unaided argumentative essay scored before and after the session—8.22 points against 4.98—and they adopted fewer recommendations, integrated more of them, and reported greater task-specific [[feedback-literacy|epistemic vigilance]]. Their confidence fell after conflict. The outcome is immediate task performance, and disagreement was confounded with novelty: the experiment cannot show that conflict itself, rather than seeing an alternative, produced the better revisions.

## Key Findings
1. **Disagreement improved immediate revisions.** Students whose A/B choice was contradicted by the AI recommendation gained more on a later unaided essay than students whose choice it matched.
2. **Students adopted less and integrated more when contradicted.** Roughly two-fifths adopted the conflicting recommendation against about two-thirds in the congruent condition, while integrative revision was more than twice as common under conflict.
3. **Task-specific epistemic vigilance was higher under conflict.** Students reported evaluating the recommendation more closely—comparing it to their own judgment and the sentence context—when the AI disagreed with them.
4. **Confidence fell after disagreement and rose after agreement.** Confidence moved in opposite directions across conditions, but the change did not explain which students revised better in the mediation models.
5. **Decision time rose by about 20 seconds under conflict.** Students spent longer deciding what to do with a contradictory recommendation, consistent with more deliberate comparison before accepting, rejecting, or merging it.
6. **The condition effect survived adjustment.** The advantage for the conflict group remained after controlling for age, gender, baseline writing score, pre-feedback confidence, vigilance, and confidence change.

## How the conflict was staged

The experiment ran at one Beijing university with 520 undergraduates from applied engineering, business, information technology, humanities, and arts programs. Each participant worked through eight revision trials. Every trial showed a short academic sentence or paragraph and two linguistically valid alternatives, which three EFL instructors had judged defensible rather than correct. Participants chose A or B before seeing the recommendation. The recommendation came from a frozen bank pre-generated with GPT-4o, so the mapping could be set to match or contradict the participant's choice while holding the option text constant. Participants then chose to adopt the recommendation, keep their original selection, or combine the two. Writing ability was sampled widely: about half the sample had passed only CET-4, and two-fifths had not passed CET-4.

## What students did after conflicting advice

Revision quality was measured on a 0–100 Global Essay Rubric by two calibrated EFL instructors, using a timed argumentative essay written before the trials and a new prompt afterward without AI access. The conflict group gained 8.22 points (SD = 2.94) from baseline to post-test, against 4.98 (SD = 3.17) in the congruent group, a difference of 3.24 points (95% CI [2.72, 3.77], d = 1.06). Behavioral measures moved with it: adoption was 42.5% versus 69.0%, integrative revision 34.2% versus 14.0%, and decision time 94.85 versus 75.38 seconds. Task-specific epistemic vigilance averaged 5.05 versus 4.23 on a seven-point scale, while confidence change was −4.56 versus +1.46. In hierarchical regression the condition coefficient remained 3.239 (SE = 0.270) after covariates. Bootstrapped indirect effects through vigilance or confidence change were not supported.

## What the conflict condition can and cannot mean

The design extends cognitive-forcing research on advice taking to [[generative-ai|generative AI]] writing support: forming a judgment first and then meeting a contrary recommendation appears to prompt evaluation of the suggestion. But the authors are explicit that the contrast confounds disagreement with informational novelty. There was no no-AI or neutral-advice condition, the recommendations were always defensible, and their accuracy was never varied. The vigilance scale was built for this experiment rather than validated as a general [[student-ai-interaction]] measure, and the mediation models were exploratory. Because the outcome was a single-session essay gain, the study speaks to immediate performance in a structured binary-choice task, not to sustained [[feedback-literacy|feedback literacy]] or independent writing development.

## What this means for practice

- **Instructors.** Have students commit to a revision choice before showing an AI suggestion, then require them to accept, reject, or merge it with a stated reason; disagreement should prompt comparison, not automatic replacement.
- **Instructional designers.** Build revision tools that capture the learner's first judgment and display the AI recommendation beside it rather than pre-filling the model's preferred rewrite.
- **Researchers.** Separate disagreement from novelty with a neutral-advice condition, vary recommendation accuracy, and test delayed and transfer writing outcomes before reading conflict as a learning mechanism.

## Limitations

- Disagreement was not separated from informational novelty, and the design included no no-AI or neutral-advice comparison.
- Recommendations were pre-generated from a frozen GPT-4o bank and kept fixed across the eight trials; correct versus incorrect advice was not manipulated.
- Outcomes covered immediate revision gains in one session, with no delayed retention, transfer, or independent writing measure.
- Participants came from a single Beijing university, the task-specific vigilance scale had limited validation, and the proposed mediation pathways were not supported.

## Citation

Yu, H. (2026). [*AI–learner recommendation disagreement and immediate English revision performance: a two-condition experiment*](https://doi.org/10.3389/fpsyg.2026.2020443). *Frontiers in Psychology, 17*, 2020443.
