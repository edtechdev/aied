---
title: "Arguing with a Peer or an AI? Designing an LLM-driven Argumentation Agent to Foster Critical Thinking"
created: "2026-12-24T09:11:31-05:00"
updated: "2026-12-24T09:11:31-05:00"
published: "2026-12-23"
type: article
authors: ["Chenyang Wang", "Filippo Forte", "Léane Wettstein", "Steven P. Dow", "Pierre Dillenbourg", "Thiemo Wambsganss"]
venue: "arXiv preprint"
doi: "10.48550/arXiv.2612.39477"
source_url: "https://arxiv.org/abs/2612.39477"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, educational technology developers, researchers]
foundations: [critical-thinking]
pedagogy: [collaborative-learning, reflection]
technology: [llm, generative-ai, pedagogical-agent]
assessment: [self-report-measures]
sources: ["raw/papers/wang-arguespark-peer-argumentation-critical-thinking-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Wang et al. (2026) designed ArgueSpark, an [[llm|LLM]]-driven [[pedagogical-agent|argumentation agent]] that takes a stance opposite a student's initial answer and argues with them through structured dialogue. In a controlled comparison with peer-to-peer argumentation among 41 [[higher-ed|university]] students, the agent prompted more evaluative [[critical-thinking|critical-thinking]] acts, more asserting, disagreeing, and challenging moves, and more revised arguments that integrated the partner's perspective. The overall rate of critical-thinking acts did not differ, and students found the agent substantially less socially present than a human peer. The authors position the agent as a complement to peer [[collaborative-learning|collaborative learning]] rather than a replacement.

## Key Findings

1. **Evaluation rose with the AI partner.** Students arguing with ArgueSpark produced 57% more evaluation acts per utterance than peers did, while the other critical-thinking acts stayed similar.
2. **Oppositional moves increased sharply.** Asserting, disagreeing, and challenging moves were about two, eleven, and six times more frequent with the agent than in peer-only dyads.
3. **Participation volume held steady.** Students wrote about the same number of messages and words with the agent as with a peer, so the denser argumentation was not simply more talking.
4. **Revised arguments integrated the other view more often.** About 55% of revised arguments combined the student's prior ideas with the partner's, against 20% in peer pairs.
5. **Answers changed similarly in both conditions.** Roughly four in five students changed at least one multiple-choice answer, with no difference between the agent and peer conditions.
6. **The agent felt less like a person.** Students rated the AI partner substantially lower on social presence, while satisfaction, self-efficacy, and cognitive load did not differ.
7. **The study measured processes, not learning.** The 41 students answered two open-ended learning-science questions in short online sessions, and no conceptual learning outcome was assessed.

## What ArgueSpark does and how it was built

ArgueSpark is built on the ArgueGraph script, a classroom activity in which students answer multiple-choice questions, justify each answer, and then argue with a partner who holds a divergent view. It followed a three-stage user-centered design process: interviews with 10 university students, a formative pilot with 16 students comparing collaborative and competitive agent styles, and a pilot of the final system with 23 students. The resulting design goals were to challenge students consistently, balance supportive and critical moves, and close with a [[reflection|reflection]] on points of agreement and disagreement.

The system uses a multi-agent architecture: a main agent powered by OpenAI's o4-mini holds the dialogue, a feedback agent powered by gpt-4.1 reads the conversation's trajectory and coaches the main agent, and a third agent summarizes the exchange. For each question, the student chooses an option and writes an argument; ArgueSpark adopts the option farthest from the student's choice in the activity's two-dimensional opinion space, so disagreement is guaranteed. The student and agent then argue toward a shared answer, and the student accepts or rejects the agent's proposal before writing a revised argument.

## A controlled comparison with peer argumentation

Forty-one students at the authors' university were randomly assigned to argue with ArgueSpark (21) or with another student (20). Both conditions used the same interface, the same two open-ended questions adapted from a learning-sciences course, and the same summary step; peer pairs were matched by maximum opinion distance, mirroring the agent's opposing stance. Each session lasted about 35 to 40 minutes, and participants received \$13. Initial-opinion distance and demographics did not differ between conditions.

The study coded students' dialogue for six critical-thinking acts from Facione's framework and for argumentation moves under Inference Anchoring Theory, then classified pre-post written arguments as unchanged, union (retaining prior ideas and adding the partner's), or replacement. Two researchers coded 20% of the discourse as ground truth, and LLM coding pipelines were validated against it; agreement reached Krippendorff's alpha of 0.832 for critical-thinking acts and 0.801 for argumentation moves. Post-study [[self-report-measures|surveys]] measured germane [[cognitive-load-theory|cognitive load]], social presence, satisfaction, and domain [[self-efficacy|self-efficacy]].

## Denser argumentation without a sense of connection

The total rate of critical-thinking acts per student message did not differ, but the composition shifted: evaluation was 57% more frequent with ArgueSpark, and analysis and explanation were descriptively higher. Argumentation moves per utterance were 35% higher with the agent, driven by asserting, disagreeing, and challenging; messages and words were unchanged. In revised arguments, union revisions were more common with ArgueSpark (54.8% versus 20.0%), while the share of students changing at least one multiple-choice answer was similar. The agent's advantage likely came from the room it gave students to contest ideas: ArgueSpark itself produced more claim-premise "arguing" moves than student partners did. Students rated the agent lower on social presence, a gap the authors read as a cost rather than a nuisance, and they recommend pairing agent argumentation with human discussion and presenting the agent's claims as contestable.

## What this means for practice

- **Instructors.** Use an argumentation agent as low-stakes rehearsal before peer discussion, or when stance-based pairing is impractical, and debrief how it differs from arguing with a classmate.
- **Curriculum designers.** Anchor argumentation tasks in open-ended questions with multiple defensible answers; do not grade students on adopting the agent's answer, and keep a human peer exchange in the sequence.
- **Educational technology developers.** Derive the agent's counter-stance from the student's own initial choice, combine firm opposition with a collaborative tone, and close each exchange with a summary and revision prompt.
- **Researchers.** Measure both argumentative process and domain learning, since this study establishes changes in dialogue and revision rather than durable gains in knowledge.

## Limitations

- The sample was 41 university students in one university, with short online sessions and two questions from a single learning-sciences course.
- No conceptual learning outcome or delayed follow-up was assessed, so gains in argumentative behavior are not evidence of durable critical-thinking ability.
- Discourse and argument coding relied on LLM pipelines validated against a 20% human-coded subset, and coders knew the condition through the transcripts.
- Interaction was text-only, leaving open how spoken argumentation with vocal and temporal cues would differ.
- Students found the AI partner much less socially present, so the study cannot show that the agent substitutes for the relational work of peer disagreement.

## Citation

Wang, C., Forte, F., Wettstein, L., Dow, S. P., Dillenbourg, P., & Wambsganss, T. (2026). [*Arguing with a Peer or an AI? Designing an LLM-driven Argumentation Agent to Foster Critical Thinking*](https://arxiv.org/abs/2612.39477). arXiv preprint arXiv:2612.39477.
