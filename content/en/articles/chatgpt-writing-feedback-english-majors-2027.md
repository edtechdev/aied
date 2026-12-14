---
title: "ChatGPT-supported academic writing among English majors: Measured writing outcomes and reported self-regulatory and critical-engagement experiences"
source_url: "https://doi.org/10.1016/j.actpsy.2026.108315"
created: "2026-12-13T10:55:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
sources: ['raw/papers/chatgpt-writing-feedback-english-majors-2027.md']
confidence: medium
evidence_context: educational
research_method: [quasi-experiment, thematic analysis]
discipline: [english education, writing education]
audience: [instructors, researchers]
technology: [generative-ai, prompt-engineering]
pedagogy: [self-regulated-learning, scaffolding, reflection]
assessment: [feedback, formative-assessment, ai-feedback-quality]
methods: [mixed-methods-research]
foundations: [critical-thinking, ai-literacy]
connected_concepts: [self-regulated-learning, critical-thinking, feedback-literacy, ai-feedback-quality, scaffolding]
connected_articles: [chatgpt-academic-writing-quality-ownership-2026, yuan-genai-feedback-writing-self-regulation-2026, ai-dependence-academic-writing-ipace-2026, wardat-chatgpt-efl-writing-rct-2026]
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
> **Synthesis:** Dinh (2027) followed one English-major class at a Vietnamese university that used [[generative-ai|ChatGPT]] for [[feedback|writing feedback]] while a parallel class did not; course grades showed no measurable difference and no movement within the ChatGPT class, even as students described real help with grammar, organization and revision alongside generic suggestions and a pull toward habitual reliance.

## Key Findings

1. **The end-of-course difference was null.** The control class averaged 7.469 and the ChatGPT class 7.265, a gap of two tenths of a point that failed the significance test, with an interval spanning zero in both directions. The interval establishes neither equivalence nor the absence of an effect.
2. **Nothing moved inside the ChatGPT class either.** The same 23 students' grades before and after differed by about a tenth of a point, well inside what noise alone would produce.
3. **The conventional adjusted comparison was null too, and the author does not lean on it.** With baseline grades as the covariate the group term was not significant, though that model assumes a common slope the data reject.
4. **A class-by-baseline interaction is the one robust quantitative signal, and it is not a treatment effect.** The Class × Pretest term held in a model explaining 44.4% of outcome variance, and it survived robust errors, leave-one-out refits and restriction to the shared baseline range. The slopes differ in kind: essentially flat in the control class and steep in the ChatGPT class.
5. **Students credited the tool with process-level help** — grammar and sentence construction, vocabulary and collocation, organization, idea development, revision, self-monitoring, and the selective evaluation of suggestions, the last being the [[feedback-literacy|feedback literacy]] the author treats as the hinge of any benefit.
6. **The same students named the limits and their own dependence.** Output was generic, repetitive, superficial, inaccurate or insufficiently contextualized when prompts were broad, and several described habitual reliance — one said there was a time when "whatever I did, I would just ask ChatGPT without bothering to think at all."
7. **Prompting practice shifted over the eight weeks** from whole-assignment requests toward paragraph-specific questions on drafts already written, and toward adding context and examples — a reported change in practice, not a measured gain in [[ai-literacy|AI literacy]].

## Two intact classes, two successive courses

Fall 2025, a private university in the Mekong Delta, 52 second-year English majors in Academic Writing 2. Class 1 (n = 29) followed a traditional process approach — prewriting, drafting, revising, editing. Class 2 (n = 23) took the same steps but could consult the non-commercial ChatGPT, capped at five questions per assignment and required to submit the questions asked and evidence of the revisions made. Both wrote five essays graded on four equally weighted dimensions: Answer (task response), Vocabulary, Grammatical Range and Accuracy, and Coherence and Cohesion.

The outcome measure carries most of the weight, so its limits matter. Pre-course grades came from Academic Writing 1 (EAW211), end-course grades from Academic Writing 2 (EAW221): official grades on the same scheme, but from successive courses with non-identical tasks and partly non-identical descriptors, with no inter-rater reliability or construct-validation evidence in the documentation. They are broad indicators of writing performance, not repeated measurement of one task. Baselines were close — 7.376 against 7.383, Welch's t(38.43) = −0.03, p = .972 — though the ChatGPT class was more dispersed (SD 0.783 against 0.558). The class willing to use ChatGPT became the experimental group, so receptiveness may track motivation or prior AI experience that no grade captures.

## What the grades did and did not show

The end-course comparison violated its own variance assumption — Levene's F = 17.24, p < .001 — so Welch's test was the reported comparison. Effect sizes pointed, if anywhere, toward the control class: Cohen's d = 0.335 and Hedges' g = 0.330, both intervals including zero.

