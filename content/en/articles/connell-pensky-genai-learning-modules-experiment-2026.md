---
title: "Can asynchronous learning modules about generative AI increase students’ knowledge, skills, and self-efficacy for genAI?"
created: "2026-12-23T07:23:48-05:00"
updated: "2026-12-23T07:23:48-05:00"
type: article
sources: ['raw/papers/connell-pensky-genai-learning-modules-experiment-2026.md']
authors: ["Allison E. Connell Pensky", "Lydia E. Eckstein", "Michael C. Melville", "Laura O. Pottmeyer", "Zach Mineroff", "Avi Chawla", "Judy Brooks", "Chad Hershock", "Marsha C. Lovett"]
venue: "Computers & Education"
published: "2026-09"
doi: "10.1016/j.compedu.2026.105640"
source_url: "https://doi.org/10.1016/j.compedu.2026.105640"
source_depth: full text
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
audience: [instructors, administrators, curriculum designers, researchers]
level: [higher ed]
foundations: [ai-literacy]
pedagogy: [self-efficacy]
technology: [generative-ai, llm, prompt-engineering]
assessment: [learning-gains, self-report-measures]
methods: [rct, quantitative-research]
ethics: [differential-effects-across-learner-groups]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-23"
    agent: hermes-agent
verified: [citation, numbers, links]
---

> **Synthesis:** Connell Pensky et al. (2026) ran a [[rct|cluster-randomized field experiment]] with 1,368 students in 65 course sections at a private Northeastern US university, testing a 90-minute asynchronous set of four [[generative-ai|generative AI]] learning modules embedded in existing courses. Randomization was at the section level; sections assigned to control received the modules after the post-test. Students completed pre- and post-tests of genAI knowledge and [[self-efficacy|self-efficacy]], plus two authentic tasks scored with rubrics: writing a prompt and evaluating AI output. The modules improved knowledge of how [[llm|large language models]] work, raised self-efficacy and [[prompt-engineering|prompt-engineering]] scores, and closed a baseline self-efficacy gap between male and female students. [[quantitative-research|Quantitative]] analyses found gains to be equitable across [[differential-effects-across-learner-groups|demographic groups]], with that one exception. Knowledge of responsible and ethical use and the detection of bias in AI output did not improve. The [[learning-gains|learning gains]] rest on short-term tests after one 90-minute dose at one institution, while the self-efficacy items and the student survey are [[self-report-measures|self-reported]].

*Cluster-randomized experiment with 1,368 students in 65 course sections at one US university; outcomes were short-term tests and rubric-scored tasks, not long-term behavior.*

## Key Findings

1. **The modules improved students' knowledge of how large language models work.** On the 4-item "how LLMs work" knowledge score, treatment students improved more than control students from pre- to post-test. On the aggregate knowledge score, treatment students scored higher overall, with no time-by-condition interaction.
2. **Self-efficacy rose in both groups, but much more in treatment.** Both conditions reported greater confidence at post-test, with a much larger increase in the treatment group.
3. **Prompt engineering improved while the control group did not move.** In a 174-student subsample, rubric scores for writing prompts rose in treatment and were flat in control. The largest gains were for assigning a role (25.5 points), naming an audience (31.4 points) and imposing constraints (20.4 points).
4. **Only two aspects of output evaluation improved.** Students in treatment mentioned checking sources and facts more often after the modules. They did not more often raise the possibility of bias, and the aggregate evaluation score did not improve more than control.
5. **Knowledge of responsible and ethical use did not improve.** Control students caught up with the treatment group on this score by the post-test, possibly because courses covered the topic in the first week.
6. **Gains were broadly equitable, and one baseline gap closed.** No three-way interaction appeared by sex, race or ethnicity, first-generation status, student level or discipline for the outcomes where the modules helped. A time-by-condition-by-sex interaction for self-efficacy showed men scoring higher initially in treatment; that gap disappeared at post.
7. **Students began with unequal prior knowledge.** At baseline, knowledge differed by birth sex, student level, first-generation status and academic discipline; first-year undergraduates scored below graduate students on knowledge and prompt engineering.

## How the experiment was run

The study recruited instructors at a mid-sized private university in the northeastern United States through an open call before the fall 2024 semester. Instructors had to be the instructor of record, teach at least 15 students, attend an onboarding session and accept implementation fidelity. In total 46 instructors, 53 courses and 65 sections took part. Sections were [[rct|randomly assigned]] to treatment (33 sections) or control (32 sections), with sections taught by the same instructor kept in one condition to protect fidelity. Of 2,181 invited students, 1,964 provided a data point; after removing 109 duplicates and requiring both tests, 1,368 students were analyzed (610 control, 758 treatment).

