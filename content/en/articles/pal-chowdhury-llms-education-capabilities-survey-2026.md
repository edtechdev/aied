---
title: "What LLMs Can and Cannot Do in Education? A Systematic Survey of Capabilities and Evaluations"
created: "2026-12-15T15:52:21-05:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
authors: ["Chowdhury, S.", "Petukhova, K.", "Nguyen, T.-D.", "Shoer, B.", "Srivatsa, K. V. A.", "Kochmar, E.", "Sachan, M."]
published: "2026-12-15"
venue: "OSF Preprints"
source_url: "https://doi.org/10.35542/osf.io/c5spr_v1"
doi: "10.35542/osf.io/c5spr_v1"
foundations: [ai-education, limitations-in-aied-research]
pedagogy: []
technology: [generative-ai, llm, intelligent-tutoring, simulating-students, ocr-handwriting-recognition]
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Chowdhury et al. (2026) survey six years of peer-reviewed work on what [[llm|large language models]] can and cannot do in education, asking whether this body of research shows that LLMs can substantially help educators across a range of educational tasks. The review covers 336 studies from 16 venues published from 2021 through September 2026, grouped into 14 application areas spanning [[assessment|assessment]], [[feedback|feedback]], [[intelligent-tutoring|tutoring]], [[simulating-students|student simulation]], classroom interaction, and [[ethics|ethics]]. Across areas the conclusion is guarded: LLMs help when supported by guardrails such as rubrics, worked examples, reference answers, and information about student errors, but human verification remains necessary. The review also maps the evidence's own limits: GPT-family models dominate, mathematics and English dominate the subjects and languages tested, and only about a third of studies are ready for a common [[benchmark|benchmark]]. The authors argue that strong task performance is not evidence of [[assessment-validity|validity]] or learning gains, and call for shared benchmarks and better evaluation methods in [[ai-education|AI in education]].

## Key Findings

1. **LLMs help with bounded tasks, not with full educator judgment.** Across areas, models can draft explanations, hints, feedback, questions, and classifications, but their usefulness depends on supplied rubrics, worked examples, reference answers, or error information rather than on model capability alone.
2. **Grading is strongest on binary, well-specified judgment.** Models do well judging correct versus incorrect responses in text-only settings when given prompts and rubrics, but partially correct answers, open-ended grading without a reference, and subjective criteria remain difficult.
3. **Feedback can be correct without being pedagogical.** LLMs can save time drafting explanations, hints, and corrections, yet they do not reliably diagnose a learner's mistake or choose the right amount of help; an educator should review outputs before they reach students.
4. **Tutoring can follow rules, but learning remains unproven.** Tutors can be steered to withhold answers and follow teaching moves, but they often miss mistakes and give in when students press for the answer, and most evidence comes from simulated students or automated judges rather than real learners.
5. **Student simulation is a weak link in evaluation.** Simulated learners are widely used to test feedback and tutoring, but their fidelity does not generalize across behavioral dimensions; success on one dimension does not establish that a simulator behaves like a real learner.
6. **Subject and language coverage is narrow.** GPT-family models dominate both the models evaluated and the models reported best, mathematics is the most studied subject, English is the dominant language, and fine arts, social sciences, and African languages are barely represented.
7. **Reproducibility is limited.** About two-thirds of reviewed studies release datasets and a little over half support automatic evaluation, but only about a third are ready for a common benchmark; the authors call for unified leaderboards and evaluation infrastructure.

## How the survey was built

The review searched 16 peer-reviewed venues across education, natural language processing, and machine learning for papers published from 2021 through September 2026. Starting from 64,174 parsed papers, keyword filtering reduced the pool to 2,322. Two screening models then classified titles and abstracts as include, exclude, or maybe; undecided cases went to full-text screening, and the authors manually annotated the candidate pool against seven inclusion criteria. Those criteria require an educational task that an educator would own, an LLM taking text or images as input and output, an isolatable evaluation, supporting context or human judgment, a comparable metric, and a new evaluation task or dataset. The final set contains 336 papers, discussed across eight major application areas, a comprehensive-evaluation category, and five additional areas. Because tasks, metrics, and baselines vary widely, the authors treat the work as a systematic survey and annotated bibliography in the [[research-methods-aied|research methods]] tradition rather than a quantitative [[meta-analysis-systematic-review|meta-analysis]].

Several design choices shape what the survey can claim. It excludes user studies and [[rct|randomized trials]], because results that depend on a particular group of humans do not isolate the model's capability. It also excludes non-peer-reviewed work, pipelines that cannot isolate the LLM's contribution, and studies that introduce only a training technique or a new model rather than a new way to evaluate. The studies span [[k-12]] and [[higher-ed|higher education]] settings, though most evidence concerns the capabilities of tools rather than their effects on learning in the [[learning-sciences|learning sciences]]. The LLM screening step introduced its own risk: the two screening models agreed with each other, but their agreement with human annotators was not measured, and hundreds of papers excluded by the models never received human review.

## What the evidence supports by task

### Grading, assessment, and item generation

