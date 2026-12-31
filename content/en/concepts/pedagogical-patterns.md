---
title: Pedagogical Patterns
created: "2026-09-30T16:20:00-04:00"
updated: "2026-12-31T13:20:00-05:00"
type: concept
foundations: [ai-education, learning-design]
pedagogy: [pedagogy, scaffolding]
assessment: [formative-assessment, peer-assessment, ai-feedback-quality]
audience: [instructors, instructional designers, faculty developers]
level: [higher ed, k 12]
confidence: high
connected_faqs: [designing-ai-into-learning, evidence-against-ai-detectors-education]
connected_resources: [learning-design-wiki, ai-ready-learning-pathways]
reviewed_by: [editor]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash
    role: revision
    date: "2026-10-01"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-16"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-22"
    agent: hermes-agent
connected_concepts: [pedagogy, learning-design, scaffolding, feedback, formative-assessment, peer-assessment, ai-feedback-quality, evaluative-judgment, feedback-literacy, human-in-the-loop-ai, oral-assessment, process-oriented-assessment, productive-failure, retrieval-spacing-interleaving, desirable-difficulties, misconceptions, refutation-text, learning-by-teaching, socratic-method, collaborative-learning, cognitive-offloading, metacognition, prompt-engineering, transfer-of-learning, assessment-validity, academic-integrity, ai-literacy, online-teaching-and-learning, higher-ed, k-12]
connected_articles: [pairr-ai-peer-review-2025, gift-ai-pairr-business-writing-2025, stillman-dear-gemini-pairr-critical-ai-literacies-2026, ai-peer-feedback-l2-writing-engagement-2026, chang-genai-peer-feedback-collaborative-argumentation-2026, rethinking-ai-writing-feedback-literacy, farrokhnia-genai-feedback-student-revisions-2026, guardrails-ai-teaching-assistants-programming-2026, ai-standardized-patient-scaffolding-medical-2026, hashmi-socratic-physics-chatbot-2025, agent-type-feedback-style-self-directed-learning-2026, adaptive-pretesting-retention, barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025, ai-tutor-modality-randomized-field-experiment-2026, rachatasumrit-example-problem-ratio-2026, adaptive-scaffolding-cognitive-engagement-its, structured-reflection-ai-explanatory-feedback-2026, generative-ai-guardrails-harm-learning, guided-llm-scaffolding-independent-learning, preferred-scaffolding-ai-mathematical-modeling, puech-pedagogical-steering-llm-productive-failure-2025, pedagogy-ai-mistakes, kumar-genai-computing-education-systematic-review-2026, lukesova-clue-before-correction-2026, wang-genai-novice-learner-learning-by-teaching-2026, chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, socrates-students-instructors-llms-lbt-2025, code-review-genai-cs1, asynchronous-oral-assessment-2026, aivaluate-anxiety-assessment-2026, ai-supported-oral-assessment-tvet-2026, quantum-education-its, agentic-education-coding, pbl-biomedical-engineering-genai-2026, walkington-teachers-multi-agent-personalized-problem-generation-2026, zhao-learnlens-feedback-educators-loop, humble-prompt-injection-ai-grading-red-team-2026, golrang-propact-pair-programming-2026, cheng-symbiotic-role-design-human-genai-collaboration-2026, paratutor-parent-child-tutoring, ai-tutors-vs-tenacious-myths-personalized-dialogue-2026, akdogan-heat-temperature-conceptual-change-thesis-2025, ai-supported-inquiry-photosynthesis-respiration-2026, ai-enhanced-flipped-classroom-three-year-2026, flipped-learning-genai-design-education-2026, jing-genai-learning-outcomes-higher-ed-meta-analysis-2026, ai-tutor-statistical-programming-adoption-2026, beck-genai-literacy-economics-hands-on, ccct-cooperative-learning-technique, ai-assisted-seminar-learning-information-literacy-2026, alam-process-oriented-collaborative-essays-2026]
---

> **Pedagogical Patterns** — the *ordered sequences* of activity that research has tested, with attention to where [[generative-ai|generative AI]] enters the sequence and where [[human-in-the-loop-ai|human judgment]] has to remain. Where [[pedagogy|pedagogy]] catalogs approaches ([[active-learning|active learning]], [[problem-based-learning|problem-based learning]], [[collaborative-learning|collaborative learning]]) and [[learning-design|learning design]] describes how a course is designed, the patterns below catalog what students and teachers actually *do*, in what order, and what happened when it was tried. PAIRR — draft, peer review, AI review, reflection, revision — is the best-documented example, and the pattern behind it recurs across disciplines: effort first, AI second, human judgment at the stakes.

