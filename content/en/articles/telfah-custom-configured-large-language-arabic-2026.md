---
title: "A custom-configured large language model for Arabic academic feedback: a case study within the SSDEC curriculum"
created: "2026-12-20T17:39:24-05:00"
updated: "2026-12-20T17:39:24-05:00"
published: "2026-07-09"
type: article
authors: ["Sadeq Telfah", "Samar A. Ahmed", "Deena Hassan Elsori"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1797327"
source_url: "https://doi.org/10.3389/feduc.2026.1797327"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [mixed-methods-research, qualitative-research]
discipline: [civic and political education]
level: [higher ed]
audience: [instructors, researchers, assessment designers, administrators]
foundations: [human-ai-collaboration]
technology: [llm, generative-ai, prompt-engineering]
assessment: [feedback, rubrics]
institutions: [governance]
sources: ["raw/papers/telfah-custom-configured-large-language-arabic-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, civic-and-political-education, evaluative-judgment, feedback, generative-ai, governance, higher-ed, human-ai-collaboration, llm, llm-training-and-fine-tuning, mixed-methods-research, prompt-engineering, rubrics]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Telfah, Ahmed and Elsori (2026) evaluate whether a custom-configured Arabic [[llm|large language model]] can generate rubric-aligned academic [[feedback]] in a United Arab Emirates general education course. The system ran on a general-purpose [[generative-ai|generative AI]] model, configured through [[prompt-engineering]] rather than fine-tuning and anchored in the assignment brief, course learning outcomes, [[rubrics|analytic rubric]] and institutional [[governance|governance]] documents. The authors compare AI and instructor judgments on six anonymized student essays spanning high, medium and low achievement, combining [[mixed-methods-research|descriptive concordance analysis with inductive thematic analysis]]. Alignment was strong in procedural domains such as citation formatting, structure and word count, and weaker in leadership analysis and cultural interpretation. The authors read this pattern as support for a [[human-ai-collaboration|hybrid model]] in which AI handles rule-governed evaluation while instructors retain interpretive judgment. No formal reliability statistic was computed, the comparison is retrospective and descriptive, and the authors frame the study as feasibility evidence for one bounded course rather than as evidence of generalizable system performance.

## Key Findings

1. A rubric-constrained Arabic model produced feedback that matched instructor judgment closely in procedural criteria.
2. Exact and close alignment accounted for the large majority of rubric-level comparisons in the sample.
3. Citation formatting, structural organization and word count compliance were the areas of strongest agreement.
4. Leadership analysis and cultural interpretation showed the widest divergence between AI and instructor feedback.
5. Instructors treated AI output as an assistive resource, refining and contextualizing it rather than adopting it uncritically.
6. The authors endorse a hybrid feedback workflow in which AI supports procedural evaluation while instructors retain interpretive judgment.

## Where alignment held and where it broke down

Concordance was rated on four levels from 0 (no alignment) to 3 (exact alignment), applied criterion by criterion to 36 comparisons. Exact alignment covered 18 comparisons (50%), close alignment 10 (28%), partial alignment 6 (17%) and no alignment 2 (5%). The distribution is the central evidence that a document-constrained model can track instructor scoring under favorable conditions.

The criterion means sharpen the pattern. Academic Writing and APA, Introduction and Technological Impact each averaged 3.0. Historical Analysis averaged 2.5, Leadership Analysis 1.8 and Cultural Interpretation 1.5. Score-level agreement tracked this ordering: Student 1 received 84% from the instructor and 82% from the AI system, Student 2 received 88% and 87%, and Student 2's citation criterion drew 3/5 from both raters.

The divergence was substantive. On Student 4's discussion of Sheikh Zayed's cultural legacy, the AI system flagged reliance on a single example, the Aflaj irrigation system, while the instructor added traditional dam construction and historical conservation practices. Both noticed the thinness of the evidence; only the instructor supplied the wider cultural inventory that the rubric implied but did not enumerate.

## Why procedural criteria travel better

The authors propose two readings of the gap. The first is a capability claim: current models handle explicit, verifiable criteria better than interpretation, ambiguity or culturally situated meaning, because procedural standards are observable while interpretive criteria call for [[evaluative-judgment|evaluative judgment]] and admit multiple defensible answers. The second is a design claim: both raters worked from the same assignment brief, learning outcomes and analytic rubric, so the assessment environment reduced ambiguity and may have manufactured part of the apparent agreement.

The design claim matters. The alignment was produced jointly by the model and by an unusually tight rubric architecture, so the institutional documents deserve credit alongside the model. [[prompt-engineering|Prompt constraints]] listed Arabic by default, academic tone, scoring format and citation checks, and one model version and template were held fixed across all submissions so that differences reflected student work.

## What the study adds, and what it cannot yet claim

Empirical work on Arabic academic feedback is thin, and evaluations of rubric-aligned Arabic feedback in [[higher-ed|higher education]] are thinner still. The case contributes a documented prompt shell, a concordance instrument adapted for rubric criteria, and a [[civic-and-political-education|civic education]] setting where cultural interpretation is part of the construct being scored. It also documents a delivery pattern many programs will recognize: a general-purpose model wrapped in institutional documents instead of a [[llm-training-and-fine-tuning|fine-tuned model]], which keeps deployment cheap but ties performance to rubric quality.

The study cannot claim reliability. Concordance was assigned by one primary researcher with a second researcher reviewing the framework and sampled cases, no formal agreement statistic such as Cohen's kappa or an intraclass correlation coefficient was computed. Because instructor and AI outputs were produced independently and compared after the fact, the paper also offers no evidence on grading efficiency, feedback quality or actual instructor-AI collaboration, and it examined no student revision, uptake or learning.

## What this means for practice

- **Instructors.** Use AI feedback as a first pass on formatting, citations, structure and word count, then rewrite the interpretive comments where cultural or disciplinary judgment is the point.
- **Assessment designers.** Treat rubric explicitness as the design lever: criteria that name observable features are where automated feedback agrees with human raters, and vague criteria are where it drifts.
- **Administrators.** Keep instructor review mandatory before feedback reaches students, and fund the oversight capacity that the hybrid model assumes.
- **Faculty developers.** Train staff to read AI comments critically and to extend them with local examples, since the characteristic failure is thin context.
- **Institutions.** Pair any pilot with written governance for permitted use, review and accountability, as the authors recommend.

## Limitations

- The sample is six anonymized essays from one course, one assignment and one rubric, so the study reports alignment patterns rather than generalizable performance.
- Concordance ratings rest on a single-coder design with secondary review, and no inter-rater reliability statistics were calculated.
- The system was a prompt-configured deployment on one platform and model version, so results may not transfer to other configurations or to less constrained uses.
- No student outcome, revision or interaction data were collected, leaving the pedagogical effect of the feedback unexamined.
- [[automated-essay-scoring|Automated scoring]] performance may depend on platform, version and rubric design in ways this bounded case cannot isolate.

## Citation

Telfah, S., Ahmed, S. A., & Elsori, D. H. (2026). [A custom-configured large language model for Arabic academic feedback: a case study within the SSDEC curriculum](https://doi.org/10.3389/feduc.2026.1797327). Frontiers in Education, 11, 1797327.
