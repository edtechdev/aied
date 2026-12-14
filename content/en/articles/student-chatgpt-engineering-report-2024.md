---
title: "Student Use of ChatGPT to Write an Engineering Report"
source_url: "https://peer.asee.org/student-use-of-chatgpt-to-write-an-engineering-report"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2024"
sources: ['raw/papers/student-chatgpt-engineering-report-2024.md']
confidence: medium
contributors: [editor]
evidence_context: educational
foundations: [ai-literacy]
assessment: [academic-integrity, feedback]
discipline: [engineering education, writing education]
level: [higher ed]
methods: [mixed-methods-research]
research_method: [case study]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Manteufel and Karimi (2024) compared thermodynamics reports from Spring 2022, before ChatGPT existed, with reports from Spring 2024, when the instructor allowed the tool if students disclosed it. The later reports were shorter but cleaner: fewer late submissions, fewer incomplete reports, fewer grammar problems, and a vocabulary tilted toward words such as "delve," "underscore," and "comprehensive" that barely appeared two years earlier. Students said the tool helped most with life-cycle assessment and least with references, and they wanted faculty to teach responsible use rather than ban it.

## Key Findings


1. **Disclosed AI use came with cleaner reports rather than longer ones.** The Spring 2024 reports were shorter than the pre-ChatGPT set but had fewer late submissions, fewer incomplete reports, and fewer spelling or grammar problems.
2. **The most visible trace was vocabulary.** "Comprehensive," "crucial," "align" and "delve" rose sharply in use while plainer words such as "large" and "important" fell.
3. **The tool was weakest where a claim had to be checked against the world.** References drew the only below-neutral rating, while every narrative section scored above neutral; the instructors reproduce a fabricated citation to a journal volume not yet published and an incorrect equation that reached a submitted report.
4. **Its strongest contribution was tutoring on an unfamiliar method.** Life-cycle assessment, which the instructor had explained only briefly, drew the highest section rating, and students said it clarified concepts the textbook left unclear.
5. **Students wanted rules, not prohibition.** More than 60% had used AI on a graded report before the assignment, and respondents overwhelmingly opposed a ban, asking for instruction in acceptable and forbidden use.

## Study Design & Method

This is a single-course comparison in a University of Texas at San Antonio thermodynamics course for mechanical engineers. Teams of up to three researched a contemporary energy topic and wrote a report with required sections on economic, environmental, and societal considerations and on the ethical obligations of professional engineers. Students received a suggested outline, a format specification, and a detailed rubric. AI use was permitted if the report's acknowledgment section named the tool; nearly every report did, and a few also named QuillBot or Grammarly.

Two cohorts are compared: 95 students submitting 28 reports in Spring 2022, before ChatGPT's release, and 59 students submitting 31 reports in Spring 2024. The authors counted pages and words, tallied sixteen "non-natural" words and four plainer ones, read opening sentences, and surveyed the 2024 class, with 64 respondents, on five-point agree scales about which sections AI improved, what students learned, whether AI should be forbidden, and whether faculty should teach it. No report was blind-scored.

## The Improvement Sits in the Layer That Needs No Evidence

The reports improved in a predictable place. Length fell while the instructors' judgment of quality rose, so the gain was not volume; what changed was the connective prose: the sentences that introduce a section, frame a comparison, or close an argument. A language model produces that layer without consulting anything, and the assignment's fixed structure made it the largest part of the report. Seven required sections and a list of considerations tell the writer what shape the prose should take; a model can supply that shape from the prompt alone.

Vocabulary moved with it. The sixteen flagged words are not technical terms but register markers, the diction of formal exposition, and their appearance in reports that otherwise read like student work is the signature of text pasted from a chat window. Reports with fewer of them were probably the ones students revised, since recasting a sentence in one's own idiom removes the marker with the phrasing.

Where a section required an object independent of the prose, the pattern reversed. References scored 2.65 while every narrative section scored at or above 3.96, and the ordering tracks verifiability, not difficulty: an abstract can be judged on its own words, whereas a citation is right or wrong depending on whether the article exists. Students learned the boundary. Most located an existing figure rather than asking for a plot; many avoided letting the tool introduce equations, having heard the arithmetic could be wrong; a few used it to format a reference they had already found. The division of labor follows the model's competence, so work needing a look at the world stayed with the student.

Life-cycle assessment clarifies the mechanism. There the gain was explanation, not prose: coverage was brief, students needed a method they had never applied, and the tool answered on demand. The 4.28 and 4.10 ratings describe tutoring, not ghostwriting, and only tutoring leaves the student able to repeat the analysis.

Two cautions follow from the same evidence. Students rated conclusions lowest among the narrative sections, at 3.96, so the improvement the authors report there is the least supported by their own survey. And the lexical fingerprint belongs to unedited output: hand students the word list, and one prompt removes it, making vocabulary a symptom of paste rather than a durable test of authorship.

## Connection to the broader knowledge base

[[engineering-education]] coverage leans on studies that arrive with instruments, which makes a paper with a grade book and a word count a useful course-level record of permitted use. Its disclosure arrangement sits at the policy end of [[academic-integrity]], where the usual question is detection; this instructor chose permission plus acknowledgment and got near-universal compliance. The vocabulary evidence belongs with [[ai-literacy]], since students who revised output removed the tell, making the difference between pasting and rewriting visible in diction before it appears in grades. [[writing-education]] research separates surface from deep delegation and treats the deep kind as damaging; these reports show surface delegation with the data work retained, though the fall from 3.4 to 1.9 students per report leaves the comparison open. [[assessment]] research will recognize the problem: the rubric scored the layer the tool supplied.

## What this means for practice

- **Instructors.** Require the acknowledgment section, then grade the reference list against the sources. References were the one section rated below neutral, and fabricated citations are the cheapest thing a model produces.
- **Instructors.** Score the figure, the equation, and the dataset as separate items, each with its script or source attached. Most 2024 reports reused an existing graphic, and a criterion asking only for "a figure" cannot tell a screenshot from a built plot.
- **Program directors.** Compare years with the task held constant. Team size fell from 3.4 to 1.9 students per report, so rising prose quality cannot be credited to the tool without controlling for work design.
- **Writing center staff.** Start with the reference list when a draft reads fluent but thin, and ask the student to open each cited source. Where a model is strong, a missing source leaves no trace.
- **Assessment coordinators.** Treat the word list as a teaching example, not a detector. The authors show it can be prompted away, so a short oral check on one section yields better evidence than any count.

## Limitations

- Manteufel and Karimi concede that they cannot quantify ChatGPT's contribution, that the comparison rests on their reading rather than scored reports, and that other changes to the course could explain the same improvements.
- Beyond that, this is a single-course case, not a controlled study: two cohorts at one institution, no control section, no blind rating, and no rubric scores for either semester, so nothing separates the tool's effect from cohort or assignment effects.
- The cohorts also differ in size and team structure, which changes how work could be divided.
- Word frequencies are raw counts across corpora of different length, with no per-thousand rate.
- The survey drew 64 respondents from a class the paper elsewhere puts at 59, and item counts fall below either number, so the percentages describe those who answered.
- Last, "improvement" is an instructor judgment, and the word list is a heuristic that will decay.

## Citation

Manteufel, R. D., & Karimi, A. (2024). [*Student Use of ChatGPT to Write an Engineering Report*](https://peer.asee.org/student-use-of-chatgpt-to-write-an-engineering-report). ASEE Annual Conference 2024, Paper ID #43596.
