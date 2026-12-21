---
title: "Artificial Intelligence in Content Design Enhances Student Engagement and Satisfaction Across Individual Learning Differences"
created: "2026-12-21T18:45:37-05:00"
updated: "2026-12-21T18:45:37-05:00"
published: "2026-02-10"
type: article
authors: ["Munir Hossain", "Sabreena Zoha Amin", "Brandon Gordon", "Farooque Hossain"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-025-09952-5"
source_url: "https://doi.org/10.1007/s10758-025-09952-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [business education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, faculty developers, researchers]
foundations: [learning-design]
pedagogy: [student-engagement]
technology: [generative-ai]
assessment: [self-report-measures]
ethics: [universal-design-for-learning]
sources: ["raw/papers/hossain-content-design-enhances-student-engagement-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-avatars-and-synthetic-instructors, ai-literacy, business-education, generative-ai, learning-design, quantitative-research, self-report-measures, student-engagement, technology-acceptance-model, universal-design-for-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Hossain et al. (2026) report a [[quantitative-research|survey-based]] test of whether study materials an instructor built with [[generative-ai|generative AI]] tools engage students and raise their satisfaction. In one [[undergraduate-education|undergraduate]] marketing subject at an Australian [[higher-ed|university]], 253 students rated three dimensions of [[student-engagement|student engagement]] with the materials and their satisfaction with the subject, and the authors estimated a structural model. All three dimensions predicted satisfaction, with cognitive engagement strongest, and the model accounted for a large share of the variance. Neither learning style nor dogmatism changed those paths: students who read for depth and students who read for key points, and more and less dogmatic students, reported similar relationships. The authors read the null moderation as evidence that instructor-[[learning-design|designed]] multimedia content reaches [[universal-design-for-learning|all learners]] regardless of disposition, and they extend the technology acceptance model on that basis. The evidence is one [[self-report-measures|self-report survey]] from one subject and one institution, so the equity claim rests on the absence of a moderation effect rather than on measured learning.

## Key Findings

1. AI-built tutorial materials engaged students on all three measured dimensions: affective, behavioral and cognitive.
2. Affective engagement, covering interest, enjoyment and enthusiasm, predicted higher satisfaction with the subject.
3. Behavioral engagement, covering persistence and repeated attempts, also predicted satisfaction.
4. Cognitive engagement showed the strongest association with satisfaction of the three dimensions.
5. Together the three dimensions explained a substantial share of the variance in satisfaction.
6. Learning style did not change the strength of any engagement path to satisfaction.
7. Dogmatism did not moderate any path, which the authors read as these materials reaching all groups equally.

## How the materials were built and measured

The subject was an undergraduate marketing course, which places the study in [[business-education]]. For its first three modules the instructor wrote a video script with ChatGPT, had a D-ID virtual human deliver it, assembled the clip in Canva and embedded it in the learning management system. A second element was an H5P activity combining visual elements, animation and text descriptions made with ChatGPT, InVideo AI, Canva and Microsoft Bing's Image Creator. The workflow is instructor-curated [[ai-avatars-and-synthetic-instructors|synthetic instructor]] content: a person chose the topic and script, and the tools supplied voice, images and assembly. Library staff ran the online survey without incentive for students enrolled in Spring 2024 and Autumn 2025 across campuses; 20 incomplete questionnaires left 253. Items were adapted from Lam et al. (2014) to name the tutorial activities, and the survey asked only about those activities, not the static materials students also received.

## Three paths from engagement to satisfaction

Outer loadings exceeded 0.70, average variance extracted was above 0.50 for each construct, composite reliability and Cronbach's alpha were above 0.828, and HTMT ratios stayed below 0.9. Fit indices were SRMR 0.047 and NFI 0.908, every inner VIF was below 3.30, and the authors conclude common method bias was absent. Cognitive engagement had the largest standardized path to satisfaction (β = 0.356, t = 4.328), then affective engagement (β = 0.303, t = 4.652) and behavioral engagement (β = 0.293, t = 3.299). The model explained R² = 0.632 of the variance in satisfaction, with f² effect sizes of 0.174, 0.158 and 0.149 in the same order. Those effect sizes are small by convention, yet the authors read the near parity across dimensions as a contrast with studies where one dominated.

## Moderation: learning style and dogmatism

Both moderators were tested as multigroup comparisons after a MICOM step confirmed compositional invariance for the learning-style and dogmatism splits. PLS-MGA then found no path difference in either grouping, with every p value above 0.05. The authors argue that reading style (in-depth study against focus on key points) records a preference for how to work rather than a deficit in engagement, and that relevance, playfulness and information density may have kept more dogmatic students involved. They conclude the materials produced equitable engagement and realize the multiple means of engagement, representation and expression that define [[universal-design-for-learning|universal design for learning]].

## What the study adds

The contribution joins two traditions. The tripartite model supplies the engagement dimensions, and the [[technology-acceptance-model|technology acceptance model]] supplies the expectation that usefulness, ease of use and enjoyment drive acceptance; the authors argue acceptance survives dogmatic resistance when materials are novel and playful. What is distinctive is the position of the educator: content was made by the teaching team for their own subject, which keeps the student receiving AI-built material rather than prompting a chatbot. The framing overreaches in places: the materials are called AI-designed although the instructor set topic, script and sequence, and the outcome is satisfaction rather than comprehension or grades. The training agenda the authors draw also concerns staff capability, which makes this an [[ai-literacy]] question for academics rather than for students.

## What this means for practice

- **Instructors.** Rebuild one tutorial module as a short scripted video plus an H5P activity with instant feedback, the combination students rated.
- **Instructional designers.** Plan a multi-tool pipeline (script, narration, layout, interactivity) and keep the instructor as editor of content and sequence.
- **Faculty developers.** Train academics in the tools and the design choices behind them; time and expertise are the barriers the authors name.
- **Educational technology developers.** Build retry loops and feedback into the interactive layer, since persistence items carried the behavioral path.

## Limitations

- One marketing subject at one Australian university with 253 students; the survey asked only about the AI-built activities, so no comparison group was tested.
- All constructs are self-reported and collected after the experience, with no achievement, comprehension or transfer measure, so the learning case rests on satisfaction.
- Moderation nulls rest on subgroup labels (120 and 133 students labeled 41.0% and 31.0%) that do not match the counts, and effect sizes are small.
- The teaching team designed the materials and the study; the authors call for replication with other personality measures, including the Big Five and GPA.

## Citation

Hossain, M., Amin, S. Z., Gordon, B., & Hossain, F. (2026). [Artificial Intelligence in Content Design Enhances Student Engagement and Satisfaction Across Individual Learning Differences](https://doi.org/10.1007/s10758-025-09952-5). Technology, Knowledge and Learning.
