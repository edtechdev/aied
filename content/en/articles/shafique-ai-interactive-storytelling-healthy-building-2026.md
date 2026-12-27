---
title: "AI-Assisted Interactive Storytelling for Education: A Healthy Building Case"
created: "2026-12-27T04:31:00-05:00"
updated: "2026-12-27T04:31:00-05:00"
published: "2026"
type: article
sources: ["raw/papers/shafique-ai-interactive-storytelling-healthy-building-2026.md"]
authors: ["Faizan Shafique", "Janna Lancaster", "Mohsen Goodarzi", "Rabia Faizan"]
venue: "Education Sciences"
doi: "10.3390/educsci16060983"
source_url: "https://doi.org/10.3390/educsci16060983"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [design education]
level: [undergraduate]
audience: [instructors, instructional designers, researchers]
foundations: []
pedagogy: [storytelling-in-education, constructivist, active-learning, motivation, student-engagement]
technology: [generative-ai]
assessment: [self-report-measures, learning-gains]
ethics: []
institutions: []
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-27"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Shafique, Lancaster, Goodarzi, and Faizan (2026) evaluated ten AI-generated Twine micro-stories about healthy buildings, used as one in-class activity in a first-year environmental design course at a Midwestern public university. Scores on all ten multiple-choice items rose from pretest to post-test, and the 37 students who responded rated the format above the neutral midpoint on all five survey dimensions. [[generative-ai|Generative AI]] drafted the narrative text and the Twine code; a healthy buildings expert reviewed it, and learners never interacted with a model. The design is a single-group evaluation of [[storytelling-in-education|interactive storytelling]], not a test of AI as a teacher.

## Key Findings

1. Every one of the ten multiple-choice items showed a significant pretest-to-post-test gain.
2. Post-test item means clustered at 0.90 or higher, with no pretest mean above 0.76.
3. Students rated perceived learning, cognitive engagement, emotional engagement, motivation, and comparison with lecture above the neutral midpoint, each near 1.0 on a scale from −2 to 2.
4. Emotional engagement drew the highest rating, while cognitive engagement drew the lowest.
5. Thirty-seven students completed the post-test and survey, from a class of 125 and 90 who took the pretest.
6. All ten stories came from a single structured prompt and were then reviewed and lightly edited by an expert.
7. The study used no control group and one session, so format effects cannot be separated from novelty or practice.

## Ten micro-stories and how AI produced them

The content covered the ten WELL v2 concept areas: air, water, nourishment, light, movement, thermal comfort, sound, materials, mind, and community. Each area received three learning objectives and one self-contained micro-story set in a plausible campus or workplace building, such as a studio with poor ventilation, a lecture hall with hot and cold zones, or a makerspace where conversations carried. A hub passage let students choose the order, though the design expected all ten by the end of the activity. Each story opened with a scenario and then offered three decision points, each with two or three plausible actions. Choices led to a consequence passage, and the last choice produced either a healthy outcome or an unintended-consequence ending with a try-again loop. A "What you should remember" debrief closed each story, and two tracked variables made later passages depend on earlier choices.

ChatGPT (version 5.5) generated the narrative text and the Twine 2.10.0 code from one structured prompt, casting the model as an AEC instructor and specifying objectives, decision counts, endings, variables, and tone. A healthy buildings expert reviewed every passage for factual accuracy, plausible and distinguishable options, explanatory consequences, alignment between debrief and objectives, and working links and variables. Manual edits were limited to link errors, passage naming, and formatting. Students used the finished Twine file in a browser; the model did not teach, respond, or adapt during the activity.

## Knowledge gains from a single session

Knowledge was measured with ten multiple-choice questions, one per concept, each with four options. Paired-samples t-tests compared pretest and post-test within one class, and every item improved significantly. Post-test means clustered between 0.90 and 0.97, against pretest means of 0.62 to 0.76, which the authors read as conceptual [[learning-gains|learning gains]] from a brief intervention.

