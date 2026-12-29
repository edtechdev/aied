---
title: Oral Assessment
created: "2026-09-23T08:35:38-04:00"
updated: "2026-12-29T04:52:00-05:00"
connected_faqs: [redesign-assessment-ai-era, ai-feedback-at-scale, evidence-against-ai-detectors-education]
type: concept
connected_resources: [code-viva]
foundations: [critical-thinking]
pedagogy: [scaffolding, metacognition]
technology: [generative-ai, llm, speech-and-voice-technologies]
assessment: [assessment, assessment-validity, authentic-assessment, automated-assessment, ai-detection, academic-integrity]
ethics: [trust]
audience: [instructors, administrators]
level: [higher ed]
confidence: medium
reviewed_by: [editor]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-23"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-22"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-24"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, assessment, authentic-assessment, assessment-validity, academic-integrity, automated-assessment, ai-detection, speech-and-voice-technologies, multimodal, anxiety-and-stress, feedback, higher-ed, speaking-and-presentation]
connected_articles: [ai-second-language-listening-speaking-assessment-2025, corbin-ai-glasses-wearable-ai-assessment-2026, fenton-oral-exams-ai-authentic-assessment-2025, asynchronous-oral-assessment-2026, ai-supported-oral-assessment-tvet-2026, aivaluate-anxiety-assessment-2026, code-review-genai-cs1, multimodal-embodied-cognition-oral-explanations-2026, socratic-tests-conversational-assessment, tool-invariant-framework-agentic-ai, ai-standardized-patient-scaffolding-medical-2026, pgr-students-genai-uses-qualitative-2026, computing-assessment-genai-workshop-report-2026, assessment-feedback-trilemma-model-2026, onodipe-enhance-not-replace-ai-classroom-2026, deng-certification-consultation-university-teaching-2026, webb-davies-voice-first-written-assessment-2026, challen-conversational-assessment-chat-exams-2026, kilby-dialogue-as-assessment-ai-2026, scaria-evalyaks-instruction-tuning-datasets-lora-2026, samadi-interactive-oral-assessments-scale-2026, sarne-submitted-code-author-explanation-2026]
---

> **Oral assessment** — [[assessment|assessment]] in which a [[learners|learner]] must explain, defend or demonstrate understanding in speech, live or recorded: the viva voce, the oral exam, the oral defense, the code-review interview, the clinical consultation. Because the exchange is real-time and the questions need not be known in advance, the format resists the substitution of generated text for understanding in a way that take-home [[authentic-assessment|authentic tasks]] cannot. It also carries a distinctive [[assessment-validity|validity]] problem: orals measure fluency and confidence alongside knowledge, so what they certify depends heavily on how they are designed, who is asking, and how the learner's speech is treated as evidence.

## Questions to Consider

- Orals are promoted in the AI era because a machine cannot sit in the room and answer for you. Yet no study in that body of work randomizes students to oral or written assessment. What would you need to see before treating that argument as settled?
- The same body of work reports two different mechanisms for reduced [[anxiety-and-stress|anxiety]]: removing the [[teacher-role|teacher]]'s live observation, and becoming familiar with the format through practice. These imply different designs. Which fits your context, and which would you trust to generalize?
- Speech-only scoring can mistake verbal fluency for conceptual understanding. If a learner gestures correctly but says the wrong word, or says the right word without understanding it, what exactly is your assessment measuring?
- Every oral design in this literature hits the same wall: staff and room time. If the constraint is twenty-eight contact-hours per semester for fifteen students, is the honest answer a smaller number of defended assignments, a larger teaching team, or a different format?

## Introduction

Oral assessment is one of the oldest assessment formats and, for most of the last century, one of the least fashionable: hard to scale, hard to standardise, hard to defend in an appeals process. [[generative-ai|Generative AI]] has reversed its fortunes. When a written submission can be produced on demand by a model, the assessment value of the artifact collapses, and attention moves to the assessment of the person. A learner who must answer an unfamiliar question out loud, in real time, is at least demonstrably present and thinking.

That reversal is now visible across the research, but unevenly. Some work treats the oral exam as a policy answer to [[academic-integrity|academic integrity]], some designs an [[automated-assessment|automated]] system to deliver or score oral performance at scale, and some asks what speech itself can and cannot show about understanding. The pages connected below disagree about how much orals actually prove. Read together, they support a narrower and more defensible claim than the one usually made for them.

The assessment format is the subject here. Teaching people to speak well — rehearsal, coaching, presentation design, debate — is a different question with its own evidence, and it sits on [[speaking-and-presentation|speaking and presentation]]. Where the two meet is the viva: an oral assessment is also a performance, and the anxiety a student brings to it is the same anxiety that rehearsal studies measure.

