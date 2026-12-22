---
title: "Quantitative Analysis of Generative AI Text Usage and Identification of Factors Influencing Text Choice"
created: "2026-12-21T11:22:38-05:00"
updated: "2026-12-22T07:40:10-05:00"
published: "2026-04-01"
type: article
authors: ["Brian D. Harfe", "Aaron Thomas"]
venue: "TechTrends"
doi: "10.1007/s11528-026-01182-5"
source_url: "https://doi.org/10.1007/s11528-026-01182-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [biology education, writing education]
level: [higher ed, undergraduate]
audience: [administrators, assessment designers, instructors, researchers]
foundations: [framing-ai-use-for-students]
pedagogy: [metacognition]
technology: [generative-ai]
assessment: [academic-integrity, ai-detection]
sources: ["raw/papers/harfe-quantitative-genai-text-usage-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
connected_concepts: [academic-integrity, ai-detection, authentic-assessment, cognitive-load-theory, equity-in-ai-education, framing-ai-use-for-students, generative-ai, metacognition, quantitative-research, self-regulated-learning, self-report-measures, writing-education]
source_depth: full text
verified: [citation, numbers]
connected_faqs: [before-an-ai-draft]
---
> **Synthesis:** Harfe and Thomas (2026) ask how much of an [[undergraduate-education|undergraduate]] essay is still [[generative-ai|AI-generated]] when students must produce a chatbot draft and then make it their own, and which student characteristics predict how much they rewrite. The study analyzes 310 final essays from a general education course on human cloning, where every student pasted an AI draft, received the same prompt, and then revised it to state a personal position. Word-level authorship reports from Grammarly's Authorship tool supply the outcome, and the authors present the measure as [[quantitative-research|quantitative evidence]] about revision that [[self-report-measures|self-report surveys]] and [[ai-detection|whole-document detection]] cannot give. On average students kept most of the chatbot text, yet the share they rewrote was higher for STEM majors and for students with stronger standing relative to peers in their major and term. The design reads editing as a sign of [[metacognition]] and deliberately [[framing-ai-use-for-students|reframes AI use for students]] in a course where [[academic-integrity]] concerns usually make disclosure risky. The results are correlational, rest on one prompt in one course, and leave the quality of the edits unexamined.

## Key Findings
1. Most students kept the bulk of the chatbot draft, with human-generated text averaging less than a quarter of the finished essay.
2. STEM majors contributed more human-written text than non-STEM majors.
3. Students ranked higher against peers in their major and term revised more of the draft, and the pattern held within engineering.
4. Students who replaced more of the draft spent more time on the assignment.
5. Nearly all students said the chatbot draft represented their views at least partly, and the small group who disagreed edited heavily.
6. Word-level authorship reports can capture revision behavior that surveys and whole-document detectors miss.

## Measuring authorship word by word

Surveys cannot say whether a student copied a paragraph, rephrased a draft, or kept most of the machine text, and whole-document detectors allocate no words. Grammarly's Authorship tool, released in October 2024, labels each run of text as "Typed by a human," "Copied from a source," or "Origin unknown," and splits copied text into AI-generated and website sources. Students wrote in Google Docs and Chrome and submitted their own reports, which the instructor read rather than generate. The setting was a large enrollment Quest course open to more than 100 majors; 407 students enrolled in Fall 2024 and all submitted. Students pasted an essay from a shared prompt and revised it toward their own stance. Of the 310 reports analyzed, 95% used a version of ChatGPT, and human-generated text averaged 23.7% (SD = 18.2).

## What predicted more human text

In this sample, STEM majors outnumbered non-STEM majors 158 to 152 and used more human-generated text (M = 26.0, SD = 19.9) than non-STEM peers (M = 20.8, SD = 15.3; t(308) = 2.52, p = .01, d = .29). Students with stronger standing on an "enhanced term percentage ranking," which compares each GPA with peers in the same major and term, also wrote more of their own text (F(2, 307) = 14.496, p < .001, R2 = .05). Within engineering the ranking alone accounted for more variance (F(2, 51) = 19.161, p < .001, R2 = .27). Time tracked revision strongly: the model predicting human text from minutes spent was significant (F(1, 312) = 262.10, p < .001, R2 = .47), with human text rising 0.25 points per unit of time. Adding text takes longer than keeping text already present, so time looks more like a byproduct of revision than a cause.

## What the count does and does not show

Nearly all students agreed or partly agreed that the chatbot draft matched their views, and they kept 76.3% of it on average; the ten who disagreed edited heavily but were too few to test. The authors frame editing as a skill-rich stage that draws on metacognition and [[self-regulated-learning]], yet they count words, not the quality of changes, so cosmetic rewording and argument reconstruction look alike. They also leave open whether offloading the first draft alters the [[cognitive-load-theory|cognitive load]] of writing. The academic-standing result is descriptive: the ranking rests on no theory of motivation or prior knowledge, and the variance explained is small. For [[writing-education|writing education]], the contribution is a way to make revision visible at scale, since the course runs each semester.

## What this means for practice
- **Instructors.** If revision is the goal, give students a draft and ask them to justify a change. If forming a position matters, [[before-an-ai-draft|ask for a claim before showing the draft]]. This study did not compare the two sequences.
- **Assessment designers.** Pair the authorship report with a reflective critique and a rubric, and treat the word share as evidence about process rather than as a score; framed this way the task edges toward [[authentic-assessment|authentic assessment]].
- **Administrators.** Decide whether the institution will supply the tracking tool: the free tier existed during the study and later lost functionality, and requiring Chrome and Google Docs raises [[equity-in-ai-education|equity]] questions for students with different devices.
- **Researchers.** Repeat the design across prompts and semesters and add measures of edit quality, since word counts cannot distinguish rephrasing from restructuring.

## Limitations
- **One course, one prompt.** Data come from a single Fall 2024 Quest course and shared prompt; the authors note a different prompt may have changed usage, and stability needs a longitudinal design.
- **Tool error.** The beta version mislabeled some AI text as human-generated, and other reports showed large "Origin unknown" shares after pasting from Word or turning tracking off; 44 of 354 reports were removed.
- **No content analysis.** The authors analyzed percentages only, did not read essay content, and could not link AI use to grades because every complete submission received 20/20 points.
- **Correlational and descriptive.** The ranking measure explained little variance, is not tied to a learning theory, and the ten students who rejected the draft were too few to compare.
- **Time is coarse.** Authorship measured time in 10-minute idle blocks and could overestimate working time.

## Citation

Harfe, B. D., & Thomas, A. (2026). [Quantitative Analysis of Generative AI Text Usage and Identification of Factors Influencing Text Choice](https://doi.org/10.1007/s11528-026-01182-5). TechTrends, 70(3), 644-656.
