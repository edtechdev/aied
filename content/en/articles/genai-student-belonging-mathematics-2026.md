---
title: "Using Generative AI to Foster Student Sense of Belonging in Mathematics"
doi: "10.1007/978-3-031-98465-5_24"
created: "2026-09-18T15:20:00-04:00"
updated: "2026-12-16T03:20:22-05:00"
type: article
foundations: [agency]
pedagogy: [motivation, student-engagement]
technology: [generative-ai, llm, personalized-learning]
methods: [quantitative-research, mixed-methods-research]
research_method: [experiment, user study]
discipline: [math education]
level: [k 12, secondary]
audience: [instructors, instructional designers, learners]
page_kind: [evaluation]
sources: ['raw/papers/genai-student-belonging-mathematics-2026.md']
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
---

> **Synthesis:** Norberg, Murphy, De Ley, Shafran Moltz, Almoubayyed, and Ritter (Carnegie Learning) report a single-session study of the A.I. Math Personalization Tool (AMPT), a chat interface in which students co-author their own math word problems with an [[llm|LLM]]. Students say what they want a problem to be about, choose between typing and point-and-click, name the characters, read the generated problem, request revisions in writing, and rate the result out of five; with the student's approval a problem can then be considered for MATHia, Carnegie Learning's [[intelligent-tutoring|intelligent tutoring system]]. Forty-three seventh and eighth graders from three metropolitan areas, in schools reporting 96–100% economically disadvantaged and 86–96% Black populations, completed [[self-report-measures|self-report]] instruments for belonging, interest and value, and perceived ability before and after one 30-minute session. Sense of belonging in [[math-education|mathematics]] rose modestly but significantly, with a medium effect size, driven by the Membership and Acceptance subscales; interest and value moved only marginally and not significantly, and perceived ability did not change. The authors read the result as [[personalized-learning|personalization]] plus [[agency|agency]]: letting students' own interests into the [[curriculum-design|curriculum]] is what moved [[belonging|belonging]], not the mathematics itself.

## Key Findings
1. **Belonging rose after a single 30-minute session.** Students' mean [[belonging|sense of belonging]] in mathematics was 0.26 points higher afterwards, a moderate-sized gain; time between the pre- and post-surveys was controlled and did not predict change on any outcome.
2. **The change was narrow: membership and acceptance only.** Membership and Acceptance improved reliably; Affect, Desire to Fade and Trust did not move. The authors attribute this to subscales tapping stable traits ([[anxiety-and-stress|anxiety]], shyness) or systemic issues (trust in [[teacher-role|instructors]]) beyond a 30-minute task's reach.
3. **The other attitudes stayed flat.** Interest and value combined improved only marginally, by 0.10 points, and neither subscale was significant on its own; perceived ability showed no significant change.
4. **Agency was engineered into the tool at three separate points.** (a) Students pick their interaction mode, typing or point-and-click; (b) they control the problem's context, including character names; and (c) their 1–5 rating of the finished problem determines whether it is considered for use in MATHia. The paper grounds even the mode choice in prior findings that minor choice raises interest and perceived ability.
5. **Generation is scaffolded and domain-constrained, and co-authored problems are not solved by their authors.** AMPT runs on GPT-4o in this study: it first learns what the student wants to write about, then constructs a problem that reflects those interests while meeting the demands of the target learning domain, then presents it for written feedback and immediate revision. Students do not immediately solve the problems they author.
6. **The sample is small, purposive and demographically specific.** Forty-three seventh and eighth graders took part, mostly at their schools, with some at an after-school program and one group in summer school. A power analysis put 33 observations as sufficient to detect a moderate effect.
7. **Belonging was measured with a 30-item instrument across five subscales.** Membership, Acceptance, Affect, Desire to Fade and Trust were each reliable; interest and value used a separate interest-versus-value scale, and perceived ability a short scale of its own.

## What AMPT does

AMPT is a chat-based [[generative-ai|generative AI]] tool whose design goal is cultural relevance rather than tutoring accuracy: it hands the context of a word problem to the student and asks an [[llm|LLM]] to keep the mathematics faithful to a target learning domain. The pipeline is a short [[conversational-ai|conversation]] — interest elicitation, problem construction, presentation, written revision request, and a 1–5 rating — so the student acts as co-author rather than consumer. The paper's rationale is a chain of prior findings: math attitudes predict [[learning-gains|achievement]], course-taking and career pursuit; attitudes start declining as early as third grade and drop through [[secondary-education|middle school]]; the declines differentiate by gender and by underrepresented-minority status, with belonging the measure that separates URM from non-URM students even after controlling for socioeconomic status; and students perform better when problem contexts reflect their interests. Personalizing content therefore targets representation and achievement at once, and AMPT adds a second ingredient the authors argue is missing from most math classrooms: [[agency|agency]] over the content itself.

