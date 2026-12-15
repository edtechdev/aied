---
title: "Same rules, mixed messages: exploring community perceptions of academic dishonesty in computing education"
created: "2026-12-02T13:05:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
published: "2026-11-25"
venue: "Frontiers in Education, 11"
doi: "10.3389/feduc.2026.1979398"
sources: ['raw/papers/payne-dishonesty-perceptions-computing-education-2026.md']
confidence: medium
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, thematic analysis]
level: [higher ed, undergraduate]
audience: [instructors, administrators]
pedagogy: [collaborative-learning, help-seeking, motivation]
technology: [generative-ai]
assessment: [assessment, academic-integrity]
methods: [mixed-methods-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** In Fall 2024, Payne and colleagues asked 566 people in two large computing courses at a Southeastern US [[higher-ed|university]] — 538 [[undergraduate-education|undergraduates]], 22 teaching assistants and 6 instructors — to classify 13 scenarios as not cheating, trivial cheating or serious cheating, and to say in their own words why students cheat. The groups agreed on the easy cases and split on the hard ones, most sharply where [[generative-ai|generative AI]] was involved: half the instructors called debugging your own code with ChatGPT serious cheating, against 19.0% of students and 4.5% of teaching assistants. The authors read this as an [[academic-integrity|integrity]] communication problem rather than a detection problem, and they treat the six-instructor sample as descriptive rather than representative.

## Key Findings
1. **The same scenario drew different verdicts from each group.** Debugging one's own code with ChatGPT was serious cheating for 50.0% of instructors, 19.0% of students and 4.5% of teaching assistants.
2. **Decompiling an example program split the room widest.** 83.3% of instructors called it serious cheating, against 29.4% of students; half of the teaching assistants (50.0%) classed it as not cheating at all.
3. **Instructors policed collaboration that many students saw as a gray area.** Working with a classmate on an assignment where group work was forbidden was serious cheating for 83.3% of instructors, 55.4% of students and 31.8% of teaching assistants.
4. **Students read AI explanations as ordinary study help.** Only 8.0% of students and 4.5% of teaching assistants called it serious cheating to ask ChatGPT to explain a concept and reuse a small piece of its code; 50.0% of instructors did.
5. **One asymmetry ran the other way.** Using an algorithm from a syllabus-approved website without citing it was not cheating for 66.7% of instructors but only 27.9% of students, 50.7% of whom called it trivial cheating.
6. **Reusing old course materials to understand a problem was near-consensus acceptable.** 89.4% of students, 86.4% of teaching assistants and 66.7% of instructors called it not cheating.
7. **Each group explained cheating with a different cause.** Students and teaching assistants named missing prerequisite knowledge (32.0% and 36.4%) and time management (19.5% and 22.7%), while instructors named grade pressure and laziness (33.3% each, two of six).
8. **Students blamed the course in ways staff did not.** 8.4% of students attributed cheating to instructor actions or instructor perception, a theme no instructor or teaching assistant raised at all.

## Why computing education is a hard case

In most subjects a copied answer is a copied answer. In [[cs-education|computing education]] the acts that constitute misconduct are also the acts the discipline teaches as professional competence: reading a classmate's code, reusing a working fragment, consulting documentation, borrowing an algorithm. The same behavior can be mentoring or collusion depending on intent, assignment rules and how much of the work the student produced. [[generative-ai|Generative AI]] sharpens the ambiguity because it produces functional code and iterates on request, so a tool that explains a concept in one turn can complete the assignment in the next. Post-pandemic hybrid teaching widened the set of resources in play at the same time.

Detection research — rare-answer analysis, style anomalies, timing of submissions — identifies suspicious work but assumes everyone already agrees on what counts as suspicious. The study revisits Ozment and colleagues' 2000 scenario work, which found that unclear definitions produced divergent interpretations, and asks whether students, teaching assistants and instructors now read identical situations the same way. Prior work had rarely put all three groups in front of the same concrete cases.

## What students and instructors each said

The instrument was 13 scenarios: 10 adapted from the 2000 study to fit two large-enrollment courses, and 3 added for generative AI and online formats. Each was rated not cheating, trivial cheating or serious cheating, and one open question asked what leads someone to cheat.

Students were strictest about forbidden collaboration (55.4% serious) and internet use during an open-note exam (54.8% serious), and most forgiving about help they could frame as learning. Only 25.7% called faking illness for an extension serious cheating, and 56.3% called it trivial. They split on decompiled code (29.0% not cheating, 41.6% trivial, 29.4% serious) and on using an uncited algorithm from an allowed site (27.9% not cheating, 50.7% trivial). Teaching assistants sat closer to students than to faculty on the AI scenarios, with 59.1% calling the ChatGPT debugging case not cheating and 45.5% calling an open-note online exam with internet use serious.

Instructors were few and firm: 83.3% called decompiling serious, 83.3% called forbidden group work serious, and 83.3% called internet use during an open-note exam serious. They were also the most forgiving group on one item, the uncited algorithm.

## Where the messages diverge

The paper's most useful observation is that the common shorthand for [[educational-policy-ai|AI policy]] — treat the tool as you would a classmate — cannot carry the weight placed on it. If peers disagree about what peer help means, the [[metaphors-and-analogies|analogy]] inherits the disagreement rather than resolving it. The data show exactly that: the same [[group-work|forbidden group work]] case drew serious-cheating verdicts from 83.3% of instructors and 55.4% of students, and the same decompilation case drew 83.3% and 29.4%.

The explanations diverge in a parallel way, and the divergence is about where responsibility sits. [[prior-knowledge|Missing prerequisite knowledge]] points at preparation and at the support a course provides; laziness points at the student's character. Students and teaching assistants chose the first, at 32.0% and 36.4%, while two of six instructors chose the second. Students also raised instructor actions and explanation quality (8.4%) as a cause, a category absent from every staff response. The authors decline to read this as blame shifting and treat it instead as evidence that the actors locate the problem in different parts of the same course.

## What a department can align

The practical unit here is not a policy document but a set of worked cases. A course that publishes its verdicts on the ambiguous situations it actually sets — debugging with AI, reusing a fragment, consulting a former student's repository, working with a neighbor — gives students and teaching assistants something to reason from that a general statement about honesty cannot. The 13 scenarios are a usable starting inventory, and the three AI and online items are the ones a contemporary course most needs to answer explicitly.

Alignment also has to include teaching assistants, who in this sample read the AI cases much more leniently than faculty and who are often the person a student asks first. Norming them on the same scenarios before the term, and recording the answers, turns an informal [[sociocultural-learning|apprenticeship]] into an explicit [[social-norms-ai-use|social norm]]. The [[motivation|motivational]] findings point at a second lever: where a third of students name missing preparation, adding support and clearer prerequisite [[scaffolding]] addresses a cause that enforcement cannot reach. Neither step requires new technology, and both make the boundary visible in the place where the decision is actually made.

## What this means for practice

- **Instructors.** Write per-assignment verdicts for the ambiguous cases you set, including AI debugging, code reuse and peer help; a general integrity statement does not resolve them.
- **Instructors.** Separate using AI to understand from using AI to produce, and say which one each task permits, because students already draw that line differently from you.
- **Course coordinators.** Norm teaching assistants on the same scenarios before the term starts and keep the agreed answers on file, since TAs are the first interpreters students meet.
- **Administrators.** Treat prerequisite gaps as an integrity issue: where students name missing preparation, fund the support rather than adding detection.
- **Researchers.** Replicate the scenario set with balanced staff samples before treating any group difference as a faculty-wide position.

## Limitations

- **Six instructors.** Every instructor figure describes those six people; the authors state plainly that the group is not representative of computing faculty.
- **One institution, two courses.** Data came from a single Southeastern US university and two large-enrollment courses, with 259 of 538 students in their first year, so upper-level and other institutional contexts are unrepresented.
- **No response rate.** The authors could not determine how many people received the invitation, and students received extra credit while staff received nothing, so self-selection is uncontrolled.
- **Hypothetical judgments.** Classifying a written scenario is not the same as acting in a real course, and the scenarios strip out syllabus wording, instructor relationship and prior history.
- **Single coder.** Thematic coding was done by one researcher without inter-rater reliability, so theme assignment carries unmeasured coder judgment.
- **Thin demographic findings.** Age and [[self-report-measures|self-reported]] religiosity showed small associations with a few scenarios, and the authors treat them as exploratory rather than explanatory.

## Citation

Payne, C. C., Hackney, K. A., Zangari, L. G., Kalogeras, S. R., Munoz, E., Sánchez-Gómez, J. S., Omojokun, O., & Feijóo-García, P. G. (2026). [*Same rules, mixed messages: exploring community perceptions of academic dishonesty in computing education*](https://doi.org/10.3389/feduc.2026.1979398). Frontiers in Education, 11. https://doi.org/10.3389/feduc.2026.1979398
