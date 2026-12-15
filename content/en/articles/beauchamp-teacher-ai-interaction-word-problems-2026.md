---
title: "Mathematics Teacher Interaction Styles with Generative Artificial Intelligence: Personalization in Word-Problem Design"
created: "2026-12-14T04:58:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
authors: ["Beauchamp, T.", "Walkington, C.", "Pruitt-Britton, T."]
published: "2026"
venue: "Research Square preprint"
source_url: "https://doi.org/10.21203/rs.3.rs-11210562/v1"
doi: "10.21203/rs.3.rs-11210562/v1"
discipline: [math education]
level: [middle school]
pedagogy: [problem-solving]
technology: [personalized-learning, generative-ai, llm]
foundations: [ai-education, teacher-role]
methods: [qualitative-research, quantitative-research]
sources: ['raw/papers/beauchamp-teacher-ai-interaction-word-problems-2026.md']
confidence: low
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
page_kind: [evaluation]
research_method: [user study]
audience: [researchers, instructors]
---
> **Synthesis:** Beauchamp et al. (2026) watched seven seventh-grade [[math-education|mathematics]] teachers spend two long sessions rewriting word problems with [[generative-ai|ChatGPT]] so the problems would fit students' interests, then had 534 students rate how interesting the problems were and how closely they matched their interests. Three ways of working emerged: teacher-dominated rigid, AI-dominated passive prompt and [[human-ai-collaboration|human-AI collaborative]]. The styles did not sort neatly by who controlled the prompt: the most controlling and the most delegating teacher drew almost identically negative student ratings, while the collaborative teachers drew the highest. The authors' portable claim is a distinction: generative authority — latitude to propose contexts — can be delegated, while epistemic authority, judging whether a proposal belongs in the task, should stay with the teacher. Students rated interest, not learning.

## Key Findings

1. **Three ways of working, not one control dial.** Some teachers pre-specified names, brands and wording; some handed over the context and let the model fill it; some did both, keeping judgment while lending generation.
2. **Control did not track how students rated the problems.** The most controlling and the most delegating teacher produced similarly negative ratings, while the collaborative teachers drew the highest ones.
3. **Collaborative teachers judged while they lent.** They let the model propose contexts, then checked whether numbers, names and situations were realistic and mathematically faithful.
4. **Teachers differed in what they did to the prompt.** Rigid teachers decided the [[personalized-learning|personalization]] first and corrected the model afterwards; AI-dominated teachers supplied a category and accepted whatever came back.
5. **Students rated interest, not learning.** Two questions asked how interesting a problem was and how well it matched students' interests, so the study cannot show that better-liked problems taught more.
6. **The finding is about patterns across a lesson, not one prompt.** Each teacher's problems were rated against the [[curriculum-design|curriculum]] unit, so the comparison is between habits of practice rather than single outputs.
7. **Generative authority is not epistemic authority.** A teacher can delegate the creation of contexts without delegating the judgment of whether they belong in the task.

## What the teachers did

Seven seventh-grade mathematics teachers from five school districts took part. Each spent two 120-minute sessions using ChatGPT-4 to personalise Illustrative Mathematics word problems to their students' interests, producing 144 problems in total. They taught roughly 534 seventh-grade students, who rated the problems they received; the study treats each teacher as an individual case and coded the transcripts of teacher-model interactions for what the teacher did to the context, the mathematics and the realism of the result.

The outcome was narrow. Students answered two items on a five-point scale, asking how interesting the last problem was and how closely it matched things they were interested in. Those items measure perceived interestingness and closeness of fit; they do not measure learning, and the authors say performance data were too complex to model. Each teacher's ratings became a teacher-level intercept, expressed as how far that teacher's problems sat above or below the mean for the curriculum unit. The intercepts ran from about minus to plus 0.2 and the authors call them exploratory.

## Three styles, and why control did not predict ratings

