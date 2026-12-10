---
title: "I code or AI code: A comparative evaluation of AI-rated scores in classroom observations"
type: article
created: "2026-09-17T09:40:00-04:00"
updated: "2026-09-19T06:05:00-04:00"
foundations: [teacher-role]
technology: [human-in-the-loop-ai, llm, multimodal]
assessment: [assessment-validity, automated-assessment, educational-measurement]
sources: ['raw/papers/ai-rated-classroom-observation-scores-2026.md']
confidence: high
level: [preschool]
audience: [instructors, researchers]
page_kind: [evaluation]
methods: [ai-ed-evaluation]
---

> **Synthesis:** Fong and colleagues tested whether a large language model can stand in for trained observers by having Perplexity's GPT-5.0 apply the full CLASS Pre-K framework to transcripts of 87 video-recorded observations from 38 classrooms across 30 Hong Kong kindergartens, then comparing its ratings with those of eight trained human raters. Agreement was moderate overall (weighted κ = 0.681) but sharply construct-dependent: the [[llm|AI]] converged with raters on the [[early-childhood-elementary-ai-education|Emotional Support]] domain and on Quality of Feedback — the one dimension built around explicit, exchange-based verbal support — and diverged wherever quality lives in nonverbal, procedural or context-dependent behavior, above all in Classroom Organization. The divergence ran in both directions rather than one: raters scored the emotional dimensions higher than the model, while the model scored Concept Development *higher* than raters, so the AI was neither uniformly conservative nor uniformly generous. The authors read this as a ceiling rather than a verdict — transcript-based [[automated-assessment|AI scoring]] recovers some of the *relative* variation in teacher–child interaction quality without reproducing calibrated human levels — and position it as a preliminary screening tool that gives [[teacher-role|teachers]] evidence for [[reflection|reflection]] rather than a basis for high-stakes evaluation.

## The Problem: Observation Quality Built on Scarce Human Raters

Classroom observation is the standard route to [[benchmark|benchmarking]] instructional quality and to giving teachers concrete evidence about their own practice, and the Classroom Assessment Scoring System (CLASS) is one of its most widely validated instruments. CLASS operationalizes developmental process-quality theory, which holds that children's learning is shaped most directly by proximal interactions with adults, and it is used both formatively — as a reflective and coaching tool — and summatively for quality assurance.

Its cost structure is the opening for automation. Observations consume time, scheduling capacity and funding; validated instruments demand intensive initial rater training and ongoing calibration and recalibration, particularly in projects with many raters; and observer fatigue produces measurement drift over long coding sessions. [[video-education|Video-based]] observation removes some of this burden — recordings can be reviewed repeatedly, and the observer's physical presence (and its Hawthorne effect) is removed — but it does not remove observer fatigue, rater bias or the calibration machinery.

Earlier automation attempts set a low ceiling. Shapsough and Zualkernan's [[machine-learning|machine learning]] approach to the Stallings Classroom Snapshot reached 68.9% labeling accuracy, and only one of ten tested algorithms managed it. A pilot by Li et al. using multiple LLM agents achieved an 18-fold efficiency gain over human observation, but its [[rubrics|rubric]] was restricted to binary present/not-present coding on two subscales. The present study raises the bar in two respects: it applies the *full* CLASS framework with its seven-point rating scale, and it asks a sharp question — to what extent do AI-rated scores align with human raters' scores? The authors hypothesized convergence in Instructional Support and its dimensions, since those are carried by instructional language, and were explicitly unsure about Emotional Support and Classroom Organization, whose interactions they expected to be only partially representable in a transcript.

## Method: What Was Rated, and By Whom

Data came from the baseline year of a larger longitudinal project on community-based interventions for children aged three to six, filmed in 62 Hong Kong kindergartens from August 2023 through the first year of kindergarten. Videos were screened for audio-visual quality and coding feasibility — classrooms with a single educator were prioritized to reduce overlapping speech, and this criterion alone excluded 83.24% of the footage — and, following CLASS coding requirements, recess and unstructured free play were removed. The final sample comprised 87 classroom observations of 15–20 minutes each (roughly two per classroom, about 26.5 hours of video) from 38 K1 teachers across 30 kindergartens spanning the fee range (low/subsidised n = 16, mid-range n = 7, high n = 7). Teachers averaged 10.89 years of experience (SD = 7.42); 47.4% were recorded as female and 52.6% had missing demographic data because of teacher non-reporting.

