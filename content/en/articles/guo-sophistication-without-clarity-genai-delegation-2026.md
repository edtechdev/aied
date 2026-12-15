---
title: "Sophistication without clarity: Student writing versus unedited GenAI delegation"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Guo, Z.", "Misiejuk, K.", "López-Pernas, S.", "Saqr, M.", "Chen, G.", "Oliveira, E."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: "https://doi.org/10.65106/apubs.2026.3389"
doi: "10.65106/apubs.2026.3389"
sources: ['raw/papers/guo-sophistication-without-clarity-genai-delegation-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [secondary analysis, longitudinal study]
page_kind: [evaluation]
level: [higher ed, graduate]
audience: [instructors, assessment designers, curriculum designers, learning analytics designers]
discipline: [writing education, engineering education]
technology: [generative-ai, llm, learning-analytics, educational-nlp]
pedagogy: [desirable-difficulties, deskilling]
assessment: [rubrics, assessment, ai-detection, academic-integrity]
foundations: [cognitive-offloading, ai-literacy, misconceptions]
ethics: [ai-use-disclosure]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Guo and colleagues measure what student academic writing was doing before [[generative-ai|generative AI]] arrived, then compare it with what an [[llm|LLM]] produces from the same assignment prompt. The baseline is 118,000 words written in 2021 by 18 software engineering master's students; the comparison pairs 59 authentic submissions with length-matched, zero-shot model responses. The students' own prose became simpler and easier to read over two semesters, gaining 14.9 Flesch points. On identical prompts the model text sat 22.9 points below the student text, buying rare vocabulary at the cost of clarity.

## Key Findings

- **Writing development runs toward plainer language.** The same students' texts got shorter-worded, less rare and easier to read over two semesters with no AI involved: the direction a course should travel.

- **Unedited model output moves the opposite way.** Zero-shot responses to the same prompts used longer, rarer words and scored far lower on readability, so the gap reverses student growth rather than extending it.

- **Sophistication is bought with a narrower vocabulary.** Model texts were denser but less diverse per document and gained no unique words, so the surface came from repeating complex terms.

- **Rubrics that reward "sophisticated vocabulary" reward delegation.** That criterion prizes what a zero-shot model supplies free and penalizes the clarity these students were developing.

- **The gap exceeds a year of development.** Model text fell below the cohort's starting point, further from their endpoint than their Semester 1 writing was.

- **These metrics are formative, not forensic.** The authors decline to offer them as an [[ai-detection|AI detector]] and propose them as feedback instead.

## How the study was run

Participants were 18 students in a Master of Software Engineering program at the University of Melbourne in 2021, recruited under the [[higher-ed|university]]'s ethics protocol (Ethics ID: 24272). They contributed 118,000 words across four individual assessments in a year-long software project unit, from personal objectives averaging 150 words to a professional communication report averaging 2,300. Two tasks fell in Semester 1 and two in Semester 2: reflective writing first, professional reporting second.

Study 1 kept the seven students who completed all four tasks, a strictly within-subject comparison (df=6), and used paired-samples t-tests on per-document values. Study 2 prompted three models (GPT-3.5-turbo-1106, GPT-4-turbo-2024-04-09 and ChatGPT-4o-latest) with the original prompts under a zero-shot persona instruction, holding output to within ±10% of the original word count. Student texts were never sent to a model, and word counts did not differ between paired texts (t(58) = −0.17, p = .87).

## What the students' own writing did

The clearest changes were in the proportional metrics, which task length does not affect. Average word length fell from 5.43 to 4.84 (p = .012), syllables per word from 1.82 to 1.61 (p = .006), and the proportion of rare words from 0.05 to 0.03 (p < .001). Typo proportion fell from 0.03 to 0.02 (p < .001), and Flesch Reading Ease rose from 45.05 to 59.94 (p = .015), taking the writing from the difficult band into plain English.

The change was selective: average sentence length held (20.56 to 22.47, p = .63), so students chose more accessible words inside a stable syntactic frame rather than shortening sentences. The authors do not split the shift between maturation and genre and treat it as a reference point: readability +14.9 Flesch points, average word length −0.59 characters.

## What unedited delegation produces

Model text diverged from the length-matched baseline on every surface indicator: longer words (4.88 to 5.57, p < .001), more syllables per word (1.62 to 1.86, p < .001), more rare words (0.03 to 0.04, p < .001), and denser content words (0.61 to 0.64, p < .001).

That complexity was not variety: per-document type-token ratio was significantly lower in the model texts (p < .001) while unique word counts did not differ (p = .31), so the surface came from repeating a narrow set of complex terms. Readability fell from 59.23 to 36.28 (p < .001), putting the model text in the difficult band while the student text for the same prompt sits in plain English; at 36.3 it is below even the cohort's Semester 1 starting point of 45.1.

They call this a stylistic illusion of competence, and explain it by grounding: with no access to the classroom discussions and team history the students' texts drew on, the models revert to generalized academic conventions. Delegation also outsources the drafting and revising that [[desirable-difficulties|productive difficulty]] in writing is meant to exercise.

## What this means for practice

- **Instructors.** Replace "sophisticated vocabulary" in rubrics with clarity for a specified audience, contextual grounding, and argument, since density is what unedited delegation supplies free.

- **Instructors.** Build tasks around material a zero-shot model cannot have, such as a classroom discussion or the team's own project history, which makes the task authentic and hard to delegate.

- **Assessment designers.** Use readability and lexical-variety metrics as formative feedback on a student's trajectory, not as evidence of tool use.

- **Curriculum designers.** Teach this in [[ai-literacy|AI literacy]] work, because students who think a model writes better prose than they do have the evidence backwards.

- **Learning analytics designers.** Track readability, word length and lexical variety across a sequence so students can see whether their writing is moving toward clarity.

## Limitations

- The corpus is 18 students in one software engineering program at one university in 2021, 16 of them male, so generalizability is limited.

- Study 2's 59 texts come from 18 students, so observations are not fully independent and standard errors may be understated.

- The model condition is a zero-shot persona prompt rather than a pure default output, and scaffolded or edited AI use is not tested.

- No correction for multiple comparisons was applied, so results near p = .05 need caution, and low-frequency features were not interpreted. The analysis also did not measure coherence, argument quality or rhetorical style.

- The profile belongs to three specific models and will shift with each release.

## Citation

Guo, Z., Misiejuk, K., López-Pernas, S., Saqr, M., Chen, G., & Oliveira, E. (2026). [*Sophistication without clarity: Student writing versus unedited GenAI delegation*](https://doi.org/10.65106/apubs.2026.3389). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 191–201).
