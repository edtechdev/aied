---
title: "Mathematics Teacher Interaction Styles with Generative Artificial Intelligence: Personalization in Word-Problem Design"
created: "2026-12-14T04:58:00-05:00"
updated: "2026-12-14T05:12:10-05:00"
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
page_kind: [evaluation]
research_method: [user study]
audience: [researchers, instructors]
---

> **Synthesis:** Beauchamp, Walkington, and Pruitt-Britton watched seven seventh-grade teachers spend two 120-minute sessions rewriting Illustrative Mathematics word problems with ChatGPT-4.0, then gave the results to 534 students and asked how interesting each problem was and how closely it matched their interests. Three styles emerged — teacher-dominated rigid, AI-dominated passive prompt, and human-AI collaborative — but they did not track student ratings: the most controlling teacher and the most delegating teacher produced almost identically negative intercepts. The paper's argument is a distinction rather than a typology: what matters is whether the teacher keeps **epistemic** authority, responsibility for judging mathematical, contextual, and pedagogical fit, while granting the model **generative** authority to propose contexts. Collaboration is an allocation pattern that shifts problem by problem, not a midpoint on a control dial.

## Key Findings

1. Seven seventh-grade teachers across five districts completed two 120-minute ChatGPT-4.0 sessions, posing an average of 20.3 problems each for 144 personalized problems, later delivered to 534 students through ASSISTments.
2. Thematic analysis of prompt logs and think-alouds sorted them into three styles: Teacher-Dominated Rigid (Teachers D and E), AI-Dominated Passive Prompt (F and G), and Human-AI Partnership Collaborative Personalization (A and C).
3. Control did not track ratings: Teacher D's intercepts sat near the mean (0.007 interestingness, 0.063 closeness) while Teacher E's were substantially negative (−0.203 and −0.191), though both tightly constrained the model.
4. Delegation was equally uninformative: Teacher G, fastest at 2.73 prompts and 2.19 minutes per problem, had strongly negative intercepts (−0.200 and −0.182); Teacher F, slowest at 6.62 prompts and 4.42 minutes, had slightly positive ones (0.104 and 0.034).
5. The two collaborative teachers held the highest interestingness intercepts — Teacher A at 0.173, also the highest closeness (0.167), and Teacher C at 0.021 and −0.059.
6. Students' 1–5 ratings averaged 2.51 over 53 rated problems, and teacher intercepts spanned roughly −0.2 to 0.2, about plus or minus one-sixth of a standard deviation.
7. The styles differed in what teachers did to the prompt: rigid teachers pre-specified names, brands, prices, and wording (Teacher D gave 21.2% of moves to readability and 15.15% to inserting names), while collaborative teachers alternated soliciting and evaluating.

## How the three styles differ in what the teacher does to the prompt

The rigid style is a teacher using the model as a text editor with a chat window. Teacher D entered with the personalization already decided and constrained everything downstream — "change the name Zander to Jayden," "combine the first two sentences" — with 0% of her coded moves on contextual realism and 3.03% on mathematical accuracy, consistent with her priority that "the lengthier the word problem, the less interested they get." Teacher E controlled a different surface: 47.62% of her moves concerned unrealistic numbers and 23.81% supplied popular-culture references, with none on age, location, readability, or accuracy. Her repeated "nice try" responses to the model's Spotify song counts show the cost — she fixed the numbers herself through increasingly specific prompts instead of naming the defect.

The AI-dominated style inverts the allocation without removing the teacher. Teacher G supplied a category rather than a reference, asking for problems "about food" or "about animals" and re-requesting brainstormed lists rather than intervening, with 17.78% of moves on student locations. Teacher F handed over context selection but fenced off the mathematics — "I don't want to compromise the math that they are doing" — asking for contexts "relevant to Middle School students' interests" without naming one, then redirecting when the model stalled ("Change this to the Winnebago County Fair"); his moves split between AI-determined references (10.96%) and teacher-generated ones (12.33%).

Collaboration keeps the judgment and lends out the generation. Teacher A added her own references in 17.54% of moves and let the model add them in 10.53%, spending 17.54% on contextual realism and 14.04% on student age. Converting a baby-giraffe weight problem into football, she asked ChatGPT to "change this problem for me, to be about football instead," then questioned whether using a person's weight was appropriate, whether 19 points per game was realistic (it "may be a little low"), and whether the answer would be an integer. Teacher C ran the same loop on a custom phone case (19.42% of moves on realism, 18.45% on unrealistic numbers), having the model check the typical size of an iPhone case first. Both are [[problem-solving]] design work: the context moves, the mathematical structure must survive, and the teacher checks that it did.