The sample limits that reading. Of 125 enrolled students, 110 attended, 90 took the pretest, and 37 completed the post-test and survey, a response rate the paper reports as 33.6 percent. Participation was voluntary and anonymous, so the analyzed group is self-selected and no scores exist for the rest of the class. With one ten-item test, a single session, and no control group, the gain is also consistent with short-term familiarity, repeated exposure to item wording, and novelty. The instrument samples one concept per item, so it measures immediate recall rather than application, transfer, or retention after the session.

## How students rated the format

Students answered 15 items across five dimensions: perceived learning, cognitive engagement, emotional engagement, [[motivation|motivation]] to learn, and comparison with a standard lecture. Three items per dimension used a −2 to 2 agreement scale, and dimension means were tested against a neutral zero. All five means sat near 1.0, with emotional engagement highest at 1.03 and cognitive engagement lowest at 0.89. Internal consistency was above 0.80 for every dimension and 0.963 for the full scale.

These are [[self-report-measures|self-reports]] collected immediately after the activity, not a comparison of outcomes. Students agreed that the stories helped them connect concepts to building decisions and that they preferred the format to a lecture. They did not, however, attend an equivalent lecture, and agreement on "comparison to lecture" is a preference rating rather than evidence of better [[student-engagement|engagement]] or achievement. The pattern is consistent with the motivation and engagement literature the authors cite, and it rules out the simplest failure mode: students did not find the activity boring or harder to follow than a lecture. Whether the affect would survive repeated use is untested.

## Why the topic rewarded branching choices

Healthy buildings suits branching stories because most design problems have no single correct answer. Teams weigh ventilation against energy use, material health against cost, and occupant preference against standards, and first-year students have no professional habits to fall back on. The authors argue that embedding such tradeoffs in decisions with visible consequences is a route around inert knowledge, the gap between naming a concept and applying it. The design stages the concept at each step: the scenario raises a symptom, the options represent building-relevant actions, the consequence passage explains why the choice mattered, and the debrief names the principle. The try-again loop lets a learner who reaches a bad ending retrace the reasoning.

This is [[constructivist|constructivist]] design in the specific sense that understanding is built through choices rather than delivered. It differs from a typical [[active-learning|active learning]] exercise in one respect: the branching was authored in advance by one prompt, so a learner's path varies sequence and outcome but not the content of the explanations. The study cannot show whether the branching, the narrative frame, the AI-generated text, or simple time on task produced the test gains, because it varied none of them separately. Separating those components is the obvious next study, along with a lecture comparison and a delayed test.

## What this means for practice

- **Instructors.** A short branching story can introduce a complex topic in one session, but treat the post-test gain as provisional: check application and recall a week later before relying on it.
- **Instructional designers.** Specify objectives, decision count, endings, feedback, and variable logic in the prompt, then review every passage for accuracy and consequential explanation; that review is where quality is decided.
- **Educational technology developers.** A plain Twine file generated from one prompt is enough to run the activity; the model needs no runtime role to add value, and a no-AI scripted comparison is the fair control.
- **Researchers.** Report item-level pretest and post-test scores, the response rate, and who dropped out, and compare the story against an equivalent lecture so format, content, and novelty can be told apart.

## Limitations

- One class, one session, one topic, and no control group; novelty, practice effects, and instructor attention remain alternative explanations.
- Only 37 of 125 enrolled students supplied both the post-test and the survey, and the rest provided no outcome data.
- The knowledge test had one item per concept and was administered immediately, so retention, application, and transfer were not measured.
- Engagement, motivation, and perceived learning were self-reported at the same time as the post-test, and the lecture comparison was hypothetical.
- The efficiency claim for AI-assisted authoring is reported without any measured comparison of development time or cost.

## Citation

Shafique, F., Lancaster, J., Goodarzi, M., & Faizan, R. (2026). [*AI-Assisted Interactive Storytelling for Education: A Healthy Building Case*](https://doi.org/10.3390/educsci16060983). *Education Sciences, 16*(6), 983. https://doi.org/10.3390/educsci16060983