In the ChatGPT class baseline grades strongly predicted end-course grades and explained over half the outcome variance; in the control class they predicted almost nothing. The author reads this as heterogeneous baseline-to-outcome associations between two intact classes, not moderation by proficiency, since condition and class membership are the same variable. Seven cases exceeded the Cook's D threshold of 0.077; dropping the two most influential left B = 1.044 and dropping all seven flags B = 1.162, both p < .001. None of this supplies a class-level random effect: with one class per condition, variance cannot be separated from the contrast, which is why no mixed-effects model was fitted.

## What students said they did with the feedback

Thirteen volunteers from the ChatGPT class kept reflective journals during the eight-week intervention — six entries each among those who continued, the other ten stopping after two weeks — and ten of the thirteen were interviewed, a nested subset rather than an independent sample. Five themes emerged, from perceived support for writing through critical engagement, dependency and feedback limits, and evolving prompting practice, to efficiency and accessibility.

The [[self-regulated-learning|self-regulation]] accounts are the most interesting and the most fragile. Students described checking whether a suggestion fit their own argument, rejecting what seemed irrelevant, verifying claims they could not confirm, and using the tool to interrogate assumptions rather than supply answers. They also described consulting it before thinking, and one journal entry named the temptation to paste "beautiful sentences" without judging accuracy. The author preserves this spread rather than resolving it into a progression: use was neither uniformly beneficial nor uniformly problematic. The efficiency claims — verifying information in "just 5 - 10 seconds" — are perceptions; no time-on-task measure was taken.

## Where perception and measurement part company

[[critical-thinking|Critical thinking]] and self-regulation were never assessed with validated instruments or performance tasks, so the qualitative findings document perceived experience only. Self-determination theory appears as a secondary lens for autonomy, competence and relatedness, none of which was measured; the author says so before using it. The strands diverge where the study is most interesting — positive process accounts beside flat grade outcomes — which is a gap between perception and a broad achievement measure, not proof that students were mistaken or that the tool did nothing.

Two explanations remain untested: eight weeks, against roughly a semester in comparable work, may be too short for feedback-evaluation skill to consolidate, and the help described may fall inside dimensions the rubric scores coarsely or not survive into an independently written essay.

## What this means for practice

- **Instructors.** Treat ChatGPT as a [[scaffolding|scaffold]] for the revision cycle, not an achievement lever: this class gained no measurable grade advantage, so design for the process and do not promise the score.
- **Instructors.** Teach prompting as a skill with a visible target. Participants who moved from whole-assignment requests to paragraph-specific questions described more usable feedback; broad prompts produced generic output.
- **Instructors.** Make feedback evaluation an assessed step. [[ai-feedback-quality|AI feedback quality]] tracked prompt quality, and the students who gained most in their own accounts judged relevance, unity and accuracy before revising — so require the judgment, not only the revision.
- **Instructors.** Protect the independent first attempt. Several participants described consulting the tool before thinking, and the pattern here fits a tool that helps expression more than the thinking before it; sequence writing before consulting.
- **Researchers.** Build the next study with more than one class per condition: single-class designs cannot separate a tool from the students who chose it, and no individual-level robustness analysis repairs that.

## Limitations

- **One intact class per condition.** Assignment was not random, the ChatGPT class was the one willing to use the tool, and instructional condition is inseparable from class membership; the author calls the interaction an exploratory between-class association and denies any causal differential effect.
- **Successive-course grades.** Baseline and outcome came from different courses with non-identical assessments and descriptors, no inter-rater reliability estimates and no construct-validation evidence, so grade change is not improvement on an equivalent task.
- **Small sample, no prospective power analysis.** N = 52 with 23 in the experimental class; the detectable-effect benchmark of roughly |d| = 0.80 is retrospective and illustrative, and the confidence intervals show the imprecision directly.
- **Self-report only for the constructs of interest.** Self-regulation and critical thinking were explored through journals and interviews with no validated measure, no saturation criterion, and thirteen contributors of twenty-three.
- **Researcher involvement in the data.** The author organized collection, read the journals and invited elaboration, creating social-desirability and interpretation risk; a colleague cross-checked some coding, but no agreement coefficient, reflexive diary or full audit trail is claimed.

## Citation

Dinh, C.-T. (2027). [*ChatGPT-supported academic writing among English majors: Measured writing outcomes and reported self-regulatory and critical-engagement experiences*](https://doi.org/10.1016/j.actpsy.2026.108315). *Acta Psychologica, 272*, Article 108315.