## Questions to Consider

- A pattern is a *sequence*, not a tool. Take one assignment you teach and write the order of moves a student makes. Where in that order would AI help, and where would it do the work the student is supposed to be doing?
- Several patterns here deliberately give AI a *weak* role — hints instead of answers, questions instead of corrections. Why would a deliberately less helpful tutor produce better learning, and what does that imply about the AI tools your institution is buying?
- The best-evidenced pattern here ([[learning-by-teaching|learning by teaching]] an AI) asks students to explain, and it improves explanation and question quality but *not* objective recall. If you adopted it, what would you change about how you assess?
- When [[ai-feedback-quality|AI feedback]] was higher quality than [[teacher-role|teacher]] [[feedback|feedback]], students did not revise more. What does that suggest about the difference between producing feedback and getting students to use it?
- Contexts change the answer: some patterns were tested online and asynchronous, others face-to-face with a lab. Which of these could you run in your own setting without new tools, and which would need infrastructure you do not have?
- Nearly every pattern here keeps a human at the point of judgment — grading, verifying, or interpreting. Is that a design choice, an evidence-based necessity, or a limitation of what has been tested so far?

## Introduction

Pedagogy answers *how should we teach*; the narrower, more operational question is **in what order should the moves happen, and where does AI belong in that order?** The distinction matters because the same tool produces opposite outcomes depending on its position in a sequence. A generative-AI assistant placed before a student attempts a problem reliably depresses later unassisted performance; placed after an attempt, with hints rather than answers, the same class of system removes that harm.

Every pattern below is reported with an evidence status, because the evidence is uneven and the difference matters to anyone deciding what to adopt:

- **Tested** — at least one article reports a controlled or comparative test.
- **Mixed** — tested, but without a control, with conflicting results, or with the tested variable entangled with something else.
- **Design proposals** — the idea appears only as a proposal or framework, with no test reported. These are collected separately under *Design proposals (not yet tested)*, and are not evidence.

The patterns are grouped by the function they serve in a lesson: placing effort before help, pairing AI feedback with human feedback, verifying understanding rather than output, making the learner the teacher, structuring collaboration, and confronting a specific [[misconceptions|misconception]]. Contexts (online, face-to-face, blended) and disciplines are reported with each, and summarized at the end.

## Patterns that place effort before help

These patterns share a structural claim: the learner must commit to an attempt before the AI contributes. It is the most consistently supported design rule in this literature.

### Retrieve or attempt before the AI answers

**Evidence: tested.** The sequence is: attempt from memory, receive instruction or an example, practice in spaced sessions, consult the AI only after committing to an attempt, receive response-contingent feedback that probes the misconception, and advance only once the response shows adequate engagement.

Across 89 students in a blended statistics course, an adaptive spaced-retrieval condition produced the highest posttest scores (M = 78.19). It also significantly outperformed learner-directed AI study (M = 67.28, d = 0.92, p = .003), while fixed spacing was statistically indistinguishable from adaptive ([[adaptive-pretesting-retention|Akgun & Toker, 2026]]). The contrast case is decisive: in a [[rct|randomized trial]] of 120 students, the group that studied *with* unrestricted ChatGPT retained less on a surprise test 45 days later — 57.5% correct against 68.5% for traditional [[learners|learners]], t(83) = −3.19, p = .002, d = 0.68. The group had also studied roughly 45% less, with the disadvantage surviving a study-time covariate ([[barcaui-chatgpt-cognitive-crutch-knowledge-retention-2025|Barcaui, 2025]]). A preregistered randomized field experiment in an online MBA found that gains tracked *completed weeks* rather than minutes of exposure (+2.00 points per additional completed tutoring week, p = .018), reading as [[retrieval-spacing-interleaving|spaced practice]] mattering more than total time ([[ai-tutor-modality-randomized-field-experiment-2026|Yang et al., 2026]]).