The rigid style is a teacher using the model as a text editor with a chat window. One rigid teacher entered with the personalization already decided and constrained everything downstream — "change the name Zander to Jayden," "combine the first two sentences" — spending almost no moves on contextual realism or accuracy. Another spent nearly half her moves on unrealistic numbers and a quarter on popular-culture references, then fixed the numbers herself instead of naming the defect.

The AI-dominated style inverts the allocation without removing the teacher. One teacher supplied a category rather than a reference, asking for problems "about food" or "about animals," and re-requested brainstormed lists rather than intervening. Another handed over context selection but fenced off the mathematics — "I don't want to compromise the math that they are doing" — asking for contexts "relevant to [[secondary-education|Middle School]] students' interests" without naming one, then redirecting when the model stalled.

Collaboration keeps the judgment and lends out the generation. One teacher added her own references and let the model add others, spending her moves on contextual realism and student age. Converting a baby-giraffe weight problem into football, she asked the model to make the change, then questioned whether using a person's weight was appropriate, whether the point total was realistic, and whether the answer would be an integer. That is [[problem-solving|problem-solving]] design work: the context moves, the mathematical structure must survive, and the teacher checks that it did. The collaborative teacher drew the highest ratings, but a rigid teacher and the most delegating teacher carried almost identical negative intercepts on both items: control in either direction did not predict how students rated the result.

## What the ratings can and cannot say

Read as a verdict on prompts, the intercepts mislead. Students chose one of three broad topics their teacher had selected, and that choice persisted for a whole assignment, so a teacher's value mixes the quality of the prompt with whether the topic menu fit that class. The patterns are the finding: the collaborative teachers drew the strongest positive ratings, which the authors read as a signal about an arrangement that let the model propose and the teacher judge.

That reframes the [[teacher-role|teacher's role]] in a way prompt training misses. Under [[tpack|AI-TPACK]], operating the model is not knowing when its output should enter instruction. The rigid teachers had technical fluency and spent it implementing decisions already made, which the authors describe as limited sharing of [[agency|agency]] rather than strong [[teacher-ai-competency|teacher AI competency]]. The AI-dominated teachers show the mirror image: a model can produce a context that is topical but shallow. The study also qualifies a familiar inference: more teacher control is not automatically better, and more reliance on the model is not automatically worse.

## What this means for practice

- **Instructors.** Teach the evaluation move, not the prompt trick. Collaborative teachers differed in what they checked after generation — integer solutions, plausible totals, the size of a phone case — so coaching that stops at templates misses the load-bearing skill.
- **Instructors.** Name the defect instead of rewriting around it. One teacher fixed unrealistic numbers by hand through ever more specific prompts; telling the model its song count is implausible is cheaper.
- **Instructional designers.** Check one concrete referent per problem. A football problem can miss a student who cares about one team, so specificity, not the topic label, is what the ratings track.
- **Instructional designers.** Treat topic menus as design. Students chose one of three teacher-selected topics for a whole assignment, so the menu bounds how personal any one problem can feel.
- **Mathematics coaches.** Model the difference between asking the model for options and accepting them, and keep the judgment of mathematical and contextual fit with the teacher.

## Limitations

- Seven teachers in one grade band across five districts is a case-study sample; the three styles interpret these transcripts, not a validated typology.
- The outcome is students' ratings of interest and closeness, not learning; performance variation was too complex to model, so nothing here shows that better-rated problems taught more.
- Effects are small and exploratory, and only about a third of the problems were rated, sampled to limit student fatigue.
- Styles were assigned by a single coder, with the team lead reviewing for clarity; no independent coding or inter-rater reliability is reported.
- The results profile six of the seven teachers, with one teacher appearing in only one comparison, so the account does not document how every case was classified.
- The source is an unrefereed Research Square preprint, with [[qualitative-research|qualitative data]] available only from the corresponding author.

## Citation

Beauchamp, T., Walkington, C., & Pruitt-Britton, T. (2026). [Mathematics Teacher Interaction Styles with Generative Artificial Intelligence: Personalization in Word-Problem Design](https://doi.org/10.21203/rs.3.rs-11210562/v1). Research Square preprint.
