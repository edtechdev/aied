---
title: "Evaluating the validity and reliability of AI-generated rubrics for EAP assessments: A case study in a transnational university"
created: "2026-11-30T08:39:17-05:00"
updated: "2026-11-30T14:20:00-05:00"
type: article
authors: ["Wang, A.", "Wang, J."]
published: "2026"
venue: "Developing Academic Practice, April 2026"
source_url: https://doi.org/10.3828/dap.2026.14
doi: "10.3828/dap.2026.14"
sources: ['raw/papers/wang-wang-ai-generated-rubrics-eap-assessments-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [case study]
page_kind: [evaluation]
level: [higher ed]
audience: [instructors, assessment designers, administrators, researchers]
discipline: [english education]
technology: [generative-ai, llm, prompt-engineering]
assessment: [assessment-validity, educational-measurement, summative-assessment]
methods: [quantitative-research]
foundations: []
ethics: [bias-mitigation]
connected_concepts: [rubrics, assessment-validity, english-education, higher-ed, generative-ai, human-in-the-loop-ai, educational-measurement]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Wang and Wang put a ChatGPT-drafted analytic [[rubrics|rubric]] to work in a Year 2 English for Academic Purposes module at a transnational university, where five lecturers used it to mark the same five scripts during a standardization meeting. The marker agreement came out inside the band the field calls excellent, so a rubric that a [[llm|language model]] drafted in three steps held a real marking team together on real student writing. The validity claim is thinner: it rests on the authors' own argument that the descriptors cover the module's learning outcomes, with no independent judgment and no human-authored rubric marked alongside. Read it as evidence about [[educational-measurement|measurement]] discipline, not about AI replacing rubric design.

Rubric writing is the part of assessment work that does not scale. A module carrying enough credit to affect progression and scholarship eligibility needs descriptors precise enough that a dozen lecturers reach the same mark from the same script, and drafting those descriptors is slow, contested work usually finished in the week before term. [[generative-ai|Generative AI]] makes the drafting step nearly free. Whether it makes the grading step more consistent is a separate question, and this case study is an attempt to answer it inside a live [[english-education|EAP]] program in [[higher-ed|higher education]] rather than in a simulation.

## Key Findings

- **Five lecturers marking five scripts agreed closely enough to be called excellent.** The reliability check ran inside the EAP121 standardization meeting at Xi'an Jiaotong–Liverpool University, with five papers selected to represent a range of performances and five lecturers marking each of them with the finalized rubric.
- **The rubric that was marked was not the rubric the model wrote.** Before the meeting the team rewrote descriptors that separated bands by quantity rather than quality, replacing wording such as "some ideas" and "most ideas", and clarified that the 15 band demanded more than the 10 band.
- **One criterion came from the institution, not the model.** The language component was adapted from the English Language Center's Year 2 master descriptor, leaving ChatGPT-3.5 to draft only idea development, source use and application, and organization.
- **Face validity was argued from coverage, not tested.** The authors map the three drafted criteria onto the module's stated outcomes in academic reading, small-scale research and academic writing, and find each criterion covering part of the outcome set. The mapping is their reading of their own rubric.
- **The reported saving is editing time, not design time.** The authors state that generating the first draft shortened the start of the process and moved the effort into contextualizing and sharpening descriptors, which is a claim about workflow rather than about quality.
- **The design has no human-rubric arm.** No lecturer marked the same scripts with the rubric the module would otherwise have used, so the study cannot say whether the AI-drafted descriptors graded more consistently than the ones they replaced.

## What was actually compared

The prompt did most of the design work. Following a three-step framework, the team supplied the task description, the course objectives, a six-point scoring scale running from zero to twenty-five, and the three criteria, then asked for descriptors that described quality rather than quantity. The model was never asked to invent an assessment architecture; it was asked to write prose inside a frame that the program had already fixed. That matters for how the result should be read, because descriptor prose is the part of rubric design most amenable to drafting and the part least responsible for whether a rubric measures the right construct.

The comparison the study actually makes is between the AI-drafted rubric and a published standard for rubric quality, not between AI and human authorship. The [[assessment-validity|validity]] check is a coverage argument: the rubric is read against the module outcomes, criterion by criterion, and judged to address them. The reliability check is a marking exercise: five scripts, five raters, one rubric, one spreadsheet. The only place human authorship enters the instrument is the borrowed language criterion, and the only place human judgment enters the result is the revision pass that rewrote the vague descriptors. So "AI-generated" here describes where the first draft came from, and the tested object is a hybrid that a teaching team edited into shape.

That hybrid is also the study's most transferable finding. The failure mode the team hit is specific and predictable: the model produced bands distinguished by how much of something a script contained, and a rubric built that way cannot separate a script that develops two ideas well from one that develops six thinly. The revision was small in word count and large in consequence, because it converted a quantity scale into a quality scale.

## What an agreement figure can and cannot certify

As reported, the intraclass correlation was 0.935, computed with a built-in spreadsheet function and read against the benchmark the authors take from Koo and Li: a value above 0.9 counts as excellent. The appendix prints the two-factor analysis without replication behind it. Rater averages across the five scripts were 51.4, 54.4, 54.8, 55.4 and 53.4; script averages were 38.4, 58.8, 57, 78.4 and 36.8; the rater sum of squares was 49.04 against 5832.64 for scripts; and the rater factor gives F = 0.562127 with p = 0.693522. For context, the acceptable band the paper cites from Graham and colleagues runs from 0.80 to 0.90 for intraclass correlations.

Those appendix figures carry the interpretation. An intraclass correlation is a ratio of between-script variance to total variance, and this design maximized the numerator deliberately by choosing five papers that spanned the mark range. With scripts that far apart and raters that close together, a high value is close to the best case the instrument can produce; a normal cohort clustered around the middle of the scale would leave less between-script variance to work with and would not be expected to reproduce the figure. The same five-by-five table also cannot detect rater drift, and no confidence interval is reported, which matters at this sample size because the estimate is unstable in both directions.

The deeper limit is that agreement is not accuracy. Five markers can converge on the same misreading of a descriptor, and every statistic in the appendix would look identical if they did. Reliability says the rubric produces the same number twice; it says nothing about whether that number tracks the quality the module claims to measure, which is the construct question the authors set aside. Their own account of the revisions is the best evidence on that point: the descriptors were unclear enough, before editing, that markers would plausibly have applied them differently, and the revision is what made the agreement possible. That is a story about [[human-in-the-loop-ai|human editing]] rescuing a draft, not about a model producing a valid instrument.

## What this means for practice

- **Instructors.** Read a generated rubric at the boundaries between adjacent bands, and rewrite any pair that differs only in quantity words; that is where marks diverge in moderation, and it is where the drafts are weakest.
- **Assessment designers.** Give the model the criteria, score points and learning outcomes before asking for descriptors, and keep the outcomes visible while editing, because a rubric that reads well can still fail to cover the construct it is supposed to sample.
- **Program leaders.** Run every new rubric through a standardization meeting with scripts chosen to span the mark range, and keep the marking spreadsheet; agreement is only knowable after the fact, and a rubric that looks precise is not evidence that it grades consistently.
- **Researchers.** Report the coefficient with a confidence interval, the variance it was computed from, and the spread of the scripts, since a single high value on five hand-picked papers cannot separate a good rubric from a well-chosen sample.

## Limitations

- Five scripts, five raters, one module, one rubric, one institution. Nothing here establishes how the instrument would behave on a different task type, a larger cohort or a second campus.
- No human-authored rubric was marked in parallel, so the study cannot attribute the observed agreement to the AI drafting rather than to the standardization meeting, the borrowed language criterion or the revision pass.
- Face validity was judged by the authors against their own module outcomes, with no independent panel of EAP specialists and no student reading of the descriptors.
- Scripts were selected to represent a range of performances, which raises between-script variance and tends to inflate agreement relative to an unselected cohort.
- The model was ChatGPT-3.5 working from a fixed prompt; later models, other prompts and unconstrained prompting are untested, and the authors note they could not assess whether training data favors particular writing styles.
- The correlation was computed with one spreadsheet function, without a confidence interval, a generalizability analysis or any check on rater drift across the meeting.

## Citation

Wang, A., & Wang, J. (2026). [*Evaluating the validity and reliability of AI-generated rubrics for EAP assessments: A case study in a transnational university*](https://doi.org/10.3828/dap.2026.14). *Developing Academic Practice*.
