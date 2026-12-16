---
title: "AI-integrated LMS pedagogical model for developing communicative skills among pre-service foreign language teachers: a quasi-experimental study"
created: "2026-12-16T10:16:27-05:00"
updated: "2026-12-16T10:16:27-05:00"
type: article
published: "2026-12-14"
authors: ["Kalibayeva, D.", "Karbozova, G.", "Makhanova, Z.", "Polatova, S.", "Baibatshayeva, A."]
venue: "Frontiers in Education, 11, 1984890"
source_url: "https://doi.org/10.3389/feduc.2026.1984890"
doi: "10.3389/feduc.2026.1984890"
sources: ['raw/papers/kalibayeva-ai-lms-foreign-language-teachers-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
audience: [instructors, curriculum designers, researchers]
level: [higher ed, undergraduate]
discipline: [language learning, teacher education]
technology: [generative-ai, llm]
pedagogy: [scaffolding, sociocultural-learning]
assessment: [learning-gains, oral-assessment]
methods: [quantitative-research]
foundations: [human-ai-collaboration]
institutions: []
ethics: []
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Kalibayeva et al. (2026) tested whether an AI-integrated learning management system (LMS) model would help pre-service foreign language teachers communicate more effectively without AI. Eight intact classes at one university in Kazakhstan, 160 third- and fourth-year students, were assigned to the model or to conventional LMS-supported instruction. In the model, Moodle organized an eight-week cycle in which [[generative-ai|generative AI]] supported preparation, rehearsal, and [[feedback|feedback]], teacher-guided peer interaction followed, and the [[scaffolding|scaffolding]] was progressively withdrawn before assessment. Both groups improved, but the model group gained roughly twice as many points on independently scored [[oral-assessment|oral assessment]], with the largest advantages in communicative effectiveness and fluency and the smallest in interaction. The authors stress that the design evaluates the combined package, not AI's separate contribution: allocation followed the timetable, the instructor taught and scored both groups, and outside AI use was uncontrolled. This shows a workable teacher-mediated cycle, not a causal AI effect.

## Key Findings

1. **The AI-integrated model group improved more than the comparison group.** On a 20-point communicative performance rubric, both groups gained, but the model group's gain was roughly twice as large.
2. **Every communicative dimension showed a larger gain in the model group.** Fluency, linguistic accuracy, interaction, and communicative effectiveness all improved differentially, so no single component carried the overall result.
3. **Communicative effectiveness improved most.** The widest gap concerned whether learners could accomplish a task's communicative purpose and convey meaning appropriately, which the authors tie to purposeful practice.
4. **Fluency improved second most.** Repeated AI-supported preparation may have lowered the language demands that interrupt speech, letting students carry ideas into peer interaction more readily.
5. **Interaction improved least, and the authors see a boundary.** Turn-taking, clarification, and negotiating meaning with another person cannot be rehearsed entirely with a chatbot, so peer communication stayed essential.

## The instructional cycle

At a pedagogical university in Shymkent, Kazakhstan, third- and fourth-year students in a two-foreign-language [[teacher-education|teacher education]] program took part. Eight intact classes were split by timetable: four Monday groups (n = 78) received the model and four Tuesday groups (n = 82) conventional instruction. Both conditions received eight weeks of instruction, 800 minutes in total. Allocation was not random, and condition coincided with teaching day.

The cycle moved from a Moodle task to AI-supported preparation for ideas and vocabulary, peer discussion or role-play, feedback and revision, and independent performance. ChatGPT (GPT-5) ran on students' phones with prompt templates meant to reduce support, though actual use was not checked. AI was barred from both assessments; the control group had no prescribed AI tasks.

## What the pre-post scores showed

Four dimensions were scored from 0 to 5. The model group rose from 12.72 (SD = 1.28) to 15.55 (SD = 1.29); the comparison group rose from 12.32 (SD = 1.50) to 13.60 (SD = 1.36). A mixed-design ANOVA found a Time × Group interaction, F(1, 158) = 84.90, p < .001, ηp² = .350.

All four dimensions differed significantly after Holm adjustment: communicative effectiveness, F(1, 158) = 43.86, ηp² = .217; fluency, F = 29.02, ηp² = .155; linguistic accuracy, F = 15.89, ηp² = .091; and interaction, F = 10.47, ηp² = .062 (all p ≤ .001). An ANCOVA prompted by a small baseline advantage in effectiveness left the group advantage intact, F(1, 157) = 80.82, p < .001, ηp² = .340, adjusted difference 0.58 points.

## Why AI prepared learners for people rather than replacing them

The model rests on communicative, [[sociocultural-learning|sociocultural]], and scaffolding principles, treating AI-generated language as preparative material rather than a final product. Students explored ideas and rehearsed formulations with AI, then negotiated meaning with peers and revised after feedback. This may explain the pattern: AI can lower preparation barriers for fluency and help learners pursue a communicative purpose, but interactional competence depends on unpredictable turns. The authors read the smaller interaction effect as a boundary of AI scaffolding, and argue that [[language-learning|language learning]] needs AI as a temporary aid inside human communication, not a replacement.

## What the design can and cannot support

Classes were allocated by timetable, so condition coincided with teaching day, and pre-existing differences in proficiency, motivation, or prior AI experience could not be ruled out; the small baseline advantage in effectiveness shows the groups were not fully equivalent. The same instructor taught and scored both conditions, so voice recognition and expectancy effects could not be excluded. No AI-use logs were analyzed, so reduced model-group use and control abstention are both unverified. The finding is an association between the combined model and greater no-AI improvement, not a causal AI effect, a component effect, or [[transfer-of-learning|transfer]] beyond the post-test.

## What this means for practice

- **Instructors.** Use AI before communication, not instead of it: let students brainstorm vocabulary and rehearse with AI, then negotiate meaning with peers in discussion or role-play without a generated script.
- **Curriculum designers.** Build the fade into the sequence: prescribe AI-supported preparation and feedback early, then withdraw the prompts so assessed tasks reveal unaided performance.
- **Assessment designers.** Sample no-AI communicative performance with an analytic rubric across fluency, accuracy, interaction, and effectiveness instead of judging AI-assisted work.
- **Researchers.** Treat the AI package as a bundle: use random or matched allocation, independent double-rating, AI-use logs, and delayed post-tests to separate AI's contribution from structure, teacher mediation, and practice.

## Limitations

- Eight intact classes at one university were assigned by timetable, four per condition, so selection bias, day-of-week effects, and context remain entangled with condition; no power analysis or ethics review was reported.
- The instructor taught and scored both conditions; recordings were anonymized, but voices could be recognized, no reliability was assessed, and one expert reviewed the rubric.
- The model bundled Moodle organization, AI preparation, teacher guidance, reflection, and peer practice, with no component isolated; AI use was not logged, and control students' AI use was uncontrolled.
- Measurement used a 20-point rubric immediately after the intervention, with ceiling concentration (46.2% of the model group and 20.7% of the comparison group hit the maximum accuracy score), and no delayed test.

## Citation

Kalibayeva, D., Karbozova, G., Makhanova, Z., Polatova, S., & Baibatshayeva, A. (2026). [*AI-integrated LMS pedagogical model for developing communicative skills among pre-service foreign language teachers: a quasi-experimental study*](https://doi.org/10.3389/feduc.2026.1984890). Frontiers in Education, 11, 1984890.
