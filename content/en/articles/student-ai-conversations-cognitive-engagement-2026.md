---
title: "Chat as Learning: Student-AI Conversations as Discipline-Associated Cognitive Engagement Patterns"
created: "2026-09-01T12:00:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
assessment: [educational-measurement]
methods: [quantitative-research]
sources: ["raw/papers/student-ai-conversations-cognitive-engagement-2026.md"]
foundations: [critical-thinking]
pedagogy: [student-ai-interaction, student-engagement]
technology: [generative-ai, prompt-engineering, learning-analytics]
confidence: medium
audience: [researchers, instructional designers]
level: [higher ed]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Chang and Li (2026) propose a "Chat as Learning" measurement paradigm that treats student prompts to AI [[teacher-role|teaching]] assistants as observable externalizations of in-progress learning cognition, complementing outcome-based assessment with a process-level signal. Analyzing over 60,000 student messages from 116 courses across four universities (Semesters 3 and 4 of the Uedu platform), the authors combine automated [[bloom-taxonomy|Bloom's Taxonomy]] classification with a within-person, cross-discipline design in which the same students serve as their own controls across courses in different disciplines. The findings show that [[student-ai-interaction|student-ai interaction]] reflects discipline-associated cognitive engagement patterns rather than fixed individual traits, with implications for how [[generative-ai|generative AI]] teaching assistants should be designed and evaluated in [[higher-ed|higher education]].

## Key Findings

- Approximately 62% of student prompts reflected higher-order cognitive demand (Apply or above) consistently across two semesters and four disciplines (61.4% in Semester 3, 62.8% in Semester 4), consistent with the view that [[student-engagement|student engagement]] operates at the constructive/interactive end of the [[icap-framework|ICAP]] continuum rather than as mere retrieval.
- The same students showed measurably different Bloom-level prompt profiles across disciplines: [[stem-education|STEM]] courses were Apply-prevalent (20.8%), Language & Writing courses were Understand-prevalent (31.7%), and Social Science courses were Create-prevalent (33.8%); a [[humanities-education|Humanities]] profile (Evaluate-prevalent, 24.4%) was reported descriptively only given a small course base.
- Paired within-person comparison found that the same students produced significantly higher proportions of higher-order prompts in Social Science than in STEM courses (16 students, a clear difference), with the same direction of effect observed in two semester-specific samples.
- Within-person shifts were largest at the Create level: the same students produced only 7.7%–19.7% Create-level prompts in STEM courses but 37.8%–42.8% in Social Science courses (an 18–35 percentage-point increase), while Understand-level prompts dropped by roughly 14–15 points.
- A crossed random-effects GLMM confirmed the Social Science vs. STEM contrast (about half again as likely) and showed that course-level variance in higher-order engagement substantially exceeds student-level variance, re-orienting interventions toward course-level features.
- The automated [[llm|LLM]] Bloom classifier was validated against human coding (binary LLM–human Cohen's κ = .426–.606, best-pair consensus κ = .753), with disagreement occurring mainly on messages ambiguous to human raters as well, supporting the use of [[prompt-engineering|prompt engineering]] traces in [[learning-analytics|learning analytics]].

## What this means for practice

- **Researchers.** Treat student prompts as measurable process evidence of cognitive engagement, alongside outcome measures, but hold the line that a higher-order prompt is necessary and not sufficient evidence of learning.
- **Researchers.** Benchmark a course and its students against the discipline norm and the course, not against the platform mean: course-level variance (σcourse ≈ 0.96) substantially exceeded student-level variance (σstudent ≈ 0.41).
- **Designers.** Configure assistants by discipline: procedural [[scaffolding|scaffolding]] and worked-example progression in STEM settings, argument scaffolding and perspective-taking prompts in Social Science settings.
- **Designers.** Treat course-level features — system prompt configuration, assessment structure, instructor [[pedagogy|pedagogy]] — as the primary design lever, since they carried more weight than individual student differences.
- **Researchers.** Release the classifier specification, the human-rated validation set, and analytic scripts with published results so that Bloom classifications can be independently audited.

## Limitations

- Within-person samples for discipline-pair contrasts were modest (n = 6 to 16 for STEM vs. Social Sciences), and the Humanities profile rests on 3 courses, so it is reported descriptively only.
- Cognitive engagement is indexed by Bloom's classification of prompts from 60,087 messages and 1,277 students, not by learning outcomes, and course-level factors such as AI configuration, assessment demands, and instructor pedagogy co-varied with discipline without being separately estimated.
- The automated classifier depends on LLM inference (binary LLM–human Cohen's κ = .426–.606 at the individual level, rising to .753 under best-pair consensus), so it may carry systematic biases that differ from human judgment.
- The corpus comes from four universities in East Asia, and the discipline-associated profiles may not transfer to other cultural and educational contexts.

## Citation

Chang, C.-K., & Li, K.-H. (2026). [Chat as Learning: Student-AI Conversations as Discipline-Associated Cognitive Engagement Patterns](https://www.sciencedirect.com/science/article/pii/S2666920X26001062). *Computers and Education: Artificial Intelligence*, 11, 100644.
