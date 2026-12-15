---
title: "Integrating AI Chatbots With Gamification to Enhance Learning With Teachers"
created: "2026-12-09T12:42:11-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Paganelli, A.", "Logsdon, J."]
published: "2026"
venue: "Contemporary Issues in Technology and Teacher Education, 26(4)"
source_url: "https://citejournal.org/volume-26/issue-4-26/current-research/integrating-ai-chatbots-with-gamification-to-enhance-learning-with-teachers/"
technology: [llm, simulation]
methods: [design-based-research, mixed-methods-research]
pedagogy: [game-based-learning, scaffolding, self-efficacy]
foundations: [ai-literacy]
assessment: [formative-assessment]
level: [graduate, higher ed]
audience: [faculty developers, instructors]
research_method: [design and evaluation study]
page_kind: [design case]
discipline: [library and information science]
sources: ['raw/papers/paganelli-ai-chatbot-gamification-teachers-2026.md']
confidence: low
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-09"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Paganelli and Logsdon (2026) report four design-based research cycles that built a gamified AI [[conversational-ai|chatbot]] for in-service [[teacher-role|educators]] preparing for a high-stakes licensure examination — the Praxis 5312 for school library media — inside a fully online [[teacher-education|teacher preparation program]]. Sixteen participants engaged across the cycles, with researchers and program [[stakeholders|stakeholders]] testing early builds and graduate participants testing the final one. The design lessons are concrete: a curated corpus beat open web content, a named persona ("Library Media Praxis Coach") fixed the tone, and the gamified layer was diagnostic quizzes, explanatory [[feedback|feedback]], study recommendations and badge-style progress markers. Participants' open-ended responses showed cautious interest rather than endorsement — efficiency and immediate feedback on one side, accuracy, [[cognitive-offloading|overreliance]] and authenticity on the other. A 17-item survey of [[generative-ai|generative AI]] [[self-efficacy|self-efficacy]] described confidence and comfort but reported no outcome for the exam itself. For [[teacher-ai-competency]] and [[game-based-learning]], the contribution is a documented [[design-based-research]] process for building an AI study coach, not evidence that it raises pass rates.

## Key Findings

1. **Four DBR cycles produced a working study coach, and the early cycles were about constraints rather than features.** Cycle 1 fixed the instructional foundation — a curated Praxis corpus, quiz and flashcard formats, coaching-style feedback, a defined persona. Cycle 2 was an internal member check; Cycle 3 brought two adjunct faculty who had already passed the Library Media Praxis; Cycle 4 put the tool in front of program participants.
2. **Curated material, not open retrieval, was the design decision that carried everything else.** The team bounded content to Praxis 5312 materials, AASL standards and program resources, so the chatbot's answers could be checked against a document set the program already trusted — a choice the authors trace directly to the literature review rather than to a trial.
3. **The gamified layer was [[motivation|motivational]] [[scaffolding|scaffolding]] around feedback, not points for their own sake.** [[formative-assessment|Diagnostic quizzes]], individualized study recommendations, coaching feedback and badge-style progress markers were the four elements retained across cycles; the participants' transcripts show them activating as intended, and the design accounts describe them as supporting sustained interaction with difficult content.
4. **Participants held both benefit and doubt in the same response.** Open-ended replies named efficiency, idea generation, immediate feedback, independent study and [[problem-solving|problem-solving]] help alongside concerns about accuracy, transparency, overreliance, authenticity and uncertainty about professional norms — some describing fear of "doing something wrong," others reporting prior familiarity and comfort.
5. **The self-efficacy pattern was asymmetric.** On the 17-item survey, educators reported ease of working with AI, confidence completing tasks with AI and not being frightened by it, while reporting comparatively more difficulty with confusion, dependence on instructional support and getting the results they wanted.
6. **The final design responded to the [[qualitative-research|qualitative data]] rather than to the survey.** Clearer onboarding, low-stakes experimentation, supportive rather than punitive feedback and a standing instruction to check AI output against curated materials were added after Cycle 4 responses, addressing the four conditions the authors associate with [[self-efficacy]]: successful practice, understandable guidance, task-specific feedback and reduced role ambiguity.
7. **The study produced a design framework, not an outcome.** "Responsible AI Instructional Design" is presented as a set of principles for further implementation. No Praxis pass rates, retention figures or comparison against other preparation methods are reported.

## What the cycles actually changed

The most transferable part of the account is the sequence. Cycle 1 was a literature and program-document review that set content boundaries before any conversation design happened. Cycle 2 checked the bot against its own specification. Cycle 3 introduced users who knew the target exam well enough to notice misalignment. Only Cycle 4 involved the [[learners|learners]] the tool was for.

That ordering kept the tool from being tuned on novices' impressions of content they did not yet know. It also meant the last cycle's data was about experience and confidence, not mastery — which is what the authors report.

## Where the confidence evidence sits

The self-efficacy survey is a snapshot of 16 educators in one online program, with no pre-post comparison and no psychometric reporting beyond item count. The authors describe the pattern as an indication of which supports the design should provide, not as a measured change from using the chatbot.

The honest reading is that the cycle-4 responses are the load-bearing evidence: participants said what made them hesitate, and the design was rewritten to reduce that hesitation. Whether confidence then moved, or whether Praxis performance was affected, is left to the implementation the principles are meant to guide.

## What this means for practice

- **Faculty developers.** If you are building an AI study coach for a licensure exam, bound the source set to the program's own validated materials first and give the tool a named role; both decisions appeared in the first cycle and constrained every later one.
- **Instructors.** Expect reluctant users to describe accuracy, authenticity and "doing something wrong" as their main worries. The design response that emerged here — low-stakes practice, non-punitive feedback and explicit instructions to verify against source documents — addresses those worries directly.
- **Educational technology developers.** Treat the gamified elements as feedback infrastructure rather than as engagement decoration: in this build, quizzes diagnosed, coaching feedback explained, recommendations individualized and badges marked progress, so the motivational layer carried information as well as reward.
- **Researchers.** The account is a template for a DBR report and a gap where effectiveness would be: a repeated-measures confidence study and an exam-outcome comparison are the obvious next designs, and neither was run here.

## Limitations

- Sixteen participants across four cycles, all from one online educator preparation program and one licensure area (school library media, Praxis 5312), with demographic data not collected.
- No comparison condition and no pre-post measure: the survey is a single snapshot, and no exam pass-rate or learning outcome is reported.
- The gamified and coaching elements were introduced together, so the account cannot separate which component produced the reported engagement.
- The authors' own role in the program is acknowledged as a design strength, but participant responses may reflect social desirability in a course-embedded study.
- "Responsible AI Instructional Design" is proposed as principles; the paper does not report implementation of them beyond this single chatbot.

## Citation

Paganelli, A., & Logsdon, J. (2026). [Integrating AI Chatbots With Gamification to Enhance Learning With Teachers](https://citejournal.org/volume-26/issue-4-26/current-research/integrating-ai-chatbots-with-gamification-to-enhance-learning-with-teachers/). Contemporary Issues in Technology and Teacher Education, 26(4).
