---
title: "Student Insights of Limiting Artificial Intelligence in Graduate Computer Science Courses: Phenomenology Machine Learning Model"
created: "2026-12-21T20:43:48-05:00"
updated: "2026-12-21T20:43:48-05:00"
published: "2026-12-04"
type: article
authors: ["Kenneth David Strang", "Narasimha Rao Vajjhala"]
venue: "Journal of University Teaching and Learning Practice"
doi: "10.53761/ep1rfk81"
source_url: "https://doi.org/10.53761/ep1rfk81"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, secondary analysis]
methods: [quantitative-research]
discipline: [cs education]
level: [graduate, higher ed]
audience: [administrators, instructors, researchers]
foundations: [curriculum-design]
pedagogy: [case-based-learning, student-experience]
technology: [generative-ai, machine-learning]
institutions: [educational-policy-ai]
sources: ["raw/papers/strang-student-limiting-artificial-intelligence-graduate-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [case-based-learning, curriculum-design, desirable-difficulties, educational-policy-ai, generative-ai, learning-analytics, machine-learning, quantitative-research, self-determination-theory, student-engagement, student-experience]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Strang and Vajjhala (2026) examine how graduate [[cs-education|computer science]] students describe their courses when [[generative-ai|generative AI]] is encouraged in one course and restricted in two. They apply [[machine-learning|machine learning]] to anonymous open-ended course evaluation comments, so [[quantitative-research|computational text analysis]] takes the place of interviews. The restricted courses differed in pedagogy: one built assignments around [[case-based-learning|local business cases]], the other did not, while the third course encouraged ChatGPT-supported or literature-based work. Sentiment varied sharply across the three. The restricted course with local cases drew the most positive and least negative comments, the other restricted course drew the least positive and most negative, and the encouraged course sat between them. Neutral sentiment predominated everywhere. Because [[educational-policy-ai|AI policy]] was confounded with [[curriculum-design|course design]] and with the presence of local cases, the authors cannot credit restriction itself. They conclude that policy shapes [[student-experience|student experience]] only alongside the pedagogical work around it, and they call for designs that separate the two.

## Key Findings
1. Student sentiment did not track the AI policy: the restricted courses landed at opposite ends of the distribution.
2. The restricted course built around local business cases recorded the highest positive and lowest negative sentiment.
3. The restricted course without local cases recorded the lowest positive and highest negative sentiment.
4. The AI-encouraged course sat between them on both measures.
5. Neutral sentiment accounted for most feedback in every course.
6. Keyword clustering grouped vocabulary around course engagement, skill-oriented learning, and daily-life impact.
7. Pooled comparisons conceal the spread within the restricted group.

## Why the same restriction produced opposite results

Pooled tests appear to favor prohibition. Positive sentiment was higher in the AI-encouraged course (M = 0.282, SD = 0.036) than in the pooled AI-prohibited courses (M = 0.267, SD = 0.041), t(705) = 5.47, p < .001, Cohen's d = 0.38. Negative sentiment was lower in the pooled AI-prohibited courses (M = 0.044, SD = 0.038) than in the AI-encouraged course (M = 0.062, SD = 0.045), t(556) = 5.86, p < .001, Cohen's d = 0.44. Neutral sentiment did not differ (p = .41). These contrasts average over very different courses.

MAC, the prohibited course built on local business cases, posted the highest positive sentiment (0.292) and lowest negative (0.017). ITS, also prohibited but without local cases, posted the lowest positive (0.241) and highest negative (0.071). TMQC fell between them (positive 0.282, negative 0.062), with similar neutral shares (0.656 to 0.691). The pooled mean therefore averages the lowest and highest values in the dataset. The authors list three explanations: AI policy, pedagogy, or an interaction. Their corpus holds 820 comments from 1,434 survey responses.

## How the feedback was analyzed

Comments answered two open-ended prompts on the Course Opinion Survey about what helped learning and what could improve the course. Responses were pooled per student and scored sentence by sentence with the VADER lexicon (version 3.3), which the authors note correlates with human ratings at r = .88. Topic modeling used latent semantic indexing, retaining a 30-topic solution on coherence (Cv = 0.53). A k-means routine reduced 300 keywords to three clusters with a mean silhouette of 0.67. Classification was stable across five folds (mean accuracy = 0.85), and two researchers coding a 10% sample (n = 82) reached Cohen's κ = 0.78.

The authors mark the limits of the phenomenological label. They analyzed existing anonymous evaluations rather than interviews, scored them algorithmically rather than interpretively, and did not return findings to students for validation. The phenomenological character, they argue, comes from the participant-generated comments. They warn that the patterns should not be read as phenomenological findings.

## What the vocabulary and theory suggest

The first keyword cluster covered course and project engagement; the second combined learning and skill terms with positive words such as great, help, and love; the third gathered management, performance, and daily impact. Together they suggest that [[student-engagement|student engagement]] and skill growth carry much of what students valued.

The authors draw on [[self-determination-theory|Self-Determination Theory]] to explain why a restricted course might please students: independent problem solving could support autonomy, competence, and relatedness. Restriction alone does not deliver these needs, since the restricted course without local cases had the weakest profile. Authentic learning and [[desirable-difficulties|desirable difficulties]] supply a second mechanism: local cases demand effort, ownership, and sustained problem solving. Effort justification theory adds that cognitive effort can raise perceived worth. These readings remain hypotheses because the design confounded policy with pedagogy.

## What this means for practice

- **Instructors.** Read a ban on generative AI as a design choice that still needs pedagogy behind it. The restricted course without local cases drew the weakest feedback.
- **Curriculum designers.** Specify the AI rule and the source of authentic tasks together, then check how students respond to the combination.
- **Administrators.** Use [[learning-analytics|learning analytics]] on open-ended feedback as a screening layer for course review, comparing positive and negative shares and reading the comments behind any outlier.
- **Researchers.** Treat the confound as the next design: vary AI policy and case-based pedagogy independently, and add learning outcome measures such as grades to the survey record.
- **Educational technology developers.** Build monitoring around subject-matter review rather than replacing it, since sentiment categories cannot explain why students respond as they do.

## Limitations

- Three courses at one US [[higher-ed|university]] with one teaching team, selected as a convenience sample, limit generalization.
- AI policy is confounded with pedagogy: only MAC used local business cases, so differences cannot be assigned to policy, cases, or their interaction.
- The corpus excludes 614 rating-only responses, and the 820 comments answered two brief prompts, so students who wrote nothing are unrepresented.
- The analysis relies on lexicon-based categories with no interviews, member checking, or student validation; it describes patterns but not their meaning.
- No learning outcome data were analyzed, so the link between sentiment and learning remains untested.

## Citation

Strang, K. D., & Vajjhala, N. R. (2026). [Student Insights of Limiting Artificial Intelligence in Graduate Computer Science Courses: Phenomenology Machine Learning Model](https://doi.org/10.53761/ep1rfk81). Journal of University Teaching and Learning Practice.
