---
title: "Science Identity and AI Chatbots: A Systematic Review of Empirical Studies in Science Education"
created: "2026-12-06T09:16:40-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
foundations: [learner-identity]
discipline: [science education]
technology: [conversational-ai]
methods: [meta-analysis-systematic-review]
research_method: [literature review]
level: [k 12, higher ed]
audience: [instructors, researchers, curriculum designers]
page_kind: [synthesis]
published: "2026"
sources: ['raw/papers/cheung-science-identity-ai-chatbots-systematic-review-2026.md']
source_url: "https://doi.org/10.1007/s10956-026-10295-8"
doi: "10.1007/s10956-026-10295-8"
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-06"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Cheung (2026) reviews 19 empirical studies of [[conversational-ai|AI chatbots]] in science classrooms, drawn from 1,912 deduplicated records, and asks a question the chatbot literature rarely poses: not whether chatbots raise achievement or interest, but what kind of [[learner-identity|science identity]] their design assumes. The analytical lens is a two-stage model. The traditional model — interest, competence/performance and recognition, following Carlone and Johnson and its later revisions — asks whether a learner sees themselves as a science person. The refined model asks something harder: whether the learner experiences disciplinary epistemic affect while doing science, believes they can take part in a community of scientific practices, and is recognized as a science person by peers and by the chatbot itself. Across the 19 studies, interest dominates training, interface design and measured outcomes; disciplinary epistemic affect appears in a single design, competence in scientific practices in four, and recognition in none. Cheung concludes that chatbots currently cultivate uptake of content knowledge and short-term enjoyment, and proposes the refined model as a design and evaluation standard for pedagogy, teacher education and curriculum.

## Key Findings
1. **Interest absorbed nearly all of the identity work.** Four of the 19 studies trained their chatbots to sustain interest in science, typically through emotional attunement, encouraging tone or short affirmations, and two measured interest as an outcome: an effect size of R = .35 for a self-regulated-learning chatbot (Ng et al., 2024) and a mean change of +7.8 among sixth graders using a rule-based chatbot (Lee et al., 2023).
2. **Recognition was absent from all 19 studies.** No study used prompt engineering or a conversational flow to assure students they were being seen as a "science person", by the chatbot or by peers, and none measured recognition.
3. **Disciplinary epistemic affect appeared once.** Only the Gea2 serious game (Ferro et al., 2021) placed learners inside a disciplinary situation — a meteorite approaching Earth, with students assigned the roles of physicists, astrobiologists, chemists and geologists — so that curiosity, responsibility and confusion were about the science rather than the interface.
4. **Four studies designed for competence in scientific practices.** These ranged from collaboration mediated by a pedagogical agent, through explaining a solar eclipse with a digital instructor, to critiquing AI-written genetics text and following a conversational flow for investigating sound transmission.
5. **Content knowledge was the dominant outcome.** Eleven of the 19 studies showed improved acquisition of science content; one targeted competence/performance, with anatomy students' self-reported confidence rising from 2.10 to 3.84 on a five-point scale (Li et al., 2021). No study measured a refined-model component as an outcome.
6. **The field grew sharply after ChatGPT but stayed methodologically thin.** Ten studies appeared in 2023–2024 and nine between 2013 and 2021; designs were mostly pre-post (seven) or quasi-experimental (five), with one randomized experiment; interventions ran from 15 minutes to 14 weeks; and five studies did not name the AI model they used.

## Two models of science identity

The traditional model descends from Carlone and Johnson's (2007) triad of competence, performance and recognition, with interest added by Hazari et al. (2010) and competence and performance later merged by Ambrosino and Rivera (2022) because the two overlap. What remains is a model of self-recognition: does the learner find science fascinating, believe they can do it, and see themselves as seen by others as a science person? Cheung argues this model was adequate when the relevant community was entirely human. It says little about what a learner does with knowledge, and nothing about the machine in the room.

The refined model replaces interest with disciplinary epistemic affect — the joy of discovery, surprise and productive confusion that arise when a learner engages in observation, argumentation or explanation — and replaces competence/performance with practices in a community, meaning the learner's belief that they can help generate, revise and validate scientific knowledge. Recognition is retained but widened: peers and the chatbot itself can now confer or withhold it. The justification is curricular as much as theoretical. Contemporary [[science-education|science education]] asks students to work with disciplinary practices and to persist through difficulty; interest alone does not predict that persistence, whereas epistemic affect is argued to sustain it.

## What the 19 studies designed

