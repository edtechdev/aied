---
title: "Evaluation of ChatGPT-assisted problem-based learning in undergraduate emergency medicine education: a self-controlled study"
created: "2026-11-29T09:05:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Cheng, B.", "Wang, W.", "Liu, Y.", "Hu, Y."]
published: "2026"
venue: "BMC Medical Education"
source_url: https://doi.org/10.1186/s12909-026-10911-6
doi: "10.1186/s12909-026-10911-6"
sources: ['raw/papers/cheng-chatgpt-problem-based-learning-emergency-medicine-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [quasi-experiment]
page_kind: [evaluation]
level: [undergraduate, higher ed]
audience: [medical educators, instructors, curriculum designers, researchers]
discipline: [medical education]
technology: [generative-ai, llm, conversational-ai]
pedagogy: [problem-based-learning, self-directed-learning, collaborative-learning, active-learning]
assessment: [self-report-measures, summative-assessment, learning-gains]
foundations: [critical-thinking, human-ai-collaboration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Cheng, Wang, Liu, and Hu ran a self-controlled before-and-after study in 2024 with 121 fourth-year clinical medicine students at one Chinese medical [[higher-ed|college]]: the same cohort was lectured through the first half of an emergency medicine course and taught the second half as [[problem-based-learning|problem-based learning]] with ChatGPT embedded in case preparation, discussion, and review. [[summative-assessment|Examination]] items were tagged to whichever phase taught their content, and scores on the PBL-taught chapters ran 8.74 points higher than on the lecture-taught chapters, with the pass rate rising from 55.4% to 78.5%. Satisfaction rose on all four questionnaire dimensions, with teamwork showing the widest gap. The authors state plainly that because the pedagogy and the tool changed together, and in a fixed order, the independent contribution of ChatGPT cannot be determined.

Emergency medicine asks students to reason quickly with incomplete information, which is one reason [[problem-based-learning|problem-based learning]] has been so widely adopted in medical education: a case, a group, a facilitator, and no lecture. The form is expensive to run. Cases have to be written and kept current, facilitators have to be trained, and students working outside class need answers when the question occurs to them rather than at the next scheduled session. Those are the constraints the authors name as the reason PBL spreads unevenly in medical schools with limited faculty capacity.

The intervention tested here puts a large language model into all three parts of the cycle. Instructors used ChatGPT to draft standardized cases with chief complaints, examination findings, laboratory data, and guiding questions. Students used it before class for background and differentials, during discussion for hypothesis generation and mechanism clarification, and after class for self-testing and feedback. That is a broader claim than using an [[llm|LLM]] as a case generator, and it is the version the study evaluates: a combined model of PBL plus a [[generative-ai|generative AI]] assistant, with the instructor reviewing cases and correcting errors in discussion.

## Key Findings

- **One cohort, 121 students, two sequential phases.** Of 130 eligible fourth-year clinical medicine students from the Class of 2021, nine were excluded for deferred or incomplete examinations, leaving 121 in the final analysis.
- **The examination gap is 8.74 points.** Standardized scores were 68.97 against 60.23 on the two halves of the same final examination, a within-student mean difference whose reported 95% confidence interval was 7.16 to 10.31.
- **The pass rate moved more than the top of the distribution.** 95 of 121 students (78.5%) passed on PBL-taught content against 67 (55.4%) on lecture-taught content, while the excellence rate went from 1 of 121 (0.8%) to 5 of 121 (4.1%).
- **Satisfaction rose on all four dimensions.** Teamwork showed the widest change, 104 of 115 students (90.43%) satisfied against 71 of 110 (64.55%); the other three dimensions moved from roughly three-quarters satisfied to roughly seven-eighths.
- **The satisfaction instrument is home-made and reports one reliability figure.** A self-developed four-dimension questionnaire, reviewed by three senior emergency medicine educators, reports a Cronbach's alpha of 0.82 and no further psychometric evidence.
- **The exam drew its boundaries at 60 and 85 points.** A pass was a standardized score of 60 or above and excellence 85 or above, and the paper reports the excellence difference as not statistically significant.

## How the two phases were taught

The course ran in 2024 at the Second Clinical Medical College of Nanchang University. The first half was conventional: teachers lectured to the syllabus with brief case discussions, and students listened, took notes, and completed assignments alone. The second half replaced the lecture with a three-stage cycle. Before class, groups of five to seven students received instructor-generated cases two days ahead and used ChatGPT for literature retrieval, disease mechanism analysis, differential diagnosis, and preliminary treatment planning. In class, group leaders ran case presentations while teachers facilitated, corrected misunderstandings, and summarized reasoning pathways. After class, students generated self-assessment questions and got immediate feedback, and teachers collected comments to adjust the next session.

The same four-dimension satisfaction questionnaire was administered after each phase, and one comprehensive final examination covering both halves was sat at the end of the course. Items were sorted by the chapter that taught them and converted to a percentage of each section's maximum available score, which is what makes the two halves comparable at all. The study was run as an educational quality improvement project on anonymized teaching and examination data, and the authors report that formal ethics approval was not required under institutional and national policy.

## What the comparisons actually tested

Satisfaction came back on 110 valid questionnaires after the lecture phase and 115 after the PBL phase. Because responses were anonymous, individual students could not be matched across administrations, so the paper treated the data as repeated cross-sectional samples and used chi-square tests on each dimension dichotomized at a mean of 4.0 on the five-point scale. Satisfaction with the teaching model rose from 82 of 110 (74.55%) to 101 of 115 (87.83%), chi-square 5.69 (P = 0.017). Theoretical knowledge mastery went from 83 (75.45%) to 101 (87.83%), chi-square 4.97 (P = 0.026), and clinical reasoning cultivation from 82 (74.55%) to 100 (86.96%), chi-square 4.83 (P = 0.028). Teamwork improvement carried the largest statistic, 71 (64.55%) to 104 (90.43%), chi-square 20.33 (P < 0.01).

Examination scores were genuinely paired, since each student sat both halves of one paper, so the paper used paired-samples tests: a paired t of 10.97 and Cohen's d of 1.00 for the 8.74-point mean difference, and exact McNemar tests for the pass and excellence rates. The pass rate difference was 23.1% (12.1 to 34.1) and significant; the excellence difference was 3.3%, with an interval running from −0.6 to 7.2 that includes zero. Reporting both the mean difference and the risk difference is the right instinct, and it keeps the small absolute movement at the top of the distribution visible.

Two limits sit inside these numbers rather than around them. The halves covered different emergency medicine topics, and although the blueprint aimed at comparable objectives and cognitive levels, the paper states that formal statistical equivalence testing of examination difficulty was not performed. And the satisfaction questionnaire, written by the authors for internal curricular evaluation, reports a Cronbach's alpha of 0.82 with no construct validity, criterion validity, factor structure, or test–retest reliability assessed. The satisfaction results are [[self-report-measures|self-reports]] on a locally built scale, dichotomized at a threshold, which also discards the spread of Likert responses the authors say they wish they had kept.

## The confound the paper names

The design compares a sequence, not a pair of conditions. Every student was lectured first and taught with the combined model second, so maturation, cumulative knowledge, growing familiarity with the course's assessment style, and simple practice at the examination format all point in the same direction as the intervention. The pedagogy and the tool also arrived together: the second phase was problem-based rather than lecture-based, and ChatGPT was embedded in it. So the honest reading of the 8.74 points is the size of a sequenced change in a course, not the value of an assistant.

The paper says this itself, in the abstract, the discussion, and the conclusion: the independent contribution of ChatGPT cannot be determined, and the finding should be read as "potential educational advantages of the combined ChatGPT-assisted PBL model rather than definitive proof of its superiority." It also declines to claim mechanisms it did not measure. Clinical reasoning and teamwork appear only as satisfaction ratings, no objective measure of either was collected, and the cognitive load account the discussion offers is labeled speculative because clinical reasoning was never assessed directly. The claim that the model could relieve faculty workload in resource-limited settings is likewise offered as a possibility, with faculty workload and cost-effectiveness explicitly not evaluated.

What the qualitative material adds is a caution rather than a benefit. Free-text comments from the PBL phase described more interaction, more active participation, and more motivation for [[self-directed-learning|self-directed learning]], and the same comments raised inaccurate AI-generated information, the extra workload of pre-class preparation, and a wish for guidance on prompting and on critically evaluating AI output. Two investigators reviewed the comments and summarized recurring themes; no coding framework or qualitative software was used, so these are impressions rather than findings.

## What this means for practice

- **Instructors.** Read the 8.74-point gap as the size of a sequenced change, not the value of a tool. Nothing in the design separates the second half's gain from what an ordinary PBL block would have produced on a fresh set of topics.
- **Curriculum designers.** If the question is whether the assistant adds anything, the comparator has to be conventional PBL rather than a lecture block, which is the trial the authors say is still missing. Bundling the pedagogy and the tool answers a different question.
- **Assessment designers.** Blueprint both phases to a common item pool, or test difficulty equivalence across the two topic sets before comparing scores. Without that step, a chapter effect and a teaching effect are the same number.
- **Medical educators.** Build the verification routine into the teaching load. Students' own comments raised hallucination risk, a heavier pre-class workload, and a request for prompt training, and instructors reviewed cases and corrected errors throughout.
- **Researchers.** Treat the anonymous questionnaire as a design cost: it forced independent-samples tests on one cohort and gave up any measure of individual change, which paired satisfaction data would have supplied.

## Limitations

- Single center, one cohort of fourth-year students at one Chinese medical college, one course, one year; generalizability to other institutions and specialties is untested.
- The order was fixed and the interventions were bundled, so maturation, cumulative learning, assessment familiarity, and the PBL component itself remain viable explanations for the gains.
- The two phases taught different topics, and no equivalence testing of examination difficulty was performed, so topic effects cannot be separated from teaching effects.
- The satisfaction questionnaire was self-developed with only a Cronbach's alpha of 0.82 reported, no construct or criterion validity, and a dichotomization at a mean of 4.0 that discarded response distributions.
- Valid questionnaires numbered 110 and 115 and were analyzed as independent samples, so individual-level change in satisfaction is unknown.
- Clinical reasoning, self-directed learning behavior, teamwork performance, long-term retention, and patient outcomes were not measured, so every mechanism the discussion proposes remains untested.

## Citation

Cheng, B., Wang, W., Liu, Y., & Hu, Y. (2026). [*Evaluation of ChatGPT-assisted problem-based learning in undergraduate emergency medicine education: a self-controlled study*](https://doi.org/10.1186/s12909-026-10911-6). *BMC Medical Education*.