The causal case for the rule is a field experiment in roughly 50 Turkish [[secondary-education|high school]] mathematics classes with nearly 1,000 students ([[generative-ai-guardrails-harm-learning|Bastani et al., 2025]]). Unrestricted GPT-4 raised assisted practice performance by 48% and cut the unassisted exam by 17% against control, while a guarded GPT-4 raised practice by 127% and left the exam essentially unchanged. The [[guardrails|guardrails]] were only two: hints instead of answers, and teacher-authored problem-specific content (correct solution, common mistakes) seeded into the prompt so the hints were accurate. Engagement data put the harm in copying, since unguarded students mostly asked for answers, and students in both AI arms misjudged their own learning.

### Productive failure: attempt before instruction

**Evidence: mixed, and thinner than its reputation.** Students attempt a problem targeting a concept they have not been taught, the tutor withholds the solution and elicits multiple attempts, help comes only when strictly necessary, and consolidation follows with comparison and direct instruction.

The one field study that tests the full sequence with a steered tutor used 17 high school students in Singapore. The steered condition achieved a higher productive-failure score, significant for problem consistency (p = .046), and students produced on average 2.6 representations per session (p = .05), but **no learning outcome was measured** ([[puech-pedagogical-steering-llm-productive-failure-2025|Puech et al., 2025]]). The best evidence here is indirect, from a randomized within-subjects study of 26 students. In that study, immediate-answer [[scaffolding|scaffolding]] performed significantly *worse* than peer, TA and tutor roles on model abstraction (β = −0.692, p = .015; β = −1.039, p < .001; β = −0.769, p = .005) even though students *preferred* the directive tutor — preference ran against competence ([[preferred-scaffolding-ai-mathematical-modeling|Zhu et al., 2026]]).

### Error analysis and erroneous examples

**Evidence: mixed.** Students diagnose an error in an artifact — an AI-generated diagram violating referential integrity, a query that drops a join, an [[llm|LLM]] code snippet — receive clues that force them to infer the fix rather than being handed the correction, repair it, and reflect on which parts of the output were untrustworthy.

A pre-post study of 13 students in an online database course rose from 4.25 to 6.83 out of 7 (t(12) ≈ 5.10, p < .001, d = 1.49) using weekly critique-and-refinement cycles built on deliberate AI failure cases, but with no control group the gain cannot be separated from the [[curriculum-design|curriculum]] or instructor ([[pedagogy-ai-mistakes|Hosseini, 2026]]). A [[meta-analysis-systematic-review|systematic review]] of 72 computing-education studies reports that error analysis is a *distinct competence*: students performed significantly worse at correcting LLM-generated code than at traditional programming exam tasks ([[kumar-genai-computing-education-systematic-review-2026|Kumar et al., 2026]]). No study reports a controlled test of erroneous-example instruction as such.

### Worked examples with self-explanation

**Evidence: mixed — the two halves diverge.** A worked example is presented with missing justifications to complete, or with errors to find; the student completes or repairs it, explains their reasoning, and then attempts the next problem.

Adaptively assigning guided and buggy examples beat random problem-type assignment in a classroom study of 113 students (posttest M = 72.3 and 72.5 against 65.7 control, A = .58, p = .005 and p = .002). The [[knowledge-tracing|knowledge tracing]] variant narrowed the achievement gap by 77.1% for low [[prior-knowledge|prior knowledge]] students (β = 9.4, p = .001) ([[adaptive-scaffolding-cognitive-engagement-its|Dey Tithi et al., 2026]]). But *adding* the [[self-explanation|self-explanation]] step to elaborated AI feedback lost on every measure in a preregistered experiment with 302 participants. It doubled feedback time (4.1 vs 2.1 min, p < .001), cut problems completed by 40% (2.0 vs 3.4, p < .001), produced no gain per episode (OR = 1.03, p = .486), and lowered end-of-session mastery (65% vs 79%, d = .41, p < .001) ([[structured-reflection-ai-explanatory-feedback-2026|Asher et al., 2025]]).

How many examples to give before practice is itself content-dependent, which the section's framing of "worked examples then problems" leaves open. In a 2×2 experiment with 95 participants on geometry-area materials, practice-only training produced larger gains for verbatim facts while alternating examples with practice produced larger gains for generalizable skills (β = 0.41, p = .038, d = 0.38) ([[rachatasumrit-example-problem-ratio-2026|Rachatasumrit, Koedinger and Carvalho, 2025]]). A sequence cannot be judged as worked examples against practice in the abstract, because the right mix follows from whether the target is a fact or a skill.

## Patterns that pair AI feedback with human feedback

The most replicated finding about AI feedback is that it works better *combined* with human feedback than alone — and that its quality is not what determines whether students use it.

