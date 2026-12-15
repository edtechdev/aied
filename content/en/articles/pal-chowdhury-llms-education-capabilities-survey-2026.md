---
title: "What LLMs Can and Cannot Do in Education? A Systematic Survey of Capabilities and Evaluations"
created: "2026-12-15T15:52:21-05:00"
updated: "2026-12-15T15:52:21-05:00"
type: article
authors: ["Pal Chowdhury, S.", "Petukhova, K.", "Nguyen, T.-D.", "Shoer, B.", "Srivatsa, K. V. A.", "Kochmar, E.", "Sachan, M."]
published: "2026-12-15"
venue: "OSF Preprints"
source_url: "https://doi.org/10.35542/osf.io/c5spr_v1"
doi: "10.35542/osf.io/c5spr_v1"
foundations: [ai-education, limitations-in-aied-research]
pedagogy: []
technology: [generative-ai, llm, intelligent-tutoring, simulating-students]
assessment: [assessment, automated-assessment, automated-question-generation, feedback, assessment-validity]
methods: [meta-analysis-systematic-review, ai-ed-evaluation]
discipline: [learning sciences]
level: [k 12, higher ed]
ethics: [ethics]
audience: [instructors, researchers, administrators, policymakers, educational technology developers]
page_kind: [synthesis]
sources: ['raw/papers/pal-chowdhury-llms-education-capabilities-survey-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Pal Chowdhury et al. (2026) survey six years of peer-reviewed work on what [[llm|large language models]] can and cannot do in education, asking whether this body of research shows that LLMs can substantially help educators across a range of educational tasks. The review covers 336 studies from 16 venues published from 2021 through September 2026, grouped into 14 application areas spanning [[assessment|assessment]], [[feedback|feedback]], [[intelligent-tutoring|tutoring]], [[simulating-students|student simulation]], classroom interaction, and [[ethics|ethics]]. Across areas the conclusion is guarded: LLMs help when supported by guardrails such as rubrics, worked examples, reference answers, and information about student errors, but human verification remains necessary. The review also maps the evidence's own limits: GPT-family models dominate, mathematics and English dominate the subjects and languages tested, and only about a third of studies are ready for a common benchmark. The authors argue that strong task performance is not evidence of [[assessment-validity|validity]] or learning gains, and call for shared benchmarks and better evaluation methods in [[ai-education|AI in education]].

## Key Findings

1. **LLMs help with bounded tasks, not with full educator judgment.** Across areas, models can draft explanations, hints, feedback, questions, and classifications, but their usefulness depends on supplied rubrics, worked examples, reference answers, or error information rather than on model capability alone.
2. **Grading is strongest on binary, well-specified judgment.** Models do well judging correct versus incorrect responses in text-only settings when given prompts and rubrics, but partially correct answers, open-ended grading without a reference, and subjective criteria remain difficult.
3. **Feedback can be correct without being pedagogical.** LLMs can save time drafting explanations, hints, and corrections, yet they do not reliably diagnose a learner's mistake or choose the right amount of help; an educator should review outputs before they reach students.
4. **Tutoring can follow rules, but learning remains unproven.** Tutors can be steered to withhold answers and follow teaching moves, but they often miss mistakes and give in when students press for the answer, and most evidence comes from simulated students or automated judges rather than real learners.
5. **Student simulation is a weak link in evaluation.** Simulated learners are widely used to test feedback and tutoring, but their fidelity does not generalize across behavioral dimensions; success on one dimension does not establish that a simulator behaves like a real learner.
6. **Subject and language coverage is narrow.** GPT-family models dominate both the models evaluated and the models reported best, mathematics is the most studied subject, English is the dominant language, and fine arts, social sciences, and African languages are barely represented.
7. **Reproducibility is limited.** About two-thirds of reviewed studies release datasets and a little over half support automatic evaluation, but only about a third are ready for a common benchmark; the authors call for unified leaderboards and evaluation infrastructure.

## How the survey was built

The review searched 16 peer-reviewed venues across education, natural language processing, and machine learning for papers published from 2021 through September 2026. Starting from 64,174 parsed papers, keyword filtering reduced the pool to 2,322; two screening models classified titles and abstracts, undecided cases went to full-text screening, and authors manually annotated the candidate pool against seven inclusion criteria. The final set contains 336 papers, discussed across eight major application areas, a comprehensive-evaluation category, and five additional areas. Because tasks, metrics, and baselines vary widely, the authors treat the work as a systematic survey and annotated bibliography rather than a quantitative [[meta-analysis-systematic-review|meta-analysis]]. The studies span [[k-12]] and [[higher-ed|higher education]] settings, though most evidence concerns the capabilities of tools rather than their effects on learning in the [[learning-sciences|learning sciences]].

## What LLMs can do well

The strongest evidence covers bounded operations where the criteria are explicit. Models perform well on automated grading of short, text-only answers and can produce useful [[automated-question-generation|assessment items]] and distractors when grounded in instructional material, although human review remains necessary. Meanwhile, [[generative-ai|generative AI]] can also draft explanations, hints, and corrections, and [[conversational-ai|conversational tutors]] can follow instructions such as withholding answers or prompting an attempt before a hint. In these areas, prompts, rubrics, worked examples, and reference answers are not incidental; they change what the model can do. The recurring pattern is that [[automated-assessment|automated assessment]] is most dependable when judgment is binary and supplied criteria are clear, and least dependable when the task requires interpreting a learner's reasoning.

## Where evaluation breaks down

The review identifies a hierarchy of difficulty: judging whether a solution is correct is relatively easy, locating the error is harder, and turning that diagnosis into a pedagogically appropriate response is harder still. Student simulation is particularly troubling because it is used to validate tutoring and feedback while itself failing to match real learners; in one case a weaker model served as a better validator because the stronger model repaired faulty explanations. [[ai-ed-evaluation|AI education evaluation]] also leans heavily on human judges and LLM-as-a-judge, yet LLM judges can favor their own model family and correlate poorly with human ratings on pedagogical dimensions. Handwritten work, diagrams, classroom video, and adaptation to a requested grade level remain weak spots. These gaps are the core of [[limitations-in-aied-research|limitations in AI education research]]: benchmark scores and judge agreement are not substitutes for evidence that teaching or learning improved.

## What this means for practice

- **Instructors.** Use AI feedback and explanations as drafts unless you have supplied the correct answer, the student's error, and the relevant course material; test a tutoring tool by pressing for the answer as a student would and check whether it notices mistakes.
- **Assessment designers.** Keep rubrics, answer keys, and validation samples for any automated grading or item generation. Binary judgments are more reliable than partial-credit or open-ended scoring.
- **Administrators.** Treat claims about learning gains differently from claims about task performance. No surveyed tutoring study established durable learning with real students, so adoption should include real-use checks.
- **Educational technology developers.** Do not use simulated students as the sole evaluation population; validate against real learners or human-scored work, and report results separately for different subjects, languages, and learner groups.
- **Researchers.** Release datasets, document prompts and model versions, and contribute to shared benchmarks; the lack of reproducible evaluation is one reason results date quickly.

## Limitations

- The review includes only peer-reviewed work from 16 venues through September 2026, excluding preprints, industry reports, and studies published in other languages or unfamiliar terminologies.
- Keyword filtering and LLM-based screening could remove relevant papers; the screening models agreed with each other, but their agreement with human annotators was not measured.
- Excluding studies tied to specific groups of humans removes user studies and [[rct|randomized trials]], so the survey assesses model capability rather than learning effects.
- The survey is broad rather than exhaustive: it covers 14 application areas with different metrics and benchmarks and cannot combine results into a single effect estimate.
- The review's language and subject coverage reflects the English-language literature and the authors' disciplinary knowledge, leaving several regions, languages, and fine-arts domains underrepresented.

## Citation

Pal Chowdhury, S., Petukhova, K., Nguyen, T.-D., Shoer, B., Srivatsa, K. V. A., Kochmar, E., & Sachan, M. (2026). [*What LLMs Can and Cannot Do in Education? A Systematic Survey of Capabilities and Evaluations*](https://doi.org/10.35542/osf.io/c5spr_v1). OSF Preprints.
