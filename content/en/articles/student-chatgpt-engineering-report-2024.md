---
title: "Student Use of ChatGPT to Write an Engineering Report"
source_url: "https://peer.asee.org/student-use-of-chatgpt-to-write-an-engineering-report"
created: "2026-12-11T13:57:27-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---
> **Synthesis:** Manteufel and Karimi (2024) compared thermodynamics reports from before [[generative-ai|ChatGPT]] with reports written after the [[teacher-role|instructor]] allowed it, provided students [[ai-use-disclosure|disclosed use]] in an acknowledgment. The later reports were shorter but cleaner: fewer late or incomplete submissions, fewer spelling and grammar problems, and a vocabulary rich in words such as "delve," "underscore" and "comprehensive" that barely appeared two years earlier. Grammar, organization and conclusions improved; visuals, equations and references did not. Students rated the tool most helpful for learning life-cycle assessment from scratch and least helpful for references, and they overwhelmingly wanted faculty to teach [[ai-literacy|responsible use]] rather than ban it. The comparison covers two cohorts in one course, read by the instructors, so it cannot separate the tool's effect from other changes. Most of the gain sat in the layer a model can produce without consulting a source. The authors recommend disclosure — an acknowledgment naming any tool used and how — plus clear rules about what is permitted.

## Key Findings

1. **Disclosed AI use came with cleaner, shorter reports.** Fewer late and incomplete submissions and fewer grammar problems, with no increase in length in the later class.
2. **The most visible trace was vocabulary.** Words such as "comprehensive" and "delve" rose sharply while plainer ones such as "large" fell in the later reports.
3. **References, equations and visuals did not improve.** Those are the parts of a report that must match something outside the prose, and the tool did not help.
4. **The tool helped most on an unfamiliar method.** Life-cycle assessment, briefly taught in class, drew the highest section rating and comments about understanding it in the student survey.
5. **Students wanted rules, not a ban.** Most had used AI on graded work before the assignment, and respondents asked faculty to teach acceptable and forbidden use rather than ban the tool.
6. **The giveaway was pasting, not [[academic-integrity|authorship]].** Students who revised the tool's wording often removed the telltale vocabulary, while those who pasted kept it in place.

## The assignment and the comparison

The setting is a [[engineering-education|mechanical engineering]] thermodynamics course at the [[higher-ed|University of Texas at San Antonio]]. Small teams researched a contemporary energy topic and wrote a report with required sections on economic, environmental and societal considerations and on the [[ethics|ethical obligations]] of professional engineers. Students got a suggested outline, a format specification and a detailed [[rubrics|rubric]]. Since ChatGPT appeared, the instructor made AI use permissible if the report's acknowledgment section named the tool. Nearly every report did, with a few also naming QuillBot or Grammarly.

Two cohorts were compared: reports from Spring 2022, before ChatGPT existed, and reports from Spring 2024. The authors counted pages and words, tallied words that rarely appeared before (such as "nuance," "underscore" and "meticulous") against plainer ones ("large," "important"), read opening sentences, and surveyed the 2024 class on which sections AI improved, what they learned, whether AI should be banned and whether faculty should teach it.

## What changed

The 2024 reports were shorter than the earlier set but drew better instructor judgment: fewer late submissions, fewer incomplete reports, fewer spelling and grammar problems, longer and more coherent sentences. The authors say they cannot quantify how much of that came from ChatGPT, and note that some sentences were rambling and repetitive, as student prose can be anyway.

The vocabulary shift was the clearest fingerprint. Words like "comprehensive," "crucial," "align," "delve" and "encompass" jumped from near-zero to dozens of uses, while "large" and "important" fell. The instructors read these as register markers — the diction of formal exposition — and cite first sentences that begin "This study explores the nuanced considerations..." as a tell. Some reports had far fewer of these words, which the authors take as a sign the student reworked the suggestions rather than pasting them.

Three sections did not improve: visuals, equations and references. Most students found an existing figure online rather than generating one; generating a plot meant asking for code, running it, and pasting the result back. Many avoided letting AI introduce equations because they knew it could get them wrong, and a fabricated reference that reached a submitted report cited a volume of a real journal that had not yet been published. Students were least positive about references, which fits: an abstract can be judged on its own words, while a citation is right or wrong depending on whether the article exists.

Where the tool helped, it looked like tutoring rather than ghostwriting. Life-cycle assessment, a method the instructor had explained only briefly, drew the highest section rating and the most comments about finally understanding it. Students also said the tool defined concepts the textbook left unclear and helped them get started when they did not know what they did not know.

## What this means for practice

- **Instructors.** Require the acknowledgment section, then grade the reference list against the sources. References were the one section rated below neutral, and fabricated citations are among the cheapest things a model produces.
- **Instructors.** Score the figure, the equation and the data work as separate items, each with its source or script attached. A criterion that asks only for "a figure" cannot tell a screenshot from a built plot.
- **Program leaders.** Compare years with the task held constant. Team size fell across these cohorts, so rising prose quality cannot be credited to the tool without accounting for how the work was divided.
- **Writing center staff.** When a draft reads fluent but thin, start with the reference list and ask the student to open each cited source. Where the prose is fluent, a missing source may leave no trace.
- **Assessment coordinators.** Treat the word list as a teaching example, not a detector. The authors show it can be prompted away, so a short oral check on one section gives better evidence than any count.

## Limitations

- This is a single course, not a controlled study: two cohorts at one institution, no control section, no blind rating and no rubric scores for either semester.
- The instructors concede they cannot quantify ChatGPT's contribution, and other changes to the course could explain the same improvements.
- The cohorts differ in size and in how students were grouped into teams, which changes how the work could be divided.
- Word frequencies are raw counts across reports of different length, with no adjustment for document size.
- The survey respondents and the class total do not quite match, and item counts fall below both, so the percentages describe those who answered.
- "Improvement" is the instructors' reading of the reports, and the vocabulary list is a heuristic that will decay as tools improve.

## Citation

Manteufel, R. D., & Karimi, A. (2024). [*Student Use of ChatGPT to Write an Engineering Report*](https://peer.asee.org/student-use-of-chatgpt-to-write-an-engineering-report). ASEE Annual Conference 2024, Paper ID #43596.
