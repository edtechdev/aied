---
title: "Do Critical Questions Improve Argument Evaluation? An Experimental Study"
created: "2026-12-25T09:08:58-05:00"
updated: "2026-12-25T09:08:58-05:00"
type: article
authors: ["Calvo Figueras, B.", "Ruiz-Dolz, R.", "Seyfried, C.", "Agerri, R."]
published: "2026-12-24"
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.41090"
source_url: "https://arxiv.org/abs/2612.41090"
sources: ['raw/papers/calvo-figueras-critical-questions-argument-evaluation-2026.md']
source_depth: full text
confidence: medium
evidence_context: non_educational
page_kind: [evaluation]
research_method: [experiment]
audience: [instructors, instructional designers, educational technology developers, researchers]
foundations: [critical-thinking]
pedagogy: [metacognition]
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [assessment]
methods: [quantitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-25"
    agent: hermes-agent
---

> **Synthesis:** Calvo Figueras, Ruiz-Dolz, Seyfried, and Agerri (2026) ran a three-phase online experiment with 201 UK adults to test whether suggesting critical questions helps people judge the strength of arguments. Critical questions name the assumptions, evidence gaps, or inferential links that could weaken a claim without telling the reader the answer. Participants who chose from suggested questions during the intervention rated arguments more accurately than before and more accurately than a control group, while participants who relied on their own questions were critical only about two in five of the time. Exposure to good questions did not make participants better at writing their own, and gains did not persist to the unaided post-test. The authors argue that AI systems can support [[critical-thinking|critical thinking]] by prompting with critical questions rather than replacing judgment, while learning to ask such questions may need more than a single session. The experiment was conducted with general adults outside any classroom, so educational use is an application to be tested.

## Key Findings
1. **Suggested critical questions improved evaluation.** After choosing among proposed critical questions, participants rated argument strength more accurately than before, and the gain significantly exceeded the control group's.
2. **Receiving questions worked better than writing them.** Participants' own questions were critical in only 38% of cases, and the commonest failure was probing the conclusion or best action instead of the link between premises and conclusion.
3. **One session did not teach question generation.** The share of critical questions participants wrote was unchanged after exposure to suggested ones, and the post-test gain in evaluation was no longer significant.
4. **Rating changes tracked helpful reasoning.** Participants changed a rating on more than two-thirds of arguments after questioning, and most changes moved toward the expert rating.
5. **More critical questions went with better ratings.** Within the task, participants who wrote a higher share of critical questions rated arguments more accurately, though the association was weak.
6. **Hinting shaped judgment without replacing it.** Suggested questions directed attention to weak spots participants rarely found on their own, including ones they had ignored when writing questions themselves.

## How the experiment worked

The study recruited 201 UK-resident native English speakers through Prolific, balanced by sex and university education, paid eight pounds for a median of 39 minutes. Each participant worked through 18 arguments across three phases of six, drawn from a pipeline of everyday situations and arguments. For each argument they rated its strength, asked questions of a [[conversational-ai|chatbot]] to learn more, then re-rated it while ticking which answers influenced them. The experimental group (103 participants) selected four suggested critical questions during the middle phase; the control group wrote their own throughout. Critical questions came from a curated set blending argumentation-scheme questions with LLM-generated ones. Accuracy was scored against expert gold ratings, and convergence measured how close a rating sat to the group median. The protocol was pre-registered with a power analysis targeting 200 valid submissions.

## What suggested questions changed

During the intervention, the experimental group's accuracy rose from 0.70 to 0.76 while the control group moved only from 0.70 to 0.71, and the difference held in mixed models controlling for covariates. Convergence deviation fell from 0.70 to 0.58 in the experimental group, but the between-group test on that metric did not reach significance, which the authors treat as limiting the convergence claim. By the third phase, accuracy in the experimental group stood at 0.72 and no longer differed significantly from phase one or from the control group. The share of critical questions written by participants was flat from start to finish: 40.27% before and 39.58% after in the experimental group, with no difference from control. An exploratory subgroup pattern suggested university-educated participants improved slightly while others declined, but the authors call it hypothesis-generating and underpowered.

## Why asking is harder than recognizing

A manual analysis of non-critical questions found that about four in five were not attempts to evaluate the argument at all: participants asked about the conclusion, the price of a product, or which action to take, rather than whether the stated reason supported the claim. The authors argue this failure mode is more dangerous than silence because it looks like scrutiny while leaving the actual weak point untouched. Questions that were frequently clicked when suggested were often rarely written unprompted, showing that recognition and generation are different skills. For [[human-in-the-loop-ai|human-in-the-loop]] design, the result implies that an AI can supply candidate critical questions and leave evaluation to the learner; for [[critical-thinking|critical thinking]] instruction, it implies that generating such questions needs explicit, sustained teaching rather than brief exposure.

## What this means for practice

- **Instructors.** When students evaluate a claim, supply candidate critical questions instead of a verdict, and ask which premise or inferential link would change their judgment.
- **Instructional designers.** Build question menus into argument-evaluation tasks, then teach students explicitly to interrogate the reasoning link rather than the conclusion or the best action.
- **Educational technology developers.** Design [[conversational-ai|AI tools]] that prompt with critical questions and leave the final rating to the user, rather than producing a judgment for them.
- **Researchers.** Test whether spaced, scaffolded practice produces durable gains in writing critical questions and transfers to subject-matter learning, since a single session did not.

## Limitations

- The experiment used 201 UK-resident adults on Prolific, paid for participation outside any educational setting, so classroom claims remain untested applications.
- Suggested questions were manually curated from LLM-generated and argumentation-scheme sets rather than generated live, and a chatbot answered questions with occasional unrequested information.
- The intervention was one session of six arguments, and the convergence result disagreed between within-group and between-group tests.
- The university-education moderation was an exploratory, not preregistered analysis, and neither subgroup change reached significance on its own.
- Arguments were synthetically generated with LLM assistance and analyzed question by question rather than as a combined body of evidence.

## Citation

Calvo Figueras, B., Ruiz-Dolz, R., Seyfried, C., & Agerri, R. (2026). [*Do Critical Questions Improve Argument Evaluation? An Experimental Study*](https://arxiv.org/abs/2612.41090). arXiv:2612.41090.