### PAIRR: peer and AI review with reflection

**Evidence: mixed (widely implemented, not controlled).** Students read and reflect on how AI and feedback work, draft, give and receive peer review, prompt the AI for criteria-driven feedback on the same draft, critically compare both, write a revision plan, revise, and reflect on which feedback changed what.

The largest study of [[higher-ed|college students]]' use of AI feedback to date followed 654 students across ten writing courses and three writing-intensive [[stem-education|STEM]] courses. Among them, 58% preferred combined ChatGPT and [[peer-assessment|peer feedback]], 36% peer alone and only 6% AI alone; 75% found the two similar and mutually reinforcing; AI feedback was called "overly general" by 31% while peer feedback was more specific for 28%; and only 5.3% showed overconfidence in AI feedback ([[pairr-ai-peer-review-2025|Sperber et al., 2025]]). The model was also run in an upper-division business writing course with 34 students, where about a quarter of coded [[reflection|reflections]] expressed skepticism about or noted inaccuracies in AI feedback ([[gift-ai-pairr-business-writing-2025|MacArthur et al., 2025]]). Both report perception data; neither has a control condition, which is why the pattern is *mixed* rather than *tested*.

A third write-up of the same 2024 implementation asks what students call the tool rather than how they rated it. [[stillman-dear-gemini-pairr-critical-ai-literacies-2026|Stillman et al. (2026)]] describe 13 sections of 10 writing-intensive courses and 654 students, and report that only about half (51.7%) adopted the tutor or collaborator roles the reflection prompt offered. The remainder named a tool, a program, a robot or a computer, or invented metaphors such as a vending machine of feedback. The authors read that vocabulary as the literacy outcome and as evidence of writerly agency, and their data is perceptual in the same way, so the evidence grade above does not move.

### Combined peer and AI feedback

**Evidence: tested.** The comparative evidence comes from outside the PAIRR program. A quasi-experiment with 122 Chinese EFL students found AI-plus-peer integrated feedback raised behavioral, affective and cognitive [[student-engagement|engagement]] against peer-feedback-only (all p < .001; partial η² = 0.28, 0.28, 0.32) and improved writing on all four IELTS dimensions (F(1,119) = 42.68, p < .001, partial η² = 0.26). Gains were largest on task achievement (d = 1.41) — with no delayed post-test, so durability is unmeasured ([[ai-peer-feedback-l2-writing-engagement-2026|Liu, 2026]]). In a randomized study of 45 student teachers in 12 groups, GenAI-supported peer feedback beat plain peer feedback on argumentation, and the *prompt-scaffolded* variant performed best on advanced elements such as rebuttal data and addressing the opposing view ([[chang-genai-peer-feedback-collaborative-argumentation-2026|Chang et al., 2026]]).

### AI critique then revision

**Evidence: tested — with an important null.** Draft, prompt the AI for [[rubrics|rubric]]-driven feedback, critically assess that feedback against the rubric and the sources, write a revision plan, revise, and reflect.

A controlled 2 × 2 factorial experiment with 120 English majors found writing-quality gain was highest for the group trained in both filtering and appraisal (M = 7.92). Scores for the other conditions were 6.10, 4.56 and 3.10, with deep revision rising from 28% to 48% and the advantage persisting on a new topic and after AI support was removed ([[rethinking-ai-writing-feedback-literacy|Dai, 2026]]). The null is the instructive part: in a randomized three-group experiment with 70 students, chain-of-thought-prompted AI feedback was significantly *higher quality* than both zero-shot AI feedback (p = .01) and teacher feedback (p = .008). Yet this quality advantage **did not translate into greater revision gains** — teacher feedback produced comparable improvement ([[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia et al., 2026]]).

### Human-in-the-loop review of AI output

**Evidence: mixed — the review step is rarely the tested variable.** AI generates draft output, automated verifier agents check it for realism, readability or [[hallucination-risk|hallucination]], failed checks loop back for refinement, and a teacher reviews, edits, and accepts or discards before anything reaches students.