The strongest evidence covers bounded operations where the criteria are explicit. Models perform well on [[automated-assessment|automated assessment]] of short, text-only answers and [[automated-essay-scoring|automated essay scoring]] when the scoring criteria are binary or well specified. They can also produce useful [[automated-question-generation|assessment items]] and distractors when grounded in instructional material, although human review remains necessary. Rubrics, answer keys, worked examples, and reference answers are not incidental in this literature; they change what the model can do. The recurring weakness is partial correctness and subjective judgment. Models distinguish fully correct from fully incorrect answers more reliably than they diagnose partially correct work, and they struggle with open-ended grading that lacks a reference. Studies also report fairness concerns: in one scoring study, grading errors were higher for female students and for students whose first language was not English, while another found no fairness problems, so the evidence on bias is mixed rather than settled. For assessment designers, the practical boundary is clear: use models where criteria can be made explicit, and keep a human check on any judgment that affects a grade or a consequential decision. This is also why the review treats [[formative-assessment|formative assessment]] and [[summative-assessment|summative assessment]] differently: the former can tolerate draft feedback that a teacher reviews, while the latter requires stronger [[assessment-validity|validity]] and reliability evidence before a score is trusted.

### Feedback, explanations, and tutoring

[[generative-ai]] can draft explanations, hints, and corrections, and [[conversational-ai|conversational tutors]] can follow instructions such as withholding answers or prompting an attempt before a hint. But correctness is not the same as pedagogical quality. In the standalone [[feedback|feedback]] literature, models often produce a correct explanation without diagnosing the learner's underlying error or choosing an appropriate amount of help. The review's recommended conditions are specific: supply the correct answer, the student's error, and relevant course material; use explicit diagnostic steps or verification where possible; and have an educator review outputs before they reach learners, especially for unfamiliar errors, younger learners, and inputs that require visual interpretation. The review calls these supports [[scaffolding|scaffolding]] for the model's judgment, not merely prompt polish.

Interactive tutoring is harder because each response changes the next exchange. Tutors can be trained to follow teaching moves and to withhold answers, but the review finds that they often miss mistakes, reveal the answer when pressed, and are judged mostly through simulated students, automatic metrics, or LLM judges. A few results come from small user studies or usage logs, and the only learning-gain result in the tutoring section came from a single-group pre-test and post-test. That is not evidence that tutoring cannot work; it is evidence that current evaluations do not yet show whether it improves learning. The review also notes a trade-off in reinforcement-trained tutors: revealing less help reduced how many problems simulated students solved, and training alone did not stop tutors from giving in when students insisted. Fine-tuned small models can look competitive with larger models, but often only when the gold solution is supplied as input, which is a condition many deployed tutors do not have. For teachers, the defensible use is a supervised practice space with clear boundaries, not an unsupervised replacement for a [[teacher-role|teacher]].

### Student simulation and error detection

[[simulating-students|Student simulation]] is the review's most troubling evaluation area because simulated learners are widely used to validate tutoring and feedback while themselves failing to match real learners. Different uses demand different fidelity: tutor training, exercise validation, and synthetic data generation need a plausible student, while evaluating a tutoring system needs behavior that reflects real learners. Success on one behavioral dimension does not generalize to another, and the review highlights a paradox in one validation study: a weaker model served as a better validator because the stronger model repaired faulty explanations even when they were wrong. The broader lesson for [[student-modeling|student modeling]] and [[knowledge-tracing|knowledge tracing]] is that a simulator's output can look fluent without representing a learner's knowledge state.

Automatic error detection shows a similar gap between surface accuracy and diagnosis. The review reports that LLMs perform better on judging correct student solutions than on detecting and classifying errors in incorrect ones, and that [[ocr-handwriting-recognition|handwritten work]], diagrams, and visual ambiguity still cause substantial failures. Proprietary models generally outperform open-weight models, though fine-tuning helps open-weight models and offers privacy and control advantages. Studies also show that reference-based metrics can understate performance in language education, because a model may suggest a valid correction that the reference does not list. Together, error detection and student simulation explain why the survey treats [[student-modeling|student modeling]] as a capability question and an evaluation question at once.

### Adaptation, classroom interaction, and the thinner areas

The review covers text adaptation for learners, classroom and group interaction, and several additional areas including educational analytics, curriculum analytics, content generation, and safety, ethics, and integrity. LLMs can simplify or rewrite text for a target level, but prompting alone often misses the requested grade level, and simplification can remove important detail or reduce coherence. Breaking the task into steps, checking readability, and reviewing the output helps, but the resulting text still needs human review. Classroom transcript analysis can cut the cost of coding discourse moves, yet judgments are unstable across runs, can shift with irrelevant attributes such as gender, and have been tested mostly with retrospective corpora; the review finds no study showing that the resulting analytics improve teaching or learning. Multimodal classroom video remains especially hard. The additional areas have fewer papers and are unevenly studied, which is why the review treats them as research gaps as much as findings. It also notes that the top-level map is dominated by one-on-one teacher-student interactions; group, institutional, and [[learning-analytics|learning analytics]] contexts are much less studied.

## Where the evaluation breaks down