## What a live performance can certify

[[fenton-oral-exams-ai-authentic-assessment-2025|Fenton (2025)]] makes the strongest form of the argument. Drawing on the literature on [[authentic-assessment|authentic assessment]], the paper's case for the oral exam rests on its interactivity: questions can be withheld until the moment of the exam, follow-up probes can be improvised, and the learner cannot rehearse a response to a question they have not seen. The format also blocks rote memorisation, because recall is checked through explanation rather than reproduction. The paper is a review and position piece in *Educational Researcher*, not an empirical study, and it ends with thirteen numbered implementation recommendations rather than evidence of improved outcomes.

The recommendations are where the format's validity is decided. Luzyanin cites the structured-oral literature for four controls: the same number of questions from each difficulty tier for every candidate, enforced time and question allocation, real-time [[rubrics|rubric]] grading, and full briefing of students on the structure in advance. Their purpose is to stop appearance, accent or baseline [[anxiety-and-stress|anxiety]] from moving a score, which makes the viva a process-evidence instrument rather than a personality test. The controls are borrowed design, offered without evidence that a structured oral produces better judgments of the subject ([[luzyanin-beyond-burette-practical-assessment-analytical-chemistry-2026|Luzyanin, 2026]]).

The honest version of the integrity claim is narrower than it is often stated. Orals make substitution harder to hide; the evidence does not show that they reduce AI use. In [[code-review-genai-cs1|the CS1 oral code-review study]], weekly fifteen-minute interviews carried seventy per cent of each assignment's grade, and pasted-to-total characters still rose from 61.0 per cent to 68.1 per cent (p < 0.0001) across three semesters, while exam scores moved by a statistically insignificant two per cent. Ninety per cent of students said the reviews motivated them to understand their code better and sixty-five per cent that they helped avoid over-reliance on AI, but the measured behavior did not follow. Oral assessment changed what could be hidden, not what students did.

The bounded version of that safeguard appears in Webb-Davies, Ratner and Bassett's assessment model, where a viva is triggered only when the assessor cannot reconstruct a plausible link between an observed [[critical-thinking|reasoning]] baseline and the final submission. The authors are explicit that this is not a routine oral: it asks how a position developed or why evidence was chosen, and a confirmed account carries no penalty. The design keeps oral assessment rare enough to scale while conceding that the judgment itself cannot be automated ([[webb-davies-voice-first-written-assessment-2026|Webb-Davies et al., 2026]]).

**Answerability gives a live performance something to be scored on.** Kilby's four goods — visibility of reasons, uptake of an objection, revision under challenge, and application to a case that can resist — turn "sounds like they understand" into criteria, and he sets answerability above articulacy on purpose ([[kilby-dialogue-as-assessment-ai-2026|Kilby, 2026]]). He does not claim the format is less biased than the written one it displaces; he argues that it makes reasoning observable where the artifact no longer does.

## The design space the evidence actually covers

The formats in this literature span a wide range of automation and synchronicity, and each solves a different part of the problem.

**Live, human, synchronous.** The viva voce examined by [[aivaluate-anxiety-assessment-2026|a viva voce study of thirty-five pre-university students]] is the baseline: same teacher, same questions, one delivery face-to-face and one mediated by an AI system. The doctoral viva appears in [[pgr-students-genai-uses-qualitative-2026|a qualitative study of fifteen postgraduate researchers]], where participants argued for shifting assessment weight toward it on the reasoning that a thesis is easier to fake and that the viva must be given in person. The authors accept that reasoning only in part, since a viva is not inherently proof against AI assistance.

**Recorded and asynchronous.** [[asynchronous-oral-assessment-2026|Asynchronous oral assessments]] replace the room with a time-limited, non-revisable webcam response, roughly thirty seconds of preparation and two to three minutes of speech. In the reported pilot, scores exceeded those of in-person multiple-choice tests: midterm median 92.5 against 70 (p < .001) and final median 94.2 against 86.4 (p = .002), with only moderate cross-format correlations. The authors explicitly attribute the difference to the format rather than to learning, and the design carried 7.5 per cent of the course grade.

