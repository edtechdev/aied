---
title: "“Learnoids”: One Million Synthetic Students: Using Machine Learning to Simulate the Impact of Student Personas and School Environments on Competencies"
created: "2026-12-22T11:09:00-05:00"
updated: "2026-12-22T11:09:00-05:00"
type: article
published: "2022-08-01"
authors: ["Charles Fadel", "Robbie Taylor", "Marc Levesque", "Cuiting Li"]
venue: "Center for Curriculum Redesign and Carnegie Mellon University METALS program"
source_url: "https://curriculumredesign.org/wp-content/uploads/Learnoids-One-Million-Synthetic-Students.pdf"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis, system development]
level: [k 12]
audience: [researchers, educational technology developers, learning analytics designers]
foundations: [ai-education]
technology: [simulating-students, student-modeling]
methods: [research-methods-aied, ai-ed-evaluation]
ethics: [privacy]
sources: ["raw/papers/fadel-learnoids-one-million-synthetic-students-2022.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [simulating-students, student-modeling, research-methods-aied, ai-ed-evaluation, privacy, k-12]
connected_resources: [learnoids]
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Fadel et al. (2022) report Learnoids, a simulation proof of concept that generated one million synthetic students to examine how Big Five personality profiles, school environments, parenting, and negative events might shape progress through the Center for Curriculum Redesign's competencies. The authors built baseline personas from surveys of five teachers and two interviews, expanded them into a broader set of student types, and generated cohorts with a fixed opportunity-point growth curve and modeled noise. A classifier trained on those labels recovered the modeled outcomes at around 70% accuracy, and a simulated teacher intervention found that concentrating its opportunity points on metacognition, growth mindset, and mindfulness produced a 44-point average under strong correlation assumptions, compared with 39 points for an even spread. Those are properties of the model, not findings about children: the weights were assigned by the authors, and the report itself warns readers not to mistake the simulation for reality. The report is an early pre-LLM effort to make [[student-modeling|student modeling]] and [[research-methods-aied|research methods in AI education]] explicit inside [[simulating-students|simulated students]], not evidence for [[ai-ed-evaluation|evaluating educational AI]] or for [[privacy|privacy]]-preserving [[k-12]] practice.

*This page summarizes a simulation report. Its results come from a hand-built model and synthetic data, not from observations of real students; the report itself warns readers not to mistake the simulation for reality.*

## Key Findings

1. **The starting profiles came from teachers, not student records.** A small group of teachers wrote 21 personas describing students around age 10, and the researchers mapped those personas onto Big Five traits.
2. **The simulator is a theory in spreadsheet form.** It turns assumptions about growth, schooling, parenting, bullying, and school switching into fixed opportunity-point formulas and then expands them into a synthetic population.
3. **Reported accuracy is accuracy against the model's own labels.** When the synthetic outcomes were made sufficiently different, classifiers could recover them about 70% of the time, which shows separability in the generated data rather than prediction of real students.
4. **Assumptions about how competencies correlate change the recommended intervention.** With strong correlations, a 36-point investment concentrated on metacognition, growth mindset, and mindfulness produced a 44-point average, against 39 points for an even distribution.
5. **Increasing the personality share made outcomes harder to separate.** When personality accounted for 50% or more of modeled progress, the distinction between specific scenarios weakened, although separating negative events from normal progress remained easier.
6. **The report presents a research agenda, not validated guidance.** Its central recommendation is that real student data and further study should refine the model before anyone treats synthetic trajectories as predictions.

## How the model was built

The report is a collaboration between the Center for Curriculum Redesign and Carnegie Mellon University's METALS program. Its starting point is CCR's competency framework of 12 competencies and 60 subcompetencies. The authors reviewed relationships among competencies and influences outside school, then represented growth on a 1-10 lifetime scale driven by opportunity points on a 100-point scale. A diminishing-returns curve places the midpoint at 50 points and a score of 7, so later progress requires more opportunity than early progress.

Teachers supplied the baseline. Five teachers completed surveys and two others were interviewed; each described students around age 10 with contrasting profiles and rated them on the competencies. The researchers subtracted two points to create a starting point for age 6, grouped the resulting personas under the Big Five, and assigned trait-linked weights to competencies. They then modeled school quality, parental involvement, bullying, school switching, and a 20% noise level. These are deliberately transparent design choices, but they are assumptions rather than estimates from longitudinal student data.

## What the simulations suggested

The first analysis asked how different synthetic groups had to be before a model could tell them apart. When all 12 competencies varied from standard progress by roughly 0.3 to 0.5 times the noise level, classification reached at least 70% accuracy. The authors also documented confusion between some scenarios, especially between students in a low-performing school and students in an average school who experienced a negative event, and suggested that human context could help resolve those cases.

The main run expanded 21 teacher personas into 120 student types and generated more than one million synthetic students. Simple classifiers recovered the generated outcomes reasonably well, and more complex models did somewhat better for a smaller set of 24 outcome categories. In one comparison, a multilayer perceptron reached about 65% accuracy for twelve outcomes when personality accounted for half of progress; negative-event detection was easier. The authors also simulated a teacher with 36 opportunity points to distribute and found that, under a strong correlation assumption, putting the points into a three-competency metacognitive dimension produced a larger average gain than spreading them evenly. These outputs describe the interaction of the authors' formulas. They do not demonstrate that real students respond that way.

## Why the report matters for synthetic student research

Learnoids is useful chiefly as an explicit map of the assumptions embedded in a [[learning-analytics|learning analytics]] simulation. It shows how a small set of teacher judgments can become a large synthetic population, and it makes the model's growth curve, trait weights, noise level, and intervention rules inspectable. That transparency is a strength for teaching about [[student-modeling|student modeling]] and for comparing rival theories before collecting data.

It is also a cautionary case. A synthetic cohort can look precise while inheriting every weakness in its starting personas and hand-set weights, and a classifier can appear accurate simply because it is learning patterns the simulator inserted. For [[research-methods-aied|research methods]], the report supports using simulations to stage a question, specify competing assumptions, and design a validation study, not to replace measurement with synthetic trajectories.

## What this means for practice

- **Researchers.** Treat Learnoids as a transparent prototype whose formulas should be varied and tested against real longitudinal data, not as a predictive benchmark for students.
- **Instructional designers.** Use a synthetic profile generator only to stress-test a prototype or make design assumptions visible, and check whether the profiles represent the learners in the actual course.
- **Educational technology developers.** Do not train or justify consequential student-support decisions on synthetic labels alone; keep the model's assumptions, noise, and generated labels outside the evidence chain until validation.
- **Administrators.** Ask for validation against real outcomes, privacy safeguards, and evidence that a synthetic model is not encoding stereotypes before using it to plan interventions or allocate resources.

## Limitations

- **The base is small and non-representative.** The starting ratings come from five teacher surveys and two interviews, not a sample of students or schools.
- **The weights are author assumptions.** Competency weights, trait links, school effects, noise level, and intervention rules were set by the authors, who describe some links as impressions rather than measured relationships.
- **The results are simulation outputs.** The report measures whether classifiers can recover the synthetic categories it generated, not whether synthetic students resemble learners, and it has no comparison with real student trajectories.
- **The claims are proposals, not findings.** The report has no peer review, no DOI, and no external validation sample. Its ideas about detecting negative events, inferring theories of mind, or building digital twins are future work, and the authors themselves say the results should not be mistaken for reality.

## Citation

Fadel, C., Taylor, R., Levesque, M., & Li, C. (2022). [*“Learnoids”: One Million Synthetic Students: Using Machine Learning to Simulate the Impact of Student Personas and School Environments on Competencies*](https://curriculumredesign.org/wp-content/uploads/Learnoids-One-Million-Synthetic-Students.pdf). Center for Curriculum Redesign and Carnegie Mellon University METALS program.
