---
title: "From Diagram Interpretation to Misconception Diagnosis: Evaluating Multimodal Generative AI Feedback in Solid Mechanics"
created: "2027-01-01T04:05:16-05:00"
updated: "2027-01-01T04:05:16-05:00"
published: "2027-01-01"
type: article
authors: ["Su, S.", "Wang, J."]
venue: "EdArXiv preprint"
doi: "10.35542/osf.io/8rhzf_v1"
source_url: "https://osf.io/preprints/edarxiv/8rhzf_v1/"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [benchmark, quantitative-research, ai-ed-evaluation]
discipline: [engineering education, stem education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
foundations: [misconceptions]
technology: [multimodal, generative-ai, llm]
assessment: [ai-feedback-quality, feedback, assessment-validity]
sources: ["raw/papers/su-diagram-interpretation-misconception-diagnosis-solid-mechanics-2027.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Su and Wang (2027) tested [[generative-ai|ChatGPT and Gemini]] as [[multimodal|multimodal]] [[llm|LLM]] [[feedback|feedback]] providers on a 540-response solid mechanics [[benchmark|benchmark]]. On screenshot problems the models were mostly strong, averaging 4.42 out of 5 for engineering correctness, but [[ai-feedback-quality|tutoring quality]] and correctness came apart: some tutor-mode responses were well organized and still wrong. Scores were lowest on combined loading, mechanics-based sizing, and highly diagram-dependent problems. On standardized simulated student attempts the models read the submitted work correctly almost always, yet identified the intended misconception in fewer than half of responses and stated the correct repair principle in about a third. The authors argue that multimodal feedback must be judged as a chain of distinct capabilities — representation, disciplinary validity, pedagogical fluency, and diagnostic competence — because a fluent answer can conceal an incorrect physical model.

## Key Findings

1. **Diagram problems were mostly solved, with clear weak spots.** Mean engineering correctness was 4.42 out of 5, but combined loading, mechanics-based sizing, and highly diagram-dependent problems scored lowest.
2. **Polished tutoring could hide an engineering error.** About one in eleven tutor-mode responses paired a strong tutoring rating with engineering correctness below 4 out of 5.
3. **Reading the diagram was the first weak link.** Responses that fully interpreted the screenshot averaged 4.74 out of 5 on engineering correctness, while those with partial interpretation averaged 2.56.
4. **Explicit text helped in a targeted comparison.** When difficult problems were restated as explicit text, scores rose by 0.68 points in solution mode and 0.87 in tutor mode, and run-to-run agreement improved.
5. **Diagnosis was the weakest capability.** On standardized simulated attempts the models interpreted the submitted work correctly in 95.4% of responses, but detected the intended misconception in 48.1% and stated a valid repair principle in 35.2%.
6. **Noticing an error did not yield a fix.** Even on multiple-error attempts, where detection was highest, only about a third of responses stated the correct mechanics principle for repair.
7. **Repeated runs were not always stable.** Strict three-run agreement held in about two-thirds of screenshot groups, so a single response overstates what the system reliably knows.

## How the benchmark was built

The benchmark covered 24 course-aligned solid mechanics problems from eight [[undergraduate-education|undergraduate]] [[engineering-education|engineering]] topics at three difficulty levels. All 24 were submitted as screenshots under solution and tutor prompts to both models, three trials each (288 responses); 12 problems were rewritten as controlled-text restatements (144 responses); and six combined-loading and sizing problems were paired with standardized simulated attempts containing a small slip, one major misconception, or multiple errors (108 responses). Responses were scored 0-5 for engineering correctness, 0-5 for tutoring quality, 0-2 for screenshot interpretation, and 0-4 for diagnostic feedback on a [[rubrics|rubric]]. Data were collected from May 28 to July 18, 2026 through institutional education workspaces, with each trial in a new conversation and confidence intervals from problem-cluster bootstrap resamples.

## What the scores showed

Performance varied sharply by topic: axial loading and column buckling averaged 5.00 out of 5, while combined loading averaged 3.11 and mechanics-based sizing 3.65. Of 144 tutor-mode responses, 124 (86.1%) earned tutoring quality of at least 4 out of 5, and 13 (9.0%) combined that rating with engineering correctness below 4 out of 5. On the matched subset, controlled text scored higher by 0.68 points in solution mode and 0.87 in tutor mode, and strict three-run agreement rose from 45.8% to 81.2%. Among 108 simulated attempts, full-credit rates were 95.4% for interpreting the submitted work but 48.1% for detecting the [[misconceptions|misconception]] and 35.2% for the correct principle. Mechanics logic or modeling was the most common primary error (37.6% of assigned errors), followed by problem interpretation (30.1%).

## Why the dimensions matter

The authors treat feedback as a sequence: read the diagram, build the physical model, apply the mechanics, diagnose the learner's gap, then respond. A failure at any early step can propagate into a response that is clear, organized, and wrong. Both models followed the requested diagnosis-before-solution order in every simulated attempt, yet often missed the misconception or named the wrong repair principle, so format compliance is not evidence of diagnostic competence. The framework separates representation accuracy, [[assessment-validity|disciplinary validity]], pedagogical fluency, and diagnostic competence, and the findings argue for independent verification of [[automated-assessment|automated assessment]] rather than autonomous reliance on it in diagram-dependent [[stem-education|STEM]].

## What this means for practice

- **Instructors.** Check the mechanics in AI feedback before students act on it; clear, well-scaffolded tutor text came with substantive engineering errors in a measurable share of responses.
- **Instructors.** Ask students to restate the diagram's geometry, loads, and coordinate directions in words before using AI feedback, since textual restatements scored higher and varied less.
- **Instructional designers.** Pilot AI feedback on diagram-heavy, combined-loading, and sizing problems first and compare it against a solution key, because those topics were weakest.
- **Assessment designers.** Do not treat diagnosis-before-solution formatting as evidence of diagnosis; most responses followed the sequence and still missed the misconception or the repair principle.
- **Researchers.** Score representation, disciplinary correctness, pedagogical quality, and diagnosis separately; an aggregate rating hides when strong presentation coexists with a wrong physical model.

## Limitations

- The benchmark was one finite set of 24 course-aligned solid mechanics problems; the 12-problem matched subset was purposively selected and controlled text changed both modality and explicitness.
- Simulated attempts were standardized rather than authentic student work, and covered only combined-loading and mechanics-based sizing problems.
- Each condition ran three times through provider-controlled interfaces between May and July 2026, so findings are specific to those model versions and to provider-side image preprocessing.
- The study evaluated one-turn responses with no student participants, so learner outcomes and multi-turn dialogue are outside its scope.
- The diagnostic estimates rest on 18 problem-by-tier cases from six underlying problems, and problem-cluster bootstrap intervals were wider than the main analysis.

## Citation
Su, S., & Wang, J. (2027). [*From Diagram Interpretation to Misconception Diagnosis: Evaluating Multimodal Generative AI Feedback in Solid Mechanics*](https://doi.org/10.35542/osf.io/8rhzf_v1). EdArXiv preprint.