**Automated delivery and scoring.** [[ai-supported-oral-assessment-tvet-2026|A voice-based system trialled in vocational automotive and engineering classes]] assessed thirty-three learners, of whom twenty-one agreed the live voice task felt realistic and none disagreed that speaking in real time suited the task better than a written [[eportfolio|portfolio]]. Word counts for identical questions varied five- to eightfold between learners, fluency conferred no accuracy advantage on closed items, and a preliminary agent grade matched the human tutor's in ninety-five per cent of adjacent horticulture and dairy trials. [[socratic-tests-conversational-assessment|A conversational Socratic test]] takes the opposite design route, aiming at conceptual questioning; its evidence is a self-report survey of ninety-eight students, in which 80.6 per cent agreed the AI [[scaffolding|scaffolded]] effectively and fifty-two per cent reported lower stress than traditional exams. Both papers measure acceptance rather than learning.

**AI as a logistics scaffold for live, human-monitored orals.** A third arrangement keeps the instructor as examiner and uses AI to make paired rehearsal feasible. In [[onodipe-enhance-not-replace-ai-classroom-2026|Onodipe et al.'s (2025) business-statistics courses]], live one-to-one Zoom orals could not reach every student within the time limit, so students worked in breakout-room pairs with a structured ChatGPT prompt covering the kinds of questions the exam would ask, while the instructor rotated through rooms to probe reasoning. The paper reports the logistics and the reduction in instructor load but no outcome comparison, so it is a design to test rather than evidence that AI-mediated rehearsal preserves what an oral certifies. Its interest is that it targets the scheduling and contact-hour constraint Fenton names without automating either the delivery or the scoring.

**Interactive oral assessments can scale with a shared rubric.** Across six semesters in a data analytics subject of 300 to 560 students, [[samadi-interactive-oral-assessments-scale-2026|Samadi and Chee (2026)]] had each student defend a take-home report in a live interview scored on three observable criteria; final-semester agreement reached an intraclass correlation of 0.845.

A rehearsal format belongs in this inventory: in AIView, 31 computing students attempted a 30-minute technical interview session with a [[agentic-ai|multi-agent]] examiner that spoke its questions and transcribed their answers, then scored the attempt on a rubric. Among the 14 with prior interview experience, anxiety during practice was lower than their recalled interview anxiety (M = 2.26 vs M = 4.10, d = 1.98) while mental effort stayed at 2.90, so the format removed threat rather than work ([[fernando-multi-agent-scaffolding-articulation-gap-2026|Fernando, 2026]]).

**Oral evidence as defense rather than examination.** [[tool-invariant-framework-agentic-ai|A tool-invariant assessment framework]] pairs AI-free in-class quizzes with ten-minute oral defenses of comment-stripped, AI-assisted work, scored on code comprehension, method understanding, terminology, interpretation and verification, with verification required to pass regardless of the total. The design is argued rather than validated; the paper's own arithmetic for fifteen students is two and a half contact-hours per assignment and roughly twenty-eight contact-hours per semester across eleven defended assignments.

**A defense the whole team has to be able to give.** In a 96-hour software development management course, the closing oral covers the lifecycle, the architectural decisions, risk management and product evolution, and any member can be asked about any part even though each presents one. The rule is announced at the start of term, and the authors' argument is that announcing it is what does the work: a team cannot hand one member the architecture and another the deployment when either may have to answer for both. Ownership becomes a condition of the design rather than something the defense happens to reveal ([[fontela-schenone-ai-tools-software-development-management-2026|Fontela and Schenone, 2026]]).

**Sampled probing, not full coverage.** Deng (2026) proposes examining a random draw from a student's own submitted work face to face, under four credibility conditions: more than one prober, recorded and auditable sessions, an appeal route, and a consultant who is not the certifier ([[deng-certification-consultation-university-teaching-2026|Deng, 2026]]). The design is argued rather than tested, but it meets the contact-hour wall by sampling rather than examining everything.

Interaction format decides what an AI-mediated speaking task can certify. The Duolingo English Test's dialogue tasks, 713 of them in the pilot, required answer selection rather than reactive talk, which the reviewers argue misaligns the cognitive demands of the task with the construct the test claims to measure ([[ai-second-language-listening-speaking-assessment-2025|Goh & Aryadoust (2025)]]).

The preparation cost that makes vivas rare is not fixed. A design-science study generated ten questions per student from that student's own submission, sequenced by Bloom's level and reviewed by the lecturer before delivery, on a baseline of 83 records and a 15-student pilot ([[islam-personalized-viva-questions-blooms-taxonomy-2026|Islam et al., 2026]]). Feasibility is what the pilot shows: questions were edited by the lecturer before use and the study reports no independent rating of their quality, so drafting cost falls while assessment quality stays untested.

## Anxiety, bias, and who the format disadvantages

Orals are argued for on inclusion grounds, because a spoken answer is harder to buy than a written one, and against on the same grounds. [[fenton-oral-exams-ai-authentic-assessment-2025|Fenton]] catalogues the challenges directly: scheduling load, anxiety, and bias along gender, ethnicity, language and answering speed, plus the effects of non-anonymous marking. Against that, the evidence the paper cites suggests orals can be as [[inclusive-learning|inclusive]] as written examinations, including for students with dyslexia, and that unfamiliarity rather than the format itself drives most reported anxiety; students in one cited study were less anxious by their later oral exams.

Washbourn argues that the unfamiliarity account mistakes the kind of anxiety at issue. Examination anxiety concerns retrieval under time pressure and responds to practice and predictable conditions; the [[anxiety-and-stress|anxiety]] of a live defense is social and evaluative — being watched, questioned in the moment, unable to rehearse the exact words. Because it tracks perceived consequence rather than mark share, a viva carrying a modest share of a module can still read as an audition, and familiarity does not touch that. For students with anxiety disorders, [[neurodiversity|autism]] or other additional learning needs she argues the format adds a barrier practice cannot remove, and that some respond by requesting an alternative, forfeiting the transferable-skill development the redesign was meant to deliver ([[washbourn-avoiding-ai-authentic-assessment-anxiety-2026|Washbourn, 2026]]).

Where anxiety genuinely falls, the reason matters. In the AI-mediated viva, [[self-report-measures|self-reported]] calmness was significantly higher than in the face-to-face version (means 6.50 against 5.86, t(34) = −1.97, p = .028), and [[usability-research|usability]] was rated good. But the face-to-face condition scored significantly higher on helping students understand their own work (p = .004). Removing the teacher's live observation made students calmer and, by their own report, less illuminating to themselves.

What counts as oral evidence is also narrower than it looks. [[multimodal-embodied-cognition-oral-explanations-2026|A study of embodied evidence in oral explanations]] argues that scoring speech alone mistakes verbal fluency for conceptual knowledge and disadvantages learners with language-related difficulty, since gesture carries understanding that the transcript loses. Its demonstration is small: two engineering students explaining statistical concepts, with high-confidence gestures clustering on particular ideas, square and box forms at roughly fifty-four to sixty-one per cent, and tighter gesture–speech coordination accompanying more coherent explanations.

## Scoring, validity, and the scale problem

A small open model with LoRA adapters trained on teacher-aligned speaking transcripts reached high acceptable accuracy in scoring CEFR B2 speaking criteria, far above prompted baselines. [[scaria-evalyaks-instruction-tuning-datasets-lora-2026|Scaria et al. (2026)]] compared leading commercial and open LLMs against six LoRA-tuned Mistral variants covering grammar and vocabulary, discourse management, interactive communication and CEFR identification. Training and test records were GPT-4 Turbo synthetic conversations, so the study measures fit to rubric-aligned synthetic text. Pronunciation was excluded because only transcripts were used.

Three findings cut against reading oral scores as [[learning-gains|learning gains]]. [[asynchronous-oral-assessment-2026|The asynchronous-format study]] disclaims learning gains for its own score advantage, and reports instructor-versus-model re-scoring agreement of ICC 0.73 at midterm and 0.60 at final, which bounds how far machine scoring can be trusted. In [[ai-standardized-patient-scaffolding-medical-2026|an RCT with one hundred third-year medical students]] comparing a simulated-patient system against progressive-disclosure case material, final examination performance rose (71.8 against 55.6 per cent, Hedges' g = −0.81). OSCE communication ratings also rose (3.53 against 2.64 on a five-point scale), while binary diagnostic accuracy was statistically identical (84 against 86 per cent, P = 1.000). An accuracy-only reading would call the intervention null; a communication-only reading would call it transformative.

The binding constraint is staffing and hardware rather than [[pedagogy|pedagogy]], and the evidence is unusually candid about the arithmetic: twenty-eight contact-hours per semester for fifteen students, eleven teaching assistants for a class of over one hundred in the CS1 design, and one laptop serving twelve simultaneous learners in the offline vocational deployment. No [[rct|randomized trial]] of oral against written assessment exists anywhere in this body of work, and every study that measures the difference is a single-institution design without a control group. Oral assessment is well supported as a response to AI-assisted substitution, and thinly supported as an improvement in learning.

No format holds a fixed position in this trade-off: oral assessment's observability is a design choice, and its feasibility cost is one a program distributes rather than accepts — feasibility is an educational priority, not the constraint that erodes good practice ([[assessment-feedback-trilemma-model-2026|Pedlow et al. (2026)]]).

The oral's integrity rationale is also time-limited: [[corbin-ai-glasses-wearable-ai-assessment-2026|Corbin et al. (2026)]] argue that AI glasses and earbuds can deliver covert real-time prompts inside a live viva, because wearable AI produces no gaze shift or detectable signal, so interactive orals are no longer immune.

- **The scale ceiling is the design constraint.** In a workshop with 73 [[cs-education|computing]] educators, oral and interactive assessment was reported as the strongest available evidence of individual understanding and the least scalable remedy. The mitigations participants described were distribution and sampling: shared teaching-assistant pools, [[peer-assessment|peer assessment]] weighted below a [[summative-assessment|final exam]], and calling on a rotating subset of students ([[computing-assessment-genai-workshop-report-2026|Akbar et al., 2026]]).
- **Machine-scored conversation goes lenient where the interviewer scaffolds.** [[challen-conversational-assessment-chat-exams-2026|Challen and Zilles (2026)]] split a [[rubrics|rubric]]-blind interviewer from a hidden evaluator; a blind re-grade of 40 attempts agreed on 35% and awarded the top grade twice where the deployed evaluator gave it 20 times.
- Timing belongs in the design, not only the format. In a single-group, fifteen-week Foundation Year study, 54 students at CEFR A2 to B1 debated weekly and were rated on a four-point spoken-argument [[rubrics|rubric]] at week 1, week 4 and the end. Two raters at Cohen's kappa 0.82 scored four domains separately, 162 observations each, and the domains diverged: claim clarity climbed from 2.10 to 2.78, use of evidence never left the 2.14 to 2.20 band, and logical organization fell from 2.32 to 2.05. An oral given once samples whichever domains happen to be moving at that point in the term ([[ahmed-ai-supported-argumentation-saudi-english-2026|Ahmed et al., 2026]]).

**A 597-sitting LLM oral examination gives the format a large-sample test and a reliability arithmetic.** In two programming courses, a 16-minute LLM-run examination about each student's own code predicted the next oral score (+0.31) while the submission score did not (+0.03). Three questions were enough for comparing groups, but about 12 would be needed for a reliability of .70 if all measured the same ability ([[sarne-submitted-code-author-explanation-2026|Sarne and Sagi (2026)]]).

## Implications for Practice

- **Instructors.** Decide what the oral is certifying before choosing a format. A task that asks students to select a response measures recognition, not reactive talk, and the format should follow from the construct rather than the other way round.
- **Course coordinators.** Price the staffing before promising the format. Twenty-eight contact-hours per semester for fifteen students is the arithmetic that keeps vivas rare, and the AI uses that help are the ones that cut that cost — generating questions from each student's own submission for a lecturer to review — not the ones that judge.
- **Examiners.** Follow the four credibility conditions when sampling: more than one prober, recorded and auditable sessions, an appeal route, and a certifier who did not consult. Sampling a draw from the student's own work is defensible; covering everything is not affordable.
- **Program directors.** Treat oral scores as a moderation problem. Instructor-versus-model agreement of ICC 0.73 at midterm and 0.60 at final is not a scale you can compare across sections without a check.
- **Faculty developers.** Rehearse the format rather than reassure about it. The anxiety a defense produces is social and evaluative, so predictable conditions and practice attempts do more than a general reminder that the exam is low-stakes.

## Where the evidence is thin

Almost every design here is a single-course pilot with a self-selected sample, and the formats differ in stakes as well as in technology, which confounds format with consequence. No study follows students past the course to see whether the oral changed what they could do later, and none tests two formats against the same construct with the same cohort. Bias is catalogued rather than measured: the challenges along gender, ethnicity, language background and disability are named from practice, and no study in this set reports an effect size for any of them. The reliability figures that do exist come from one asynchronous pilot and one vocational trial, and neither reports a generalizability study across tasks, raters and occasions, which is the design a score used for certification would need.

## Common Misconceptions

- **"Oral assessment cannot scale."** In [[code-review-genai-cs1|the CS1 oral code-review study]], **weekly fifteen-minute interviews carried seventy per cent of each assignment's grade**, and pasted-to-total characters still remained informative. The cost is real and the design is implementable at course scale.
- **"Oral exams are softer than written ones."** In the reported pilot, scores **exceeded those of in-person multiple-choice tests: midterm median 92.5 against 70 (p < .001) and final median 94.2 against 86.4 (p = .002)**. Oral assessment was not the lenient option.
- **"A simulated encounter is equivalent to progressive-disclosure cases."** In [[ai-standardized-patient-scaffolding-medical-2026|an RCT with one hundred third-year medical students]] the simulated-patient system was compared **against progressive-disclosure case materials** — a direct test of equivalence rather than an assumption of it.
