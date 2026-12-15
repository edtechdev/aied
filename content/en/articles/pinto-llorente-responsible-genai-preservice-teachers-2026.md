---
title: "Competency‑based and emotional predictors of pre‑service teachers’ orientation towards the responsible use of Generative AI"
created: "2026-11-29T08:24:53-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
authors: ["Pinto-Llorente, A. M.", "Martín-Sánchez, Ó. J.", "Del Moral-Marcos, M. T."]
published: "2026"
venue: "International Journal of Educational Technology in Higher Education, 23, Article 66"
source_url: https://doi.org/10.1186/s41239-026-00643-4
doi: "10.1186/s41239-026-00643-4"
sources: ['raw/papers/pinto-llorente-responsible-genai-preservice-teachers-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [survey]
page_kind: [evaluation]
level: [higher ed, undergraduate, graduate]
audience: [faculty developers, instructors, researchers, administrators]
discipline: [teacher education]
technology: [generative-ai]
pedagogy: [anxiety-and-stress, creativity, motivation]
methods: [quantitative-research, network-analysis]
foundations: [teacher-ai-competency]
connected_concepts: [teacher-education, teacher-ai-competency, anxiety-and-stress, creativity, ai-literacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Pinto-Llorente, Martín-Sánchez, and Del Moral-Marcos surveyed 298 pre-service teachers at two Spanish [[higher-ed|universities]] on a validated 25-item instrument covering attitudes, digital flow, creativity, [[anxiety-and-stress|anxiety]] and responsible use of [[generative-ai|GenAI]]. [[creativity|Creativity]] and digital flow were the strongest predictors of a responsible-use orientation, while how often students used GenAI made no unique positive contribution, and anxiety about future use was unrelated to responsible use at all. Anxiety was higher among women and younger students and, counterintuitively, correlated positively with favorable attitudes and with flow, which the authors interpret as pressure that accompanies engagement rather than its opposite. For [[teacher-education|initial teacher education]] the finding argues against exposure-based preparation.

Responsible use is usually treated as the outcome of knowing enough about AI, and teacher preparation programs often assume that more practice with the tools produces it. This study tests that assumption against a competence-and-emotion model in one national context where GenAI use among pre-service teachers is already near-universal.

## Key Findings

- **Creativity and flow carried the model, not usage.** The final regression explained 48.2% of the variance in responsible use, with creativity the strongest predictor, followed by digital flow, both ahead of age.
- **Frequent use did not produce responsible use.** Responsible-use scores did not differ by frequency of use, and the frequency coefficient in the regression was small and negative.
- **Anxiety is not the inverse of readiness.** Anxiety correlated positively with attitudes toward AI for employability and with digital flow, and was essentially unrelated to responsible use.
- **Anxiety was highest in the group about to teach the youngest children.** Early Childhood Teacher Education students scored highest, well above Primary Teacher Education students and further above [[graduate-education|postgraduate]] students.
- **Women and younger students reported more anxiety.** Women averaged 4.18 against 3.51 for men, and age correlated negatively with anxiety and positively with responsible use.
- **[[self-report-measures|Self-reported]] levels ran high but flat.** Responsible use averaged 5.71 and creativity 5.39 on a seven-point scale, with anxiety intermediate at 4.04; 52.7% reported using GenAI quite a lot and a further 20.5% a great deal.

## What was measured

The sample comprised 298 students at the University of Salamanca and the Pontifical University of Salamanca, recruited by convenience sampling, mostly women (78.9%) and mostly in the Primary Teacher Education degree (66.4%). ChatGPT was the dominant tool (69.5%) followed by Gemini (25.2%), and only 1% reported never using GenAI, so this is a population already using the technology rather than one being introduced to it.

The instrument was the 25-item questionnaire validated by Gómez-García and colleagues in 2025, with five dimensions on a seven-point scale: attitudes towards AI for employability, digital flow in responsible and safe use, creativity to use AI responsibly, anxiety about using AI in future work, and responsible use for employability. The authors are explicit about two interpretation limits: the responsible-use dimension captures a declared orientation rather than observed behavior, and digital flow is largely [[motivation|motivational]]. Analysis combined robust group comparisons, hierarchical regression, and a Spearman correlation network with hierarchical clustering.

## Engagement without responsibility

The clearest result is the null one. Frequency of use produced the largest group differences in the study for attitudes (Welch's F = 23.40, η²p = 0.12), digital flow (F = 21.79, η²p = 0.14) and creativity (F = 10.71, η²p = 0.08), with extreme-group differences of d = 0.74 to 1.11, but it produced no difference in responsible use and none in anxiety. More use makes students more comfortable and more positive about the tools without making them more responsible in their declared practice.

What did predict responsible use was the creative and motivational block. In the correlation network, responsible use tracked creativity (ρ = 0.55) and digital flow (ρ = 0.53), and the four non-anxiety dimensions formed a fully connected cluster at a |ρ| ≥ 0.30 threshold, with attitudes and flow the strongest edge (ρ = 0.69). Creative experience with the tool, not hours with it, is where the variance sits. That is consistent with [[creativity|creativity]] being the competence that forces judgment about what the output should be rather than what it is.

## Anxiety that travels with engagement

The emotional results resist the standard framing. Anxiety did not sit opposite responsible use; it sat beside attitudes and flow. In the regression on anxiety, more favorable employability attitudes (β = 0.21) and higher digital flow (β = 0.31) predicted more anxiety, while creativity and age predicted less. The authors read the creativity and frequency coefficients as suppression effects, since creativity's bivariate correlation with anxiety was null and frequency did not predict anxiety before the other dimensions entered. Anxiety also sat at the periphery of the network, connected to nothing at the |ρ| ≥ 0.30 threshold and joined last in the dendrogram, which they argue is a peripheral position rather than a separate construct.

Their practical reading is that employability messaging without capability building raises pressure without giving students the resources to meet it. The program-level difference sharpens the point: students preparing to teach three-to-six-year-olds, who will face the least institutional guidance on AI use in the classroom, reported the most anxiety, and women and younger students more than their peers. That is the group a [[teacher-ai-competency|teacher AI competency]] curriculum should reach first.

## What this means for practice

- **Faculty developers.** Design practical creative tasks with GenAI, with quality criteria and [[reflection|pedagogical reflection]] attached, rather than adding more tool practice hours; usage frequency did not move responsible use.
- **Instructors.** Make responsible use an explicit taught objective. The authors argue it does not emerge from familiarity, and in this sample the most frequent users were no more responsible than the least.
- **Administrators.** Pair any employability message about AI with capability building, since favorable attitudes and anxiety rose together in this sample.
- **Researchers.** Measure behavior, not only declared orientation, before treating responsible-use scores as evidence a program worked.

## Limitations

- The cross-sectional design cannot support causal claims about creativity, flow or anxiety.
- Every variable came from one self-report instrument administered once, so common-method variance cannot be ruled out; the authors note a single-factor model fitted much worse and anxiety was unrelated to creativity and responsible use, but call that a limited diagnostic.
- Responsible use is a declared orientation, and self-reports of it may be shaped by social desirability.
- Convenience sampling in two universities in the same city limits generalizability, and 78.9% of the sample was women.
- Some degree-program subgroups were small, and the measurement model's RMSEA sat at the upper limit of recommended values.

## Citation

Pinto-Llorente, A. M., Martín-Sánchez, Ó. J., & Del Moral-Marcos, M. T. (2026). [*Competency‑based and emotional predictors of pre‑service teachers’ orientation towards the responsible use of Generative AI*](https://doi.org/10.1186/s41239-026-00643-4). *International Journal of Educational Technology in Higher Education, 23*, Article 66.
