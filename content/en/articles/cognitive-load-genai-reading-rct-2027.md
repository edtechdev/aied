---
title: "Reduction in Cognitive Load Mediates the Effect of Help From a GenAI Chatbot: Evidence From a Randomized Trial"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
sources: ["raw/papers/cognitive-load-genai-reading-rct-2027.md"]
confidence: medium
evidence_context: educational
research_method: [experiment]
discipline: [statistics and data science education, language learning]
audience: [instructors, instructional designers, researchers]
level: [higher ed, undergraduate]
technology: [generative-ai, llm, conversational-ai]
pedagogy: [cognitive-load-theory, scaffolding, self-regulated-learning, help-seeking]
assessment: [self-report-measures, learning-gains]
methods: [rct, mixed-methods-research, quantitative-research]
foundations: [cognitive-offloading]
connected_concepts: [cognitive-load-theory, scaffolding, generative-ai, cognitive-offloading, self-regulated-learning, help-seeking]
connected_articles: [yusuf-genai-expertise-reversal-cognitive-load-2026, kreijkes-llm-note-taking-reading-comprehension-2026, liebenwein-chatbot-cognitive-offloading-school-performance-2026]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Veng and Rutherford (2027) gave students in an asynchronous statistics course for English language learners optional on-demand access to a GenAI chatbot while they read. End-of-course comprehension scores rose, and that gain ran through lower extraneous [[cognitive-load-theory|cognitive load]] rather than through easier texts, lighter vocabulary demands, or the act of monitoring one's own effort.

## Key Findings

1. **Access to the chatbot improved statistics reading comprehension.** After controlling for pretest scores, the treatment group outscored both comparison groups, by a wide margin against business-as-usual and a narrower one against the active control, with effect sizes in the moderate-to-large range.
2. **The effect traveled through extraneous load.** The treatment lowered extraneous load and raised germane load, but only the extraneous pathway produced an indirect effect that reached significance; the germane pathway did not.
3. **Intrinsic load stayed put.** Both surveyed groups read the same statistical concepts, and treatment did not reduce intrinsic load — demand inherent to the material, not to its presentation.
4. **Vocabulary learning was not sacrificed.** Adjusted for English proficiency, the treatment group did not differ significantly from business-as-usual on the vocabulary test.
5. **Help-seeking changed across the course.** Whole-reading summaries, used by 27 of 31 students early on, had disappeared by Week 8, while section-level summaries, definitions, examples, and comprehension checks persisted or grew.
6. **Reading stayed active.** Of 3,358 logged interactions, the largest shares went to clarifying language (36%) and building conceptual understanding (26%), with comprehension monitoring at 19%.
7. **Reporting load changed nothing by itself.** The active control group, which answered the same pop-up surveys without chatbot access, did no better than business-as-usual.

## Design: optional help anchored to the assigned text

The trial ran inside an eight-week asynchronous introductory statistics course at a Cambodian university, taught in English as content-based instruction so that students studied statistics and academic English together. Of 93 enrolled students, 92 consented and all finished the course and posttest. Individual randomization before the course produced a treatment group (n = 31), an active control that completed the same load surveys without the chatbot (n = 33), and business-as-usual (n = 28). One instructor taught all three sections with identical content and assessments; only the reading platform differed.

The platform is the intervention worth understanding. Students selected a passage, which opened an "Ask a question" button, and typed a request in their own words. The [[generative-ai|generative AI]] chatbot, built on GPT-4o, received the selection with the full weekly reading as context, replied in a side panel, and accepted follow-ups. It never intervened on its own, offered no menu of functions, and declined anything unrelated to the reading. On 325 questions written by the development team, 92% of answers were rated accurate by the instructor and a content team member. This is [[scaffolding]] by design: the tutorial showed only how to select text and ask a question.

Outcomes came from a 39-item comprehension test worth 250 points and a 30-item vocabulary-in-context test worth 175 points, both built from the weekly readings and reviewed by two subject-matter experts. Perceived [[cognitive-load-theory|cognitive load]] was collected with a 10-item scale adapted from Leppink and colleagues, answered on an 11-point scale from 0 to 10 at the midpoint and end of each reading — 16 assessments per student, aggregated within weeks, then across weeks. Analyses followed an intent-to-treat logic, so estimates describe the effect of providing access regardless of how much any student used it.

## Results: higher comprehension, stable vocabulary

The comprehension model was statistically significant (Wald χ²(3) = 14.77, p = .002, R² = 0.258), and condition added 15% of variance beyond the pretest. Bonferroni-adjusted comparisons put the treatment above both controls, while the two control groups were indistinguishable. The treatment group's spread was much wider (M = 95.43, SD = 51.23, against 72.03 and 69.50), and around seven students scored below the control average — variation the authors attribute partly to how differently students used the tool, untested at this sample size.

