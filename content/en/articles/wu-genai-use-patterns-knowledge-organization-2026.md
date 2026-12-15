---
title: "Generative AI Use Patterns and Perceived Knowledge Organization Among University Students: Indirect Associations Through Cognitive Load and Germane Cognitive Resource Investment"
created: "2026-12-01T04:32:11-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Wu, Z.", "Yang, R.", "He, S.", "Yang, Z.", "Lu, H."]
published: "2026"
venue: "Journal of Intelligence, 14(11), Article 309"
source_url: https://doi.org/10.3390/jintelligence14110309
doi: "10.3390/jintelligence14110309"
sources: ['raw/papers/wu-genai-use-patterns-knowledge-organization-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [survey, structural equation modeling]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, learners, researchers]
discipline: [learning sciences]
technology: [generative-ai, conversational-ai]
assessment: [self-report-measures]
methods: [quantitative-research]
foundations: [cognitive-offloading]
pedagogy: [metacognition, self-regulated-learning, student-ai-interaction]
ethics: []
connected_concepts: [cognitive-offloading, self-regulated-learning, metacognition, generative-ai, student-ai-interaction, self-report-measures, prior-knowledge, learning-gains]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
---

> **Synthesis:** Wu and colleagues asked 1,157 Chinese university students to recall one recent course task they had done with [[generative-ai|generative AI]], then modeled how two ways of dividing the work relate to what students felt: handing the core analysis, reasoning or content generation to the tool, or drawing on its explanations, prompts and feedback while continuing the task themselves. Both patterns went with lower perceived overload and lower extraneous load, and there the similarity ends. Substitution went with *less* effort spent understanding and integrating the material; augmentation went with more; and that effort was the strongest predictor of how organized students found their knowledge afterwards. **Relieving cognitive load and doing the cognitive work are two different outcomes, and the tool can deliver the first while taking away the second.**

Studies of generative AI in [[higher-ed|higher education]] mostly count use — how often, for what — and then ask what performance it predicts. This study starts one layer down, at the division of [[cognitive-offloading|cognitive work]] inside a single task. Its two patterns come from management research on automation and augmentation (Raisch & Krakowski, 2021): substitutive use is the extent to which a learner delegates core analysis, reasoning or content generation primarily to the tool, while augmentative use is the extent to which the learner draws on the tool's explanations, prompts and feedback while independently progressing through the task. Routine formatting does not count as substitution. Because a single task can contain both, the two are measured separately and allowed to correlate — they did, weakly, at r = 0.086.

Cognitive load theory supplies the middle terms. Working memory is limited, so three different quantities matter: perceived intrinsic cognitive overload (PICO), the learner's sense that the material's demands exceed available capacity at that moment; extraneous cognitive load (ECL), unnecessary processing caused by how information or the task is presented; and germane cognitive resource investment (GCRI), the effort actually devoted to understanding, organizing and integrating knowledge. Perceived knowledge organization (CSC) is the end-point: whether students felt their knowledge had become more clearly connected. Lower load is a precondition for investment, not a substitute for it.

## Key Findings

- **Both use patterns lowered both forms of load.** Substitutive and augmentative use each predicted lower perceived intrinsic overload and lower extraneous load, so a load measure on its own cannot separate the two.
- **Investment then split by pattern.** With both loads under control, substituting the tool for the core work predicted *less* effort spent understanding and integrating the material, while using its explanations and feedback while working predicted more.
- **Load itself predicted investment, in the expected direction.** Students who felt overwhelmed, and students burdened by avoidable processing demands, reported investing less in understanding.
- **Investment was the strongest predictor of perceived organization**, and it carried most of the explained variance in that outcome.
- **The indirect associations ran in opposite directions.** Substitution's route to perceived organization through investment alone was negative, augmentation's was positive, and both were reliably different from zero.
- **The load-relief routes were positive but small.** Lower overload and lower extraneous load each freed resources for investment, so the serial paths came out positive for both patterns — an order of magnitude smaller than the investment path substitution loses.
- **The totals kept the sign of the investment route.** Substitution's total indirect association with perceived organization stayed negative and augmentation's stayed positive.
- **A better-fitting model complicated the picture without overturning it.** Adding four direct paths raised explained variance in the outcome, cut the investment path's coefficient, left augmentation's own direct association with the outcome large, and left substitution's small but negative.

## How the study was run

The survey ran in late July and early August 2026 in two phases, recruited mainly through China University of Geosciences (Beijing) plus other Chinese institutions, on the condition that respondents had used generative AI for course-related learning in the previous four weeks. The pilot drew 594 responses and kept 551 after excluding completions under 60 seconds; the main survey drew 1,243 and kept 1,157 on the same rule. Quotas by year of study targeted 600 first- and second-year [[undergraduate-education|undergraduates]], 300 third- and fourth-year, and 200 master's and [[graduate-education|doctoral students]], and delivered 655, 286 and 216 valid responses respectively.

The questionnaire was written in Chinese and asked respondents to hold one completed task or task phase in mind, keeping the measurement context constant across variables. Eighteen core items — three per construct — were written from the load-theory definitions, rated on a five-point scale from "not at all true of my experience" to "completely true of my experience." Five experts matched items to constructs semi-blindly, flagging five items in the first round; after revision all 18 reached 100% agreement, and eight students talked through them in cognitive interviews.

The pilot supplied the exploratory factor analysis, which retained all 18 items unchanged. On the main sample a six-factor confirmatory model fit well (χ²(120) = 223.199, CFI = 0.988, TLI = 0.985, RMSEA = 0.027, 90% CI [0.022, 0.033], SRMR = 0.025), and merging GCRI with CSC cost fit (CFI = 0.883, RMSEA = 0.085). Cronbach's α ran from 0.826 to 0.897, composite reliability from 0.829 to 0.899, and average variance extracted from 0.618 to 0.748. The latent correlation between GCRI and CSC was 0.550 (95% CI [0.484, 0.616]). Structural models used robust maximum likelihood with 5,000 bootstrap resamples and eight covariates: the baseline model (χ²(292) = 554.476, CFI = 0.977, RMSEA = 0.028) tested the prespecified paths, and an expanded model added four direct paths to CSC (Δχ²(4) = 108.896, p < 0.001).

## Where the two patterns part

If cognitive load were the only mechanism, substitution and augmentation would be interchangeable: both make the task feel lighter, so both should free capacity for learning. The paths say otherwise. At zero order substitution correlated with [[self-regulated-learning|self-regulated learning]]'s proxies weakly and negatively (GCRI −0.096, CSC −0.078) while augmentation correlated with them more strongly and positively (0.309 and 0.397), and after adjustment the gap widened rather than shrank.

In the baseline model, with eight covariates, substitutive use predicted germane investment at β = −0.228 and augmentative use at β = 0.303; perceived overload and extraneous load predicted it at β = −0.248 and −0.116; and investment predicted perceived organization at β = 0.533, in an equation that explained 38.9% of that outcome's variance. Both patterns had dented the loads on the way in (β = −0.159 and −0.252 for overload, −0.223 and −0.227 for extraneous load). Decomposed, substitution's route through investment alone was β = −0.121 (95% CI [−0.168, −0.076]) against 0.162 ([0.108, 0.217]) for augmentation; its serial routes through overload were 0.021 and 0.033, through extraneous load 0.014 for both; and the totals were −0.086 ([−0.132, −0.045]) and 0.209 ([0.151, 0.268]).

The authors' account is about what is left for the student to do. Substitution replaces the explanation, comparison and integration that would otherwise happen, so the answer arrives finished; augmentation supplies material that still has to be processed. Their own example is the sharpest thing in the discussion: two students can give the same rating to the item about asking AI to explain an unfamiliar concept, one of whom checks the explanation against the textbook and their own reasoning while the other accepts it as given. The item records that an explanation was used, not what happened to it afterwards.

The r = 0.086 correlation between the patterns matters for how the finding travels. These are measurements of behavior within a task, not student types: the same person can substitute on one assignment and augment on the next, and a survey that sorted students into camps would have manufactured two populations where the data show two habits.

## Why relieving load did not rescue substitution

The model contains both a negative route and a positive one for substitution, and the paper is honest about the arithmetic. Less overload and less extraneous load each free resources for investment, so the serial paths through PICO and ECL come out positive for substitution as well as augmentation — 0.021 and 0.014 — but they are an order of magnitude smaller than the −0.121 direct investment path they cannot offset. Augmentation, by contrast, has no negative component to overcome.

The expanded model complicates substitution's total further: adding direct paths pulled it toward zero, and the authors record that the Wald test and the bias-corrected interval no longer agreed on its significance. The six prespecified indirect associations held in both models, so what moves is how much of substitution's small total depends on which paths the analyst includes.

## What the measure can and cannot carry

CSC is students' report of how well organized their knowledge felt at the end of a task, and the authors say plainly that it cannot stand in for understanding, delayed retention or transfer. Two of the items (Q23 and Q26) both concern links between new and [[prior-knowledge|prior knowledge]], and that wording overlap, together with retrospective self-report, may explain part of the 0.550 latent correlation between investment and organization — a correlation that also means the two constructs are not as cleanly separable as the six-factor fit suggests.

The design's limits are the familiar ones — one task recalled after the fact, every construct in one instrument, nothing measured about what students could do without the tool — and the investment path falling from 0.533 to 0.365 when direct paths entered is a reminder that a mediation's size depends on the model's shape.

## What this means for practice

- **Students.** Treat explanations, hints and feedback as input to your own next step rather than as the answer: make an attempt first, ask for the specific piece you are missing, then check the result against your own reasoning and the course material. Finish by explaining the idea without the tool — that is the only check the tool cannot do for you.
- **Instructors.** Assess the assisted process and the unassisted result separately. The paper's proposal is concrete: let students use AI for a hint, then ask them, with AI off, to explain why a principle applies to a new problem and justify it. [[self-report-measures|Self-reported]] use inventories will not tell you which of the two happened.
- **Course and program designers.** Specify which parts of an assignment may involve generative AI and which cognitive work students must do themselves, per course objective, rather than issuing a general permission. Then teach the work that substitution skips: verifying generated content, comparing explanations, and integrating new material with prior knowledge.
- **Researchers.** Measure the division of work inside a task, not use frequency, and keep the load types apart — intrinsic overload, extraneous load and investment behave differently and a single "cognitive load" score would blend a cost with a benefit. Pairs with [[learning-gains|learning outcome]] measures taken without the tool available, since perceived organization is the construct most exposed to same-source bias.

## Limitations

- Cross-sectional and retrospective: all constructs come from one self-report instrument about one past task, so recall bias and common method variance are uncontrolled and no temporal ordering can be established; the outcome and the mediator are perceptions, not measured understanding, retention or transfer.
- Q23 and Q26 overlap in wording, which may inflate the investment–organization association the model treats as its main path.
- The conclusions depend on the specified model: the expanded model fit better and moved the investment path, and substitution's total indirect association lost significance under one of the two tests the authors report.
- The sample is a convenience sample recruited online, mostly at one university, with no class or institution identifiers retained, so clustering within classes could not be modeled and generalization across institutions and disciplines is untested.
- Use patterns were reported for a single task, which cannot capture how a student shifts from substituting to augmenting across the stages of a project.

## Citation

Wu, Z., Yang, R., He, S., Yang, Z., & Lu, H. (2026). [*Generative AI Use Patterns and Perceived Knowledge Organization Among University Students: Indirect Associations Through Cognitive Load and Germane Cognitive Resource Investment*](https://doi.org/10.3390/jintelligence14110309). *Journal of Intelligence*, *14*(11), Article 309.