The deployment path is deliberately staged. Problems carry their author's approval before consideration, and the paper reports that MATHia, Carnegie Learning's [[intelligent-tutoring|ITS]], is used by over 600,000 students, with student–AMPT co-authored problems already delivered to more than 10,000 of them for further testing of preference and performance against standard problems. That comparison is presented as future work, not a result here.

## How belonging was operationalized and measured

Belonging is treated as a domain-specific attitude, not a general feeling about school. The study used the 30-item mathematics belonging instrument developed by Good, Rattan and Dweck and later applied with adolescents, scored on an 8-point Likert scale from Strongly Disagree to Strongly Agree, with the mean of all items as the overall measure. Because the paper reports five subscales with reverse-coded items in four of them, changes at the subscale level are interpretable separately: Membership ("I feel a connection with the math community") and Acceptance ("I feel valued") are the two implicated in this study's result, while Desire to Fade ("I wish I were invisible") and Affect ("I feel nervous") read as more trait-like, and Trust ("Even when I do poorly, I trust my instructors to have faith in my potential") as a judgment about the institution. Interest and value used a 12-item scale distinguishing math interest from utility value, and perceived ability three items such as "I'm good at learning new things in math". All three instruments are [[self-report-measures|self-report measures]], so every outcome in the paper is a change in what students say about mathematics.

## Design and analysis

The design is a one-group pre–post intervention study in a real educational setting rather than a [[rct|controlled trial]]. [[quantitative-research|Quantitative]] pre-surveys were administered before any interaction with AMPT and post-surveys immediately after; question order was randomized per student. Because the three sites could not be run on one schedule, the gap between surveys varied, M = 0.74 days, SD = 1.50, range 0–6, so all analyses were linear regressions in R with time in days as a control variable and change in mean survey response as the outcome, significance being an intercept different from zero. Time was never a significant predictor, which the authors note also serves as a control for group differences. The paper is a short conference contribution, and it describes only those pre–post [[mixed-methods-research|survey analyses]]; the [[qualitative-research|qualitative]] material the tool produces — the conversations and the co-authored problems — is not analyzed here.

## What this means for practice

- **Instructors.** Run a single 30-minute co-authoring session as a low-cost intervention: mathematics belonging rose 0.26 points, a 4.79% increase, t(41) = 2.76, p = .01, in a session where students never solved the problems they wrote.
- **Instructors.** Target the membership and acceptance components rather than broad attitude change. Those two subscales moved reliably (t(41) = 2.64, p = .01 and t(41) = 2.07, p = .04) while interest and value rose only 3.56% (p = .08) and perceived ability did not change.
- **Instructors.** Engineer student choice at every point you can: the interaction mode (typing or point-and-click), the problem context and character names, and the rating that determines whether a problem is considered for the tutoring system.
- **Designers.** Do not expect anxiety- or institution-facing subscales to respond to a short task. Affect, Desire to Fade and Trust were all p > .20, so plan repeated exposure and a delayed follow-up before claiming an attitude change.
- **Designers.** Test a non-AI co-authoring version before adopting generative AI as the mechanism. The study shows that co-authoring moved belonging, not that generative AI was required to move it.

## Limitations
- There is no control or comparison condition, so the 4.79% belonging gain (d = 0.48) — with interest, value and perceived ability statistically unchanged — cannot be separated from retest effects, session novelty or simply being paid attention.
- The sample is 43 students from three urban districts recruited in three groups, and although the power analysis justified that size for a moderate effect, the schools' reported demographics (96–100% economically disadvantaged, 86–96% Black, 4–5% Hispanic) mean the results speak to that population and not to mathematics classrooms in general.
- Only immediate post-session attitudes were measured — no delayed follow-up — and nothing about performance was tested because the students never solved the problems they co-authored; the paper's own performance claim, that solving student co-authored problems should benefit authors and peers with similar experiences, is explicitly left as "an important test for the future studies".
- The change was narrow and the intervention inseparable from its [[personalized-learning|personalization]] machinery: membership and acceptance moved while trust in instructors and the anxiety-adjacent subscales did not, the authors say repeated exposure and a longer intervention would be needed to reach subscales reflecting stable traits or systemic conditions, and the study shows that [[generative-ai|GenAI]]-mediated co-authorship moved belonging, not that generative AI is required to do so.

## Citation

Norberg, K., Murphy, A., De Ley, L., Shafran Moltz, E., Almoubayyed, H., & Ritter, S. (2025). [*Using Generative AI to Foster Student Sense of Belonging in Mathematics*](https://doi.org/10.1007/978-3-031-98465-5_24). In *Artificial Intelligence in Education: 26th International Conference, AIED 2025, Palermo, Italy, July 22–26, 2025, Proceedings, Part VI* (pp. 188–195). Springer.