A four-agent loop with 8 teachers produced 212 problems of which 166 were accepted as-is, and realism checks worked as intended (10 realism problems flagged, 20 quantity or unit edits, no mathematics error found in a final problem). Interest fit was the weak point, with students rejecting the topic in 160 of 422 responses ([[walkington-teachers-multi-agent-personalized-problem-generation-2026|Walkington et al., 2026]]). An educator-in-the-loop feedback tool rated by 30 teachers never fell below 4.1/5 across nine items and cut median time per assignment from 10–30 minutes to under 5, but the authors acknowledge no student evaluation, so no learning claim is supported ([[zhao-learnlens-feedback-educators-loop|Zhao et al., 2025]]). A red-team experiment makes the stakes concrete: 2 of 5 prompt injections changed a grade undetected, at 100% (9/9) and 94% (17/18), leaving the teacher as the only real check on [[automated-assessment|AI grading]] output ([[humble-prompt-injection-ai-grading-red-team-2026|Humble, 2026]]).

## Patterns that verify understanding rather than output

Because AI can produce a competent artifact, these patterns move [[assessment|assessment]] to evidence the artifact cannot supply on its own.

### Oral and viva verification

**Evidence: tested as a format, but results are about scores and affect rather than learning.** A coding assignment is submitted with AI permitted, followed within 48 hours by a mandatory 15-minute oral code review in which the student explains the program and runs integration tests live, graded 70% on the review and 30% on the rubric.

A three-semester quasi-experiment with 96 students found no statistically significant change in exam performance despite the new policies (~2% improvement on one exam), while pasted-to-total characters rose from 61.0% to 68.1% (p < 0.0001). 90% of students said the reviews motivated them to understand their code better and 65% that they helped avoid over-reliance ([[code-review-genai-cs1|Fowles et al., 2026]]). Asynchronous recorded oral responses produced significantly higher scores than in-person multiple-choice (midterm Md = 92.5 vs 70, p < .001; final Md = 94.2 vs 86.4, p = .002) with only moderate cross-format correlations (τ = .44 and .25). The authors caution these are *format score differences, not evidence of learning gains*, with cheating behavior unmeasured ([[asynchronous-oral-assessment-2026|Pentland et al., 2026]]). Direction is not uniformly positive: students were calmer in a chat-based viva (M = 6.50 vs 5.86, p = .028) but rated the face-to-face viva significantly better for understanding their own work (p = .004) ([[aivaluate-anxiety-assessment-2026|Yusuf et al., 2026]]).

### Staged checkpoints and process evidence

**Evidence: mixed — no controlled test of the mechanism itself.** Coursework runs as staged modules, each ending in a checkpoint that verifies both the output *and* the approach — a correct result reached by hardcoding is rejected — with a pre-advancement check that returns the learner to skipped steps.

A case study of 5 graduate students in a self-paced quantum-information course logged 75 interactions and confirmed the dual output-and-approach checkpoint functioned as intended, with no control group ([[quantum-education-its|Elhaimeur & Chrisochoides, 2026]]). A 27-participant pilot using stop-block checkpoints reported significant [[self-efficacy|self-efficacy]] gains across all ten assessed skill areas (p < 0.001) in a within-subjects pre-post design where gains cannot be separated from practice effects ([[agentic-education-coding|Naboulsi, 2026]]). A three-year quasi-experiment with 248 [[engineering-education|biomedical engineering]] students found higher A-rates after adding four-module problem-based learning with milestones and rubrics (66.4% vs 39.1%, Δ = +27.3 points, p = 0.042), persisting after excluding the pandemic-affected year, but the comparison is historical and non-randomized ([[pbl-biomedical-engineering-genai-2026|Nnamdi et al., 2026]]).

## Patterns that make the learner the teacher

### Learning by teaching an AI tutee

**Evidence: tested, and the best-evidenced pattern here.** The student studies the content, then explains it to an AI prompted to hold a novice stance that never reveals the target explanation; the AI asks for explanations, examples and verification reasoning, sequenced from lower- to higher-order, and persists until the explanation is satisfactory.

A quasi-experiment with 68 preservice teachers found explaining to a GAI novice learner scored higher on defining the flipped classroom (M = 4.18 vs 3.29, p < 0.001, r = 0.474) and its activities (M = 4.91 vs 3.06, p < 0.001, r = 0.642), generated more and higher-quality questions (both p < 0.001). But the group showed **no group difference on objective questions** (M = 23.18 vs 21.57, p = 0.416) ([[wang-genai-novice-learner-learning-by-teaching-2026|Wang et al., 2026]]). A randomized lab experiment with 41 students found higher knowledge-test scores (adjusted 11.86 vs 10.53, F = 35.54, η² = 0.74) and clearer, more readable code, but **no difference in code correctness** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen et al., 2024]]). An 11-week deployment across 546 students found each additional deep-learning act associated with a 2.7% decrease in expected quiz attempts (IRR 0.973, p < .001), with the comparison confounded by time-on-task and late-semester circumvention rising to 30–35% external content reuse ([[explique-teachable-agent-algorithms-546-students-2026|Wang et al., 2026]]). The consistent shape: gains in explanation and generative work, not in objective recall.

