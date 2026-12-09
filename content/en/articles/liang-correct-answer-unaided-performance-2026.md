---
title: "What does a correct answer reveal? AI-assisted practice and performance without AI"
created: "2026-12-04T09:13:27-05:00"
updated: "2026-12-09T12:20:00-05:00"
type: article
authors: ["Liang, M."]
published: "2026"
venue: "Frontiers in Psychology, 17, 2024512"
source_url: "https://doi.org/10.3389/fpsyg.2026.2024512"
doi: "10.3389/fpsyg.2026.2024512"
technology: [generative-ai, llm]
methods: [quantitative-research]
assessment: [assessment-validity, formative-assessment]
level: [secondary]
audience: [instructors, researchers, assessment designers]
discipline: [math education]
research_method: [secondary analysis]
page_kind: [evaluation]
sources: ['raw/papers/liang-correct-answer-unaided-performance-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Liang (2026) asks what a correct practice answer tells a teacher when a student produced it with an AI assistant open. The study is a secondary analysis of the released mathematics data from Bastani and colleagues' high school experiment: 11,596 matched practice–test response pairs from 839 students in grades 9–11 at a Turkish high school, across textbook-and-notes support, [[generative-ai|general-purpose AI]], and tutoring-oriented AI. Practice success was far more common with general-purpose AI than with textbook and notes (48.3 versus 28.1 percent), but correct practice responses were much less often followed by full credit on the matched unaided problem (16.2 versus 36.8 percent), a difference of −20.61 percentage points. Keeping partial credit, correct practice was associated with 18.83 more points under textbook and notes but only 5.89 more under general-purpose AI. Tutoring-oriented AI raised practice success to 67.0 percent but did not show a statistically established advantage in what correctness revealed, which reframes [[assessment-validity|assessment validity]] as a question about the conditions of production.

## Key Findings

1. **Assistance raised practice success.** Correct practice responses were 28.1 percent of matched pairs under textbook-and-notes support, 48.3 percent under general-purpose AI, and 67.0 percent under tutoring-oriented AI.
2. **Correct practice was less diagnostic under general-purpose AI.** Among correct practice responses, 36.8 percent under textbook and notes were followed by full credit on the matched unaided problem, against 16.2 percent under general-purpose AI, a gap of 20.61 percentage points (95 percent CI −27.26 to −12.56).
3. **The pattern held when partial credit was kept.** Correct rather than incorrect practice was associated with an 18.83-point higher unaided score under textbook-and-notes support but only 5.89 points under general-purpose AI, a between-condition difference of −12.94 points (95 percent CI −16.90 to −8.97).
4. **Tutoring-oriented AI was not established as better on this measure.** Its confirmation rate was 21.6 percent against 16.2 percent for general-purpose AI, a difference of 5.43 points (95 percent CI −0.58 to 10.97), and its adjusted association was 8.81 points against 5.89, a difference of 2.92 points whose interval included zero.
5. **Prior achievement added information that practice correctness did not.** Adding [[prior-knowledge|prior grade point average]] reduced held-out prediction error for unaided scores from 26.95 to 24.29 percentage points, and among 5,468 correct practice responses from 29.97 to 26.65.
6. **The reproduction of the original aggregate results shows the same split.** Adjusted practice scores were 13.70 points higher under general-purpose AI and 36.13 points higher under tutoring-oriented AI than under textbook and notes, while unaided test scores were 5.43 points lower and 0.43 points lower respectively.
7. **The finding was not an artifact of the full-credit cutoff.** At a 60 percent score criterion, 51.0 percent of correct practice responses were confirmed under textbook and notes, against 26.3 percent under general-purpose AI and 30.7 percent under tutoring-oriented AI.

## Why a correct answer is not evidence of independent readiness

The argument is an assessment one, and Liang keeps it narrow. A completed problem shows performance under the resources available during that task; interpreting it as readiness to work without those resources requires separate justification. Because the study links individual practice responses to conceptually matched test problems, it can show how often a specific correct answer was followed by full credit on a corresponding unaided item, which group averages cannot reveal. The two headline percentages have different denominators — practice success is measured across all matched pairs, confirmation only among the correct responses — and the author states explicitly that they cannot be subtracted to estimate a learning loss.

The adjusted-score analysis is the more robust of the two because it retains partial credit and controls for item, teacher, grader, and prior GPA. There, correctness still distinguished later performance, just far less sharply under general-purpose AI. The paper frames that difference as a difference in what the score can support, not as proof that AI made students worse: practice correctness was observed after assignment to a condition, so the set of students answering correctly is not a fixed subgroup across conditions. That distinction is what keeps the claim about [[learning-gains|learning gains]] honest — the design cannot say the AI group learned less, only that a correct answer in that group predicted less, and the scores say nothing about how students [[self-regulated-learning|regulated their own practice]] with the tool in front of them.

## What the tutoring condition does and does not show

Tutoring-oriented AI produced the most correct practice responses by a wide margin, which is the result a vendor would quote. The assessment question is different, and there the point estimates favor [[intelligent-tutoring|tutoring-oriented support]] without reaching conventional significance: the confirmation contrast had an interval spanning zero, as did the adjusted-score contrast, and the author reports both as inconclusive rather than as a trend. The reason matters for practice. A system that raises the rate of correct practice while producing answers of similar diagnostic value has changed the workload, not necessarily the learning, and the paper separates successful task completion, average unaided scores, and the informativeness of a correct answer as three distinct properties of a tool.

This is also where [[cognitive-offloading|cognitive offloading]] and the assistance dilemma enter as explanations the data cannot test. Scores contain no interaction traces, so the analysis cannot tell whether a student used a hint as a prompt to reason or accepted a solution mechanically, and it cannot tell whether flawed intermediate AI reasoning produced a correct final answer. The mechanisms are plausible and stated as hypotheses; the evidence in the paper is the response-level association.

## Where the data stop

The independent tests followed practice and teacher review within the same lesson, so the outcome is immediate unaided performance rather than retention or [[transfer-of-learning|transfer]]. The item mapping links problems by mathematical requirement but does not equate difficulty, and some independent problems required an additional step, such as computing a slope before constructing a parallel line. Lower confirmation under AI therefore cannot be attributed wholly to the withdrawal of assistance.

The records come from one school and the GPT-4 configurations used in the original experiment, with 44 classes taught by 18 teachers whose allocation across conditions was uneven. Practice scores were binary while test scores kept partial credit, and the conversion of practice responses into binary scores was not fully documented in the source study. Prediction models were evaluated on held-out classes within that one school and were not validated prospectively as classroom decision tools, which the author states plainly.

## What this means for practice

- **Instructors.** Pair supported practice with a short [[formative-assessment|unaided check]] on a comparably demanding variant, and treat a correct assisted answer as evidence about the assisted task only.
- **Assessment designers.** Record the resource conditions alongside the score, so a later reader can tell whether a result describes performance with AI, without it, or both.
- **Administrators.** Do not read rising practice scores under an AI rollout as evidence of learning; the diagnostic value of those scores can fall while the scores themselves rise.
- **Researchers.** Ask for matched, item-level data rather than condition averages when the question is what a score means, and report the denominators behind every confirmation rate.

## Limitations

- The analysis is a secondary analysis of one released dataset from a single Turkish high school and the GPT-4 configurations used in the original experiment, so newer systems and other settings are untested.
- The unaided tests came immediately after practice and teacher review within the same lesson, so the findings concern immediate independent performance, not long-term retention or transfer.
- Matched items share mathematical requirements but were not equated for difficulty, and some required an extra step, so lower confirmation cannot be attributed solely to removing AI.
- Practice correctness was observed after condition assignment, so conditional comparisons do not estimate a causal effect among otherwise comparable successful students.
- The source study's conversion of practice responses into binary scores was not fully documented, and practice binary scores were paired with test scores that retained partial credit.
- Teacher allocation across conditions was uneven, and class-clustered standard errors do not address dependence between classes taught by the same teacher.

## Citation

Liang, M. (2026). [What does a correct answer reveal? AI-assisted practice and performance without AI](https://doi.org/10.3389/fpsyg.2026.2024512). Frontiers in Psychology, 17, 2024512.
