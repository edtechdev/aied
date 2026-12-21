---
title: "The impacts of AI conversational agents on EFL learners' oral proficiency and foreign language speaking anxiety"
created: "2026-12-21T11:46:10-05:00"
updated: "2026-12-21T11:46:10-05:00"
published: "2026-04-17"
type: article
authors: ["Yanbin Huang", "Phadet Kakham"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1799269"
source_url: "https://doi.org/10.3389/feduc.2026.1799269"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, thematic analysis]
methods: [mixed-methods-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, researchers, instructional designers]
foundations: [human-ai-collaboration]
pedagogy: [scaffolding]
technology: [conversational-ai, generative-ai]
assessment: [oral-assessment]
sources: ["raw/papers/huang-impacts-conversational-agents-efl-learners-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [anxiety-and-stress, cognitive-load-theory, conversational-ai, feedback, generative-ai, higher-ed, human-ai-collaboration, language-learning, mixed-methods-research, oral-assessment, scaffolding, sociocultural-learning, socratic-method, speaking-and-presentation]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Huang and Kakham (2026) test whether a customized [[conversational-ai|conversational agent]] can raise [[language-learning|EFL]] students' [[oral-assessment|oral proficiency]] and reduce speaking anxiety. The study used an explanatory sequential [[mixed-methods-research|mixed-methods]] design: scored speaking tests and an anxiety scale with 83 Chinese [[higher-ed|university]] sophomores in two intact classes, followed by interviews with a subsample. One class practiced weekly with a [[generative-ai|generative AI]] agent built for the course; the other worked with peers and the teacher. The agent was designed as a [[scaffolding|scaffolding]] partner whose prompts and feedback tracked the learner's demonstrated level. The experimental group gained significantly more on overall oral proficiency, while overall speaking anxiety fell within the AI group but not relative to the control group at post-test. Task-level results showed lower anxiety in pair work and presentations but not in debate or storytelling. Interviews describe a patient, non-judgmental partner that offered timely hints and corrections, alongside recognition errors and overlong feedback. The authors read the pattern as task-specific affective support within a [[human-ai-collaboration|human-AI teaching model]], contingent on task structure and feedback design.

## Key Findings
1. A customized conversational agent produced larger gains in overall oral proficiency than classroom practice with peers and a teacher.
2. Speaking anxiety fell within the agent group, but the post-test gap between groups was not statistically significant.
3. Task-level analysis found lower anxiety for pair work and presentations, with no comparable decline for debates or storytelling.
4. Learners described the agent as a non-judgmental partner that offered hints, reformulation, and repeated attempts without social pressure.
5. Learners also reported recognition errors, rigid topic handling, lengthy feedback, and a sense that praise from a tool felt less authentic.
6. The authors conclude that benefits depend on task structure and on feedback designed to limit cognitive load.

## Proficiency gains and their dimensions
The speaking test was the standardized CET-SET4, scored 0 to 15 points across accuracy and range, coherence and fluency, and relatedness and adaptability. The study lasted 16 weeks: a pre-test, weekly [[speaking-and-presentation|speaking tasks]] from Weeks 2 to 13 with approximately 120 min of agent practice, then a post-test and interviews. Baseline proficiency was equivalent (d = 0.15), and the control class did not improve significantly on any dimension.

The experimental class moved from 8.84 to 10.27 overall against 9.17 to 9.37 for the control class, a significant post-test difference, t(81) = 2.81, p = 0.006. Gains were uneven. Accuracy and range rose by 0.27 points (p = 0.001, d = 0.56), coherence and fluency by 0.49 (p < 0.001, d = 0.99), and relatedness and adaptability by 0.67 (p < 0.001, d = 1.19). Only relatedness and adaptability differed between groups at post-test, t(81) = 5.18, p < 0.001. The authors attribute this to [[sociocultural-learning|mediated interaction]] with [[feedback]] pitched just beyond current performance.

## Anxiety: stable overall, lower in some tasks
Anxiety was measured with the Short-Foreign Language Classroom Anxiety Scale, eight items on a five-point scale (internal consistency 0.82 at pre-test, 0.83 at post-test). The experimental group declined from 24.95 to 23.63 (p = 0.008, d = 0.44), while the control group did not change significantly. At post-test the experimental mean was lower than the control mean of 25.19, but the difference was not significant (p = 0.14). The authors distinguish stable trait anxiety from fluctuating state anxiety, arguing that a semester is too short to shift the former. Their accounts of [[anxiety-and-stress|speaking anxiety]] suggest relief occurred in the moment rather than across contexts.

Task type (F(3, 79) = 5.04, p = 0.003) and the group by activity interaction (F = 5.82, p = 0.001) were significant, with Greenhouse-Geisser correction for violated sphericity. Experimental students reported lower anxiety than controls in pair work (9.68 against 14.14, p < 0.001) and presentations (11.51 against 15.05, p < 0.001), but not in debates or storytelling. The authors explain this through [[cognitive-load-theory|cognitive load]]: debates demand fast argument generation, and storytelling draws on personal creativity, leaving less capacity to process agent prompts.

## Learner accounts and the design that shaped them
Interviews with 12 experimental students produced four themes: perceived improvement, anxiety reduction, scaffolding support, and cognitive and emotional challenges. Students described the agent as a private, non-judgmental audience that let them repeat a sentence until fluent, and as a tutor that signaled errors and supplied a corrected form. Its prompts followed a sequence of clarification request, hint, and model reformulation, applied [[socratic-method|Socratic questioning]], and corrected pronunciation by repeating the erroneous sentence.

Challenges were consistent. Eight of the 12 reported recognition errors or inconsistent feedback that halted interaction; seven of the 12 judged communication insufficiently authentic, and several found corrective output too long to process without translating it. The same feedback depth that supported reasoning could add load. The authors conclude that customizable agents aligned with course content serve learners better than general-purpose chatbots, but that authenticity and concise feedback remain unresolved design problems.

## What this means for practice
- **Instructors.** Reserve agent practice for structured tasks such as pair work and presentations, and keep debates and open storytelling for teacher-supported rehearsal.
- **Instructional designers.** Cap feedback length and correction frequency, since students found long corrective turns hard to process.
- **Educational technology developers.** Reduce speech recognition errors and topic drift, which interrupted dialogue and frustrated learners.
- **Curriculum designers.** Align agent prompts and topics with the existing syllabus and proficiency levels instead of running the tool beside it.

## Limitations
- One university, one customized agent, and a single semester limit generalization.
- Intact classes and t-tests rather than covariate models leave confounding unresolved.
- Interviews drew on 12 students from the experimental group only, selected purposively across proficiency levels.
- Anxiety relied on a self-report scale and oral performance on one rater-scored test.
- The between-group anxiety difference was not significant, so the affective claim rests mainly on within-group change and task-level comparisons.
- Participants were Chinese university students, and face-saving norms and concern about negative evaluation may color responses to AI-mediated speaking practice.

## Citation

Huang, Y., & Kakham, P. (2026). [The impacts of AI conversational agents on EFL learners' oral proficiency and foreign language speaking anxiety](https://doi.org/10.3389/feduc.2026.1799269). Frontiers in Education, 11, 1799269.
