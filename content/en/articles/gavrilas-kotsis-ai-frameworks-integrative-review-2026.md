---
title: "Artificial Intelligence in Educational Frameworks—A Critical Integrative Review of Conceptual Change and Empirical Evidence"
source_url: "https://doi.org/10.3390/aieduc2040037"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/gavrilas-kotsis-ai-frameworks-integrative-review-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [learning sciences]
methods: [qualitative-research]
research_method: [literature review]
audience: [researchers, curriculum designers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Gavrilas and Kotsis reviewed how educational frameworks absorb artificial intelligence, sorting 120 framework entries drawn from 123 publications into five modes: application, contextual specification, construct extension, relational reconfiguration, and AI-specific synthesis. Each mode makes a different kind of claim, and the review's argument is that each therefore owes a different kind of evidence. It then appraises 31 evidence records in full text and finds that the strongest support attaches to particular tutors, tasks and assessment conditions rather than to the frameworks invoked to explain them. The authors are explicit that their coding scheme is interpretive, was applied by one person, and was not independently duplicated.

## Key Findings

1. **Frameworks take AI in five distinguishable ways, and the differences are not cosmetic.** Application uses existing categories to describe an AI activity; contextual specification gives an existing construct AI content; construct extension adds a domain; relational reconfiguration changes who gets credit; AI-specific synthesis assembles a new arrangement from existing parts.
2. **Support thins as the claim gets bolder.** Application rests on demonstrations that categories fit a task, contextual specification on redefinitions with teaching examples, construct extension on scale development and expert consensus, and the two modes that alter the framework on argument alone.
3. **Naming a new domain is not evidence it predicts anything new.** Scale studies and a Delphi show experts can agree a domain exists and can be measured, but whether it explains more than the parent framework is untested.
4. **Reported competence, AI-assisted products and unaided performance are three different claims.** Studies of what teachers say they know, what students produce and what students can do afterwards get cited as though they supported one another.
5. **The clearest experiment on cognitive work is sobering.** In high-school mathematics an unguarded tutor lifted practice performance 48% above no AI and a safeguarded one 127%; on the later unaided examination the unguarded group scored 17% worse and the safeguarded group had no significant advantage.
6. **Pooled effects collapse under scrutiny.** A synthesis of 85 STEM studies reported a large average advantage with a prediction interval running from substantially negative to strongly positive; a publication-bias adjustment cut the estimate to almost nothing, which is the review's own reason for refusing a verdict.

## Study Design & Method

This is a critical integrative review, not a systematic one. Sources came from purposive, iterative web searching, with a chat model running the queries and publisher, repository and Crossref records used to confirm details. Eligibility required an explicit educational role for AI inside a framework, or evidence bearing on a framework claim; the window ran from 2019 to mid-October 2026, with earlier work kept for foundations, and only English full text counted. The retained record holds 344 exact queries and 621 source-location records across 617 addresses, but hits and rejects were not kept, so screening cannot be reconstructed.

The review is built in three layers. The original cited set was 174 publications. From it the authors built an inventory of 120 analytical entries linked to 123 publications, grouped into 11 families across five purposes: professional knowledge, curriculum and literacy, learning, design and assessment, and adoption. A separate evidence layer holds 31 records, 30 empirical reports and one design case, chosen to contrast evidence types rather than exhaust the field: 22 also appear in the inventory and 42 of the 174 appear in neither table.

All 31 were read in full and appraised with the Mixed Methods Appraisal Tool, criterion by criterion and without a summed score. Coding compared the parent framework with the role assigned to AI. The first author did both, with no second coder; ambiguous cases carry the alternative reading beside the retained code, and partial-access classifications are provisional.

## Five ways in, and what each one owes

Application is the lightest touch: existing constructs organize an AI activity and the framework is untouched. Coding a chatbot lesson against Bloom's taxonomy shows what the lesson asked of students without claiming the taxonomy needed revision. It owes a demonstrated fit between construct and task.

Contextual specification keeps the structure and changes what a construct means: technological knowledge in TPACK comes to include knowing what a model cannot do, how prompting shapes output and when to verify. A variant tested with 29 preservice teachers over three weeks raised self-assessed knowledge, though without a comparison group the cause is unresolved. It owes evidence that the redefined construct is distinguishable and predicts more.

Construct extension adds a domain, such as ethical assessment or collaboration knowledge. The support is instrument development and expert consensus, 428 teachers in one scale study and 30 in a Delphi, which shows a domain can be named and measured; incremental validity is a separate achievement.

Relational reconfiguration is where a framework bends, because the unit that produced the contribution is no longer a person. The same logic unsettles [[scaffolding]]: calibrated assistance and its withdrawal presuppose a learner doing the work, so a system that supplies the work changes what fading means. It owes a stated change in attribution and an observation that could tell the arrangements apart, plus a reminder that [[human-in-the-loop-ai|human oversight]] of purposes and assessment stays with people.

AI-specific synthesis assembles a new arrangement from established parts, a named cycle for deciding what to automate and how to check the result. These are the most useful artifacts for practitioners and the least evidenced: effectiveness is a separate question none of these papers answers.

## The evidence answers a narrower question than the frameworks ask

Most of the studies cannot answer the question that matters, which is whether a teacher who rates their competence highly also chooses well for a particular class. Where studies do follow learners to unaided performance, the results are uncomfortable: practice gains and learning gains came apart in the mathematics trial, and the safeguard that protected practice produced no durable edge. A synthesis of 85 STEM studies reported a large average effect that a publication-bias adjustment reduced to almost nothing, which the review reads as interventions differing in the cognitive work they leave with the learner. Well-designed [[intelligent-tutoring|tutoring]] comparisons often find nothing on the outcome that matters: an apprenticeship agent beat a question-answering agent on application scores but not significantly, and an AI-supported problem-based learning condition beat conventional teaching on a knowledge test but not on clinical performance.

That is why the review ends in three tensions rather than a verdict. Where ethical judgment is located, who holds cognitive responsibility, and at what level accomplishment is attributed determine what evidence would count. A group's fluent human–AI product is a legitimate measure of joint performance and an illegitimate measure of individual mastery, and [[assessment-validity|assessment validity]] depends on keeping the two apart.

## Connection to the broader knowledge base

The review supplies a missing vocabulary. [[ai-literacy]] is taught and measured as though it were one thing, while the scales here divide it into technical understanding, critical appraisal, practical application, ethics and affect, and no two cover the same set. The taxonomy also names moves that otherwise pass as citation: adding an ethics column to a teacher-knowledge survey is construct extension, redefining presence in a discussion is relational reconfiguration, and only the second demands new observations. Read beside work on fading assistance and on assessment evidence, it says which claims a study is entitled to make.

## What this means for practice

- **Framework authors.** Declare the mode. An extended construct has to say what the added domain predicts that the parent did not; a reconfigured one has to say what the new unit of analysis is.
- **Teacher educators.** Teach verification as a professional skill rather than a disclaimer. Recognising and correcting a plausible error is observable, which is what the ethical-assessment instruments try to capture.
- **Assessment designers.** Separate product quality from individual capability, and require documented contribution where they diverge.
- **Institutional leads.** Ask for the comparator and the delayed unaided measure before accepting an effectiveness claim. Adoption intention is not implementation.
- **Researchers.** Use the propositions as designed comparisons: incremental validity, timing and fading of assistance, group product against individual learning.

## Limitations

- The search was purposive, its hit counts and rejects were not preserved, and reference-following was not enumerated, so the search cannot be audited; the English-language restriction narrows coverage further.
- Coding and appraisal were single-authored, the five modes are an interpretive scheme rather than a validated taxonomy, and partial-access classifications are provisional.
- The 31 records illustrate contrasting designs rather than the field, and the review estimates neither pooled effects nor prevalence.
- Most included studies are small, short-term and often one class per condition, with baseline imbalances the review reports but cannot repair.
- It covers what was found rather than what exists, so absence of evidence is not evidence of absence.

## Citation

Gavrilas, L., & Kotsis, K. T. (2026). [*Artificial Intelligence in Educational Frameworks—A Critical Integrative Review of Conceptual Change and Empirical Evidence*](https://doi.org/10.3390/aieduc2040037). *AI Educ.*, 2, 37.