The human benchmark was eight raters holding at least a bachelor's degree or qualified early childhood practitioner status, trained by a licensed CLASS Pre-K trainer and calibrated in two rounds of five shared videos with individualized feedback. The remaining 77 observations were coded independently by two raters each, with weighted Cohen's kappa among raters ranging from .672 to .861 and a consolidated averaged score used for analysis.

The AI rater was a prompt-engineered Perplexity GPT-5.0 model, given the CLASS framework manual to parallel the human training and then run through four cycles of a three-step routine — a case-study phase with transcripts plus human consolidated scores and notes, an independent practice coding of two new transcripts, and a feedback phase. It then scored the remaining 71 transcripts independently. Notably, the comparison used *individual observation cycles* rather than the four-to-seven-cycle classroom averages CLASS normally prescribes, because the study's aim was rater-versus-AI consistency rather than an estimate of teacher quality. Negative Climate was reverse-scored, and outliers (0.423% of rater data points, 0.704% of AI data points) were winsorised.

## Key Findings

1. Domain-level convergence appeared only for Emotional Support, where AI ratings tracked the human ones reliably; Classroom Organization and Instructional Support showed no association strong enough to count.
2. At the dimension level, three of the four Emotional Support dimensions tracked raters significantly — Positive Climate most closely, then Teacher Sensitivity and Regard for Student Perspectives — while Negative Climate and all three Classroom Organization dimensions did not.
3. Quality of Feedback tracked raters reliably and showed no systematic gap between AI and human means, as did Language Modeling — the paper's clearest case of alignment without bias.
4. Overall agreement between the consolidated human scores and the AI was moderate, at about the level the CLASS protocol treats as acceptable when dimensions agree within one scale point, though individual raters against the AI ranged widely and some fell below that bar.
5. Where the two parties differed, the gaps were large: raters scored Emotional Support nearly a full scale point above the AI, while the AI scored Concept Development above the raters, and Classroom Organization showed no domain-level difference at all.
6. Negative Climate exposed a ceiling in the human ratings that the model did not share: raters gave the maximum score, meaning least negativity, in 63 observations and the next step down in another eight, while AI scores clustered one point below the top.
7. The two parties agreed on the level of Classroom Organization and on Instructional Support being the weakest domain, but disagreed on Emotional Support, which raters placed well above the AI.

## Reading the Pattern: Verbatim Constructs Converge, Enacted Ones Do Not

The paper's central interpretive claim is structural, and it is consistent with the wider [[educational-measurement|measurement]] literature on LLM raters: convergence tracks whether the construct is carried by explicit, textually recoverable language. Quality of Feedback is operationalized through [[scaffolding|scaffolding]] and contingent responses — exchange-based indicators that match the pattern-recognition strengths of models trained on large text corpora — and it converged with no mean difference at all. The authors connect this to Whitehill and LoCasale-Crouch's finding that LLM predictions approximate human ratings for instructions-based support, and to evidence of AI–human convergence in feedback evaluation generally.

Emotional Support converged in rank order but not in level, and the paper offers two competing explanations that the design cannot separate. Latent nonverbal and relational cues — facial expression, tone, warmth — are simply absent from a transcript, which would make the human ratings the more valid ones; alternatively the human raters may have been biased towards overvaluing relational warmth. The dignity of this framing matters: a mean difference is not automatically an AI error.

Divergence concentrated in Classroom Organization, whose management practices are rapid, context-sensitive and [[embodied-learning|embodied]] — spatial dynamics, movement, momentary routines — and therefore largely invisible to a text-only pipeline. The AI's *higher* scores on Concept Development are read more cautiously still: the model may have detected discourse features raters missed, or it may have applied the wrong lens to instructional exchange, especially since raters were simultaneously rating multiple dimensions. The authors note that well-trained AI models falter when evaluating classroom dialogue beyond their training scope, and call for targeted [[llm-training-and-fine-tuning|pedagogical training]] before AI can parallel human observers on nuanced variation in [[pedagogy|teaching practice]].