## Patterns that structure collaboration

### Scripted roles with one shared AI

**Evidence: tested, but in controlled or uncontrolled settings rather than ordinary classrooms.** Two learners share one AI and are assigned explicit roles with rotation rules; the AI is configured to take a role as needed and its output goes to the whole group. In a pair-programming variant the shared AI models the dyad's joint attention and effort, forecasts a breakdown up to 30 seconds ahead, and escalates scaffolds in tiers from doing nothing to a directive hint.

A within-subjects experiment with 26 dyads found the feedback condition achieved higher debugging success (t[49.96] = −13.51, p < .0001) and finished faster (t[44.70] = 4.39, p < .0001), though it required dual [[sensor-and-gaze-analytics|eye-track]]ing and pupillometry hardware and did not test [[transfer-of-learning|transfer]] to unsupervised pair work ([[golrang-propact-pair-programming-2026|Golrang et al., 2026]]). A quasi-experiment with 58 graduate students in 16 groups found role design raised mind-map content scores from 3.65 to 4.59 on a 1–5 SOLO scale (z = 3.771, p < 0.001) while node and branch counts stayed flat — but with no control group, practice effects cannot be ruled out ([[cheng-symbiotic-role-design-human-genai-collaboration-2026|Cheng et al., 2026]]).

### Iterated drafts with graded collaboration

**Evidence: practice description — one first run, no comparison condition, no measured outcomes.**

Students write an essay in small teams across at least two documented stages, choose from a fixed set of titles, and are graded on evidence of iteration and collaboration as well as on the product; GenAI is permitted inside stated boundaries rather than banned or required.

In a first-year Business Analyst degree apprenticeship module at Queen Mary University of London, 23 students in 11 self-selecting teams wrote an iterated 1,500-word essay this way, with GenAI barred from submitting generated text and from producing reference lists. The authors describe a program-wide [[pedagogy|pedagogical]] redesign and report emerging insight rather than outcomes. Their claim is that the marking criteria, not the instructions, made the process evidence load-bearing, and that where students used the tool some treated its output as a claim to contest — counterarguments to test, structures to accept or reject ([[alam-process-oriented-collaborative-essays-2026|Alam & Jackson, 2026]]).

### AI-assisted discussion

**Evidence: mixed — the one direct implementation is a case description.** Students analyze a scenario and answer guided questions independently, prompt ChatGPT with a standardized prompt on the same questions, evaluate the AI responses for accuracy against their own, refine their answer, and close with a whole-class discussion.

The economics activity deliberately exploits an AI error — ChatGPT calls the song's depicted behavior "perfectly elastic" demand when the correct answer is inelastic — turning validation of AI output into the discussion ([[beck-genai-literacy-economics-hands-on|Beck & Brodersen, 2025]]). It reports instructor impressions, not a measured outcome. A tested collaborative-discussion sequence with 67 teacher-education students found the experimental group outperformed a lecture control (M = 51.45 vs 43.89, p = 0.001, g = 0.839) with [[regulation|co-regulation]] rising (p = 0.043, g = 0.512) — but AI was used to *design* the technique, not to mediate the discussion ([[ccct-cooperative-learning-technique|Tutal, 2026]]).

## Patterns that confront a specific misconception

### Refutation and conceptual change

**Evidence: tested — with directly conflicting results.** Elicit the learner's specific belief, present a [[refutation-text|refutation text]] or a personalized AI dialogue that confronts it, engage with the counter-evidence and the correct explanation, restate the correct conception, then retest after a delay.

A preregistered experiment with 375 adults found personalized misconception AI dialogue produced significantly larger immediate belief reductions than both textbook-style refutation and neutral AI dialogue, persisting at 10 days but converging with textbook refutation by 2 months ([[ai-tutors-vs-tenacious-myths-personalized-dialogue-2026|Corbett & Tangen, 2026]]). A Solomon four-group quasi-experiment with 413 tenth-graders found the *reverse*: expert-written and AI-generated conceptual-change texts were both significantly more effective than interactive ChatGPT dialogue, which showed no significant advantage over control, and gains were almost exclusively limited to high-achieving students ([[akdogan-heat-temperature-conceptual-change-thesis-2025|Akdogan, 2025]]). The second paper flags the conflict explicitly and attributes it to [[prompt-engineering|prompt design]] and domain. Refutation text itself beat control in both.

