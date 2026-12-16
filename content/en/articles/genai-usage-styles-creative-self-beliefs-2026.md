---
title: "The Influence of Generative AI Usage Styles on Creative Self-Beliefs: Findings from a Longitudinal Study in Design Education"
created: "2026-09-18T14:20:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
foundations: [design-thinking, human-ai-collaboration, learner-identity]
pedagogy: [creativity, self-efficacy, student-engagement]
technology: [generative-ai, llm]
methods: [quantitative-research]
research_method: [longitudinal study, survey]
level: [higher ed]
audience: [researchers, instructors, instructional designers]
page_kind: [evaluation]
discipline: [design education]
sources: ['raw/papers/genai-usage-styles-creative-self-beliefs-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Okamoto and Inasaka ask whether [[generative-ai|generative AI]] use changes Creative Self-Beliefs (CSB) in [[design-education|design education]], and whether any effect depends on how AI is used rather than whether it is used at all. Sixty-four third-year students in a Display Design Theory and Practice course completed three hand-drawn design sprints under three conditions, no AI (Assignment 1), mandatory AI (Assignment 2) and optional AI (Assignment 3), with CSB measured at four time points (T0–T3) as Creative [[self-efficacy|Self-Efficacy]] (CSE) and Creative Personal Identity (CPI). Using AI was not associated with CSB gains: mean CSE and CPI both rose slightly across the four waves, but a mixed-effects model found no significant time, group or interaction effects on CSE and only a marginal effect on CPI at the final wave. Style mattered instead: students who valued asking AI for feedback or summarizing meaning gained more, while delegating idea generation to AI did not separate them at all. Students overwhelmingly read AI as a way to finish tasks faster, not as a [[creativity|creativity]] aid. The takeaway is that AI's route to creative self-belief runs through reflective, feedback-oriented use rather than through handing creative work over.

## Key Findings

1. **The sample is small, one course, four waves.** One hundred and twenty third-year [[undergraduate-education|undergraduates]] took the course, but only the 64 who completed all four [[self-report-measures|questionnaires]] (T0 before Assignment 1, then T1–T3 after each sprint) entered the analysis, split at T3 into an optional-use group (n = 30) and a non-use group (n = 34).
2. **AI use on its own predicted nothing.** In the mixed-effects model with participant random effects, CSE showed no significant effect of group, of time or of their interaction; CPI showed only a marginal effect at the final wave, with no group difference.
3. **Gains were explained by baseline, not by AI.** Regressing change scores on AI use and baseline showed AI use had no significant effect, while baseline scores carried significant negative coefficients — a ceiling effect rather than a treatment effect.
4. **Descriptively, belief rose after the phase when AI was optional.** Mean CSE was roughly flat across the two compulsory phases and rose at the final optional phase, and mean CPI followed the same shape, with the dip falling where AI use was required rather than where it was chosen.
5. **Non-users gained more than users.** Non-users rose steadily on both measures across the four waves, while AI users moved only slightly on CSE and stayed flat on CPI; users also started lower, suggesting students with weaker initial CSE were likelier to take up AI when it became optional.
6. **Students valued AI for ease, not for creativity.** A Mann–Whitney U comparison found a significant difference only for "I find it easier to proceed with tasks when using ChatGPT"; [[technology-acceptance-model|perceived usefulness]] for one's own creativity and intention to continue use did not differ.
7. **Idea generation dominated the reported usage styles.** At T2, participants picked idea generation far more than any other style, with organizing premises, research and question generation next and role-playing last; among T3 users idea generation stayed top, role-playing roughly doubled and question generation fell sharply.
8. **Feedback-seeking predicted persistence with AI.** Comparing T2 usage categories against continued use at T3 with Pearson's chi-square, only "requesting feedback" was significant, chosen by about a third of continued users against about one in seven of those who stopped.
9. **Two usage styles separated the CSE gains.** Among T3 users, ΔCSE was higher for those who rated requesting feedback useful and for those who valued summarizing meaning, with every other style non-significant; for ΔCPI only idea generation and summarizing meaning reached marginal levels.

## How the study distinguishes AI usage styles

The design rests on the argument that "use versus non-use" is the wrong independent variable for a technology that can be an idea generator, a search substitute, a feedback partner or a meaning-making interlocutor. The authors measure styles with a multiple-response item asking which of seven uses students found helpful, labeled A to G: idea generation, organizing premises, role-playing, question generation, requesting feedback, research and summarizing meaning. Each option maps to an AI usage guideline distributed in class before Assignment 2, so the categories are the [[pedagogy|pedagogy]]'s own vocabulary rather than a survey scale.

CSB itself is measured with an established eight-item instrument, three items for CSE ("I am good at coming up with new ideas") and five for CPI ("I think I am a creative person"), each on a 7-point Likert scale. A separate three-item attitudes scale taps perceived usefulness for creativity, ease of task progression and intention to continue. Because the authors work from a [[creativity|mini-c]] view of creativity as personally meaningful interpretation rather than socially recognized production, they read a framing statement about everyday creativity to students before every wave, following evidence that framing shifts whether creativity is seen as malleable.

## The longitudinal design and sample

The setting is a single third-year course at Chiba Institute of Technology in which students ran design sprints: thirty minutes generating textual idea seeds, sixty minutes developing at least five into concepts with visual representations, then refining one into a presentation panel, all hand-drawn. Assignment 1 (October 2023) prohibited AI, Assignment 2 (23 October 2023) required it, and Assignment 3 (11 December 2023) left it optional. This sequencing is what lets the paper separate mandatory exposure from voluntary uptake, and it is why belief dips at T2 and rises at T3 in the descriptive series.

Attrition is substantial and structural: 120 students participated, 64 completed all four surveys, so the analyzed picture is the committed half of the cohort. Analyses run in R include mixed-effects models with participant random effects, the Mann–Whitney U test for attitudes, McNemar's test for within-user change in usage styles between T2 and T3, chi-square for style-to-continuation links, and per-style comparisons of change scores with Cliff's δ as effect size. [[qualitative-research|Qualitative]] free-text responses at T3 supplement the numbers.

## Results: AI use versus AI usage style

The study's headline is a null on use and a signal on style. Whether a student used generative AI, and whether the class was required to, did not explain movement in [[self-efficacy|creative self-efficacy]] or creative personal identity; the only near-miss was a marginal CPI main effect at T3. Within the subgroup of users, however, the students who treated AI as something to interrogate rather than something to consult gained more CSE. This is the paper's [[human-ai-collaboration|human AI collaboration]] finding in concrete form: AI positioned as an evaluator of one's own ideas sits differently in the creative process than AI positioned as a generator of them.

What separates the styles is the role the student keeps rather than how much work is handed over: the association is with interrogating the output, not with delegation as such. Idea generation, the most-used style by a wide margin, produced no CSE difference (+0.11, p = .41) and only a marginal CPI difference, and delegating the generative part of the work to AI is precisely what the students who stopped using it described resisting, with comments such as "I wanted to try doing it on my own" and "I wanted to test my own creativity". The [[feedback|feedback]] and summarizing styles, by contrast, keep the student as the author of the idea and put AI in the role of revisiting, reinterpreting and strengthening it.

## Interpretation: ease of use is not creative self-belief

The authors read the attitude results as the interpretive key. Students endorsed AI as making tasks easier far more strongly than they endorsed it as improving their own creativity, so a productivity gain and a self-belief gain appear to be different constructs that the same tool affects unequally. That reading connects to Bandura's account of [[self-efficacy|self-efficacy]]: an outcome supports efficacy beliefs only when it is attributed to one's own action and felt to be under one's control, and a tool that behaves indeterminately and produces output automatically makes that attribution harder. Drawing on Ueno's account of tool use, they suggest generative AI had not yet been internalized as a tool in the way a hammer is, so its output was not internalized as the user's own creativity.

The causal caution is explicit. The style–CSE associations rest on 6 to 11 students per category, the study is one course and roughly eleven weeks, and the design cannot separate the effect of a style from the disposition of students who choose it. Their preferred framing is that AI functions as a supportive element under specific relational conditions rather than a cause of change, and that CPI is simply less malleable in the short term, consistent with earlier longitudinal work showing CSE and CPI change slowly and reciprocally.

## What this means for practice
- **Instructors.** Treat what students do with AI, not whether they use it, as the lever: banning, requiring and permitting AI were all weaker than shaping what students do with it.
- **Instructors.** Teach the styles tied to gains deliberately — have students put their own draft in front of AI and ask what it undermines, and have them restate and re-interpret their material — instead of treating AI as a faster search box or an idea vending machine.
- **Curriculum designers.** Build [[learner-identity|learner identity]] work — helping students see themselves as the author of the idea — into AI integration alongside tool training.
- **Instructors.** Read students who opt out for reasons of creative ownership as a signal worth listening to rather than a compliance problem.

## Limitations

- Attrition is structural: 120 third-year students took the course but only the 64 who completed all four questionnaires entered the analysis, so the picture is the committed half of one cohort, split at T3 into an optional-use group (n = 30) and a non-use group (n = 34).
- Every measure is self-report, collected as eight 7-point Likert items (three for CSE, five for CPI) plus a three-item attitudes scale, administered four times across a single design course at Chiba Institute of Technology between October and December 2023, with real but limited transfer to other disciplines and levels.
- The style–CSE associations rest on very small subgroups — 6 to 11 students per usage category (requesting feedback n = 11, summarizing meaning n = 6) — and the per-style analyses are exploratory rather than confirmatory.
- The design is correlational and the window of about eleven weeks is too short for the human–AI relationship to have stabilized, so it cannot separate the effect of a usage style from the disposition of the students who chose it; the authors themselves frame AI as a supportive element under specific relational conditions rather than as a cause of change, and their forward agenda is longer [[research-methods-aied|longitudinal work]] that adds perceived control and sense of agency over AI, with the wider caution — captured in [[limitations-in-aied-research|work on AIED limitations]] — that output quality and self-perception are not interchangeable outcomes.

## Citation

Okamoto, R., & Inasaka, A. (2026). [*The Influence of Generative AI Usage Styles on Creative Self-Beliefs: Findings from a Longitudinal Study in Design Education*](https://osf.io/preprints/psyarxiv/sak29_v1). Manuscript, Saitama Institute of Technology and Chiba Institute of Technology.
