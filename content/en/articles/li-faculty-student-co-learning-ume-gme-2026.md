---
title: "Navigating the UME-GME Transition: A Mixed-Methods Evaluation of an AI-Empowered Faculty-Student Co-Learning Model in Infectious Disease Education"
type: article
created: "2026-12-13T10:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
source_url: "https://doi.org/10.1186/s12909-026-11011-1"
sources: ['raw/papers/li-faculty-student-co-learning-ume-gme-2026.md']
confidence: medium
evidence_context: educational
research_method: [secondary analysis]
discipline: [medical education]
audience: [instructors, administrators, researchers]
technology: [generative-ai, llm]
pedagogy: [collaborative-learning, scaffolding]
assessment: [assessment-validity]
methods: [mixed-methods-research, quantitative-research]
foundations: [human-ai-collaboration]
connected_concepts: [medical-education, collaborative-learning, scaffolding, critical-ai-literacy, automation-bias, human-ai-collaboration]
connected_articles: [ai-standardized-patient-scaffolding-medical-2026, ai-use-critical-thinking-medical-students-2026, ai-induced-deskilling-medicine-review-2025]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Li, Li and Ma (2026) report a retrospective comparison at one Chinese teaching hospital: students and residents who worked infectious-disease cases with faculty and a retrieval-augmented AI decision support tool outscored a matched traditional cohort on a blinded examination, reached independent entrustment sooner, and described a reversal of the faculty anxiety that usually greets new technology.

## Key Findings

1. **Co-taught AI sessions accompanied higher examination scores.** Blinded examiners rated that cohort above the traditional one on the total and all four stations, so no single task carried the advantage.
2. **The largest separation sat in diagnostic thinking.** Hypothesis generation and differential-diagnosis justification divided them most widely; history taking and treatment planning moved less.
3. **Entrustment for all three core activities arrived sooner.** Time to independent execution shortened for fever-of-unknown-origin reasoning, protective routines, and statutory reporting.
4. **Faculty described less digital anxiety, not more.** Auditing model output with students, they said, restored the standing of their clinical experience and moved them from authority to facilitator.
5. **Students described a shift from trusting output to interrogating it.** Joint review, they said, caught omissions that a confident-sounding differential had hidden.
6. **The co-learning arm received less faculty feedback, which the authors read as relief rather than neglect.** Fewer formative episodes reached them, which the paper attributes to the platform absorbing lower-order work.

## Context: a competency gap at the UME-GME transition

China's infectious-disease rotation falls in the final clerkship or internship year, just before residency, and the paper treats that seam as its design problem. Students move from accumulating knowledge to committing to decisions, while the entrustable activities structuring [[graduate-education]] assume reasoning that [[undergraduate-education]] has barely rehearsed. Infectious disease sharpens this: diagnosis is time-sensitive, progression non-linear, sequencing reports and fever workups demand interpretation over recall, and biosafety rules cap bedside practice — gaps that linear lecture formats miss.

The gap is not technical. Work on AI in [[medical-education]] concentrates on student outcomes and omits the clinician who teaches, many of whom meet generative tools with what the paper calls digital anxiety: concern about model reliability and what an articulate machine does to their authority. Grounded in [[sociocultural-learning]] and the zone of proximal development, the model treats output as a [[scaffolding|cognitive scaffold]] that faculty and students dismantle together, and assumes knowledge flows both ways. AI becomes a discussion object, and [[collaborative-learning]] replaces the one-way ward round.

## Design: replacing problem-based sessions with a joint audit

Retrospective, mixed-methods cohort comparison at a tertiary center affiliated with Central South University, January 2024 to March 2026. Of 145 records screened, 21 were dropped for incomplete OSCE or missing entrustment milestones, leaving 124 in two cohorts of 62; baseline characteristics matched.

Instructional time was matched so extra hours could not explain the result: co-learning replaced problem-based sessions outright, same contact hours, same 8 cases, 4 sessions of 2 hours, groups of 3–4. The platform ran GPT-4o behind a [[rag|retrieval-augmented]] layer built on 2023 Hunan antimicrobial guidelines and local pathogen data. Students took a history from a virtual patient, committed to hypotheses with no AI present, queried the tool, then compared its output with faculty and hunted for [[hallucination-risk|hallucinated]] content — human judgment first, a deliberate [[human-ai-collaboration]] protocol.

