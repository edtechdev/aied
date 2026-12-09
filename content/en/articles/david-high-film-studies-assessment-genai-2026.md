---
title: "Revising a film studies assessment to address and integrate GenAI"
created: "2026-11-30T08:13:29-05:00"
updated: "2026-11-30T08:13:29-05:00"
type: article
authors: ["High, M. D."]
published: "2026"
venue: "Developing Academic Practice, April 2026"
source_url: https://doi.org/10.3828/dap.2026.13
doi: "10.3828/dap.2026.13"
sources: ['raw/papers/david-high-film-studies-assessment-genai-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [case study]
page_kind: [design case]
level: [undergraduate, higher ed]
audience: [instructors, assessment designers, curriculum designers, faculty developers]
discipline: [arts education]
technology: [generative-ai, prompt-engineering]
assessment: [authentic-assessment, rubrics, assessment-validity]
methods: [qualitative-research]
foundations: [academic-integrity, curriculum-design]
pedagogy: [creativity, reflection, bloom-taxonomy]
ethics: [ai-use-disclosure]
connected_concepts: [academic-integrity, authentic-assessment, bloom-taxonomy, creativity, generative-ai, prompt-engineering, reflection, rubrics]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Michael David High replaced the research essay in a Year 3/Level 2 Hollywood Cinema module with a creative/reflective task: students invent a fake genre film (title, synopsis, poster) and write a [[reflection|reflection]] on how it enacts a genre theory and builds on two Hollywood genre films released in the last fifteen years. The design bets that what a language model does badly — specifying how an invented film satisfies a theory, and borrowing elements from two named recent films — carries enough of the mark to make substitution unprofitable, and the reflection on those films is worth 15%. Students were taught to prompt image models for the poster, so the revision both deters [[academic-integrity|substitution]] and teaches a skill the program does not otherwise provide. This is a design account, not an evaluation: student response is the instructor's observation.

Film genre theory is scholarship developed last century and argued over ever since, which makes it close to the worst possible content for an essay-based assessment in the [[generative-ai|GenAI]] era: the material is well represented in training data, and the analysis it asks for is what a model approximates most convincingly. High's response was not to police the essay but to change what students produce, and to teach them to use the technology that prompted the change.

*(Design case study: no primary outcome data. Student responses quoted below are the instructor's observations and module-evaluation comments, not measured effects.)*

## Key Findings

- **The assessment type changed; the topic did not.** High names two responses to GenAI risk — revise the topics or change the assessment type — and chose the second because most film genre theories were developed last century and debated extensively ever since.
- **Half the mark sits on the creative components.** The fake genre film is marked on title (10%), synopsis (25%) and poster (15%); the reflection on genre theory (25%), the reflection on the two recent Hollywood genre films (15%) and research (10%) make up the rest.
- **Novelty became a criterion because model output converges.** Drawing on Doshi and Hauser (2024), who found AI-assisted short stories resembled one another more than independently written ones, High uses novelty of title, synopsis and poster to separate above-average from average work.
- **Image models were brought inside the assessment rather than banned.** The program does not train students in graphic design, so text-to-image GenAI was allowed and encouraged for the poster; in High's judgment most students could not have produced high-scoring posters without it.
- **The deterrence claim is a projection, not a result.** No AI-written submission was scored against either rubric and no cohort comparison is reported; the argument rests on a criterion-by-criterion prediction.

## Why the essay could not simply be re-topicized

The module's five learning outcomes cover the Hollywood industry's organization (A), films' production, distribution and reception context (B), major genres examined through representative films (C), genre theory applied to their politics and values (D), and critical arguments about production, directors or stars (E). A case study tested A, B and E; the essay tested C and D by asking students to summarize a theory, discuss a genre through it, and analyze one film against it. The analytic [[rubrics|rubric]] weighted summary at 20%, discussion at 25%, analysis at 25%, research at 15% and clarity at 15%, with critical evaluation separating the top band from the one below.

That weighting is what makes the essay fragile. High argues that LLMs depend on their training data and do not understand context, so their performance tracks how prevalent the specific analysis is in that data. On his reading, GenAI output for this essay would earn high marks for the summary of the theory, high to average for the discussion of the genre, and average to low for the analysis of a film's fit — netting a student average to above-average marks for a paper they did not write. Hallucinated sources would be caught only if the instructor knew the genre, the film and the cited literature well and had time to check, which turns detection into a matter of marking capacity.

The pedagogical argument runs alongside the integrity one: the essay tested understanding, analysis and evaluation on the revised [[bloom-taxonomy|Bloom's taxonomy]], and the replacement adds creation, the level a model cannot reach by recombination alone.

## What the creative task changed

The new task has four connected parts: a title, a synopsis with a three-act structure, a poster, and a reflection on how the invented film demonstrates a genre theory and builds on two Hollywood genre films from the last fifteen years. Pairing a made artifact with a written account of its reasoning is the familiar shape of [[authentic-assessment|authentic assessment]]. Double assessment is avoided by design: the fake film is not marked for theoretical fit or its relation to the recent films, because those relations are marked in the reflection. But a reflection can only detail relations the film has, so the research and theoretical fit are load-bearing even though they are scored once.

The sequencing of difficulty is the mechanism. High observes that a model can readily produce synopses for non-existent genre films, but performs less well when the synopsis must follow genre theories and worse again when it must use the genre elements of two specific recent films; model synopses also tend to be similar within a genre. Each constraint removes more of the space in which fluent, generic output scores well, and because [[creativity|creativity]] is marked as novelty of fit rather than surprise, the remaining space sits away from the modal answer.

## Teaching the skills the task assumed

Neither synopsis writing nor poster design was previously taught, so the revision came with instruction attached. The lecture after the assessment was introduced opened with a mini lesson defining a synopsis, distinguishing it from a plot summary and a log line, and mapping the three-act structure. Students read one of three example Hollywood synopses before the seminar, drafted a synopsis of that week's screened film, and shared drafts and the problems they hit.

The next week covered image models: open-source and subscription options, local and cloud tradeoffs, the anatomy of a [[prompt-engineering|prompt]] in terms of subject, medium, style and lighting, and the technology's failure modes, including bias traced to training data (Yang, 2025) and quality problems with hands, feet and faces (Edwards, 2024). Students watched an iterative prompting sequence, built a prompt as a class, saw iconic classical and post-classical posters and an instructor-made model of the assessment, then reviewed the rubric's criteria against it.

## What this means for practice

- **Instructors.** Audit where the marks sit before deciding whether a task is AI-resistant; if the highest-weighted criteria are summary and description, the assessment rewards what a model supplies cheaply, and reweighting toward specification and novelty changes the economics without changing the topic.
- **Assessment designers.** Score a constraint once. High marks theoretical fit and use of two named films only in the reflection, relying on the reflection's accuracy to force the research, which keeps the rubric legible while still requiring the work.
- **Curriculum designers.** Count the teaching time a redesign implies and protect it in the schedule; the synopsis and image-prompting lessons came out of lecture and seminar time that had been covering content.
- **Faculty developers.** Treat AI image models as teachable craft rather than a loophole: naming model tradeoffs, the anatomy of a prompt and the documented failure modes gives students a skill and gives the assessment a place for the technology instead of a prohibition to route around.
- **Instructors in text-only disciplines.** Borrow the principle rather than the artifact — pair a made thing with a reflection that must specify its relation to named sources, so generic fluency alone cannot satisfy the brief.

## Limitations

- A single module, instructor and institution; High states that many assessment topics cannot be revised into creative tasks and that generalizability is limited.
- No outcome data. Deterrence is a prediction about how a model would score; no AI-written submission was scored against either rubric and no comparison with the previous cohort is reported.
- Student response is anecdotal: two module-evaluation quotations and the instructor's impression of engagement. Positive reaction is not evidence of reduced AI use or of better learning.
- Teaching synopses and image prompting took lecture and seminar time away from content coverage, a cost the author names rather than measures.
- Some students said the new components made the assessment harder than a traditional research essay, which confounds difficulty with deterrence: the task may deter less confident students rather than students intending to substitute output.
- The design assumes a discipline in which an invented artifact is a legitimate object of study, and High expects even this assessment will need revision as the technology changes.

## Citation

High, M. D. (2026). [*Revising a film studies assessment to address and integrate GenAI*](https://doi.org/10.3828/dap.2026.13). *Developing Academic Practice*.
