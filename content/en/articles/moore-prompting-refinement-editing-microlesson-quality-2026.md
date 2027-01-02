---
title: "Prompting, Refinement and Editing: How Novice Instructional Designers' Generative AI Engagement Relates to Microlesson Quality"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2026-12-31"
type: article
authors: ["Moore, S.", "Kwon, C.", "Eckstein, L.", "Stamper, J."]
venue: "Journal of Computer Assisted Learning"
doi: "10.1002/jcal.70411"
source_url: "https://doi.org/10.1002/jcal.70411"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment, survey]
methods: [quantitative-research, mixed-methods-research]
discipline: [learning sciences]
level: [graduate, higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [human-ai-collaboration, ai-literacy, cognitive-offloading]
pedagogy: [self-efficacy]
technology: [generative-ai, llm, prompt-engineering]
assessment: [assessment]
institutions: []
ethics: []
sources: ["raw/papers/moore-prompting-refinement-editing-microlesson-quality-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Moore et al. (2026) followed 27 graduate students through a 14-week educational technology course where each student built eight microlessons, half with ChatGPT and half without, and submitted the logs. GenAI-assisted microlessons scored **about one point higher** on a 15-point rubric, with the gains concentrated in assessments and instruction. Students rewrote learning objectives heavily and adopted instructional text almost as generated. **Refinement-heavy conversations were associated with lower scores**, a pattern the authors call the refinement paradox. [[self-efficacy|Self-efficacy]] in teaching and genAI use rose; knowledge gains could not be interpreted because test forms differed in difficulty. One course and a small sample limit generalization, and the process-quality links remain correlational.

## Key Findings

1. **GenAI raised rated quality, mostly through assessments.** Assisted microlessons scored about one point higher overall, and the largest criterion gains were in assessment items and instructional text. Topic choice and objectives were already near the top of the scale.
2. **Students modified by component, not by blanket acceptance.** Only about one in five student-module sets used the same modification category on all three parts. Learning objectives were substantively transformed most often; instructional text was most often submitted close to the generated version.
3. **Conversations spent on revision went with lower quality.** Refinement share, revision-chain count and maximum chain length were all negatively associated with rubric scores, and the pattern held within the same student.
4. **How much text changed did not predict quality.** Edit distance and semantic similarity were largely unrelated to scores overall. Assessments were the exception: work that stayed closer to the generated items scored higher.
5. **More turns were not better.** Conversation length and opening-prompt length were unrelated to quality; most conversations contained no refinement or evaluation request.
6. **Confidence grew in both domains.** Self-efficacy for teaching practices and for genAI use rose by comparable amounts, cutting against the worry that genAI erodes novices' professional confidence.
7. **Knowledge gains remain unresolved.** Test-form difficulty differences confounded every module, so the study cannot say whether genAI use changed understanding of the assigned principles.

## Design: two conditions inside one course

The setting was a required master's course in educational technology and learning sciences. Twenty-seven second-semester students each produced eight microlessons across four week-long modules: Universal Design for Learning, Guided Discovery, Fostering Help-Seeking, and Collaborative Learning. Within each module, students were randomly assigned to use ChatGPT (GPT-4) for one microlesson and to work unaided on the other, with the order alternating so that every student completed four of each. One student missed a final submission, leaving 215 microlessons for analysis.

Each microlesson required objectives, at least three assessment items, and one to five paragraphs of instruction applying the module's principle to a student-chosen topic. Two raters, blind to condition, scored every submission on a five-criterion rubric (topic, objectives, assessments, instruction, principle incorporation), each criterion from 1 to 3 for a maximum of 15.

This [[human-ai-collaboration|human-AI collaboration]] produced 421 student turns in 95 ChatGPT conversations. Thirteen of 108 expected logs had been cleared by students; those microlessons stayed in the analysis and scored similarly. Each turn received one of eight codes, with an overall Cohen's kappa of 0.78. For 274 components, submitted text was paired with the matching ChatGPT response and compared using normalized edit distance and embedding cosine similarity, then sorted into four modification categories.

## What the rubric shows

Assisted microlessons earned 12.67 points and unassisted ones 11.70, a difference of about half a standard deviation. A mixed-effects model with a random intercept for student estimated the advantage at 0.96 points (95% CI 0.57 to 1.35); student differences accounted for a third of the variance.

Assessments rose from 1.53 to 1.93 and instruction from 2.29 to 2.61, with a smaller difference for principle incorporation. Topic selection and learning objectives averaged near 2.9 in both conditions, leaving no room to detect change.

Per-microlesson comparisons favored genAI on three of eight and never favored the unassisted condition. All three involved the same student sequence, so a task benefit cannot be separated from a group difference.

## How students changed AI output

Substantive transformation was the most common classification, at 39.4% of components, followed by direct adoption at 37.6%, surface rewriting at 21.9%, and targeted substitution at 1.1%. More than three in five submissions differed beyond near-verbatim use of the draft, which the authors read as evidence against blanket over-reliance.

Learning objectives showed the highest rate of substantive transformation at 50.6%, and students cut an average generated 163 words to 62. Instructional text showed the highest direct-adoption rate at 48.9%, with a mean cosine similarity of 0.927 and near-identical word counts. Assessments sat in between at 30.5% direct adoption.

Modification depth barely predicted quality: neither cosine similarity nor edit distance was related to the total score. Assessments were the exception: closer-to-generated items scored higher, and direct adoption or surface rewriting averaged 2.14 on that criterion against 1.68 for substantive transformations.

## The refinement paradox, confidence and knowledge

Generation requests made up 58.0% of student turns; refinement accounted for 50 of the 421 turns and explicit evaluation for 12. The mean refinement ratio, the share of turns spent revising or evaluating, was 0.10, and 64 of the 95 conversations contained no such turn.

That share, not dialogue volume, tracked with weaker work: refinement ratio correlated negatively with the total score and the assessment criterion. In mixed-effects models adjusted for a competence proxy built from each student's unassisted scores, the coefficient was −2.57 (95% CI −4.32 to −0.82). Splitting the measure showed the association lay mostly within students: the same student scored lower on microlessons whose conversations leaned on refinement, where one turn in four spent on refinement amounted to roughly 0.7 rubric points. Refinement was unrelated to how much text changed afterwards, so the two process stages did not form a chain.

The authors weigh three explanations: a skill confound, in which weaker designers need more repair turns; diminishing returns from iteration; and stronger opening prompts that produced usable drafts in fewer turns. The competence proxy predicted assisted scores, but adjusting for it left the refinement association largely unchanged. Refinement turns also hand the revising back to the model, the kind of [[cognitive-offloading|cognitive offloading]] that learning studies warn about. Judging a draft against task requirements was never observed directly, so the authors treat [[prompt-engineering|prompt engineering]] technique as a poor stand-in for evaluative judgment.

Self-efficacy rose on both subscales, from 68.02 to 78.52 for teaching practices and from 69.75 to 81.72 for genAI use, with large paired effects of 1.03 and 0.94. The two gained at comparable rates, consistent with confidence in [[self-efficacy|designing instruction]] growing alongside confidence in the tool. Knowledge results were inconclusive: time-by-form interactions appeared in all four modules, and every significant item-level difference coincided with the easier form.

## What this means for practice

- **Instructors.** Put output evaluation ahead of prompting technique in [[ai-literacy|AI literacy]] teaching. The highest-scoring work did not come from longer refinement conversations, so structured critique against explicit criteria is likely worth more than another round of requests.
- **Instructional designers.** Review AI drafts component by component. Objectives were rewritten heavily while instructional text was often submitted close to the generated version, so ask which parts of a draft were accepted and on what grounds.
- **Administrators.** Treat genAI support as a way to raise the floor for novice designers, not as a substitute for design training. The gains landed in assessments and instruction, with assessments the weakest unaided criterion.
- **Researchers.** Test the refinement finding experimentally by varying whether students must evaluate or iterate, and measure evaluation directly instead of inferring it from logs.

## Limitations

- The sample is 27 students in one required course at one US university, using GPT-4; results may not transfer to other programs, other models, or practicing designers.
- Behavioral data exist only for the assisted condition, with no comparison to how students revise textbooks or templates, and 13 planned conversation logs were unrecoverable.
- Compliance with the no-genAI condition rested on a checkbox and self-report, so undetected use would shrink the estimated advantage.
- Prior competence was approximated from unassisted scores; topic familiarity and prior design experience were not measured, which the authors call the thinnest part of their evidence.
- The refinement association is correlational and could reflect a difficulty specific to one student on one microlesson, such as an unfamiliar topic or a weak first draft.

## Citation

Moore, S., Kwon, C., Eckstein, L., & Stamper, J. (2026). [*Prompting, Refinement and Editing: How Novice Instructional Designers' Generative AI Engagement Relates to Microlesson Quality*](https://doi.org/10.1002/jcal.70411). *Journal of Computer Assisted Learning, 43*(1), e70411. https://doi.org/10.1002/jcal.70411
