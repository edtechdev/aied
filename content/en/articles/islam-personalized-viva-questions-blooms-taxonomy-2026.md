---
title: "Generating Personalized Viva Questions from Students’ Own Assignments with Artificial Intelligence and Bloom’s Revised Taxonomy: A Design-Science Study in Higher Education"
created: "2026-11-29T09:05:00-05:00"
updated: "2026-11-29T09:05:00-05:00"
type: article
authors: ["Islam, M. M.", "Datta, S.", "Chowdhury, S."]
published: "2026"
venue: "Education Sciences 16(12), 2007"
source_url: https://doi.org/10.3390/educsci16122007
doi: "10.3390/educsci16122007"
sources: ['raw/papers/islam-personalized-viva-questions-blooms-taxonomy-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [design and evaluation study]
page_kind: [design case]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers, educational technology developers]
discipline: [engineering education]
technology: [generative-ai, llm, human-in-the-loop-ai, conversational-ai]
pedagogy: [bloom-taxonomy, scaffolding]
assessment: [oral-assessment, automated-question-generation, authentic-assessment, assessment-validity, academic-integrity]
foundations: [human-ai-collaboration]
ethics: [privacy, ai-use-disclosure]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Islam, Datta, and Chowdhury built a framework, an algorithm, and a browser tool that turn one student's own assignment into ten [[oral-assessment|viva]] questions sequenced by [[bloom-taxonomy|Bloom's Revised Taxonomy]], with the lecturer reviewing every item before the interview. In a third-year materials-engineering course at an Australian [[higher-ed|university]] they analyzed 83 historical interview records, 15 of them from a pilot in which lecturer-reviewed tool questions were used in real interviews. On moderated marks the pilot students scored 18.6 marks lower than the other 68 records, but against the 16 other interviews of the same 2026 offering the difference was 3.5 marks in the pilot's favor and not statistically detectable. The authors call this a design demonstration rather than an effectiveness test: question quality has not been expert-rated, and no randomized comparison has been run.

The problem the paper addresses is a collapse in the evidential value of written work. Generative AI can produce an essay, a report, or a literature review from a brief instruction, and the detection-based response is both unreliable and biased — the paper cites a mean misclassification rate of 61% for essays by non-native English writers and a mean accuracy of 39.5% for identifying unmodified AI text. Oral examination survives this because a student has to construct and defend an explanation in real time. What it does not survive is scale: a personalized, cognitively sequenced question set for every submission is slow to write by hand, and the course in question interviews up to 46 students in an offering for a component worth 150 of 1000 marks.

Design-science research is the response, and the paper is unusually disciplined about what that method can and cannot claim. It reports three things separately: a working artifact, an empirical baseline drawn from three offerings of real interview data, and a preliminary pilot. All three are reported. The expert validation of question quality and the randomized within-offering comparison are specified down to the panel composition and the number of submissions, and neither has been executed.

## Key Findings

- **The software behaves as specified, and the specification is narrow.** All 32 scripted test cases matched their predefined expected results, but five of them document limitations: the parser accepts replies with fewer than ten questions, with unchecked labels, or with up to two placeholder items, and it does not verify factual accuracy or source grounding.
- **The pooled comparison is a baseline artifact.** The pilot's 18.6-mark deficit is measured against 68 records spanning three years whose band distributions differ wildly, and it collapses against the 16 other interviews of the pilot's own offering, where the difference runs 3.5 marks the other way.
- **Within its own offering, nothing separates the two question sources.** Four of the 15 pilot students fell in the lower two understanding bands, against four of the 16 other 2026 interviews, and the authors are careful to say that this is not evidence of equivalence either.
- **Bloom alignment held for 7 of the 10 demonstration questions.** Three items sat closer to, or spanned, an adjacent level, and two returned labels differed from the labels the prompt requested, which the parser does not check.
- **The historical baseline is itself unstable.** Across 83 records no student with a recorded mark fell in the lowest band, while the share in Strong Understanding ran from 100.0% in 2025 to 16.1% in 2026 and marks were awarded in steps of 10, then only as 120, 130 or 150, then in steps of 5.
- **Question quality has not been evaluated at all.** The protocol calls for 8–10 de-identified submissions rated by at least five experts on six criteria, and the only check reported so far was made by the authors on a single demonstration set.

## How the framework turns a submission into a viva

The Assignment-to-Viva Assessment Framework has five layers: document ingestion, semantic analysis, pedagogical reasoning, question generation, and human validation and delivery. The layer that matters pedagogically is the third, which maps the assignment's claims onto Bloom's levels and attaches a fixed Easy, Medium, or Hard label — a label for intended cognitive demand, not a calibrated difficulty estimate, since no item-level response data exist. The ten-item sequence opens with three lower-order items and allocates seven of the ten to Apply and above, ending with a single Create item on the grounds that answering it takes longer.

The algorithm behind it runs eleven steps, of which the sequencing rule is the substantive one: Remember to Question 1, Remember or Understand to Question 2, Understand to Question 3, Apply to Questions 4 and 5, Analyze to Questions 6 and 7, Evaluate to Questions 8 and 9, and Create or Defend to Question 10. Each item is generated with a short model answer, a reference to the section of the submission it came from, and a follow-up probe, so an examiner can check a live answer against the student's own text.

