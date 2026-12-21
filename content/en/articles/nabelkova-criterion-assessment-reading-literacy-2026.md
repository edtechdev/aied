---
title: "Criterion-based assessment of reading literacy with AI"
created: "2026-12-21T10:07:04-05:00"
updated: "2026-12-21T10:07:04-05:00"
published: "2026-05-14"
type: article
authors: ["Jitka Nábělková", "Kamil Kopecký", "Jitka Plischke", "René Szotkowski"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1812149"
source_url: "https://doi.org/10.3389/feduc.2026.1812149"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [mixed-methods-research, design-based-research]
discipline: [reading education]
level: [preschool, primary education]
audience: [instructors, assessment designers, researchers]
technology: [prompt-engineering, llm]
assessment: [rubrics, assessment-validity]
sources: ["raw/papers/nabelkova-criterion-assessment-reading-literacy-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [assessment-validity, design-based-research, educational-measurement, formative-assessment, llm, mixed-methods-research, prompt-engineering, reading-education, rubrics, self-assessment, teacher-ai-competency]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Nábělková et al. (2026) ask whether a structured set of prompts can enable an [[llm|AI chatbot]] to generate assessment criteria for pupils' reading literacy that experts judge content-aligned, comprehensible, and didactically usable. The study is a [[design-based-research|design-based]] [[mixed-methods-research|mixed-methods]] investigation in Czechia. The authors translated international literacy frameworks, principles of criterion-referenced assessment, and developmental psychology into a reusable prompt template, then generated leveled descriptor sets for reading-literacy milestones across four areas and had five subject experts rate every indicator independently on a rubric, with written comments. The paper reports agreement rates and a thematic analysis of those comments. Overall, 82% of criteria were rated suitable or completely suitable, with the strongest agreement for comprehension and interpretation and the weakest for assessment of content and form. The authors present [[prompt-engineering|prompt engineering]] as a way to draft [[rubrics|rubric]] content resembling expert proposals, while stressing that the evidence concerns expert agreement with criteria rather than [[assessment-validity|assessment validity]] for scoring student work.

## Key Findings
1. Most AI-generated reading criteria were rated by experts as suitable or completely suitable.
2. Agreement was highest for comprehension and interpretation and for relationship to reading.
3. Agreement was lowest for assessment of content and form, where outputs were often overly general.
4. Expert comments clustered around three recurring faults: excessive generality, confusion of developmental levels, and terminological ambiguity.
5. Revising prompts to specify text type, reading purpose, and age limits produced more consistent output in later design cycles.
6. The authors argue that the three-level format, observable indicators, and checklist make the template transferable beyond reading literacy.

## How the prompt was built from literacy frameworks

The authors compared six international reading assessments (PISA, PIRLS, EGRA, LaNA, STEP, and ASER). Because the frameworks differ in target population, constructs, text types, and evidence, each prompt had to name the developmental stage, the text type and reading purpose, and the literacy component being assessed. The resulting template had mandatory blocks: CONTEXT for area, milestone, and stage; TEXT TYPE AND PURPOSE drawn from the frameworks; TASK and FORMAT requiring three performance levels with two to four observable indicators each; PRINCIPLES banning vague quantifiers; and a CHECKLIST for developmental appropriateness, construct alignment, and terminological consistency. Prompts were run on 34 milestones across four areas: relationship to reading, comprehension and interpretation, assessment of content and form, and reading independence. The model was ChatGPT-5 (OpenAI), used through the web interface with default settings and no fine-tuning. Every generation was logged and stored as three levels with indicators.

## What the expert panel judged

Five experts rated each generated indicator on a four-point scale from completely unsuitable to completely suitable, with written comments. The panel held two university specialists in reading literacy, two [[primary-education|elementary school]] teachers with assessment roles, and one curriculum consultant; eight candidates were approached and five agreed (62.5%). A calibration session standardized interpretation of the scale before independent, anonymized rating. With the unit of analysis set at one criterion paired with one milestone, the panel gave 167 of 204 criteria an average rating of 3 or higher, or 81.9%. By area the rates were 85.2% for relationship to reading, 88.9% for comprehension and interpretation, 72.9% for assessment of content and form, and 79.2% for reading independence. The gap fits the authors' point that evaluating form and context resists short observable indicators (as in PISA 2018). Agreement was also estimated with Cohen's kappa, though the reported results do not give its value, and no separate pilot of agreement among raters preceded the main round. The design therefore speaks to content alignment judged by a small expert panel; [[educational-measurement|educational measurement]] properties such as criterion validity on pupil responses were outside its scope.

## Refinement, transfer, and the limits of the claim

Thematic analysis of comments identified three error types: excessive generality, confusion of developmental levels, and terminological ambiguity tied to missing context, each of which produced a prompt revision. To reduce generality, the template required an explicit target performance and a ban on vague quantifiers such as "often" and "always". To constrain developmental level, it required an exact age or grade and prohibited strategies from higher grades. To fix terminology, it required text type, reading purpose, length and modality, and a glossary. Consistency increased in later cycles, which the authors read as evidence that prompt design is a professional skill. They also claim the template transfers to written work, discussion, project tasks, and subject-specific outputs, with weaker prospects for purely affective phenomena. Yet criteria serve as [[formative-assessment|formative-assessment]] anchors for [[self-assessment|self-assessment]] only when teachers interpret and adapt them, so use depends on teacher judgment and GenAI-related [[teacher-ai-competency|teacher AI competency]]. Because no student scripts were scored, the study does not show that AI-generated and expert rubrics yield comparable scoring decisions. Its contribution is a replicable procedure for drafting criteria and testing alignment in [[reading-education|reading education]].

## What this means for practice

- **Instructors.** Use the model to draft criteria quickly, then revise them against the local curriculum and class age before sharing them.
- **Assessment designers.** State age or grade, text type, and reading purpose in every prompt, and reject descriptors that use vague quantifiers.
- **Curriculum designers.** Check generated descriptors against the milestone wording they operationalize before adopting them.
- **Faculty developers.** Train teachers to spot the recurring faults and to treat generated criteria as drafts needing professional judgment.
- **Researchers.** Test the criteria on common samples of student work and report multi-rater agreement alongside AI-expert agreement.

## Limitations

- The study involved no pupils and no student work, so criterion validity for scoring decisions remains untested.
- The panel had five members, and no pilot of inter-rater agreement preceded the main round.
- Results rest on one model (ChatGPT-5, default settings) and one language and curriculum context.
- The reported analysis omits the value of Cohen's kappa, limiting comparison with other studies.
- Transfer beyond reading literacy is argued from the template's design, not tested with new data.

## Citation

Nábělková, J., Kopecký, K., Plischke, J., & Szotkowski, R. (2026). [Criterion-based assessment of reading literacy with AI](https://doi.org/10.3389/feduc.2026.1812149). Frontiers in Education, 11, 1812149.