## Contexts and disciplines

The pattern determines what the context requires, and several patterns were tested in only one setting. Pooled estimates make that dependence [[quantitative-research|quantitative]]. Across 35 experimental and quasi-experimental studies and 175 effect sizes, generative AI's pooled effect on [[undergraduate-education|undergraduate]] [[learning-gains|academic performance]] was g = 0.46, and the teaching model moderated it (Q = 14.63, p = 0.001). Flipped classrooms reached g = 1.96 from 7 effect sizes, traditional classrooms g = 0.46, and [[self-directed-learning|self-directed learning]] g = 0.26 ([[jing-genai-learning-outcomes-higher-ed-meta-analysis-2026|Jing et al., 2026]]). Intervention duration moderated it too, with the academic-performance effect falling from g = 5.07 at 0 to 4 weeks to g = 0.01 beyond 12 weeks. The authors treat the very large short-duration estimates as descriptive rather than generalizable, so an effect size for "AI in teaching" is a claim about a design, and the patterns here are those designs.

- **Online and asynchronous.** Retrieval and spacing, the Socratic variants, worked examples with self-explanation, prompt-scaffolded use, asynchronous [[oral-assessment|oral assessment]], and the learning-by-teaching deployments. Asynchronous settings make the *sequencing* load-bearing, because the system cannot see whether the student attempted first.
- **Face-to-face and blended.** [[productive-failure|Productive failure]], error analysis, the flipped variants, oral code review, scripted collaboration, and the conceptual-change studies. Class time is often reallocated rather than replaced — in the oral-review pattern, lectures moved to video so class time could hold the interviews.
- **Disciplines represented in the tested evidence.** [[writing-education|Writing]] and [[language-learning|language learning]] (PAIRR, combined peer and AI feedback, AI critique then revision), [[math-education|mathematics]] (retrieval and spacing, productive failure, worked examples, error analysis), and [[cs-education|computer science]] (Socratic assistants, error analysis, oral code review, learning by teaching, scripted pair work) are represented. [[medical-education|medicine]] (Socratic scaffolding in clinical interviews), [[teacher-education|teacher education]] (scripted argumentation, learning by teaching) and [[business-education|business]] (flipped MBA tutoring) also appear. [[physics-education|physics]], [[science-education|science]] and [[vocational-education|vocational]] settings carry the conceptual-change and oral-assessment studies.

## What the evidence does not yet support

Stated plainly, because these are the findings most likely to be quietly dropped:

- **Better AI feedback does not produce more revision.** Higher-quality chain-of-thought feedback beat teacher feedback on quality and produced no revision advantage (Farrokhnia et al., 2026).
- **[[socratic-method|Socratic questioning]] is not automatically better.** A randomized trial of 132 students found the Socratic assistant with full context rated significantly *worse* for supporting task completion than all other configurations (mean rank 48.63, μ = 3.53, against 4.27, 4.16 and 4.12; χ²(3) = 12.14, p = .007). That condition also had the most external LLM use (23%) and the fewest full-comprehension responses (48% vs 67%) ([[guardrails-ai-teaching-assistants-programming-2026|Eastwood et al., 2026]]). A medical RCT found a [[agentic-ai|multi-agent]] system containing a Socratic tutor beat its control on [[summative-assessment|examination]] and communication scores ([[ai-standardized-patient-scaffolding-medical-2026|Yang et al., 2026]]).
- **Students prefer the less effective role.** Directive tutoring was preferred while immediate-answer scaffolding depressed model abstraction (Zhu et al., 2026).
- **Verification formats change scores without demonstrating learning.** Oral formats raised scores and reduced [[anxiety-and-stress|anxiety]] while one study found face-to-face better for understanding, and no study measured cheating.
- **No controlled test isolates human review of AI output**, and the checkpoint mechanism has never been tested as the manipulated variable.
- **Productive failure and error analysis rest on small, uncontrolled studies** (n = 17 and n = 13) that measure strategy fidelity or [[self-report-measures|self-report]] rather than learning outcomes.

## Design proposals (not yet tested)