The architecture is described more modestly than its name suggests. The Multi-Stage Viva Generation Architecture has seven stages, but stages two through six are instructions inside a single prompt and stages one and seven are browser code; the authors call it multi-stage rather than multi-agent and name implementing genuinely separate model calls as future work. Provider independence is compatibility, not demonstrated performance: only the free web version of ChatGPT was used, the interface labels still say ChatGPT, and the platform sets no model version or sampling parameters, so the same prompt can return a different set later. Text extraction happens on the lecturer's device, but the prompt carries the first 12,000 characters of the assignment into an external service, which is where the privacy story actually turns.

## What the pilot measured, and what it did not

The baseline covers 96 student records from the 2024, 2025, and 2026 offerings, of which 83 carried an interview mark. Interview marks ranged from 75 to 150 and averaged 115.6. The excluded 13 had markedly lower course marks than those analyzed, which is why the absence of students in the lowest band describes the analyzed records and not the cohorts.

The correlation between interview and overall course mark is 0.37, and the paper spends more space debunking it than reporting it. Because the interview is a component of the course total, the association is part-whole: the arithmetic alone would produce a correlation of 0.22 if the two parts were unrelated. Against the non-interview components the correlation falls to 0.17, and it changes sign across offerings. The authors conclude that the four understanding bands are unvalidated descriptive categories and recommend that nobody treat the pooled figure as validity evidence.

The pilot itself was 15 students in the 2026 offering, chosen by the lecturer from earlier assessment marks so as to include both stronger and weaker performers, and interviewed with tool-generated questions the lecturer had reviewed. Their moderated marks ran from 75 to 120 and averaged 100.3, against 119.0 for the other baseline records. Two pilot students had raw marks in the lowest band before moderation; moderation narrowed the pilot range from 47–141 to 75–120 and moved both into higher bands. Moderation was done by the course coordinator, who also examined the pilot interviews and knew the question source.

The cohort-year analysis is what makes the paper worth reading. Against 2024 the pilot averaged 24.3 marks lower, and against 2025, 28.3 marks lower; against the other 2026 interviews it averaged 3.5 marks higher. The pooled difference is therefore a difference between offerings, not between question sources, and the paper says so before a reader can. The lecturer's notes on the six pilot students who scored below 60% describe a common pattern — stating a conclusion but failing to explain the calculation behind it at the Analyze and Evaluate levels — and the authors label those notes illustrative, uncoded, and read by no second coder.

## Why this is a demonstration, not an effectiveness finding

Four explanations are left standing for the pilot's distribution: the sequence surfaces gaps the old interview missed; ordinary cohort variation in a hand-picked group of 15; generated questions that were harder or less well matched than the previous ones; and examiner stringency, since the pilot and the 2026 comparison interviews were not marked by the same people. Nothing in the data separates them. The randomized within-offering comparison, with the same examiner and rubric in both arms, was chosen precisely because it removes cohort, offering, and examiner as explanations.

Question quality is a separate gap. The Bloom labels attached to each item are intended levels, and the only check against operational criteria was the authors' own on one demonstration set, which found seven of ten consistent. Whether a question actually demands the cognitive process it claims requires independent classification, which is what the planned expert panel is for. Nothing here measures whether the questions elicit better evidence of understanding, and nothing measures learning: the study reports interview marks for one cohort, not gains.

The functional test suite has a similar shape. Thirty-two cases confirm that the build does what its code says, including its documented limits, in a headless browser with the third-party extraction libraries replaced by stubs. Extraction quality on real scanned documents, equations, and tables was not tested systematically, and the platform stores records in unencrypted browser storage with no login of its own.

## What this means for practice

- **Instructors.** Read every generated question against the submission before the interview, and expect to fix some. Seven of ten held their intended level in the one check reported, and the parser will pass an incomplete or mislabeled set through.
- **Assessment designers.** Fix the rubric and the question sequence in advance, then have a sample of interviews double-marked by someone who does not know which questions were generated. The baseline shows what happens without that: band shares that swing with the marker.
- **Educational technology developers.** Enforce the ten-item count and check the labels in code. The current build's most consequential gaps are unenforced counts, no in-platform editing, and duplicate records on each accepted reply.
- **Institutions.** Treat the external service call as the privacy boundary. Parsing stays on the device, but the prompt carries assignment text out of it, so identifying content needs removing before upload, the account needs institutional approval, and students need telling in advance.
- **Researchers.** Do not report a pooled historical comparison as an effect. Compare within an offering, randomize, hold the examiner constant, and relate interview performance to the non-interview components rather than to the total that contains it.

## Limitations

- The pilot is 15 students chosen by the lecturer, not randomized, and its records are part of the baseline it is compared against, so the comparison groups are neither independent of the cohort nor free of selection effects.
- Question source is confounded with examiner: the pilot interviews were conducted and marked by the course lecturer, the comparison interviews by course staff, and moderation was non-blind and performed by someone who had examined the pilot.
- The pooled comparator combines offerings with incompatible marking practice, and the 13 excluded records came disproportionately from lower-performing students, so neither the baseline distribution nor the pooled difference describes the full cohorts.
- The four understanding bands are unvalidated, the Bloom labels are intended rather than demonstrated, and no item-difficulty data were collected.
- One course, one discipline, one institution, one reference build, and one model service, used through a free account whose model version the platform does not control.
- Only the first 12,000 characters of a submission reach the prompt, and image-based content, equations stored as images, and table layout are lost in extraction.

## Citation

Islam, M. M., Datta, S., & Chowdhury, S. (2026). [*Generating Personalized Viva Questions from Students’ Own Assignments with Artificial Intelligence and Bloom’s Revised Taxonomy: A Design-Science Study in Higher Education*](https://doi.org/10.3390/educsci16122007). *Education Sciences*, 16(12), 2007.