Three activities anchored the rotation, made observable by a modified Delphi among regional directors: managing fever of unknown origin, donning and doffing protective equipment, and statutory reporting. Assessment was a 4-station OSCE scored blind by two examiners. Rubrics carried a content validity index of 0.92, set with 10 senior specialists, and measured clinical reasoning rather than tool skill — the [[assessment-validity]] choice that stopped tool proficiency from favoring the cohort using the tool.

## Results: the gain sits in diagnostic thinking

The co-learning cohort outscored the traditional one on the total examination and on all four stations. History taking separated them least and treatment planning moved moderately; the separation was widest where reasoning is generated — hypothesis generation and differential justification.

The authors explain that ordering with [[automation-bias]] and premature closure: a broad differential offered after students commit widens the search space while it can still be used; handing the tool over first invites acceptance of whatever it returns.

## Entrustment speed and the feedback question

Entrustment, tracked against the threshold for independent execution (Ottawa Scale Level 4), moved the same way for all three activities: students reached independence sooner for fever-of-unknown-origin reasoning, protective routines, and statutory reporting, with survival curves diverging sharply.

Faculty delivered fewer formative feedback episodes to the co-learning cohort than to the traditional one. The authors read the drop as the platform absorbing lower-order [[cognitive-load-theory|cognitive load]] and freeing faculty for higher-order coaching. It is equally consistent with less attention per student, and faster entrustment beside half the feedback fits both readings.

## What the interviews add

18 students and 10 clinical educators joined interviews and focus groups, coded by two researchers under Braun and Clarke's framework with peer debriefing; saturation was reached. Educators described a move from resistance to partnership: dissecting model errors with students restored the standing of their clinical experience and let them stop defending an authority they no longer had to perform. Students described a shift in [[self-efficacy]] from using the tool to questioning it; one clerk recalled a plausible fever differential that omitted a regional parasitic exposure the attending caught. Both described a flatter hierarchy, with students teaching [[prompt-engineering]] and faculty teaching clinical judgment.

That is [[critical-ai-literacy]] in practice: appraisal learned as a social routine rather than a warning issued beforehand. It is also where the evidence thins: no pre-intervention measure of anxiety existed, and interviews drew only on the experimental arm, so the strand records perceptions rather than showing the model caused the change. The [[teacher-role]] shift it records is nonetheless the mechanism the scores imply: the sessions only work if someone in the room can say why the model is wrong.

## What this means for practice

- **Instructors.** Keep the order: hypotheses, tool, joint audit. The widest gains appeared where a differential must be generated and defended; keeping that order is what protects the generation step.
- **Clinical educators.** Audit model output in front of students rather than pre-screening it; these faculty described authority recovering through visible skepticism, not withheld tools.
- **Faculty developers.** Treat digital anxiety as a role problem, not a training deficit; these educators reported relief once their clinical judgment became the thing used rather than replaced.
- **Administrators.** Count time-to-entrustment alongside examination scores; days saved on a required activity are a metric committees can use.
- **Instructional designers.** Match instructional time and case exposure before claiming an effect, and keep the rubric free of tool proficiency so both cohorts face one standard.

## Limitations

- **Sequential cohorts.** The groups were taught in sequence, not concurrently, so historical bias is live: rising familiarity with generative AI across the study window could account for part of the advantage.
- **No component isolation.** A virtual patient, a decision support tool, and the co-learning routine were bundled, and the design cannot say which produced the gains.
- **Single center.** One well-resourced tertiary hospital in Hunan supplies every record, limiting generalization beyond such settings.
- **Attrition.** Twenty-one of 145 records were excluded for incomplete data; the excluded group did not differ on age, gender, or GPA, but that does not establish that data were missing completely at random.
- **Perception-only qualitative strand.** Interviews covered the experimental cohort alone, with no baseline and no comparison arm, so the anxiety and confidence findings are self-report and cannot carry causal weight.

## Citation

Li, M., Li, N., & Ma, J. (2026). [*Navigating the UME-GME Transition: A Mixed-Methods Evaluation of an AI-Empowered Faculty-Student Co-Learning Model in Infectious Disease Education*](https://doi.org/10.1186/s12909-026-11011-1). *BMC Medical Education*.
