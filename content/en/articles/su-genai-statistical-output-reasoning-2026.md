---
title: "Interpreting GenAI-Generated Statistical Output: University Students’ Statistical Reasoning Practices in Written Reflections"
created: "2026-12-20T04:38:46-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-12-02"
type: article
authors: ["Su, P.", "Lin, Y.", "Lin, Q."]
venue: "Education Sciences"
doi: "10.3390/educsci16122064"
source_url: "https://doi.org/10.3390/educsci16122064"
evidence_context: educational
page_kind: [evaluation]
research_method: [case study]
methods: [qualitative-research, network-analysis]
discipline: [statistics and data science education, math education]
level: [higher ed]
audience: [instructors, researchers, curriculum designers]
pedagogy: [reflection]
technology: [generative-ai]
sources: ["raw/papers/su-genai-statistical-output-reasoning-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [critical-thinking, generative-ai, math-education, network-analysis, qualitative-research, reflection, statistics-and-data-science-education, undergraduate-education, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Su et al. (2026) report a [[qualitative-research|qualitative case study]] of how [[math-education|mathematics education]] [[undergraduate-education|undergraduates]] in an elective [[statistics-and-data-science-education|statistics]] course reasoned about GenAI-generated statistical output. Across five individual [[writing-education|writing]] assignments, the authors coded [[reflection|written reflections]] into meaning units and five practices: describing results, explaining variation, formal inference, methodological evaluation, and evidence-to-claim reasoning. Nearly all students described results, explained variation, and drew formal inferences; most evaluated methodological appropriateness, yet evaluation appeared in only about a third of reflections. [[network-analysis|Epistemic network analysis]] showed the largest local connections among description, explanation, and inference, with methodological evaluation more weakly connected. Presence of a reasoning practice did not guarantee claim accuracy, and evidence-to-claim reasoning was concentrated in one constrained assignment and showed weak coding reliability. With one intact class and no comparison condition, the study characterizes expressed reasoning rather than estimating an effect of [[generative-ai|GenAI]].

## Key Findings
1. **All five reasoning practices appeared, but their reach differed from their frequency.** Descriptions of results and explanations of variation were expressed by every student; methodological evaluation was expressed by most, yet appeared in only 33.7% of reflections.
2. **Student-level prevalence and textual frequency answer different questions.** A practice can be represented across nearly the whole class yet rarely articulated in submitted work.
3. **The strongest local connections tied description, explanation, and inference together.** Network analysis found these three practices co-occurring within short stretches of text, while methodological evaluation was more weakly connected.
4. **Expressing a reasoning practice did not ensure an accurate claim.** Among assessable claims, 63.9% were classified as correct or acceptable, while the rest were partly correct, incorrect, or extended beyond the task evidence.
5. **Evidence-to-claim reasoning was task-bound and weakly reliable.** Every evidence-coded unit came from one assignment that required the generated data to show a significant difference, and the category had weak pre-consensus reliability.
6. **The leading pattern survived removing two inconsistently specified assignments, but its exact ordering did not.** Description–inference became the highest-weight edge when those tasks were excluded.

## Three measures of one corpus

The study drew on 101 reflections produced by 21 students in a third-year mathematics education program across five assignments. Reflections were segmented into 494 meaning units; 223 (45.1%) contained none of the five reasoning codes and were retained. At the student level, description and explanation were each expressed by all 21 students, inference by 20, methodological evaluation by 18, and evidence-to-claim reasoning by 12. At the reflection level, methodological evaluation appeared in 34 of 101 reflections and evidence-to-claim reasoning in 12. At the meaning-unit level: description 162, explanation and inference 116 each, methodological evaluation 44, evidence-to-claim 19. The contrast is sharpest for methodological evaluation: 85.7% of students expressed it somewhere, but it appeared in 33.7% of reflections and 8.9% of meaning units. For [[statistics-and-data-science-education|statistics education]], prevalence says how widely a practice was represented, frequency says how often it was made explicit, and neither establishes ability.

## What the network connected

[[network-analysis|Epistemic network analysis]] treated each student as the unit and each reflection as a conversation, with a moving window covering the current meaning unit and the previous three. The sample was the 18 students with reflections for all five assignments, yielding 90 reflections and 443 ordered meaning units. The three largest mean normalized connection weights linked description with explanation (0.6417), description with inference (0.4708), and explanation with inference (0.3423); those edges were nonzero for 18, 17, and 16 of the 18 students. Connections involving methodological evaluation were smaller: explanation–method 0.1950, description–method 0.1687, and inference–method 0.1057. The authors stress that these weights are descriptive local co-occurrences, not correlations or effect sizes, and depend partly on code frequencies; methodological evaluation occurred 35 times against 149 for description. The leading three edges remained when two assignments were excluded, though description–inference rose above description–explanation.

## What the tasks invited

The five assignments followed a sequence the authors call STAIR: statistical concepts, theoretical understanding, AI-assisted simulation, inquiry, and reflection. Students used a [[generative-ai|generative AI]] system outside class and wrote a reflection on the output. Documented system names were ChatGPT in 75 submissions; 12 were not reliably identifiable. Assignment 4 required the generated data to show a significant difference with the discussion method higher, so extending that result to a real-world teaching-method effect exceeded the evidence. All nine meaning units whose claims were unsupported and all 19 evidence-coded units occurred there. Two assignments had inconsistent specifications; excluding them left 61 reflections and 270 meaning units, and methodological evaluation fell to 12 students, 14 reflections, and 16 meaning units.

## What this means for practice

- **Instructors.** Do not treat a correct description or a correctly applied inferential rule as evidence of [[critical-thinking|critical thinking]] about the method or the evidence. Ask separately for assumptions, conditions for interpreting the output, and what the result does not support.
- **Instructional designers.** Build prompts that require all five moves; when GenAI generates the calculation, the task's value is in the reflection.
- **Faculty developers.** Show the contrast between student-level prevalence and written frequency; a class can look strong where several students never mention method.
- **Researchers.** Separate prevalence, frequency, and local co-occurrence, report inter-coder reliability for every category, and treat network weights as descriptive.
- **Administrators.** When a course adopts GenAI-generated analyses, ask what students are required to evaluate, not just what they produce.

## Limitations

- One intact class of 21 third-year mathematics education undergraduates in an elective Statistics course; the findings are specific to this course and task context.
- The data are written reflections, not prompt histories or interaction logs; they show reasoning students chose to express and cannot describe how reasoning unfolded during the interaction.
- There was no comparison condition or pre-intervention measure, so the study does not estimate an effect of GenAI on statistical reasoning.
- The five assignments differed in content and prompts and were not equivalent repeated measures; two had inconsistent specifications, and excluding them changed prevalence and edge ordering.
- Evidence-to-claim reasoning appeared only in Assignment 4 and had weak pre-consensus reliability (κ = 0.276; positive agreement = 0.308); those findings remain exploratory.
- Network analysis is descriptive and depends on segmentation, moving-window, and normalization choices; the weights do not establish causal influence, cognitive dependency, or a developmental sequence.

## Citation

Su, P., Lin, Y., & Lin, Q. (2026). [Interpreting GenAI-Generated Statistical Output: University Students’ Statistical Reasoning Practices in Written Reflections](https://doi.org/10.3390/educsci16122064). *Education Sciences, 16*(12), 2064.
