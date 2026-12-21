---
title: "Performance, interaction, and ethical evaluation in the use of generative artificial intelligence in engineering education"
created: "2026-12-21T03:45:38-05:00"
updated: "2026-12-21T03:45:38-05:00"
published: "2026-08-14"
type: article
authors: ["Ascensión López-Vargas", "Javier Rodríguez-Vidal", "Ángel García‐Beltrán", "Pablo Vigara", "Laura de León-Torres"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14112-y"
source_url: "https://doi.org/10.1007/s10639-026-14112-y"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, survey]
methods: [quantitative-research, qualitative-research]
discipline: [engineering education]
level: [higher ed, undergraduate]
audience: [instructors, researchers, administrators]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [generative-ai, prompt-engineering]
assessment: [academic-integrity]
ethics: [ethics, privacy]
institutions: [governance]
sources: ["raw/papers/lopez-vargas-performance-interaction-ethical-evaluation-use-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-literacy, cognitive-offloading, engineering-education, ethics, generative-ai, governance, human-in-the-loop-ai, privacy, prompt-engineering, qualitative-research, quantitative-research, remote-proctoring, self-regulated-learning, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** López-Vargas et al. (2026) examine how engineering students use [[generative-ai|generative AI]] while debugging code and how they judge its [[ethics|ethical]] acceptability in educational settings. The study combines a classroom [[quantitative-research|quantitative study]] with 340 first-year students who repaired faulty C code using ChatGPT under a ten-minute limit, and an exploratory [[qualitative-research|qualitative study]] in which a small group of fourth-year students deliberated ethics cases as a mock committee. Access to the tool did not guarantee reported success: completion was associated with [[prompt-engineering|prompt efficiency]] and verification practices, and more frequent prompting was negatively associated with success. Acceptance was higher when AI was framed as supportive or formative and lower for summative assessment, surveillance, or autonomous decision making. The authors read these patterns through [[self-regulated-learning|self-regulated learning]] and [[ai-literacy|AI literacy]], treating [[academic-integrity|academic integrity]], [[privacy|privacy]], and [[governance|governance]] as conditions of use. The evidence remains exploratory: the phases drew different cohorts, so the study cannot tie one student's prompting behavior to that student's ethical judgment.

## Key Findings

1. **Access did not guarantee success.** Half the cohort reported a working solution, and a comparable group with the same tool did not.
2. **Prompt efficiency mattered more than volume.** Reported success was associated with fewer, more targeted prompts and with verification of the output.
3. **Frequent prompting tracked difficulty.** Higher prompting frequency was negatively associated with success, which the authors read as a possible sign of weaker prior understanding under time pressure.
4. **Ethical judgments depended on context.** Students accepted AI for formative support and resisted it for summative assessment, surveillance, or autonomous grading.
5. **Automated grading and proctoring drew the strongest objection.** Groups and voters mostly called these uses unacceptable, citing human judgment, transparency, privacy, and bias.
6. **Students preferred structural repair to individual sanction.** In the online exam case they rejected punishing students and proposed redesigning assessment instead.

## How the evidence was assembled

The study ran at the Escuela Técnica Superior de Ingenieros Industriales of the Universidad Politécnica de Madrid. In the first phase, 340 first-year students in Fundamentos de Programación, none with prior formal programming experience, repaired a deliberately faulty C snippet on file handling and binary-to-decimal conversion. ChatGPT (GPT-3.5) was the only permitted external resource, and the limit was ten minutes. Students recorded whether the program compiled and ran without logical errors and how many prompts they submitted; because programs were not independently re-executed for every participant, success is student-reported. In the second phase, 16 fourth-year students in Introducción a la Inteligencia Artificial, including four Erasmus students, deliberated four ethics cases in a role-play committee, voted individually, and completed a Likert survey. The authors present the phases as complementary, and argue [[engineering-education|engineering education]] needs both kinds of evidence.

## Prompting frequency cut both ways

Phase 1 produced 170 reports of success with ChatGPT, 150 reports of failure with it, three successes without it, two failures without it, and 15 students who did not answer. Access alone is a poor explanation: the whole cohort held the same tool for the same ten minutes. Among the 301 students who reported prompt counts (167 successful, 134 unsuccessful), prompting frequency was moderately and negatively associated with success (point-biserial r = − 0.489; Spearman ρ = −0.554). A logistic model estimated an odds ratio of 0.691 (95% CI 0.627 to 0.762) per additional prompt, roughly a 31% drop in the odds of success. The authors resist a causal reading: students who needed many prompts may have struggled from the start. They treat the exchange as [[student-ai-interaction|student-AI interaction]] shaped by [[cognitive-offloading|cognitive offloading]] and verification, where what matters is whether students can judge and repair what the model returns.

## Judgments follow the role assigned to AI

Phase 2 asked 16 advanced students to decide four cases. For undisclosed AI-assisted thesis writing, the group called the practice conditionally acceptable and all 16 individual votes agreed, with discussion turning on transparency and authorship. For AI use during online examinations, the group refused to sanction individuals and recommended redesigning assessment; individual votes split 6 acceptable to 10 sanctionable. For a professor who automated grading and feedback, the group called the practice ethically unacceptable and 11 votes prohibited it. For [[remote-proctoring|AI-based proctoring]], the group objected and 12 votes prohibited it, citing privacy, bias, and surveillance. Discussion in these cases insisted on [[human-in-the-loop-ai|human judgment]]. The survey showed the same gradient: usefulness was rated highest for learning new concepts (M = 4.63) and lowest for student assessment (M = 2.69), and the leading concern was plagiarism or dependency (M = 4.13). All 16 supported institutional regulation, ten favoring flexible rules and six consistent ones.

## What this means for practice

- **Instructors.** Teach prompt formulation and output verification explicitly, and build checking time into programming tasks instead of offering unstructured access.
- **Curriculum designers.** Embed technical and ethical AI literacy across engineering programs rather than treating either as optional.
- **Assessment designers.** Separate formative support from inappropriate delegation, and redesign tasks that AI makes unverifiable instead of relying on sanctions.
- **Administrators.** Adopt transparent, context-specific rules that keep human oversight in grading, proctoring, and automated decisions.
- **Researchers.** Treat prompt counts as ambiguous indicators and pair interaction data with prior-competence measures and validated pre/post ethical measures.

## Limitations

- Phase 1 had no control group, relied on self-reported success, and used one debugging task without measuring prior programming competence.
- The phases drew different cohorts, so no individual-level link between operational behavior and ethical judgment can be estimated.
- Phase 2 had 16 participants, no theoretical saturation, and possible social desirability, group dynamics, and shared contextual bias.
- Estimates at higher prompt counts were imprecise because observations were sparse and confidence intervals wider.
- The role-play lacked a validated pre/post measure, so reports of increased need for regulation cannot establish change.

## Citation

López-Vargas, A., Rodríguez-Vidal, J., García‐Beltrán, Á., Vigara, P., & de León-Torres, L. (2026). [Performance, interaction, and ethical evaluation in the use of generative artificial intelligence in engineering education](https://doi.org/10.1007/s10639-026-14112-y). Education and Information Technologies, 31(16), 8637-8669.
