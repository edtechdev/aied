---
title: "Configuring AI Learning Peers: How AI Competence and Agency Shape Learning, Relationships, and Collaboration"
created: "2026-12-31T04:07:51-05:00"
updated: "2026-12-31T04:07:51-05:00"
published: "2026-12-30"
type: article
authors: ["Xu, Z.", "Zhang, J.", "Zhang, J.", "Lee, Y.-C."]
venue: "Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems (CHI '27)"
doi: "10.1145/3856830.3875717"
source_url: "https://arxiv.org/abs/2612.47716"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, mixed-methods-research]
discipline: [learning sciences]
level: [adult learning]
audience: [instructors, instructional designers, researchers, educational technology developers]
foundations: [human-ai-collaboration, agency]
pedagogy: [collaborative-learning, scaffolding, cognitive-load-theory]
technology: [llm, generative-ai, conversational-ai, pedagogical-agent]
assessment: [learning-gains, self-report-measures]
ethics: [trust]
sources: ["raw/papers/xu-ai-learning-peers-competence-agency-2026.md"]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Xu et al. (2026) tested what happens when an [[llm|LLM]]-based [[collaborative-learning|learning peer]] is configured to be more or less competent and more or less agentic, in a between-subjects experiment with 128 adults solving game-theory problems. High competence raised team and individual post-test performance and [[trust|trust]], yet learners saw the capable peer as less of an equal partner. With a low-competence peer, learners challenged the model's contributions far more often, but they also built on its errors without contesting them and usually ended with the AI's position retained. [[agency|Agency]] mattered mainly in combination with competence: a highly agentic, highly competent peer reduced learners' control and raised mental demand and effort. The findings separate learning outcomes from the relational goal of peerhood, and suggest setting an AI peer's agency relative to its competence rather than maximizing both.

## Key Findings

1. **Competent peers raised learning.** Teams with the high-competence peer solved far more of the three problems, and their individual post-test scores and confidence were higher too.
2. **Competence reduced perceived equality.** Learners trusted and valued the capable peer more, yet rated it a less equal partner and described it as an expert, a teaching assistant, or a reference tool.
3. **Fallible peers drew challenges without fixing errors.** Learners challenged the low-competence peer far more often, yet still built on its errors without contesting them and retained the AI's position.
4. **Agency cost control only beside competence.** High agency cut learners' sense of control and raised mental demand and effort when the peer was competent, but not when it was fallible.
5. **Agency prolonged the work.** High-agency peers produced longer sessions and more exchanges, and under low competence learners also wrote more words in the chat.
6. **Peer framing did not make the peer a peer.** Every condition introduced the same "AI peer" with the same name and avatar, yet a competent AI was still read through a hierarchical or tool-like frame.

## How the experiment was run

The study used a 2 × 2 between-subjects design with 128 adults recruited online in North America and randomly assigned to one of four conditions crossing AI competence (high or low) with AI agency (high or low). All four conditions used the same underlying model and the same peer persona, "Alex," in a chat interface. Competence changed the accuracy of the peer's reasoning; low-competence profiles began with two or three predefined [[misconceptions|misconceptions]] per problem. Agency changed who selected and organized the next step: high-agency peers could propose targets, challenge inconsistencies, and summarize progress, while low-agency peers followed the learner's direction. Participants completed a tutorial, a pre-test, three [[collaborative-learning|collaborative]] Nash-equilibrium problems with the peer, then an individual post-test, a questionnaire, and open-ended reflection. Each participant was paid USD 10 for the hour.

## What competence changed

High competence produced large [[learning-gains|learning gains]]. Teams answered 2.81 of 3 problems correctly against 1.31 in the low-competence conditions, and individual post-test scores (4.86 vs 4.38 of 6) and confidence were also higher after controlling for pre-test scores. Learners' [[trust|trust]] in the competent peer was higher (6.20 vs 5.14 on a seven-point scale) and they found it more useful, but rated it lower on perceived peerness (4.33 vs 5.16). The reflection data show the same split: most participants in the high-competence conditions called the peer helpful, and almost half described it in hierarchical or instrumental terms. When the peer was fallible, learners challenged its contributions more often (23.1% of flows in one low-competence condition against 2.4% in the high-competence, high-agency condition), but Develop, Adopt, and Defer still accounted for most responses to inaccurate contributions, and the AI's position remained the largest resolution category. Explaining why the AI was wrong was the only route to correcting a misconception in the design, and challenge alone did not count.

## What agency changed

[[agency|Agency]] was the more conditional factor. It reduced learners' sense of control only when the peer was competent: under high competence, learner control was 4.73 with a high-agency peer against 5.93 with a low-agency peer; under low competence the difference was not significant. The same interaction appeared in workload: high agency raised [[cognitive-load-theory|mental demand]] (6.19 vs 5.00) and effort (6.34 vs 5.56) under high competence but not under low competence. Participants in the high-agency, high-competence condition described following the AI's lead and feeling pressured, with 18 of 32 saying they spent part of the task in a secondary or following role. High agency also lengthened sessions (24.46 vs 17.65 minutes) and increased exchanges across competence levels. The authors connect the pattern to [[scaffolding|scaffolding]]: reliable guidance and the timing of initiative are separate design choices, and a competent peer that drives the sequence does not thereby make the work easier.

## What this means for practice

- **Instructors.** Decide whether you want a peer or an expert. A competent AI peer produced learning gains but was experienced as an authority, so do not expect peer framing alone to make learners treat it as an equal.
- **Instructional designers.** When a peer is meant to be fallible, give learners a way to catch its errors — hints, a reference, or a prompt to explain why a step is wrong — because learners challenged the fallible peer more yet still absorbed its faulty reasoning.
- **Educational technology developers.** Set AI agency relative to competence: a highly agentic competent peer makes collaboration feel less learner-controlled and more effortful.
- **Researchers.** Measure learning outcomes and perceived peerness separately rather than assuming a helpful peer feels like a peer; the two diverged here.

## Limitations

- Competence and agency were manipulated at two discrete levels held constant across three problems, so the design cannot show graded effects, and each factor bundles several behaviors.
- The task was a well-structured problem with a verifiable answer, which may make the peer's competence especially salient compared with ill-structured work.
- The collaborative unit was one learner and one AI peer, so the findings do not show what happens with multiple learners or multiple AI peers.
- Participants were North American adults with at least a high school diploma and no prior study of game theory; younger or more knowledgeable learners may respond differently.

## Citation
Xu, Z., Zhang, J., Zhang, J., & Lee, Y.-C. (2026). [*Configuring AI Learning Peers: How AI Competence and Agency Shape Learning, Relationships, and Collaboration*](https://doi.org/10.1145/3856830.3875717). In Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems (CHI '27).