The patterns below come from a faculty guide, *AI-Ready Course Design* (September 2026). That guide states explicitly that its examples are **design proposals, not tested interventions**, and no study tests them. They are recorded here as design ideas worth trying and evaluating, and must not be read as evidence.

- **Argument + revision trail** (composition, [[humanities-education|humanities]]). Replace an essay-only submission with an initial thesis, two annotated source passages, a revised essay and a 150-word decision note; permit AI critique after the first draft. Assess the claim–evidence connection and one accepted or rejected suggestion justified against the sources.
- **Data + reasoned claim** (science, laboratory courses). Replace a polished lab report with raw observations, a graph, an uncertainty note and an explanation linking results to a claim; AI may critique a supplied interpretation, and students verify that critique against their data.
- **Attempt + error analysis** (precalculus, calculus). Replace answer-only homework with an initial attempt, analysis of a flawed worked solution, and a corrected explanation; hints are permitted only after the attempt. This is the design form of the error-analysis pattern above, and it inherits that pattern's weak evidence base.
- **Position + challenge + reconsideration** (psychology, sociology). Replace "post once, reply twice" with a case-based claim using a course concept; a peer supplies a counterexample and the author revises or defends with evidence.
- **Project + linked check** (business, health professions). Pair an AI-permitted recommendation for a fictional organization or patient case with a short explanation of two key decisions and a response to a changed constraint; publish the grading relationship between the two components.
- **Plan + try + adapt** (college success). Replace a generic time-management reflection with a one-week study plan, a brief record of trying it, and a revision tied to what happened; AI may suggest scheduling options after the student identifies constraints.

Digital Promise's [AI-Ready Learning Pathways](/aied/resources/ai-ready-learning-pathways/) offers a classroom-ready set of routines built around the same sequencing logic. Its eight AI Interaction Routines span attempt, support, retry; explain, probe, refine; create, critique, revise; compare, verify, decide; widen, evaluate, choose; clarify, plan, monitor; listen, reflect, respond; and observe, test, explain. Each routine names the learning activity, the AI role, the student thinking record, and the AI literacy moment, so the pattern can be planned rather than improvised. These routines are design scaffolds, not tested interventions, and the evidence grades above still determine which sequence a teacher should trust.

The guide's own cautions apply: recorded video, reflections and logs can themselves be AI-assisted, so in fully asynchronous courses a recording should not be treated as verification of independent mastery. Two of its framings — assessment twins and asynchronous oral assessment as a cheating deterrent — remain frameworks awaiting validation; the asynchronous oral-assessment studies cited above measured format scores and did not measure cheating at all.

## Implications for Practice

Instructors can put the student's attempt before any AI contribution and keep the attempt as part of the record. A guarded tutor that offered hints and teacher-authored content preserved exam performance, while unrestricted access lowered it.

Instructional designers can configure help as hints and questions rather than answers. Two changes did the work: substitute hints for answers and seed the tutor with teacher-written solution notes.

Assessment designers can pair AI feedback with peer or human feedback and teach students to judge both. Most students preferred the combination, and training in filtering and appraisal produced the largest writing gains.

Program leads can judge an AI purchase by the role it assigns the model, not by its fluency. Preference can run against competence: learners chose the directive tutor even where it produced weaker model abstraction.

Instructors can use oral or process checkpoints to verify understanding without treating score differences as learning gains. Cheating went unmeasured in the oral studies, and recorded reflections can themselves be AI-assisted.

Curriculum designers can keep the tested sequence intact when adapting a pattern to a new discipline. Several patterns were tested in only one setting, and the evidence grade should travel with the design.

## Common Misconceptions

- **"Any AI-supplied practice is practice."** An adaptive spaced-retrieval condition produced **the highest posttest scores (M = 78.19)** and **significantly outperformed learner-directed AI study (M = 67.28)**. The learner-directed arrangement underperformed a structured one, so [[agency|autonomy]] is not automatically the better design.
- **"Studying with a [[conversational-ai|chatbot]] is better than studying without."** **The counterexample settles it**: in a [[rct|randomized trial]] of **120 students**, those who worked with unrestricted ChatGPT remembered **less when tested without warning** than those who did not. The tool was harmful to retention in the arrangement tested.
- **"The pattern's evidence is a large pooled trial."** The **strongest support is indirect** and comes from a **randomized within-subjects experiment with 26 students**, where immediate-answer [[scaffolding|scaffolding]] performed significantly differently. The evidence supports the pattern and remains thin in scale.