## What the student ratings actually measured

The outcome is narrower than the framing implies. Students answered two items — "how interesting did you find this last problem?" and "how closely did this problem match things you are interested in?" — on a 1–5 scale, after roughly one-third of the problems, for 53 of the 144 problems. Those 53 ratings averaged 2.51 (SD = 1.26), and the per-teacher problem counts varied widely around the mean of 20.3 (SD = 8.1). Those items measure perceived interestingness and closeness of fit; they do not measure learning, and the authors say performance data were too complex to model.

What they support is a teacher-level signal. Mixed-effects models used curriculum unit as a fixed effect and teacher identifier as a random intercept, so each number says whether one teacher's problems landed above or below the mean for that unit; the intercepts ran about −0.2 to 0.2, one-sixth of a standard deviation, which the authors call exploratory.

One design detail complicates reading them as a verdict on prompts: students chose one of three broad topics their teacher had picked, and that choice persisted for a whole assignment, so an intercept mixes prompt quality with whether the topic menu fit that class. Teacher E and Teacher G, the two ends of the control continuum, landed within a few hundredths of each other on both items.

## Generative authority is not epistemic authority

The portable claim is the split between two authorities a control dial conflates. Generative authority is latitude to propose contexts, references, quantities, and representations; epistemic authority is responsibility for deciding whether those proposals belong in the final task. Teacher A neither predetermined the football problem's features nor accepted the model's version of them, and the paper reads her highest intercept (0.173) as a signal about that arrangement rather than the tool.

This reframes [[teacher-role]] in a way prompt training misses. Under AI-TPACK, operating the model is not knowing when its output should enter instruction; the rigid teachers had technical fluency and spent it implementing decisions already made, which the authors read as limited sharing of agency rather than strong [[teacher-ai-competency|teacher AI competency]]. The AI-dominated teachers show the mirror image: a model can produce a context that is topical but shallow, which helps explain why interest-related contexts did not reliably feel close. Read against [[personalized-learning]] work on depth, grain size, and ownership, the question is not whether a context mentions an interest but how specifically it represents one. The study also qualifies a familiar [[math-education]] inference: more teacher control is not automatically better, and more reliance on the model is not automatically worse.

## What this means for practice

- **Teach the evaluation move, not the prompt trick.** The collaborative teachers differed in what they checked after generation — integer solutions, plausible point totals, the size of a phone case — so coaching that stops at templates leaves the load-bearing skill untouched.
- **Name the defect instead of rewriting around it.** Teacher E spent nearly half her moves (47.62%) on unrealistic numbers and still fixed them by hand; telling the model its song count was implausible is cheaper, and it is what the collaborative teachers did.
- **Check one concrete referent per problem.** A problem about football can miss a student who cares about one team, so specificity, not the topic label, is what the ratings track.
- **Treat topic menus as design.** Because students chose one of three teacher-selected topics for a whole assignment, the menu bounds how personal any single problem can feel.

## Limitations

- Seven teachers in one grade band across five districts is a case-study sample; the three styles interpret these transcripts rather than constitute a validated typology.
- The outcome is students' 1–5 ratings of interest and closeness, not learning; performance variation was too complex to model, so nothing here shows that better-rated problems taught more.
- Effects are small (−0.2 to 0.2, one-sixth of a standard deviation) and only 53 of the 144 problems were rated, sampled at about one-third to limit student fatigue.
- Styles were assigned by a single coder from the larger coding team, with the team lead reviewing for clarity and appropriateness; no independent coding or inter-rater reliability is reported.
- The results profile six of the seven teachers, with Teacher B appearing in only one comparison, so the account does not document how every case was classified.
- The source is an unrefereed Research Square preprint posted 18 November 2026, with qualitative data available only from the corresponding author.

## Citation
Beauchamp, T., Walkington, C., & Pruitt-Britton, T. (2026). [Mathematics Teacher Interaction Styles with Generative Artificial Intelligence: Personalization in Word-Problem Design](https://doi.org/10.21203/rs.3.rs-11210562/v1). Research Square preprint.
