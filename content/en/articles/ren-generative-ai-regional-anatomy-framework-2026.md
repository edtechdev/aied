---
title: "A framework for integrating generative AI into regional anatomy education: evaluation of learning outcomes and student experiences"
created: "2026-11-29T09:05:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
authors: ["Ren, B.", "Yu, G.", "Bai, J.", "Li, J.", "Cao, C.", "Li, J.", "Cha, S.", "Zheng, F.", "Wang, L.", "Guo, G.", "Zhang, J."]
published: "2026"
venue: "BMC Medical Education"
source_url: https://doi.org/10.1186/s12909-026-10927-y
doi: "10.1186/s12909-026-10927-y"
sources: ['raw/papers/ren-generative-ai-regional-anatomy-framework-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [design and evaluation study, survey]
page_kind: [framework, implementation]
level: [undergraduate, higher ed]
audience: [medical educators, curriculum designers, instructional designers, researchers]
discipline: [medical education]
technology: [generative-ai, llm, conversational-ai]
pedagogy: [scaffolding, case-based-learning, self-directed-learning, motivation]
assessment: [self-report-measures, summative-assessment]
foundations: [human-ai-collaboration, critical-thinking]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Ren and colleagues describe a four-stage framework for teaching regional anatomy with [[generative-ai|generative AI]] embedded at every stage — pre-class preparation, donor dissection, clinical case analysis, and simulation-based application — and report how it ran with a cohort of third-year medical students at Jinan [[higher-ed|University]] across a long course. Assessment scores after each regional unit averaged in the low-to-mid seventies, and on a questionnaire students rated clinical integration highest and autonomy lowest. Students reached for the tool mainly when they were stuck and during post-course review, and most preferred a model in which instructors stay central. The paper states that the design is a single-cohort implementation with no comparison group and no pre-course baseline, so the scores describe this cohort under this curriculum rather than the effect of adding generative AI.

Regional anatomy is where students learn to see in three dimensions and to connect a structure to a clinical consequence. Traditional instruction leans on atlases, prosections, and donor dissection. Dissection is the part students remember and the part institutions struggle to supply: donors are scarce, preservation quality varies, and a first encounter with a cadaver can produce anxiety that competes with the material for attention. The framework's wager is complementarity rather than replacement — [[generative-ai|generative AI]] is meant to extend perceptual understanding into cognitive integration, not to stand in for the specimen.

What makes the paper worth reading is the sequencing more than the outcome numbers. Each of four stages is assigned a question — what, why, how — and a defined GenAI function, with instructor oversight at every step and a worked example showing how output should be checked against the course materials and the specimen. What makes it limited is the evaluation: one cohort, one institution, no baseline, and a survey written for the study.

## Key Findings

- **124 students in one cohort, every questionnaire returned.** Third-year students from the 2022 Clinical Medicine cohort at Jinan University, all with a cumulative GPA above 3.0 at entry; all 124 questionnaires were collected on site for a 100% valid response rate.
- **Unit means ran from 70.37% to 75.37%.** Five regional units, each assessed with 20 items scored out of 100; medians were 75.00% or higher and pass rates ranged from 71.2% to 84.8%.
- **Regions differed more in spread than in average.** Upper limb scores had a mean of 73.70% and a range of 20–100, while the abdomen, pelvis, and perineum unit was bimodal, with clusters near 60% and 90%.
- **Perceptions were positive, autonomy lowest of the benefit dimensions.** On the five-point scale, clinical integration averaged 3.99, efficiency 3.94, motivation 3.81, autonomy 3.57, and perceived limitations 3.43.
- **Help-seeking was the dominant use.** 88.71% of students used GenAI when they were stuck, 66.94% during post-course review, and 16.13% for evaluation or self-assessment.
- **Students wanted the instructor kept central.** 75.81% preferred AI-assisted learning with instructors central, 2.42% preferred AI-dominant learning, and none supported fully AI-driven instruction.

## The four stages

The 90-hour course covers the lower limb, upper limb, neck, head, thorax, abdomen, back, pelvis, and perineum, and each region runs through the same sequence. Pre-class preparation carries the *what*: students watch recorded videos and work through digital materials on gross anatomy, spatial relationships, and dissection steps, and GenAI is suggested for structured outlines of anatomical layers, terminology summaries, and adaptive questioning with instant feedback. In-class dissection also carries the *what*, moving to hands-on work on donor specimens in groups after demonstrations, dissection videos, and virtual reality systems in the laboratory; GenAI is offered there as a real-time assistant for spatial relationships, functional relevance, and procedure summaries.

Clinical case analysis carries the *why*. Instructors debrief each dissection, then a specialist surgeon matched to the region — orthopedic surgeons for the limbs, neurosurgeons and otolaryngologists for the head and neck, a general surgeon for the abdomen, a urologist for the male pelvis and perineum, a gynecologist for the female pelvis, thoracic surgeons for the thorax — leads case-based discussion and a clinical lecture. GenAI is recommended for retrieving cases, correlating symptoms with structures, and explaining the anatomical basis of pathological change. Simulation-based application carries the *how*: students reason through clinical scenarios, develop differentials, and customize surgical plans under supervision, using GenAI to generate the scenarios.

Platform choice was left open, which the authors defend as closer to authentic practice. DeepSeek Chat was the most used at 90.32%, followed by the XuetangX AI companion at 50% and ChatGPT at 41.31%. Guidance was non-mandatory rather than prescriptive prompt templates, and a worked example for the medial femoral region showed suggested prompts per stage. The team did not systematically validate GenAI output. Students were told to treat it as a supportive resource and to check it against course materials, instructor explanations, and standard textbooks.

## How the implementation was evaluated

Each unit ended with a written test of 20 items in the two formats of the National Medical Licensing Examination, a single-best-answer format and a case-based format allowing more than one correct answer, scored out of 100. Items came from a licensing-exam question bank and only those the publisher classified as easier or of moderate difficulty were selected. Two teaching-team members assembled each paper and a third, who had not taken part in selection, reviewed it before use.

Perceptions came from a single-time-point questionnaire administered immediately after the course: 25 Likert items across five dimensions — motivation with 4 items, efficiency with 5, clinical integration with 5, autonomy with 5, and limitations with 6 — plus six multiple-choice items on usage preferences. It was non-anonymous, delivered in Chinese through a survey platform and WeChat, and rated 100% valid. Internal consistency ran from 0.784 to 0.878, all above 0.7, and no factor analysis was performed. Analysis was descriptive, plus Pearson correlations on dimension composite scores with the individual student as the unit.

The paper's scope-of-inference section is unusually direct about what this buys. There was no pre-course baseline and no comparison group taught the same course without GenAI, so the contribution of the course design, the teaching team, the assessments, and the students' own preparation cannot be separated from the contribution of the tool. Platform use was not a grouping variable: students chose their own tools, the item allowed multiple responses, and frequency, duration, and depth of use were never recorded, so no subgroup analysis by platform was possible.

## What the perceptions do and do not show

All ten correlations among the five dimensions were positive and significant. The four dimensions describing perceived benefit were strongly related, from 0.654 to 0.775, while the four associations involving limitations were weak, from 0.218 to 0.306; the weakest, with clinical integration, reached 0.218 at P = 0.015. The authors read that pattern as AI literacy — students who rated the tool more positively were also more willing to name its constraints — and they are careful about the other direction too: the correlation between clinical integration and efficiency describes how the dimensions relate within this cohort, not that GenAI enabled anyone to link structure to clinical context.

Autonomy is the dimension that carries the framework's weakest claim, and the usage pattern explains why. Students rated it lowest of the four benefit dimensions at 3.57 while using the tool most for help-seeking at 88.71%, which is a picture of resolving a blockage rather than of directing one's own learning. The authors say as much: GenAI may facilitate participation and conceptual understanding without promoting independent regulation of learning strategies, a pattern they note is familiar from technology-supported and online environments. Their interpretation of the high efficiency and clinical integration ratings as [[scaffolding|adaptive scaffolding]] is labeled an interpretation rather than a finding, since no measure of cognitive load was collected.

The perceived limitations are concrete and modestly rated at 3.43. Information overload and cognitive pressure from large volumes of AI-generated content were the most frequent complaint, with prolonged use linked to visual fatigue; concerns about inaccurate information were less pronounced, though some students reported errors and a lack of targeted feedback. The score spread tells a related story. Because the unit assessments differed in content and were never equated, the paper reports the differences as characteristics of this cohort rather than as evidence of difficulty: the upper limb showed the widest distribution, and the abdomen, pelvis, and perineum unit split into two clusters, which the authors read as polarization in depth of understanding rather than as a GenAI effect.

## What this means for practice

- **Curriculum designers.** The transferable artifact is the stage-to-function map, not the outcome numbers: one question per stage, one defined GenAI use per question, and a surgeon or instructor attached to each. Adopt the sequence and design your own evaluation.
- **Instructors.** Keep the check step explicit and scheduled. The teaching team did not validate AI output, so verification sat with students against course materials and the specimen, and a worked example modeled what that checking looks like.
- **Medical educators.** Expect autonomy to lag the other dimensions and design for it: require student-produced outlines before any AI use, and fade prompt support as units progress.
- **Assessment designers.** Do not read the between-unit differences as difficulty. The tests were not equated, so equate them or blueprint to a common pool before any comparison across regions.
- **Researchers.** Add the comparison condition or baseline the authors call for. Without one, an implementation report can describe what happened in a course but cannot attribute any of it to the tool.

## Limitations

- Single cohort, single institution, no comparison group, and no pre-course baseline, so no causal claim about GenAI is available from this design.
- The cohort was selected on prior academic performance, which the authors applied to reduce variation in preparation, so the results do not describe students with a wider range of attainment.
- Scores were not equated across units and the item bank was restricted to easier and moderate items, so cross-region differences are descriptive only.
- The questionnaire was study-specific, with internal consistency between 0.784 and 0.878 but no formal content or construct validity assessment and no factor analysis.
- GenAI output accuracy was not systematically validated, and platform use was recorded only as multiple-response preference, with no frequency, duration, or depth per student.
- The platforms were general-purpose systems rather than anatomy-specific tools, which the authors suggest may limit their precision and instructional alignment.

## Citation

Ren, B., Yu, G., Bai, J., Li, J., Cao, C., Li, J., Cha, S., Zheng, F., Wang, L., Guo, G., & Zhang, J. (2026). [*A framework for integrating generative AI into regional anatomy education: evaluation of learning outcomes and student experiences*](https://doi.org/10.1186/s12909-026-10927-y). *BMC Medical Education*.