Vocabulary told a quieter story. English proficiency dominated that model (b = 1.82, R² = 0.624), and neither the treatment nor the active control differed significantly from business-as-usual. The authors read this as evidence that localized simplification coexists with vocabulary growth, because students kept reading most of each text in its original form.

## Mechanism: extraneous load carried the effect

The load models separated cleanly. Treatment membership explained 37.6% of the variance in extraneous load and 42.0% of the variance in germane load, but only 7.8% of intrinsic load, and the intrinsic model was not statistically significant. That is what [[cognitive-load-theory]] predicts when complexity is held constant and only support changes: the material stays hard, the decoding burden falls.

In the mediation model, the total effect of treatment on comprehension was significant (b = 29.08), the direct effect was not (b = 2.63, p = .837), and the indirect path through extraneous load was (b = 15.17, β = 0.19, p = .025). Extraneous load itself predicted comprehension negatively (b = −10.44, β = −0.33, p = .013). Germane load rose in the treatment group but did not predict comprehension (b = 8.14, p = .110), which the authors treat as consistent with the argument that germane-load scales capture self-regulated effort more than a distinct load. Model fit sat at the boundary of acceptability.

## Use that shifted from whole texts to targeted help

All 31 treatment students used the chatbot, averaging 2.23 visits to the reading space per week and 13.54 interactions per student per week. The trajectory matters more than the volume. Translation into Khmer, used by 20 students early, fell away as students reported that switching languages broke their reading flow; simplification in English (1,109 interactions) grew instead. Whole-reading summaries were concentrated in the first four weeks and had vanished by Week 8, replaced by section-level summaries (516 interactions) that peaked as readings turned to hypothesis testing and regression. Definitions (461) and examples (420) were requested by every student.

Comprehension checks (643 interactions) were the most interesting category for [[self-regulated-learning]]: students wrote their own explanation and asked the chatbot to evaluate it, describing the platform as a place to test understanding "without being judged." This is [[help-seeking]] aimed at monitoring rather than at task completion, and it is the pattern least consistent with [[cognitive-offloading]]. The authors argue that GenAI acted as a cognitive scaffold because reading remained the work: even a summarized passage still had to be interpreted and integrated. The claim rests on logs and reflections, not on a measure of processing depth.

Two design choices look load-bearing: anchoring responses to a selected passage kept requests local and kept the disciplinary text central, and restricting the topic of requests rather than their type preserved student choice while limiting off-task use to 28 interactions. Minimal guidance did not prevent productive use, but neither did it prevent the early reliance on whole-text summaries.

## What this means for practice

- **Instructors.** Treat on-demand GenAI help as a comprehension scaffold for dense disciplinary reading, and distinguish help that builds understanding (definitions, examples, checking an explanation) from help that replaces the reading (a whole-text summary).
- **Instructors in English-medium programs.** Prefer simplification in English over translation for sustained reading: students here reported that code-switching disrupted focus, and translation use declined on its own.
- **Curriculum designers.** Pair GenAI-supported reading with brief vocabulary work if simplification becomes routine: no harm appeared over eight weeks, but reduced exposure to academic vocabulary over longer periods remains untested.
- **Researchers.** Measure load during the task rather than after it, keep an active control that reports load without the tool, and test whether mediation by extraneous load replicates outside statistics and outside one asynchronous course.

## Limitations

- **Short duration and self-selected sample.** Eight weeks in one free, credit-bearing summer elective with no attrition; volunteers may have been more motivated than students in required courses.
- **Single context.** One Cambodian university with English as the medium of instruction, studied while GenAI policies were still forming.
- **Confounded orientation.** Only the treatment group attended the university's required 60-minute GenAI workshop, so the estimate bundles chatbot access with a brief orientation the design cannot separate.
- **Single rater and developer-researcher.** Written responses were scored by one blinded instructor, so interrater reliability could not be estimated, and the first author co-developed the platform.
- **Self-reported load.** Cognitive load was measured by validated self-report only, with no eye-tracking, think-aloud, or behavioral triangulation.
- **Unstratified randomization and uneven benefit.** Randomization was not stratified on English proficiency or pretest comprehension, baseline differences directionally favored the controls, and treatment scores spread widely.

## Citation

Veng, S., & Rutherford, T. (2027). [Reduction in cognitive load mediates effect of help from GenAI chatbot: Evidence from a randomized trial](https://doi.org/10.1007/s40692-026-00415-z). *Journal of Computers in Education, 14*(1), Article 1.
