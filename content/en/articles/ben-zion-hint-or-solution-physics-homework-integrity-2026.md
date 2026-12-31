---
title: "A hint or the solution: Cross-national patterns of AI use and perceived academic integrity in physics homework"
created: "2026-12-24T07:17:59-05:00"
updated: "2026-12-31T13:10:00-05:00"
published: "2026-12-23"
type: article
authors: ["Yossi Ben-Zion", "Turhan K. Carroll", "David Perl-Nussbaum", "Moria Shamshian", "Roni Segal", "Colin G. West", "Noah D. Finkelstein"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.39289"
source_url: "https://arxiv.org/abs/2612.39289"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [physics education]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, assessment designers, educational technology developers, researchers]
foundations: [cognitive-offloading]
pedagogy: [help-seeking, social-norms-ai-use]
technology: [generative-ai]
assessment: [academic-integrity, self-report-measures]
sources: ["raw/papers/ben-zion-hint-or-solution-physics-homework-integrity-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Ben-Zion et al. (2026) surveyed 560 physics students in Israel and the United States about 13 ways they use [[generative-ai|generative AI]] for homework and how serious a violation of [[academic-integrity|academic integrity]] they consider each. Students judged most uses legitimate and rated a use more serious the more of the work it takes over. Requesting a complete solution was the only use half rated serious, yet many reported asking for one. A structural model found that stricter integrity judgments predicted less frequent use, and concern about independent thinking showed a similar association. A hint was judged low-risk but, in reported use, grouped with step-by-step guidance and complete solutions.

## Key Findings

1. **Most AI uses were judged legitimate.** Eleven of 13 uses had a mean below the midpoint on the five-point integrity scale.
2. **Requesting a complete solution was the outlier.** Half of students rated it a serious or very serious violation, yet 22% reported doing so often.
3. **Concept explanations, checking, and hints were the most frequent uses.** About half of students used explanations or checks often, and hints followed closely.
4. **Stricter integrity judgments predicted less frequent use.** The link held after controls for GPA, gender, dependence concern, and country, and was similar in both countries.
5. **Dependence concern mattered; error exposure did not.** Students who thought AI weakens independent thinking used it less, while how often they met AI errors was unrelated to use.
6. **The hint category sits on both sides of the line.** Students judged hints benign but reported using them alongside step-by-step guidance and complete solutions.

## How the survey worked

The study surveyed students at Bar-Ilan University in Israel and the University of Colorado Boulder in the United States in spring 2026. The 560 respondents answered 13 frequency items and 13 parallel items asking how serious a violation of academic integrity each use would be. The instrument grew from an open-ended elicitation of students' own ways of using AI and was validated in a companion paper. All measures were [[self-report-measures|self-report]], and the analysis was cross-sectional.

The authors combined the samples and compared them by country. They also fit structural equation models to 435 students who identified as male or female, treating the five-point items as ordered categorical variables. The models related a second-order integrity perception factor to a second-order frequency-of-use factor while controlling for GPA, gender, perceived dependence, and country. This design can show whether judgments and behavior move together, not which causes the other.

## Where students draw the line

Students rated most uses as acceptable. Eleven of the 13 uses had a mean below 2 on the five-point scale, where 1 means not a violation at all and 5 means a very serious violation. The clearest exception was requesting a complete solution, which had a mean of 3.38; half of students rated it serious or very serious. Step-by-step guidance came next at 2.35, then help with technical mathematical steps at 1.89. Hints, checking a completed solution, and concept explanations sat near the bottom, between roughly 1.3 and 1.7.

Reported use followed a different pattern in one important respect. Concept explanations and checking a solution were the most frequent uses, followed by hints. Requesting a complete solution was less frequent than those, but still 22% of students reported doing so often. The two countries ranked uses similarly, yet Israeli students reported more use and U.S. students judged most uses somewhat more strictly. The association between judgments and use was similar in both countries.

## A hint is not a solution

In students' integrity judgments, a hint belonged with low-risk uses such as brainstorming, concept explanations, and formula reminders. Only 4% rated requesting a hint a serious violation. In reported use, however, a hint loaded on the same factor as step-by-step guidance and complete solutions. The same students who often asked for hints also often asked for complete solutions, even though they judged the two requests very differently.

The authors read this as a mismatch between the line students draw and the way their behavior is organized. A hint, a step, and a full solution all begin with the specific problem in front of the student, so the tool can carry a request from one to the next without changing the task. That makes [[help-seeking|help-seeking]] a matter of enactment as well as belief: a student may know that an answer is cheating and still slide from a hint to an answer. The pattern also bears on [[social-norms-ai-use|social norms]], because course rules often address broad categories rather than the sequence of requests a student makes.

## What predicts less use

In the structural model, stricter integrity perception predicted less frequent AI use after the covariates were held constant. The standardized path was moderate and negative, and the same direction appeared in both countries. Country had the largest coefficient: U.S. students reported less frequent use than Israeli students. GPA and perceived [[ai-dependence|AI dependence]] were also negatively associated with use, while gender was not a significant predictor.

Students who viewed AI as a threat to independent thinking were more likely to use it less. The authors describe that concern as a form of [[cognitive-offloading|cognitive offloading]] worry: the fear that an assistant will do the thinking the student needs to practice. By contrast, how often students reported encountering AI errors was unrelated to how much they used it. Women and students with lower grades reported both more errors and more concern about dependence.

The findings are correlational. Students with stricter views may use AI less, or heavy use may make students more lenient in judging it. The authors also note that course rules were not recorded, so a student's judgment may reflect an instructor's policy as much as a personal standard.

## What this means for practice

- **Instructors.** Name the line students already draw, then discuss where a hint ends and a solution begins. The 13 uses offer a concrete list for that conversation.
- **Curriculum designers.** Write course policy in the same terms students use, such as allowing a hint or a check while prohibiting a complete solution, and explain how successive hints can become a solution.
- **Assessment designers.** Design homework so students check, test, and explain AI output rather than submit it. Ask what evidence would show that the student did the verifying.
- **Educational technology developers.** Build tools that limit how far a sequence of hints can go and show when an assistant is drifting toward a full solution.

## Limitations

- Each country contributed one research university, and the samples differed in year of study, courses, and departments, so country is confounded with institution and course level.
- All measures are self-reports from one semester, and reported use may differ from what students actually did.
- Course AI policies were not recorded, so integrity judgments may reflect local rules rather than personal standards.
- The design is cross-sectional and does not test whether judgments cause use or use changes judgments.
- The study does not measure learning, and dependence and error frequency were each measured with a single item.

## Citation

Ben-Zion, Y., Carroll, T. K., Perl-Nussbaum, D., Shamshian, M., Segal, R., West, C. G., & Finkelstein, N. D. (2026). [*A hint or the solution: Cross-national patterns of AI use and perceived academic integrity in physics homework*](https://arxiv.org/abs/2612.39289). arXiv preprint arXiv:2612.39289.