The most consequential limitation is not statistical. Because the study compared single observation cycles rather than classroom averages, used one model, one framework and one cultural-developmental context (Hong Kong classrooms serving three- and four-year-olds), and excluded more than 80% of a larger video pool to obtain single-teacher audio, its findings describe the alignment mechanism precisely but not its generalizability. The authors state the boundary plainly: agreement being partial and conditional on the construct assessed means the results do not support AI as an independent observation system.

## Implications: Screening, Not Scoring, and Training for Both Sides

For schools with constrained human capacity, the practical proposal is a hybrid workflow: AI as a first-pass scoring and evidence-surfacing tool that directs scarce human attention where it is most needed, with raters retaining interpretive authority over emotional nuance and over professional learning. On this reading, AI outputs should be framed as evidence for reflection rather than as scores for evaluation — an [[assessment-validity|assessment validity]] position rather than an efficiency claim.

The paper adds two under-discussed requirements to that workflow. The first is training for the humans: teachers and observers need [[ai-literacy|AI-literacy]] preparation as part of observation-focused [[educational-development|professional development]] if they are to read model output critically. The second is a research agenda the study deliberately leaves open — comparisons across multiple models, incorporation of [[multimodal|multimodal]] and video signals, extension to primary and secondary settings, and alternative frameworks such as ECERS or ICALT, plus direct evaluation of whether AI-assisted workflows genuinely reduce rater workload without compromising validity. The closing formulation is worth keeping as the field's default question: not whether AI can replace classroom observation, but how AI-assisted observation can be designed so that [[teacher-role|teachers]] retain judgment where it matters and are freed from workload where the model has demonstrated reliability.

## What this means for practice

- **Instructors.** Treat transcript-based AI scores as a first-pass screen that directs your attention instead of an observation result: agreement was moderate overall (weighted κ = 0.681) and not significant on Classroom Organization (r = .123) or Instructional Support (r = .195).
- **Instructors.** Reserve human judgment for the dimensions where level and rank disagree, since neither party is the reference: raters placed Emotional Support 0.806 points above the AI (d = 1.343) while the AI placed Concept Development 0.406 points above raters.
- **Instructors.** Start with feedback-focused constructs when you pilot AI scoring, because Quality of Feedback was the one dimension with significant agreement and no mean difference (r = .269, p < .05), matching the model's strength on explicit, exchange-based language.
- **Researchers.** Compare single observation cycles when your question is rater-versus-AI consistency, and do not read construct-level convergence as instrument validity — individual raters ranged from κ = .515 to .712 against the model, so some human judges fall below the level the CLASS protocol treats as acceptable.
- **Researchers.** Fund training for the humans alongside the model: the workflow the authors propose requires teachers and observers to read model output critically, which is an AI-literacy skill that observation-focused professional development rarely covers.

## Limitations

- One model, one instrument and one context: a single prompt-engineered Perplexity GPT-5.0 applying CLASS Pre-K to 87 transcript observations of 15–20 minutes from 38 K1 teachers in 30 Hong Kong kindergartens, and assembling that sample excluded 83.24% of the source footage to obtain single-teacher audio, with 52.6% of teachers missing demographic data through non-reporting.
- The pipeline is transcript-only, so facial expression, tone, spatial dynamics and momentary routines are absent — the paper's own explanation for its divergence on Classroom Organization — and any claim about what the model missed rests on an input format that cannot carry it.
- The comparison used individual observation cycles rather than the four-to-seven-cycle classroom averages CLASS prescribes, because the aim was rater-versus-AI consistency rather than an estimate of teacher quality.
- Negative Climate hit a human ceiling — raters gave the maximum score of 7 in 63 of 71 observations while AI scores clustered at 6 — so that dimension's statistics rest on almost no human variance.

## Citation

Fong, Y., Xiang, J., Chan, T.-Y. D., Lee, K., & Lau, E. Y. H. (2026). [*I code or AI code: A comparative evaluation of AI-rated scores in classroom observations*](https://arxiv.org/abs/2609.18274). arXiv preprint arXiv:2609.18274.
