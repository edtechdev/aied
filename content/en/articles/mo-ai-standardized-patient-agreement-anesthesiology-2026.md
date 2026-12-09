---
title: "Agreement between AI-standardized patient and human ratings in preoperative visit training for anesthesiology residents"
created: "2026-12-04T09:13:27-05:00"
updated: "2026-12-04T09:32:00-05:00"
type: article
published: "2026"
doi: "10.1186/s12909-026-10991-4"
sources: ['raw/papers/mo-ai-standardized-patient-agreement-anesthesiology-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
discipline: [medical education]
level: [graduate]
audience: [medical educators, assessment professionals, researchers]
pedagogy: [professional-training]
technology: [simulation, conversational-ai]
assessment: [assessment, automated-assessment, assessment-validity]
methods: [quantitative-research]
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-04"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Mo and colleagues trained 28 anesthesiology residents at a single Chinese center with an AI [[simulation|standardized patient]] for preoperative visits, then compared the system's 100-point scores with peer and expert ratings. The AI scored only de-identified dialogue transcripts, while human raters watched full audio-video recordings, and absolute agreement with experts was limited: intraclass correlations were 0.36 for PGY-1 residents and −0.46 for PGY-3 residents, with wide Bland–Altman limits of agreement. Peer residents agreed with experts at 0.42 and 0.46, so the weak agreement was not unique to the machine, but the authors conclude that [[automated-assessment|AI-based scoring]] should not yet substitute for expert [[assessment]] in this setting.

## Key Findings

1. **AI-expert agreement was weak.** Absolute-agreement intraclass correlations for AI versus expert total scores were 0.36 in PGY-1 residents and −0.46 in PGY-3 residents, both below the conventional 0.50 threshold.
2. **Limits of agreement were wide.** For PGY-1, the AI–expert mean difference was 3.81 points with 95% limits of agreement from −14.32 to 21.95; for PGY-3, from −41.55 to 39.71.
3. **Peers did not agree closely either.** Peer–expert intraclass correlations were 0.42 in PGY-1 and 0.46 in PGY-3, so human peer ratings were also only marginally consistent with experts.
4. **Correlations varied by training stage.** Spearman correlations were moderate and positive for PGY-1 in some structured modules (verification and initial communication, rho = 0.48) but weak or negative for most PGY-3 comparisons (total score, rho = −0.34).
5. **The system was feasible and acceptable.** [[llm-training-and-fine-tuning|Post-training]] [[self-report-measures|questionnaires]] described the AI patient as usable for [[formative-assessment|formative practice]], while the scoring comparison gave no support for treating its total score as an expert-equivalent judgment.

## What the AI standardized patient actually scored

The scenario used a spoken simulated patient built on a [[llm|large language model]], with a predefined case and role instructions. Residents conducted a preoperative visit, and the system produced a 100-point structured score from the de-identified dialogue transcript alone. Two peers and expert anesthesiologists scored the same encounters from the full audio-video recordings.

That asymmetry is central rather than incidental. Competencies that depend on observable behavior, such as airway examination or professional demeanor, were invisible to the transcript-only scorer. The agreement estimates therefore compare two different information sources as well as two different judges, and the authors say the estimates should be read with that in mind.

## Why the human comparison matters

A weak AI–human correlation is easy to read as an AI failure, but the peer–expert results complicate that reading. Same-year residents who watched the recordings agreed with experts at only 0.42 and 0.46, and the confidence intervals for those estimates included the 0.50 threshold. Judging a preoperative visit is apparently difficult for humans too.

The study also notes that peer raters may have recognized colleagues they scored, so familiarity bias cannot be excluded, and expert inter-rater reliability was not formally quantified: a third expert adjudicated only when the first two differed by more than 10 points. The expert score is therefore a reference rating, not a gold standard, which limits how much weight any single agreement coefficient can carry.

## Why the stages diverged

The PGY-3 negative ICC is not evidence that the AI was systematically wrong in the opposite direction. As the authors explain, negative values arise when between-resident variance is small relative to within-resident error variance, which indicates agreement no better than chance. In this subgroup, a restricted range of total scores combined with large AI–expert discrepancies produced that pattern.

Task complexity also differed between training stages, so the two cohorts were analyzed separately rather than pooled. That is the right call statistically, but it leaves each estimate based on 16 or 12 residents, with correspondingly wide intervals and little power to detect moderate agreement.

## Feasibility is not validity

The questionnaires suggest residents found the AI-SP usable and acceptable, and the system generated scores without human labor. Those are real advantages for repeated formative practice, where the alternative is often no simulation at all. They do not establish that the score measures the same construct an expert judges.

The same underlying model generated the simulated dialogue and produced the automated score, which raises the possibility of same-source bias: the scorer may be attuned to patterns the generator tends to produce. The authors flag this explicitly and note that the scoring rules did not reference human ratings, but shared origin remains a confound that a different scorer model would help rule out.

## What this means for practice

- **Medical educators.** Use AI standardized patients for repeated formative rehearsal and feedback, and keep expert observation for decisions that carry consequences.
- **Assessment designers.** When automating a performance score, score the same evidence human raters see; a transcript-only score cannot judge behavior that lives in the recording.
- **Simulation developers.** Report agreement with human raters by training stage and with limits of agreement, not only a correlation, because a single ICC can hide a range wide enough to change a pass decision.
- **Researchers.** Have a second model score the same transcripts to test same-source bias, and quantify expert inter-rater reliability before treating expert scores as a criterion.

## Limitations

- The study is exploratory, single-center, and small: 16 PGY-1 and 12 PGY-3 residents, with wide confidence intervals around every agreement estimate.
- The AI scored transcripts only while humans scored audio-video recordings, so information available to each rater differed systematically.
- The same Doubao system generated the dialogue and produced the automated score, so same-source bias cannot be excluded.
- Expert inter-rater reliability was not formally quantified, and peer raters may have recognized the colleagues they scored.
- Residents were not followed over time, and the feedback questionnaire was not psychometrically validated and included PGY-2 residents and experts.

## Citation

Mo, C., Ning, X., Wan, F., Huang, Y., & Mo, Y. (2026). [*Agreement between AI-standardized patient and human ratings in preoperative visit training for anesthesiology residents*](https://doi.org/10.1186/s12909-026-10991-4). BMC Medical Education.
