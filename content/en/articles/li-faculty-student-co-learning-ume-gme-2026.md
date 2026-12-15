---
title: "Navigating the UME-GME Transition: A Mixed-Methods Evaluation of an AI-Empowered Faculty-Student Co-Learning Model in Infectious Disease Education"
type: article
created: "2026-12-13T10:20:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Li et al. (2026) report a retrospective comparison at one Chinese teaching hospital, where medical students and interns worked infectious-disease cases with faculty and a [[rag|retrieval-augmented]] [[generative-ai|AI tool]]. In the AI-supported cohort, students first formed their own hypotheses, then queried the tool and [[human-ai-collaboration|audited its answer alongside faculty]]. That cohort outscored a matched traditional cohort on a clinical examination scored blind by independent examiners, reached independent [[graduate-education|entrustment]] for core activities sooner, and faculty described less [[anxiety-and-stress|anxiety]] about digital tools rather than more. Students reported moving from trusting the output to interrogating it, catching omissions that a confident-sounding differential had hidden. The authors present the model as a practical way to ease the transition into residency while answering faculty concerns about new technology. The design is a retrospective comparison of two cohorts taught in sequence, with a [[simulation|virtual patient]], the AI tool and a new [[collaborative-learning|co-learning]] routine bundled together, so the study shows what changed in this program rather than isolating what caused it.

## Key Findings

1. **Students who learned with the AI tool scored higher on the clinical [[summative-assessment|examination]].** The difference appeared at every station of the exam, not just the total.
2. **Diagnostic thinking showed the widest gap.** Generating hypotheses and justifying a differential separated the cohorts most; history taking moved least.
3. **Trainees reached independence sooner.** Entrustment arrived earlier for fever-of-unknown-origin reasoning, protective routines and statutory reporting.
4. **Faculty reported less anxiety, not more.** Auditing model output with students restored the standing of their clinical judgment and moved them from authority to facilitator.
5. **Students moved from trusting output to interrogating it.** Joint review caught omissions that a confident-sounding differential had hidden.
6. **The co-learning group received less faculty feedback.** The authors read this as the [[edtech-platform|platform]] absorbing routine work, though it could also mean less attention per student.
7. **The design bundled several changes.** A virtual patient, the AI tool and a new co-learning routine arrived together, so the cause of the gain is not isolated.

## What the course changed

The setting is the [[undergraduate-education|undergraduate]]-to-graduate seam in [[medical-education|medical education]], where students move from accumulating knowledge to committing to decisions. Infectious disease sharpens the problem: diagnosis is time-sensitive, progression is unpredictable, and biosafety rules cap bedside practice.

In the co-learning arm, [[problem-based-learning|problem-based sessions]] were replaced outright with joint sessions of the same length and the same cases, so extra instruction time cannot explain the result. Students took a history from a virtual patient, committed to hypotheses with no AI present, then queried a tool built on national antimicrobial guidelines and local pathogen data. They compared its output with their faculty member and hunted for [[hallucination-risk|hallucinated]] content: human judgment first, tool second. Three activities anchored the rotation — managing fever of unknown origin, protective equipment routines and statutory reporting — and the exam [[rubrics|rubrics]] assessed clinical reasoning rather than skill with the tool.

## What the comparison showed

The AI-supported cohort scored higher on the total exam and at all four stations. History taking separated them least and treatment planning moderately; the widest gap sat where reasoning is generated, in hypothesis generation and differential justification. The authors connect that ordering to [[automation-bias]] and premature closure: a broad differential offered after students commit widens the search space while it can still be used, whereas handing the tool over first invites accepting whatever it returns.

Trainees reached independent execution sooner on all three core activities, with the largest difference on the fever workup. Faculty also delivered fewer [[formative-assessment|formative]] feedback episodes to the co-learning cohort. The authors read the drop as the platform absorbing lower-order [[cognitive-load-theory|cognitive load]] and freeing faculty for higher-order coaching. That reading fits faster entrustment, but less [[feedback|feedback]] beside a better exam score is also consistent with less attention per student, and the study cannot decide between them.

## What faculty and students reported

Interviews and focus groups drew on the AI-supported cohort only. Educators described a move from resistance to partnership: dissecting model errors in front of students restored the standing of their clinical experience and let them stop defending an authority they no longer had to perform. Students described a change in [[self-efficacy]] — from using the tool to questioning it — and recalled cases where joint review caught a plausible fever differential that omitted a regional exposure. Both described a flatter hierarchy, with students teaching [[prompt-engineering|prompt writing]] and faculty teaching clinical judgment.

That is [[critical-ai-literacy]] learned as a social routine rather than a warning issued beforehand, and it is where the evidence thins. No pre-intervention measure of anxiety existed, and no comparison arm was interviewed, so the strand records perceptions, not a demonstrated cause. The [[teacher-role]] shift it records is still the mechanism the scores imply: these sessions only work if someone in the room can say why the model is wrong.

## What this means for practice

- **Instructors.** Keep the order: hypotheses first, then the tool, then a joint audit. The widest gains appeared where a differential had to be generated and defended.
- **Clinical educators.** Audit model output in front of students rather than pre-screening it. These faculty recovered authority through visible skepticism, not withheld tools.
- **Faculty developers.** Treat digital anxiety as a role problem, not a training gap. Educators reported relief once their clinical judgment became the thing used rather than replaced.
- **Administrators.** Track time to entrustment alongside exam scores. Days saved on a required activity are a measure committees can act on.
- **Instructional designers.** Match instructional time and case exposure before claiming an effect, and keep rubrics free of tool proficiency so both cohorts face one standard.

## Limitations

- The cohorts were taught in sequence, not concurrently, so rising familiarity with AI over the study period could explain part of the advantage.
- A virtual patient, an AI decision support tool and a co-learning routine were bundled, so the design cannot say which produced the gains.
- Every record comes from one well-resourced tertiary hospital, which limits generalization to other training settings.
- Records with incomplete exam or entrustment data were excluded; the excluded group looked similar on background measures, but that does not prove the missing data were harmless.
- The [[qualitative-research|qualitative]] strand covered the AI cohort only, with no baseline and no comparison, so the anxiety and confidence findings cannot carry causal weight.

## Citation

Li, M., Li, N., & Ma, J. (2026). [*Navigating the UME-GME Transition: A Mixed-Methods Evaluation of an AI-Empowered Faculty-Student Co-Learning Model in Infectious Disease Education*](https://doi.org/10.1186/s12909-026-11011-1). *BMC Medical Education*.
