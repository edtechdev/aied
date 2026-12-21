---
title: "Asked &amp; Answered"
created: "2026-12-21T07:05:11-05:00"
updated: "2026-12-21T07:05:11-05:00"
published: "2026-06-01"
type: article
authors: ["John Fritz", "Josh Abrams", "Sarah Bass", "Suzanne Braunschweig", "Tara Carpenter", "Nancy McAllister", "Thomas Penniston"]
venue: "Online Learning"
doi: "10.24059/olj.v30i2.5848"
source_url: "https://doi.org/10.24059/olj.v30i2.5848"
evidence_context: educational
page_kind: [implementation]
research_method: [case study]
methods: [quantitative-research]
discipline: [learning sciences, chemistry education, stem education]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, faculty developers, researchers]
foundations: [ai-literacy, cognitive-offloading]
pedagogy: [self-regulated-learning, metacognition, retrieval-spacing-interleaving, bloom-taxonomy]
technology: [generative-ai, personalized-learning]
assessment: [formative-assessment, self-assessment, peer-assessment]
sources: ["raw/papers/fritz-asked-amp-answered-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-literacy, automated-question-generation, bloom-taxonomy, cognitive-offloading, collaborative-learning, formative-assessment, generative-ai, learning-analytics, metacognition, peer-assessment, personalized-learning, quantitative-research, reflection, retrieval-spacing-interleaving, self-assessment, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Fritz et al. (2026) report a reflective case study at the [[higher-ed|University]] of Maryland, Baltimore County (UMBC) on using [[generative-ai]] to support [[self-regulated-learning]], [[metacognition]], and [[personalized-learning]] in [[undergraduate-education|undergraduate]] courses. The design combines practitioner reflection with [[quantitative-research|program data]], including course records, surveys, and quiz comparisons from four courses. The authors describe AI-assisted [[formative-assessment|formative practice]] where students generate, review, and curate exam questions, work through [[retrieval-spacing-interleaving|spaced practice]] routines, and consult a course-grounded chat agent. Their central finding is that such environments can make [[bloom-taxonomy]], [[self-assessment]], and [[peer-assessment]] more visible and routine, while also raising [[cognitive-offloading]] and [[ai-literacy]] concerns that students need explicit support to manage. The study adds an implementation account of how faculty build question banks, team quizzes, and reflection workflows in practice without treating AI as a teaching substitute. The main qualification is scope: evidence comes from one institution and four differently designed courses, so gains are promising program evidence rather than causal proof.

## Key Findings

1. Spaced practice with AI-assisted question banks helped large [[chemistry-education|chemistry]] courses displace cramming, but students did not carry the routine into later courses.
2. An exam-question prediction activity in a large science course was followed by lower DFW rates and higher final grades.
3. Students who reviewed peer-generated questions said the sets helped them prepare and would change how they studied.
4. Team readiness quizzes and crowdsourced question writing gave at-risk students a structured way to practice with peers.
5. A course-grounded AI chat agent in a gateway chemistry course gave students round-the-clock help and prompted reasoning.
6. Faculty adoption depended on the time and trust needed to curate questions and design student-used workflows.

## Spaced practice and the curation burden

CHEM 102 serves about 800 students a year, and Carpenter's spaced practice approach gives them short, regular chances to retrieve concepts instead of massing study before exams. Students who opted in passed with a C or higher and continued into CHEM 351, especially students of color. The approach depends on a large, manually curated question bank. Some students resist it, and even those who value it struggle to author and schedule questions in other courses. Carpenter and Fritz ask whether faculty could delegate question generation to a trusted AI system that adapts practice to each student's needs. An [[adaptive-learning|adaptive]] system would need to personalize practice at scale while preserving student responsibility for curation. [[automated-question-generation]] and AI-indexed course materials could reduce faculty burden if subject matter experts retain quality control.

## Student-generated questions and exam wrappers

SCI 100 enrolls 600 students annually and fulfills a lab science requirement for mostly non-STEM majors. Braunschweig and McAllister built a semester-long extra credit activity: students predict exam questions and answers, complete a metacognition tutorial, vote on peer-generated sets, and reflect after exams on whether preparation matched performance. Results include a lower DFW rate in Fall 2023 than in the prior four terms (11.3% vs. 15.9%) and a final grade gain of at least 6.6% for those completing one practice activity. Students who improved their test percentage from midterm to final had a 3.6% higher final class average (82.2% vs. 85.8; p < .05). Among about 130 surveyed students, 58% agreed peer Q&A sets helped them prepare and 65% said they would prepare differently. The design treats formative assessment as a learning task and uses post-exam [[reflection]] to prompt self-correction.

## Team learning for at-risk students

UNIV 102 is a 2-credit academic success seminar with 20 students per section for students at risk of dismissal or seeking reinstatement. Fritz adopted Team-Based Learning so students could practice self-assessment in groups. Students take a short individual readiness quiz, then retake it as a team of 4-5 with a scratch-off answer form. Across four semesters, teams averaged 99% while individuals averaged 62%, a gap Fritz uses to show why study groups matter. The model leads into an extra credit activity where students write quiz questions. A spring 2025 True Grit role play asked students to draft questions at different Bloom levels, but only two students used it. The case suggests [[collaborative-learning]] can be structured rather than assumed.

## Course-grounded AI agents and transfer

CHEM 101 is the other large gateway course, with more than 300 students at Bass's in-class demo on April 14, 2025. Bass built Virtual Prof Bass in NotebookLM from 36 handouts, presentations, and notes, plus spaced practice study guides and interactive audio. The agent was prompted to greet students, ask guiding questions, encourage recall, and point to resources. Students reported that the chat pulled answers from course content and pointed to relevant slides. Bass cautions that students already use AI but need skill in using it effectively, and a [[learning-analytics]] mini-grant will examine whether NotebookLM usage correlates with exam and final grades. The case shows how a course-grounded agent can extend instructor availability and tone, but students need early preparation to use it for self-regulated learning.

## What this means for practice

- **Instructors.** Start with a small, trusted question bank and a regular schedule, and teach spaced practice and exam wrappers before expecting students to own the routine.
- **Instructional designers.** Treat AI-supported practice as a workflow: collection, review, voting, scheduling, and post-exam reflection need clear steps and shared permissions.
- **Faculty developers.** Help departments compare time saved against time spent curating and checking AI-generated questions.
- **Administrators.** Fund analytics capacity and recognition for course-based experiments, which depend on staff support across IT, teaching centers, and departments.
- **Researchers.** Study whether students carry these habits into later courses and whether AI reduces or deepens cognitive offloading.

## Limitations

- Reflective case study from one institution, not a controlled trial.
- Course designs, incentives, and AI use varied, so gains cannot be attributed to AI alone.
- Participation was often voluntary or extra credit, which may select motivated students.
- The SCI 100 survey response rate and wording are not fully reported.
- Several AI tools were prototyped late or used by few students.
- Longer-term transfer into later courses remains largely unexamined.

## Citation

Fritz, J., Abrams, J., Bass, S., Braunschweig, S., Carpenter, T., McAllister, N., & Penniston, T. (2026). [Asked &amp; Answered](https://doi.org/10.24059/olj.v30i2.5848). Online Learning, 30(2), 63-81.
