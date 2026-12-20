---
title: "Can GenAI numeracy tutors support self-regulated learning?"
created: "2026-12-20T10:03:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026"
type: article
authors: ["Luis Camacho", "Christopher Bridge", "Birgit Loch"]
venue: "Proceedings of ASCILITE 2026"
doi: "10.65106/apubs.2026.3308"
source_url: "https://doi.org/10.65106/apubs.2026.3308"
evidence_context: educational
page_kind: [evaluation]
research_method: [thematic analysis]
methods: [qualitative-research]
discipline: [math education]
level: [higher ed]
audience: [instructors, faculty developers, researchers]
pedagogy: [self-regulated-learning, help-seeking, metacognition]
technology: [conversational-ai, generative-ai]
assessment: [feedback]
sources: ["raw/papers/camacho-genai-numeracy-tutors-srl-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [agency, cognitive-offloading, generative-ai, help-seeking, higher-ed, math-education, metacognition, motivation, prompt-engineering, scaffolding, self-assessment, self-efficacy, self-regulated-learning, socratic-method]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Camacho, Bridge and Loch (2026) ask whether students' conversations with two [[generative-ai]] numeracy tutors show evidence of [[self-regulated-learning]] or the [[cognitive-offloading]] the surrounding literature warns about. They applied directed content analysis to 134 transcripts from 77 students at a regional Australian [[higher-ed|university]] who used NiNA, a medication-calculation tutor for nursing students, and EdNA, a numeracy tutor for education students, coding the text against Zimmerman and Moylan's three-phase self-regulated learning framework. Evidence was extensive for goal setting, strategic planning, task-specific strategies and [[help-seeking]] — every conversation was an instance of help-seeking — and for the tutors' modeling and positive [[feedback]]. It was thin for [[self-efficacy]], [[self-assessment|self-evaluation]] and causal attribution, and absent for [[motivation|goal orientation]] and self-consequence. The authors read the pattern as student [[agency]] in directing the interaction, and as a [[prompt-engineering|prompt-engineering]] opportunity: elements that surfaced only in trace form might be elicited more consistently. The limit is what a transcript can show. Coding rested on conversation text alone, no pre- and post-measures of self-regulated learning were taken, and the authors present this as early research at one institution.

## Key Findings

1. **Students drove the cycle.** Conversations fell into recognizable rounds: ask for practice questions or a topic explanation, work the problem with the tutor, confirm the answer, then choose to continue, escalate or switch.
2. **Goal setting and strategic planning were common.** Students arrived with a goal, usually working through practice questions, and chose a route: request questions from the tutor, bring one from elsewhere, or ask for an explanation first.
3. **Help-seeking was the clearest marker.** Every conversation was an act of asking for help; the authors suggest round-the-clock availability and no social barrier made it easier, a hypothesis left open.
4. **Adaptation was mostly the student's initiative.** Students continued a working strategy, requested harder or easier questions, or changed topic; in the majority of coded adaptive decisions the student initiated the change.
5. **Several elements of self-regulation appeared only in trace form.** Evidence for [[self-efficacy]], self-evaluation, causal attribution, self-satisfaction, imagery, time management, interest incentives and self-recording was rare, and usually surfaced when a tutor reflection prompt invited it.
6. **Two elements never appeared.** Goal orientation and self-consequence had no evidence; outcome expectations, environmental structuring and metacognitive monitoring were judged implicit at best.
7. **The tutors modeled and praised often.** Both demonstrated steps, restated worked solutions and gave positive feedback, supports the authors link to [[self-efficacy]], though the cited evidence comes from primary [[math-education|mathematics]], not AI tutoring.

## Two tutors, 134 transcripts, one coding frame

Built on the University of Sydney's Cogniti platform, both tutors sat inside each unit's learning management system rather than as a separate tool. NiNA (Numeracy in Nursing Agent) covered medication calculations; EdNA (Education Numeracy Agent) covered the numeracy threshold Education students must pass for teacher registration. Both were co-designed with unit academics and iteratively prompt engineered on [[socratic-method|Socratic]] tutoring and [[scaffolding]] principles, guiding through questioning rather than supplying answers, with a reflective prompt at the end of every three or four problem-solving cycles. The authors call that reflective prompt a rich source of data.

The corpus was the second half of 2025: 134 conversations with 77 unique students after opt-outs, with no cohort overlap. Coding followed Hsieh and Shannon's directed content analysis, taking its categories from Zimmerman and Moylan's framework of three phases and 20 elements and adding two external categories, modeling and feedback. Two authors refined the criteria; one coded the full set and the other blind-coded about a third. Agreement for extensively represented codes ranged from 0.60 to 0.88 on Cohen's kappa, and codes with 25 or fewer counts were settled by discussion.

## Where the evidence clustered, and where it thinned

Extensive evidence (137 to 892 counts) covered goal setting, strategic planning, task-specific strategies, self-instruction, help-seeking and adaptive decision making, plus modeling and positive [[feedback]]. Trace evidence (1 to 25 counts) covered [[self-efficacy]], task interest and value, imagery, time management, interest incentives, self-recording, self-evaluation, causal attribution and affect. Outcome expectations, environmental structuring and [[metacognition|metacognitive]] monitoring were implicit only; goal orientation and self-consequence had none.

Students made 203 of 326 adaptive decisions on their own initiative, and 59% of NiNA and 50% of EdNA conversations began outside office hours, consistent with environmental structuring, though the authors say the transcripts never state it. Imagery appeared once and time management once, the latter when an EdNA student asked for a two-day LANTITE study plan.

## What the pattern licenses, and what it does not

Against the critique that tools expropriate students' strategy decisions, the authors read these transcripts as evidence of agency: students set the agenda, chose strategies and adjusted when one failed. Help-seeking carries the main argument: the tutor cannot be used without it, and its availability with no social barrier may lower the cost of asking — a hypothesis, the authors stress.

Because those elements surfaced when prompted, the authors propose making gauges of self-efficacy, self-evaluation, interest, causal attribution and self-satisfaction explicit in the system prompt, with optional imagery and time-management prompts. That proposal is untested. The authors recommend surveys, focus groups, interviews and pre/post measures of self-regulated learning before claiming the tutors develop it.

## What this means for practice

- **Instructors.** Treat the conversation as the self-regulation intervention rather than an add-on: schedule reflective prompts and check whether students answer them substantively.
- **Instructional designers.** Specify in the prompt what the tutor should elicit — self-efficacy, self-evaluation, strategy choice — rather than relying on the Socratic stance.
- **Educational technology developers.** Keep a record of progress through the questions so adaptive decisions rest on evidence rather than memory.
- **Faculty developers.** Tell students that asking for harder, easier or different questions is the intended behavior; that is where regulation shows.

## Limitations

- One institution and two disciplines; the authors describe this as early research on one specific type of AI tutor.
- The evidence is what appears in transcripts; without self-report or pre/post measures, elements such as metacognitive monitoring are inferred.
- Frequencies are indicative counts rather than a validated instrument; individual code counts are omitted.
- The claim that repeated success builds self-efficacy is discussed, not tested; the modeling and feedback evidence cited comes from primary mathematics.
- The out-of-hours figures describe when sessions began, not why; environmental structuring is flagged as unconfirmed.

## Citation

Camacho, L., Bridge, C., & Loch, B. (2026). [Can GenAI numeracy tutors support self-regulated learning?](https://doi.org/10.65106/apubs.2026.3308). *Proceedings of ASCILITE 2026*, 84–94.
