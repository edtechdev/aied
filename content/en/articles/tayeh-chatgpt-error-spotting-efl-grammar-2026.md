---
title: "The Effectiveness of ChatGPT-Based Error-Spotting Activities in Improving EFL Students' Grammatical Accuracy and AI Literacy"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-12"
type: article
authors: ["Tayeh, Q.", "Al Masri, A. A."]
venue: "International Journal of Artificial Intelligence and Machine Learning"
source_url: "https://svedbergopen.com/index.php/ijaiml/article/download/3384/2094"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers]
foundations: [ai-literacy]
pedagogy: [scaffolding]
technology: [generative-ai]
assessment: [feedback, automated-assessment]
ethics: []
sources: ["raw/papers/tayeh-chatgpt-error-spotting-efl-grammar-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Tayeh and Al Masri (2026) tested an eight-week error-spotting routine with ChatGPT in an undergraduate EFL grammar course at a women's college in Jordan. In each session students wrote a correction and their reason unaided, asked for a hint, checked the chatbot's explanation against a course reference, and then solved a new sentence alone. A comparison class did the same grammar work with teacher guidance and printed hints. After adjusting for pretest scores, the ChatGPT group scored 4.65 points higher on a 40-point grammar test and 4.84 points higher on a 24-point [[ai-literacy|AI literacy]] test. Only three of eight skill domains survived correction for multiple comparisons, all in AI literacy. **The groups were intact classes that started 4.14 points apart** on grammar, and the comparison condition ran a different set of activities.

## Key Findings

1. **Adjusted grammar scores favored the ChatGPT class.** The gap was 4.65 points on a 40-point test.
2. **The AI literacy gap was larger in relative terms.** 4.84 points on a 24-point test, about 20 percentage points of the maximum.
3. **The gap appeared from a lower starting point.** The ChatGPT class began 4.14 points behind on grammar and finished 1.27 points ahead without adjustment.
4. **Three AI literacy domains held up.** Critical evaluation of advice, prompting, and ethical use survived correction.
5. **No grammar domain survived correction.** Articles and determiners had the largest estimate, at 1.22 points.
6. **Domain results depended on where students started.** For tense and aspect, the estimated difference ran from negative at a low pretest score to positive at a high one.
7. **The task separated correction from explanation.** Students had to judge a bot's claim, not just accept its edit, and the two were scored apart.

## The eight weeks

The setting was an undergraduate EFL course for women in the second semester at Princess Alia University College, Al-Balqa Applied University, in 2025–2026. The two conditions were existing classes: 24 students in the ChatGPT class and 23 in the comparison class. Both met twice a week for 45 minutes over eight weeks, on the same four grammar topics, with the same editing time. Each session followed the same sequence. Students first wrote down a suspected error, their correction, and their reason. They then asked for a hint, either from ChatGPT, a [[generative-ai|generative AI]] chatbot, or from a printed card, checked it against a course reference, and decided to accept, adapt, or reject the advice with a reason. They finished by applying the rule to an unfamiliar sentence alone. The order is a deliberate [[scaffolding|scaffold]]: commit to an answer, take one hint, verify it, then work unaided. The ChatGPT condition also practiced writing prompts and identifying unsupported claims; the comparison condition worked with a teacher on the same objectives.

Two instruments were used. The Grammatical Accuracy Test had 40 points across four domains of 10, each domain holding six decisions plus four items of constrained production, including sentences that were already correct and had to be left alone. The AI Literacy Performance Test had 24 points across four domains of six: understanding AI, prompting, critical evaluation, and ethical use. Each item gave a scenario with three possible responses and asked for the best-supported one. Both tests were given unaided before and after. Analysis regressed posttest scores on pretest scores and condition, with adjusted means computed at the mean pretest score, and used Holm's procedure across the two primary tests and the eight domain tests.

## The adjusted differences

The unadjusted picture is modest: the comparison class moved from 24.35 to 25.61 on grammar, the ChatGPT class from 20.21 to 26.88. Because the classes began 4.14 points apart, the model reports a larger contrast at a common baseline. Adjusted grammar means were 23.88 for the comparison class and 28.53 for the ChatGPT class, a difference of 4.65 (95% CI 2.37 to 6.94, F(1,44) = 16.87, p < .001, partial eta squared .277). For [[ai-literacy|AI literacy]] the baselines were nearly equal (13.48 and 13.62), and the adjusted means were 13.61 and 18.45, a difference of 4.84 (95% CI 3.34 to 6.33, F(1,44) = 42.60, p < .001, partial eta squared .492). Scaled to each test's maximum, those are 11.6 percentage points for grammar and 20.2 for AI literacy. Slopes did not differ by condition for either primary outcome, and the results held with HC3 standard errors.

## What the domains showed

Domain estimates tell a narrower story than the totals. In AI literacy, critical evaluation was the largest contrast (1.63 points), then prompting (1.35) and ethical use (1.20), and all three survived the Holm correction. Understanding AI did not (0.67, adjusted p = .173). In grammar, none of the four domains survived: articles and determiners was largest at 1.22 points, with an unadjusted interval that excluded zero but an adjusted p of .171. Subject-verb agreement was essentially flat at 0.04 points. One interaction was notable: for tense and aspect, the difference by condition depended on pretest score (p = .006), running from −0.83 points at a pretest of 3 to 2.21 points at a pretest of 7. The authors read the AI literacy results cautiously. The ChatGPT routine had students practice prompting and questioning advice every week, so part of the advantage may reflect familiarity with the decision format rather than a broader capacity.

## What the contrast can and cannot separate

Both conditions got real editing practice, which is a stronger comparison than a no-treatment control. The contrast still bundles several features: dialogue, prompt writing, verification against a reference, and the habit of asking for a hint before the answer. The design cannot separate them, and the paper says so. It also cannot speak to retention: the posttest followed the instruction immediately, on the same kinds of items, with no delayed writing task and no free composition. The authors lean on [[feedback|written corrective feedback]] research to argue that judging an explanation is a distinct skill from producing a correction, which is the design logic worth keeping. They also flag privacy and authorship in the sessions: prompts could not include personal coursework, and students were held responsible for explaining and citing any change.

## What this means for practice

- **Instructors.** Ask for the reason before the hint, then require students to judge the bot's explanation against a reference; the benefit here showed up in evaluation, not in every grammar topic.
- **Instructional designers.** Treat an error-spotting unit as two assessments, correction and appraisal, because a total score hid where the differences were.
- **Assessment designers.** Keep already-correct sentences in the item set, as this test did, so that agreeing with a bot's unnecessary edit costs points.
- **Researchers.** Randomise, add a delayed writing task, and cross the design with a comparison that receives the same dialogue without the chatbot.

## Limitations

- The sample is two intact classes of students at a single women's college, with no random assignment, so baseline differences and class effects are real alternatives to the treatment effect.
- The grammar test covers four structures and the literacy test four domains, all written for this study; no reliability or scorer-agreement statistics are reported.
- Assessment was immediate and aligned with the practiced formats, so retention, transfer to free writing, and [[automated-assessment|automated feedback]] use outside the workshop remain untested.
- The design compares intact classes without random assignment, yet the analysis is a standard ANCOVA with no adjustment for clustering, so class-level effects cannot be separated from the treatment.
- The article appears in a broad, recently launched journal's special issue, has no DOI, and its reporting has inconsistencies (for example, the methods text describes six domains where the item table lists four); confidence is low.

## Citation

Tayeh, Q., & Al Masri, A. A. (2026). [*The Effectiveness of ChatGPT-Based Error-Spotting Activities in Improving EFL Students' Grammatical Accuracy and AI Literacy*](https://svedbergopen.com/index.php/ijaiml/article/download/3384/2094). *International Journal of Artificial Intelligence and Machine Learning, 6*(15s), 450–459.
