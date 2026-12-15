---
title: "Feedback on feedback: Student use of AI to interpret educator feedback"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Hossain, M. M.", "Goldfinch, T."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: "https://doi.org/10.65106/apubs.2026.3232"
doi: "10.65106/apubs.2026.3232"
sources: ['raw/papers/hossain-feedback-on-feedback-ai-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [survey, thematic analysis]
page_kind: [evaluation]
level: [higher ed, undergraduate, graduate]
audience: [instructors, assessment designers, faculty developers, administrators]
discipline: [cs education]
technology: [generative-ai, conversational-ai, llm]
pedagogy: [help-seeking, self-regulated-learning, student-engagement]
assessment: [feedback, feedback-literacy, formative-assessment, evaluative-judgment]
foundations: [ai-literacy, teacher-role]
ethics: [trust, multilingual-learning]
methods: [mixed-methods-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Hossain and Goldfinch ask what students do with educator [[feedback|feedback]] once a [[conversational-ai|chatbot]] is one paste away. In a survey of 140 [[undergraduate-education|undergraduate]] and [[graduate-education|postgraduate]] computer science students at an Australian [[higher-ed|university]], 89.0% reported using [[generative-ai|AI]] at least occasionally to interpret feedback from their tutors, most often to explain unclear comments and suggest improvements, and 84.9% of those users said AI helped them understand feedback more clearly. Yet 65.8% also reported that AI had misunderstood their tutor's feedback at least sometimes, the tension the paper builds its account of [[feedback-literacy|feedback literacy]] around.

## Key Findings

- **AI-mediated feedback interpretation is already routine.** Of 100 respondents, 89.0% had used AI at least occasionally to make sense of educator comments and 64.0% did so regularly.

- **Students use AI to interpret feedback, not to replace it.** Explaining unclear comments and suggesting improvements came ahead of action steps, plain-language rewrites and summaries.

- **Helpfulness and trust are separate judgments.** Most users said AI clarified feedback; far fewer trusted its explanations, so helpfulness is not confidence in the tool's reading of the tutor.

- **Misreading the tutor is common and students know it.** Around two-thirds reported AI misunderstanding feedback at least sometimes, which makes evaluative judgment part of AI use, not an alternative to it.

- **Critical feedback carries an emotional load.** More than two-fifths said critical feedback could leave them confused, discouraged, or anxious, which is why an always-available interpreter appeals.

- **Non-use is also a judgment.** The few who avoided AI could read the feedback themselves, preferred asking their tutor, or did not trust it.

## How the study was run

The study ran in a large computer science school at an Australian university, across four core units covering programming, IT project management, IT professional practice, and databases, where feedback arrives through marking rubrics and written comments. More than 500 students were invited to an anonymous Qualtrics survey; participation was voluntary with no incentives, and 140 responses were received. The instrument had 17 items across four sections, took three to five minutes, and used conditional branching so students only saw questions about experiences they had. Frequencies and percentages summarized the closed items; the open-ended question was analyzed with reflexive thematic analysis.

Among the 99 respondents who gave demographic information, 83 were international students (83.8%), 12 were domestic (12.1%), and four (4.0%) preferred not to disclose, so the findings describe a predominantly multilingual cohort, presented as indicative rather than statistically representative.

## What students do with it

Of the 100 respondents who answered, 64 (64.0%) used AI regularly to interpret educator feedback, 25 (25.0%) occasionally, and 11 (11.0%) never, giving 89.0% with some use. Among the 73 AI users who completed the purpose items, 65.8% asked AI to explain unclear feedback and 64.4% asked it to suggest improvements; equal proportions, 41.1%, used it for actionable steps or to simplify the language, and 35.6% to summarize comments. The pattern is interpretive and action-oriented, not a substitute source of feedback.

Engagement with feedback itself was generally strong. Among the 87 respondents who completed the feedback literacy items, 86.2% agreed tutor feedback helped them improve future work, 85.1% took action on it, 80.5% applied previous feedback to later submissions, and 79.3% said it helped them identify improvements. Only 77.0% felt confident understanding it, and 43.7% said critical feedback could leave them confused, discouraged, or anxious, though 89.7% tried to use it constructively.

## Where the interpretive layer breaks

Users were positive: 62 of the 73 (84.9%) agreed or strongly agreed that AI helped them understand tutor feedback more clearly. Trust was weaker: 58.9% agreed they trusted AI explanations. Meanwhile, 65.8% reported AI had sometimes, most of the time, or always misunderstood tutor feedback, so many who found the tool useful also saw it get the tutor's meaning wrong.

The authors read this as AI becoming an intermediary interpretive layer between educator feedback and student action. Asking for an explanation, generating possible actions and noticing a wrong interpretation each require comparing, questioning and judging both the original comment and the AI account, which is practice in [[evaluative-judgment|evaluative judgment]] and in taking action. What the design cannot show is whether that develops into durable feedback literacy, or whether students reached for AI because the feedback was thin; the original comments were never collected.

## What this means for practice

- **Instructors.** Assume students will paste your comments into a chatbot, and write feedback that survives paraphrase by naming the criterion, the problem, and the next action.

- **Instructors.** Say you expect students to interpret feedback with AI, and ask what the tool said and where they disagreed, so the interpretation becomes discussable.

- **Assessment designers.** Treat clarity and actionability as design requirements, not style preferences, because vague comments are exactly the ones that get handed to a model.

- **Faculty developers.** Teach the interpretive move with worked examples of an AI reading a comment wrongly; the students most confident in the tool are not the ones who check it.

- **Administrators.** Issue guidance on using AI to interpret feedback and keep a route to a human explanation open, since some students prefer asking their tutor.

## Limitations

- The survey is anonymous self-report: 140 responses from more than 500 invited, demographics for 99, and the authors call the sample indicative rather than representative.

- The cohort was 83.8% international among those who disclosed, so the pattern describes a predominantly multilingual group at one school.

- Conditional branching makes the item-level n vary from 100 down to 9, and the nine non-users are too few for more than description.

- Original educator feedback was never collected, so the study cannot tell whether AI use followed unclear feedback or extended good feedback.

- Nothing observed what students did with an AI explanation or whether their revisions improved, and no longitudinal evidence that feedback literacy develops.

- Educators' own assessment expertise and professional development needs were out of scope.

## Citation

Hossain, M. M., & Goldfinch, T. (2026). [*Feedback on feedback: Student use of AI to interpret educator feedback*](https://doi.org/10.65106/apubs.2026.3232). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 212–221).
