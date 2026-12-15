---
title: "How motivation and roles influence metacognitive engagement in student-GenAI interaction"
created: "2026-08-23T14:00:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
authors: ["Cui, Y.", "Yan, W.", "Chiu, T. K. F.", "Nakajima, T."]
published: "2026"
venue: "International Journal of Educational Technology in Higher Education, 23:34"
source_url: https://doi.org/10.1186/s41239-026-00610-z
doi: "10.1186/s41239-026-00610-z"
sources: ['raw/papers/cui-motivation-roles-metacognitive-genai-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [interviews, network analysis]
page_kind: [evaluation]
level: [higher ed, undergraduate]
audience: [instructors, instructional designers, researchers]
technology: [generative-ai, conversational-ai]
methods: [mixed-methods-research, qualitative-research, network-analysis]
foundations: [agency, cognitive-offloading, human-ai-collaboration]
connected_concepts: [metacognition, motivation, self-determination-theory, cognitive-offloading, student-ai-interaction, human-ai-collaboration, agency, network-analysis]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Cui et al. (2026) report that Twenty-four Chinese undergraduates from 20 majors narrated their own chat histories turn by turn, across 120 [[student-ai-interaction|GenAI conversations]] (688 messages, 344 student-initiated). Each student message was coded for six metacognitive activities; each log for [[motivation|motivational orientation]] and for the role assigned to the tool. Evaluation and elaboration made up 25.2% of intrinsically motivated messages against 9.4% of extrinsically motivated ones, and only logs treating GenAI as a [[human-ai-collaboration|collaborator]] produced a complete sequential chain from orientation through elaboration. What GenAI does to [[metacognition|metacognitive engagement]], the authors argue, depends on why a student opened it and what they took it to be.

Research on GenAI and thinking usually asks whether the tool helps or harms higher-order cognition, and answers with an average across users. Most evidence comes from researcher-assigned tasks captured by the platform, with no access to the reasoning behind a prompt. A student who pasted in an assignment and one who pasted it in to check a teacher's answer look identical in the data.

## Key Findings

- **Motivation and role were tightly coupled.** Of 82 extrinsically motivated logs, 53 (64.6%) treated GenAI as a replacement tool, against 2 of 38 (5.3%) intrinsic logs. Intrinsic logs most often cast it as an instructor (20, 52.6%) and were the only group where collaboration rose above marginal (5, 13.2%). The association was strong, though one expected cell (Intrinsic × Collaborator, 2.85) was too small to trust the collaboration estimate.
- **Intrinsic motivation concentrated the higher-order codes.** Evaluation made up 15.1% of intrinsic messages against 6.7% of extrinsic messages, and elaboration 10.1% against 2.7%, together reaching 25.2% against 9.4%, nearly three times the share. Planning ran the other way, at 41.3% of extrinsic messages against 27.7%.
- **The network test of that difference was null.** ENA centroid positions did not separate the two motivation groups on either axis, even though the intrinsic network's higher-order edges were stronger (M4–M5 at 0.08 against 0.02; M5–M6 at 0.07 against 0.01).
- **Role groups separated far more sharply than motivation groups.** Messages from collaborator logs were 82.4% monitoring, evaluation and elaboration (M4 35.3%, M5 30.6%, M6 16.5%); replacement-tool logs contained no evaluation or elaboration at all (0.0% of each) and put 31.2% of messages in orientation and 46.9% in planning. Evaluation gave the largest between-role difference of any metacognitive category.
- **One role produced a complete metacognitive sequence.** Only the collaborator group showed a significant chain linking all six categories in order — orientation, planning, execution, monitoring, evaluation, elaboration — plus an elaboration self-loop. Replacement-tool dialogues produced two significant transitions, both self-loops, and no cross-category link.
- **Keeping ownership inside tool use changed the pattern.** Enhancement-tool logs, where students used GenAI to extend their own work, showed M2–M5 at 0.05 and M4–M5 at 0.05 against 0.00 for both in replacement-tool logs, and a partial chain in which monitoring led to evaluation and evaluation to elaboration.

## The design that got behind the transcript

Participants were 24 Chinese undergraduates (13 male, 54.2%; 11 female, 45.8%) recruited by purposive sampling across 20 majors, with year levels from first to fourth. Eligibility required current enrollment, learning-related GenAI use in the past month, frequent self-reported use, and authentic logs the student could retrieve and share.

Each was interviewed online, shared their screen, and walked through recent conversations under a stimulated-recall protocol: the task and situation, why they made the opening query, and their thinking at each turn. The log text was primary; the account corroborated it.

The corpus was 120 logs and 688 messages; the 344 student-initiated messages were coded and GenAI's 344 replies supplied context only. Motivation and role were coded at log level; metacognitive activity per message on six categories — orientation (M1), planning (M2), execution (M3), monitoring (M4), evaluation (M5), elaboration (M6) — from Veenman and Spaans and from Meijer and colleagues. Roles followed Ouyang and Jiao's instructor–collaborator–tool taxonomy, with tool use split into enhancement and replacement on Fügener and colleagues' augmentation–automation distinction. Two researchers coded 40 logs (184 messages) to consensus (κ = 0.82), then a single coder finished the remainder.

Analysis combined chi-square with Cramér's V on log-level distributions, [[network-analysis|epistemic network analysis]] on message-level co-occurrence (two dimensions, 54.3% of variance: ENA1 32.7%, ENA2 21.6%), and lag sequential analysis in GSEQ 5.1, with transitions significant above z = 1.96.

## Counting and sequencing disagree

The coding counted; the tests followed. Motivation and role were associated far more strongly than chance allows (χ2(3) = 40.69, p < .001, Cramér's V = 0.58), and evaluation carried the largest between-role difference (χ2 = 56.18, p < .001); the one expected cell under five was Intrinsic × Collaborator at 2.85. The centroid tests were null on both axes (ENA1: U = 1740.00, p = .26; ENA2: U = 1272.00, p = .08).

Frequencies showed intrinsic students writing proportionally more evaluation and elaboration, confirmed by chi-square (evaluation χ2 = 6.42, p < 0.05; elaboration χ2 = 8.64, p < 0.01; planning χ2 = 6.20, p < 0.05 in the extrinsic direction). The ENA centroids showed nothing, and the authors explain why their test was blunt: centroid comparisons capture overall displacement and miss differences confined to a few node pairs, which is where theirs sat. The structural claim about motivation therefore stays descriptive, while the structural claim about roles is statistically supported, with collaborator differing from replacement on the ENA2 axis at p < 0.001 (r = -0.68) and from enhancement at p = 0.01 (r = -0.56).

A frequency count says how often students evaluate; a network says whether evaluation follows monitoring; a sequence says whether the chain runs to completion. The study defines high engagement structurally: a complete chain from orientation to elaboration, a stricter bar than counting evaluation messages, which is why a planning-heavy dialogue can score as shallow.

## Four roles, one gradient

The four roles order along a gradient of [[agency|ownership]]. Replacement-tool interactions (127 messages) were a query-and-monitor loop — 31.2% orientation, 46.9% planning, 18.8% monitoring — and the sequential map held only two self-loops, M1→M1 (z = 3.71) and M3→M3 (z = 3.29): cognitive closure rather than regulation. Enhancement-tool interactions (59 messages) were similarly planning-heavy (53.3%) but retained ownership, and the difference appeared in the connections, with monitoring leading to evaluation (z = 2.61) and evaluation to elaboration (z = 5.74).

Instructor-role interactions (74 messages) were comprehension checking, with an M2–M4 edge of 0.18 and the highest share of execution codes (10.7%), while evaluation and elaboration stayed at 2.7% and 4.0%. Collaborator interactions (84 messages) inverted the profile: M4–M5 at 0.39 and M5–M6 at 0.27, the two strongest edges in the data, and the only uninterrupted six-step chain — M1→M2 (z = 2.00), M2→M3 (z = 2.97), M3→M4 (z = 2.36), M4→M5 (z = 2.22), M5→M6 (z = 3.53), with an elaboration self-loop at z = 2.47.

The productive mode was rare: 9 of 120 logs (7.5%). The authors blame task design — deliverables that reward a finished product, no prompt for reflective dialogue, settled transactional habits — and conclude that what separates productive from unproductive use is whether students keep agency over their thinking. That links the data to the [[cognitive-offloading|cognitive offloading]] literature, with [[self-determination-theory|self-determination theory]] supplying the frame: orientation is a stance that organizes the interaction.

## What this means for practice

- **Instructors.** Frame GenAI activities as exploratory and dialogic rather than product-oriented, since output-only framing is what the paper associates with replacement-tool use. Require students to record their own answer before consulting the model and to compare the two afterward.
- **Instructional designers.** Build the evaluation step into the task or the interface: an embedded prompt asking how a response compares with the student's initial understanding, or a requirement to state a position before generated content is revealed.
- **Learning analytics staff and teaching assistants.** Do not infer motive from a transcript. One log consisted entirely of problems sent for answers and read as wholesale delegation; the interview showed the student was checking whether instructor-supplied answers were wrong.
- **Researchers.** Report transition structure alongside frequencies. A frequency table alone would have made the enhancement and replacement groups look alike — both planning-heavy — while the sequential and network structure is what separated them.

## Limitations

- The sample is 24 undergraduates in one country, purposively selected for frequent use and retained logs, so power is limited and generalization beyond that context remains untested.
- Motivation and role were both coded from students' retrospective accounts of the same exchanges, so their close association is not independent evidence and inherits recall bias; the authors show one log that would have been miscoded without the interview.
- No learning outcome was measured, so the study cannot say whether richer networks produce better acquisition, transfer or retention.
- Metacognitive knowledge and metacognitive experience were not coded; only regulatory activity visible in student messages was, which narrows the construct.
- The collaborator group, which carries the strongest structural claim, is 9 logs and 84 messages.
- Reliability was established on 40 logs, after which a single coder handled the remaining logs, and the paper reports no second check on that portion.

## Citation

Cui, Y., Yan, W., Chiu, T. K. F., & Nakajima, T. (2026). [*How motivation and roles influence metacognitive engagement in student-GenAI interaction*](https://doi.org/10.1186/s41239-026-00610-z). *International Journal of Educational Technology in Higher Education*, 23:34.
