---
title: "\"I never knew what Provena did\": Student Perceptions and Mental Models of Authorship Tracking in CS1"
created: "2026-12-01T09:25:09-05:00"
updated: "2026-12-01T09:55:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/tran-provena-authorship-tracking-cs1-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [thematic analysis]
discipline: [cs education]
level: [undergraduate]
audience: [instructors, administrators]
pedagogy: []
technology: []
assessment: [assessment]
methods: [qualitative-research]
institutions: []
ethics: [trust, privacy]
foundations: [academic-integrity]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Tran, Brown and Price surveyed a 158-student introductory [[cs-education|Python course]] for non-CS engineering majors about Provena, a VS Code extension that records keystrokes and file events so an instructor can replay how a submission was produced. Their thematic analysis of open-ended responses finds that students held partial and varied mental models of the tool even after it was introduced, and reacted to what they believed it recorded rather than what it recorded. Most did not mind being watched — only 18% often thought about monitoring and 22% felt pressure — but half worried the tool would misread ordinary coding habits as suspicious, which was the highest concern of any item. The paper's argument is that the [[academic-integrity|integrity]] effect of authorship tracking depends less on the [[ai-detection|detection]] it performs than on the model students hold of it, making instructor framing a design decision rather than a communication afterthought.

## Key Findings
1. **Students understood the goal better than the mechanism.** 66% agreed they understood why Provena was required, but only 56% agreed they understood what data it collects.
2. **Their explanations of how it worked diverged widely.** Some thought it detected pasted code, others that it counted keystrokes, and few described process replay accurately.
3. **Being recorded was not the main worry.** 18% often thought about being monitored, 22% felt pressure, and 14% said it made them less willing to experiment.
4. **Being misjudged was the main worry.** 50% were concerned Provena might misinterpret their normal coding habits as suspicious, the highest of any concern item.
5. **Fairness was endorsed, deterrence doubted.** 67% agreed Provena made grading fairer, yet 60% still believed peers used unauthorized help at least somewhat often.
6. **Most would keep using it.** 70% said they would be happy to keep using Provena assuming no bugs.
7. **Some valued it as evidence.** Students described it as proof of their own work if accused, and a few said removing AI made them learn more.

## The tool and the course it sat in

Provena records keystroke, file and UI events as students write, then highlights submitted code by origin — typed manually, inserted by the IDE, pasted, edited outside the editor — and computes statistics such as characters per second and linearity. In this course [[generative-ai|generative AI]] was not permitted on programming assignments, instructors explained why practice matters, and integrity reports were rare: the teaching team instead wrote [[rubrics|rubric]] items penalizing code constructs not covered in class. The survey had 72–73 respondents per item out of 158 enrolled, asked about unauthorized help, and deliberately collected no demographics because identifying questions could discourage candour. A course this size, with a tool students knew was installed, is a realistic test bed for the question the paper cares about: what a monitored class feels like from inside.

## Why framing may matter more than detection

The three themes converge on a claim that is easy to state and hard to act on: students' reactions tracked their beliefs, not the tool's behavior. Students who believed it watched for copy-paste described it as fair; students who believed it judged coding style described [[anxiety-and-stress|anxiety]] about being flagged for reusing their own code. The paper's fairness findings carry a related tension — students endorsed the tool's presence as levelling the playing field while doubting it would stop the classmates most determined to cheat, which suggests that visible enforcement, not mere installation, is what changes beliefs. For instructors, the implication is to state what is recorded and, crucially, that messy ordinary work is exactly what should be recorded, while withholding detection heuristics that would let a determined student evade it.

## Where this fits the integrity debate

Much of the literature on AI in assessment asks whether detection works. This study asks what happens to the students being measured, and finds the cost is not surveillance discomfort but classification anxiety: the fear of a false positive from one's own habits. That reframes [[trust|trust]] as a property of the explanation rather than of the technology, and it makes the [[privacy|data collection]] choice a [[pedagogy|pedagogical]] one. The authors are careful that their design cannot show whether clearer framing would reduce that anxiety — only that students' accounts were organized around their beliefs, which is the precondition for testing it.

## What this means for practice

- **CS instructors.** Explain what the tool records and why, then say explicitly that ordinary messy work is expected; the most common fear was being flagged for normal habits.
- **Course teams.** Pair a tracking tool with visible enforcement or none — installation alone left 60% of students believing peers still cheated.
- **Administrators.** Treat explanation as part of deployment: publish what is collected, who sees it, and what would count as evidence.
- **Designers of integrity tools.** Report process evidence back to students, not only to instructors; several students wanted the record as proof of their own work.

## Limitations

- **One course, one tool, one semester.** A single CS1 implementation at one R1 university in Spring 2026.
- **Partial response.** 72–73 responses per item from 158 enrolled students, with no demographic data by design.
- **No outcome measures.** The study did not test whether framing changed behavior or whether cheating actually fell.
- **Tool instability.** Provena was piloted and experienced sync failures, which the authors treat as context rather than findings.
- **Self-selection.** Students who answered may differ from those who did not, particularly on a survey about integrity.

## Citation

Tran, K., Brown, D., & Price, T. W. (2026). ["I never knew what Provena did": Student Perceptions and Mental Models of Authorship Tracking in CS1](https://arxiv.org/abs/2611.39077). arXiv:2611.39077.