The intervention was four sequential modules embedded in the learning management system: how genAI works, ethics and concerns, opportunities and risks for students, and responsible use. Content included text, video and learn-by-doing activities with immediate feedback, scaled to Bloom's levels from recall questions to critique and authentic tasks. Students needed 90 to 120 minutes for thoughtful completion; modules unlocked in order. The pre- and post-tests were delivered in fixed 48-hour windows during the first week of classes. Treatment students completed the modules between the two tests; control students received the modules after the post-test closed, so no group was withheld the material.

Measures covered three domains. Knowledge used multiple-choice items and a matching task, with items authored as isomorphic pairs split across two test forms; the overall score was out of 9 items. Skills used two authentic tasks: writing a prompt for a presentation scenario, scored on five rubric criteria, and evaluating a ChatGPT argument with citations, scored for fact-checking, source-checking and awareness of bias. Self-efficacy used 11 confidence items on a 0–100 scale, with internal consistency of .88 at pre-test and .94 at post-test. A random 174 students had their skills responses scored by two researchers across conditions and time points.

## What moved, and what did not

Students in treatment had higher knowledge scores on the "how LLMs work" objective than control students at post-test, with both groups improving. The responsible-use knowledge objective behaved differently: both groups improved, but control students improved more, so the two conditions were equivalent at post-test. The authors suggest coursework in the first week or other exposure may have raised knowledge for both groups, and that a stronger intervention or a more sensitive measure may be needed for ethical knowledge.

For [[prompt-engineering|prompt-engineering]] skills, the subsample findings were specific. Students at pre-test did well at naming the task (62.2%) and purpose (47.9%) of a prompt, and poorly at assigning a role (6.1%) and adding constraints (5.3%). After the modules, treatment students improved on role, audience, purpose and constraints, while control students did not. On output evaluation, treatment students more often argued for fact-checking (91.9% versus 80.5% at post) and source-checking (67.4% versus 41.4%), with no difference for identifying bias (15.1% versus 23.0%).

[[self-efficacy|Self-efficacy]] showed the largest interaction: both groups rose, but treatment students rose far more. Because the baseline gender gap in self-efficacy was present in the treatment group before the modules and absent after them, the authors point to the modules as narrowing that gap. Across other demographic variables no three-way interactions emerged on the outcomes the modules improved. The authors caution that students at a university strongly oriented to technology may start unusually confident and capable, and that effects may differ at institutions serving different populations.

## What the findings mean for higher education

The authors argue that a short, portable, asynchronous intervention can develop foundational genAI competency across a whole campus without depending on individual instructors or academic disciplines. They suggest embedding such modules in orientation requirements or first-year seminars, and offering parallel training for instructors through workshops, communities of practice or institutional guidance. They are explicit that the training package was delivered whole: the study cannot say which modules produced the gains. They also note that the 90-minute dose is a minimal exposure, that retention is unknown, and that LLM capabilities change quickly, so content and assessments will need iterative revision. The modules were updated after the study and are available through the university's open learning platform.

## What this means for practice

- **Instructors.** A short asynchronous module with active practice and immediate feedback improved prompt skills where lecture alone often does not; set aside course time for it rather than assuming students learn prompting from web-search habits.
- **Curriculum and first-year program designers.** Embed genAI competency training early, since students arrive with unequal prior knowledge by year, first-generation status and discipline. The modules are designed to be adopted across departments.
- **Administrators and teaching centers.** Short open modules can complement instructor training and reduce reliance on individual faculty. Plan for updated content and repeated assessment as models change.
- **Researchers.** Test specific modules separately, measure retention and behavior, and replicate at institutions with different student populations. The nulls for bias detection and ethical knowledge deserve follow-up with stronger instruction.

## Limitations

- **One institution, one semester, first-week dosing.** Data came from one US university in August 2024; students at other institutions may differ in baseline competency, and the 90-minute intervention was necessarily limited in content.
- **The package was tested, not its parts.** Results describe four modules delivered together and cannot isolate which module or activity produced which gain.
- **Short-term and knowledge-focused.** Outcomes were immediate pre- and post-tests and a one-time authentic task; retention, transfer, longer-term behavior and how gains interact with later advanced use are unknown.
- **Control students also improved.** Control-group gains suggest pervasive assessment or retrieval effects and other exposure, which makes the net effect of the modules look smaller than the raw improvement.
- **Skills scoring covered a subsample.** The two authentic tasks were scored for 174 students, and the third equity analysis for demographic moderation had limited power for some groups.

## Citation

Connell Pensky, A. E., Eckstein, L. E., Melville, M. C., Pottmeyer, L. O., Mineroff, Z., Chawla, A., Brooks, J., Hershock, C., & Lovett, M. C. (2026). [*Can asynchronous learning modules about generative AI increase students’ knowledge, skills, and self-efficacy for genAI?*](https://doi.org/10.1016/j.compedu.2026.105640). *Computers & Education, 250*, 105640. https://doi.org/10.1016/j.compedu.2026.105640