The survey's central diagnosis is a gap between the LLM frontier and the evaluation frontier. Models are rapidly improving on easily scored tasks, and nearly half of the reviewed papers use human judges or LLM-as-a-judge to evaluate performance. Yet LLM judges can favor their own model family, their pedagogical ratings can correlate poorly or even negatively with human ratings, and judging without a validated rubric can produce scores that are hard to interpret. The review also documents a hierarchy of difficulty: judging whether a solution is correct is relatively easy, locating the error is harder, and turning the diagnosis into a pedagogically appropriate response is harder still. This explains why strong performance on a constrained task does not necessarily lead to reliable open-ended tutoring.

The evidence base also has structural limits. GPT-family models dominate both the models evaluated and the models reported best. Mathematics is the most studied subject, and English appears in most of the papers; many non-European languages are underrepresented, and African languages are absent from the reviewed set. Fine arts and social sciences are thin, while teacher and tutor professional development is an outlier that the authors attribute to the research community's own interests. Most studies also focus on one-on-one dynamics, leaving classroom, peer, and institutional influences largely unexplored. On reproducibility, 218 studies release datasets, 179 support automatic evaluation, and only 116 are ready for a common benchmark; the authors call for unified leaderboards because task metrics and model versions change quickly. They also note that shared evaluation is harder than it looks: some studies rely on human experts, some on LLM judges, some on datasets that cannot be shared for [[privacy|privacy]] reasons, and some on metrics that cannot be compared across tasks. Finally, the review distinguishes task performance from learning. High scores on a classification metric, agreement with an LLM judge, or success with simulated students do not by themselves show improvements in teaching or learning; [[human-ai-collaboration|human-AI collaboration]] and human oversight are what connect model output to a defensible educational decision. These are precisely the [[limitations-in-aied-research|limitations in AI education research]] that practitioners need to keep in view, and the gaps in [[bias-mitigation|bias mitigation]] and [[equity-in-ai-education|equity]] are part of the same evaluation problem rather than separate afterthoughts.

## What to look for when choosing a tool

For a teacher or program leader, the review suggests a short set of questions before adopting an LLM tool. Is the task one where the criteria can be stated explicitly, such as scoring short answers against a rubric or generating practice questions from supplied material? If the tool claims to diagnose errors or tutor a student over time, ask what evidence comes from real learners rather than simulated ones and whether an educator reviews its responses. Does the tool disclose its model version, prompts, and evaluation method, and does it release enough data or code for someone else to check its claims? Are results reported separately for the subject, language, and learner group you serve, or is a single headline accuracy standing in for all of them? Finally, does the tool treat its output as a draft that a teacher can accept, edit, or reject? The survey's guarded conclusion is that LLMs can save educators time on repetitive work, but the reliability evidence thins exactly where the task requires pedagogical judgment, and the lack of real-learning evidence means adoption should include local checks. The authors also warn that results date quickly as model versions change, so a one-time benchmark result should not be treated as a permanent property of a tool.

## What this means for practice

- **Instructors.** Use AI feedback and explanations as drafts unless you have supplied the correct answer, the student's error, and the relevant course material; test a tutoring tool by pressing for the answer as a student would and check whether it notices mistakes.
- **Assessment designers.** Keep rubrics, answer keys, and validation samples for any automated grading or item generation. Binary judgments are more reliable than partial-credit or open-ended scoring, and fairness should be checked for the learner groups you serve.
- **Administrators.** Treat claims about learning gains differently from claims about task performance. No surveyed tutoring study established durable learning with real students, so adoption should include real-use checks and a plan for reviewing the tool as models change.
- **Educational technology developers.** Do not use simulated students as the sole evaluation population; validate against real learners or human-scored work, and report results separately for different subjects, languages, and learner groups.
- **Researchers.** Release datasets, document prompts and model versions, and contribute to shared benchmarks; the lack of reproducible evaluation is one reason results date quickly, and the review calls for shared leaderboards that can be updated as new models appear.

## Limitations

- The review includes only peer-reviewed work from 16 venues through September 2026, excluding preprints, industry reports, and studies published in other languages or unfamiliar terminologies.
- Keyword filtering and LLM-based screening could remove relevant papers; the screening models agreed with each other, but their agreement with human annotators was not measured, and some exclusions were made without human review.
- Excluding studies tied to specific groups of humans removes user studies and [[rct|randomized trials]], so the survey assesses model capability rather than learning effects.
- The survey is broad rather than exhaustive: it covers 14 application areas with different metrics and benchmarks and cannot combine results into a single effect estimate.
- The review's language and subject coverage reflects the English-language literature and the authors' disciplinary knowledge, leaving several regions, languages, and fine-arts domains underrepresented.
- The review reports what included papers found without re-running models or independently verifying their reported results, so its conclusions inherit the limits of the underlying studies.

## Citation

Chowdhury, S., Petukhova, K., Nguyen, T.-D., Shoer, B., Srivatsa, K. V. A., Kochmar, E., & Sachan, M. (2026). [*What LLMs Can and Cannot Do in Education? A Systematic Survey of Capabilities and Evaluations*](https://doi.org/10.35542/osf.io/c5spr_v1). OSF Preprints.
