---
title: "Artificial Intelligence in STEM Education: Assessment, Feedback, and Ethical Challenges—A Systematic Review"
created: "2026-12-24T08:23:21-05:00"
updated: "2026-12-24T08:23:21-05:00"
published: "2026"
type: article
authors: ["Bashir Muhammad Ahmad"]
venue: "AI Enhanced Learning"
doi: "10.70725/953757tjxzux"
source_url: "https://doi.org/10.70725/953757tjxzux"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
discipline: [stem education, science education]
level: [k 12, secondary, higher ed]
audience: [assessment designers, assessment professionals, instructors, researchers, administrators, policymakers]
foundations: [limitations-in-aied-research, teacher-ai-competency]
technology: [generative-ai, human-in-the-loop-ai]
assessment: [automated-assessment, feedback, assessment-validity, ai-feedback-quality, evaluative-judgment, academic-integrity]
ethics: [trust-calibration, explainable-ai, privacy]
institutions: [governance]
sources: ["raw/papers/ahmad-ai-stem-assessment-feedback-systematic-review-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ahmad (2026) reviewed 25 empirical studies of [[generative-ai|generative AI]] for [[automated-assessment|automated assessment]] and [[feedback|feedback]] in STEM education, appraising each with a risk-of-bias tool suited to its design. Themes cover efficiency and immediacy; accuracy, [[assessment-validity|validity]] and trust; feedback usefulness and learning; human judgment and hybrid use; and ethics and institutional trust. Educators welcomed faster, more detailed comments but doubted accuracy and wanted expert verification, so the author argues for [[human-in-the-loop-ai|human-in-the-loop]] arrangements in which teachers keep the final [[evaluative-judgment|judgment]]. No pooled effect is estimated, because studies vary too much in tool, population and outcome. The central claim is conditional value: [[ai-feedback-quality|AI feedback]] helps only where reliability is shown for the specific task and a fluent answer is not mistaken for scientific understanding.

## Key Findings
1. **Confidence is limited by risk of bias.** Most non-randomized studies were judged at serious overall risk, mainly from confounding, and both randomized trials drew concerns about outcome measurement.
2. **Educators valued speed and detail while doubting accuracy.** Perception studies report appreciation for rapid error explanations alongside requests for corroboration by subject experts.
3. **Accuracy fell on tasks STEM assessment cares about.** Physics evaluations dropped on extended-response items and fell further on questions containing graphical representations.
4. **Reported gains rest on varied measures and do not transfer.** One trial's very large effect applied to a self-reported self-directed learning scale, not to objective achievement.
5. **The evidence supports assistance, not replacement of professional judgment.** Teachers ranked rule-trace explanations highest, and some said they would have graded differently after reading AI recommendations.
6. **Ethical concerns are reported far more often than they are measured.** Privacy, bias and plagiarism were raised by educators, while subgroup audits and direct tests of harm are largely absent.

## What the 25 studies can support
The review follows PRISMA 2020. Searches covered the Web of Science Core Collection, IEEE Xplore and EBSCOhost (ERIC and Academic Search Complete) for English journal articles and conference papers from January 2020 to December 2025, plus backward and forward snowballing. Of 1,935 records screened, 142 full texts were checked and 25 studies entered the synthesis. A study had to sit in a STEM context and use AI for assessment, feedback or grading, so tutoring-only work was excluded.

Appraisal matched the instrument to the design, using ROBINS-I, RoB 2, AXIS, MMAT and the JBI checklist, with judgments kept at domain or criterion level. Heterogeneity of tools, populations and outcomes ruled out meta-analysis. These [[limitations-in-aied-research|limitations in AI education research]] qualify every theme below: most included studies sit at serious or unclear risk of bias, and publication bias could not be assessed formally.

## Speed, accuracy and the trust gap
Perception studies report educators valuing fast, detailed error explanations and lighter repetitive marking, while also doubting accuracy. Large language models produced misleading or thinly grounded comments, needed repeated attempts on some physics tasks, and made errors a teacher would catch but a learner might not, such as using cosine where sine was required.

Technical evaluations add detail. Across 15 models answering secondary physics questions, average accuracy was 73% on multiple-choice items, 62% on extended-response items and 51% on items containing graphical representations. The lesson is that [[trust-calibration|trust has to be earned task by task]], because correlation, agreement, factual correctness and rubric validity are not interchangeable. [[ai-feedback-quality|Feedback quality]] cannot be read off satisfaction or engagement either, since a fluent paragraph can still carry a scientific misconception while the task demands causal reasoning and evidence evaluation. The author treats that as a competence matter for [[teacher-ai-competency|teacher AI competency]]: educators need to know subject-specific failure modes such as prompt sensitivity and weak diagram reading.

## Human judgment, ethics and the unmeasured
Where AI scores were compared with teacher scores, agreement was often poor: low for insect-display activities and near zero for lesson plans. [[explainable-ai|Explainability]] mattered to teachers, who ranked fuzzy-rule traces highest among explanation formats, and several said they would have graded students differently after reading the AI's reasoning. Workload savings are real but narrower: assisted short-answer grading cut workload by 64–74% even when every output was reviewed. What the evidence supports is AI producing a preliminary pass while the teacher retains the judgment.

Ethical reporting is thinner than ethical concern. [[privacy|Privacy]] led the worries educators raised, followed by bias, plagiarism and discomfort about student work entering external systems, and the review warns against treating concern statements as evidence of harm. [[academic-integrity|Academic integrity]] appears mainly as misuse and plagiarism; provenance and misuse-detection features do not make a system safe. Fairness is the sharpest gap, since averaged performance can conceal differences by language group or prior achievement. Accountability needs named review procedures, error correction and appeal routes, which is [[governance|governance]] work rather than a software feature.

## What this means for practice
- **Assessment designers.** Validate scoring against the disciplinary task rather than a language benchmark, testing diagram-heavy items and evidence-based arguments first.
- **Instructors.** Use generated comments as a first draft for fast feedback, check them for scientific errors, and keep the final judgment on consequential work.
- **Institutional leaders.** Specify who reviews automated results, how errors are corrected and how students appeal, and tell students what happens to their work.
- **Researchers.** Report subgroup performance, test over-reliance with logs and transfer tasks instead of self-report, and measure retention after AI support is removed.

## Limitations
- The sole author screened every record and made the first risk-of-bias judgments; a second reviewer cross-checked only five of the 25 studies, with no agreement statistics.
- The protocol was not registered, the last search date per database is not given, and the ACM Digital Library could not be searched.
- Heterogeneity ruled out meta-analysis, and most included studies sat at serious or unclear risk of bias, with publication bias not formally assessed.
- Included studies rely on short-term and self-reported measures, leaving retention, transfer and dependence on AI support unmeasured.
- The trust-conditional adoption model and epistemic integrity lens are proposals from this review, not validated findings.

## Citation

Ahmad, B. M. (2026). [*Artificial Intelligence in STEM Education: Assessment, Feedback, and Ethical Challenges—A Systematic Review*](https://doi.org/10.70725/953757tjxzux). *AI Enhanced Learning, 2*(4), 655–697.