The corpus is small, recent and geographically concentrated: authors worked in 11 countries, with China and the United States contributing four studies each and Korea three. Participants were mainly secondary (seven) and [[higher-ed|tertiary]] (six) students, with four studies in primary or middle school and two in teacher education. ChatGPT appeared in six studies, rule-based systems in two, BERT in one, and a further five studies specified no model at all — a gap that makes technical comparison across the set difficult.

Against that variety, the design findings are remarkably uniform. Most interfaces were ordinary chat windows wrapped around a course, with the pedagogical work done by a teacher's handout or a self-study instruction rather than by the chatbot's conversational design. Where the design did more, it did it in one of two ways: by making the interaction pleasant, as with the cartoon child Elinor or an empathetic virtual agent, or by scripting a sequence of steps through which students conducted an investigation. Only Gea2 combined a disciplinary role, a consequential scenario and collaboration, which is why it is the single case the review codes as addressing epistemic affect.

## What was measured, and what the measurement missed

Counting outcomes sharpens the picture. Eleven of the 19 studies reported gains in content knowledge, the review's largest single result category. Two targeted interest, and one targeted competence/performance. No study measured disciplinary epistemic affect, practice competence or recognition as an outcome. That gap is the review's central empirical claim, and it is subtler than "chatbots do not affect identity": several designs created conditions that could plausibly support the refined components, but conditions are not evidence.

The instruments explain part of the silence. The two interest studies used general motivation items — Ng et al. adapted a strategies questionnaire so that "I like what I am learning in school" became "I like what I am learning in the science learning tasks" — which the review reads as liking rather than disciplinary affect. Nothing in the corpus asked students whether they persisted through confusion, whether they believed they could analyze data, or whether the chatbot had addressed them as a scientist. Until those questions are asked, the field cannot distinguish a design that supports identity from one that merely keeps students engaged with an interface.

## Designing for the refined model

Cheung's design proposals follow from the three revised components. To build epistemic affect, a chatbot needs a context in which something is at stake, so that curiosity and confusion attach to the science; the meteorite scenario is the worked example. To build practice competence, the review suggests inverting the usual hierarchy: design the chatbot as the less competent party and let students teach it a practice, or position students as the knowledgeable critic of AI-generated scientific writing, as one study did with genetics. To build recognition, train the chatbot to address learners as scientists and give learners agency over when and how the tool is used, rather than letting the chatbot lead the activity.

For [[teacher-role|teaching]] and [[curriculum-design|curriculum]], the implication is that adoption is not the intervention. Cheung proposes embedding the refined model in continuous professional development where academics and in-service teachers co-design lessons, and cites a lesson in which students use a GPT API to build a chatbot of a historical scientist, then ask it how scientists work and what discovery and failure felt like. Chatbots might also serve as research mentors, a role the mentoring literature associates with identity. The curriculum question is therefore not which chatbot to license but which identity a task makes available to the student using it.

## What this means for practice

- **Instructors.** Audit an AI-supported task for the identity work it permits. Asking a chatbot for definitions or summaries trains content uptake; assigning a disciplinary role and a question worth resolving trains something else.
- **Curriculum designers.** Build the stake into the scenario. A task with a consequence, a role and an audience gives epistemic affect somewhere to attach, and gives students a practice to be competent in rather than a text to receive.
- **Teacher educators.** Use the refined model as a planning and observation checklist in professional development, and co-design lessons with teachers rather than issuing guidance about tools.
- **Researchers and designers.** Measure the refined components, not just satisfaction and content tests, and report the prompts, conversational flows and model versions used; five of the 19 studies could not be compared because the model was unnamed.

## Limitations

- Nineteen included studies, English-language only, with the search closed at 2024; the evidence base is small enough that a handful of studies shifts any count in this review.
- Search, screening and coding were carried out by the single author, and no second coder or inter-rater agreement statistic is reported, so the coding of studies against the identity model is one reader's judgment.
- The refined model is the author's proposed modification, not a validated instrument; classifying a study as addressing a component is an interpretive act, and several codings are hedged as "potentially" supporting a component.
- Primary studies were heterogeneous in design and relied heavily on self-report, so the review offers no pooled effect estimate and cannot say how much any component changed.
- Presence of a design feature is not evidence of its effect: a context-based scenario or a conversational flow may create the opportunity for epistemic affect without producing it.

## Citation

Cheung, K. K. C. (2026). [*Science Identity and AI Chatbots: A Systematic Review of Empirical Studies in Science Education*](https://doi.org/10.1007/s10956-026-10295-8). *Journal of Science Education and Technology, 35*, 1003–1022.
