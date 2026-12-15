---
title: "The agency gap in AI-supported writing: How reactive and proactive agent designs shape multimodal reasoning"
doi: "10.1016/j.caeai.2026.100655"
created: "2026-08-03T04:33:04-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [agentic-ai, ai-literacy]
pedagogy: [scaffolding]
technology: [generative-ai, rag]
ethics: [equity-in-ai-education]
research_method: [experiment]
discipline: [writing education, medical education, nursing education]
audience: [learners]
level: [higher ed]
sources: ['raw/papers/caeai-2026-agency-gap-ai-writing.md']
confidence: high
institutions: [regulation]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-10-31"
    agent: hermes-agent
  - model: "deepseek/deepseek-v4.1-flash-1017"
    role: revision
    date: "2026-12-10"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Jin et al. (2026) report that a randomized experiment with 79 [[medical-education|medical]] and [[nursing-education|nursing]] students and recent graduates tested whether the division of initiative in an [[agentic-ai|AI writing agent]] changes how learners reason over [[multimodal|multimodal]] data. Each wrote two analytical responses to visuals from a high-fidelity ward [[simulation|simulation]] — a behavior bar chart, a communication network and a heatmap — with a reactive agent that answered only when prompted (39) or a proactive agent that posed a fixed sequence of questions and feedback (40). [[generative-ai|GenAI]] literacy was measured with a 20-item test before writing, and a second task followed with the agent removed. Proactive dialogue linked concepts, adequate application and constructive engagement; reactive dialogue stayed factual and procedural. Literacy predicted visual data integration, critical thinking and overall quality after support was withdrawn, but agent design showed no direct effect and no interaction with literacy.

## Key Findings

1. Agent design changed how ideas were connected, not how often they appeared. Epistemic network analysis separated the conditions with large centroid shifts in both models, and the authors stress this reflects the organization of talk, not category frequency or final score.
2. Proactive dialogue integrated conceptual reasoning with adequate application and constructive engagement; reactive dialogue organized around factual and procedural exchanges. The strongest reactive-specific pairing linked factual statements to off-task talk, weight 0.27; the proactive network tied conceptual statements to adequate application.
3. GenAI literacy predicted three of six writing outcomes once the agent was removed: visual data integration (odds ratio 1.14 per standard deviation), critical thinking (1.15) and the composite score (1.11). It did not predict insightfulness, organization and coherence, or linguistic quality.
4. Performance with the agent predicted performance without it on all six outcomes. The authors read this as continuity and warn it cannot distinguish learning from stable competence.
5. Neither agent condition nor domain-specific visualization knowledge had a significant unique association with post-support writing, and no literacy-by-design interaction was significant, so neither design was shown to raise scores or steepen literacy slopes.
6. The condition-specific mediation estimates were suggestive only: a total literacy association appeared in the reactive condition and essentially none in the proactive one, but both indirect effects spanned zero and the formal interaction test did not support moderation.
7. Learners' reflections yielded three design heuristics: sustain autonomy through contextual and confirmatory feedback, promote integrative reasoning through dialogic scaffolding, and align initiative with expertise and task complexity. Fourteen reflections credited the proactive agent with helping them combine evidence across visuals, ten with its targeted questions.

## The design: one model, two divisions of initiative

Both agents shared the same platform, retrieval-augmented generation pipeline, visualization knowledge base and multimodal model, so the contrast was not capability or information access but who initiated support. In the reactive condition generation was triggered only by a learner message: the agent answered the current question, introduced no unsolicited follow-up, and did not choose the next visual, so noticing uncertainty and framing a prompt stayed with the student. In the proactive condition an expert-authored state sequence keyed intervention to the current visual and to which guiding questions had been covered. On entering a visual the agent gave a one-sentence orientation and asked the next unanswered question; after each reply it gave confirmatory, clarifying or corrective feedback against a pre-written statement of the knowledge to convey, then advanced. It asked one question for the bar chart, two for the network and three for the ward map, and never wrote the learner's paragraph.

[[ai-literacy|GenAI literacy]] was the 20-item multiple-choice GLAT, corrected for guessing; domain knowledge was a 12-item visualization literacy test. Writing was scored on five criteria — insightfulness, visual data integration, organization and coherence, linguistic quality, and [[critical-thinking|critical thinking]] — on a five-point scale by two coders whose ratings were averaged. Dialogue was coded for epistemic quality on 554 utterances (310 AI, 244 human) and [[student-engagement|engagement]] on 244 learner utterances.

## What a dialogue network can and cannot show

Epistemic network analysis treats each participant as a network of discourse codes, with edges giving co-occurrence strength inside a four-utterance moving window; conditions are compared by centroid, so separation means the configuration of reasoning differed, not that a code was more frequent or that the writing was better. The first model explained 38.3% and 22.7% of variance and separated conditions with a large effect; the second, adding engagement codes, explained 27.5% and 26.4% and separated them more sharply. In the proactive condition the strong edges ran from conceptual and factual statements to adequate application. In the reactive condition they were factual-to-off-task and off-task-to-active engagement, a procedural organization in which the learner's [[regulation|regulation]] shows in the asking. The authors read this as proactive design externalising planning and monitoring, while reactive design left that orchestration to the student.

## Literacy, near transfer, and a null interaction

The ordinal models, which met their proportional-odds assumption, put literacy's contribution where the task demands evaluation. A one-standard-deviation increase raised the odds of a higher score by 11% to 15% on visual data integration, critical thinking and the composite — educationally relevant, the authors say, but not evidence of learning. The stronger predictor was prior performance with the agent: every criterion carried forward, composite coefficient 0.61, continuity that leaves a single post-test unable to separate learning from stable competence.

The mediation analysis ran by condition, with 5000 bootstrap resamples and only 39 and 40 participants. In the reactive condition the total literacy association was 0.172, the direct path 0.140 and the indirect path 0.032, its interval spanning zero; in the proactive condition the total was 0.029, the direct path 0.007 and the indirect estimate 0.022, its interval also spanning zero. This is what one would expect if a learner-initiated interface leans harder on literacy, but nothing establishes compensation, and the formal interaction tests were null.

## What learners said about initiative

The heuristics come from thematic analysis of 79 reflections, not measured literacy subgroups, and are treated as convergent process evidence. Students with the reactive agent described a responsive partner that supplied context, translated visual features into words and confirmed interpretations; those already visually literate found it redundant and slower than reading the graphs. Students with the proactive agent described being pushed to connect visuals and notice when they were wrong — one said the agent "asked the right questions on what to focus on" (P18) — while others found the prompts unnecessary when the chart was easy.

The accounts describe two failure modes rather than two winners. Under-support is the low-literacy learner facing a strongly reactive interface that demands prompts they cannot yet formulate. Over-direction is the capable learner facing prompts that supply structure they no longer need — the expertise-reversal pattern familiar from [[scaffolding|scaffolding]] research, here a property of the division of labor. That is the agency gap: a mismatch between the initiative an interface demands and the initiative a learner can exercise, neither a deficit in the student nor a fixed property of the system.

## What this means for practice

- **Instructional designers.** Make initiative visible and adjustable — let learners request a question sequence, pause it, skip a prompt, or drop back to on-demand help — so one agent can serve under-supported and over-directed users.
- **Instructors.** Structure proactive prompts as orient, interpret, connect, synthesize rather than as answers, and fade them once a student can identify evidence and justify an interpretation alone.
- **Faculty developers.** Put [[prompt-engineering|prompting]] and evaluation inside the [[writing-education|academic writing]] assignment: students compare two prompts, identify an unsupported AI claim, and justify which suggestions they accepted.
- **Administrators.** Require vendors to disclose when proactive interventions fire, what learner data they use, and how a student can override them; the study supports user control, not opaque profiling.
- **Researchers.** Pre-register the literacy-by-design interaction and mediation model with a sample sized for them; at 39 and 40 per condition these estimates cannot settle whether design compensates.

## Limitations

- **Power.** The 79 were planned for the primary two-condition comparison (72 needed for a medium effect), not for the six secondary models or the mediation, which the authors call exploratory.
- **Sample.** All were medical or nursing students and recent graduates recruited through Prolific for £8, so results speak to short evidence-synthesis tasks in one health-professions context.
- **Near transfer only.** The unsupported task came immediately after the supported one, so it measures short-term independent performance, not retention or delayed transfer.
- **Construct not measured.** The agency gap was theorized, not instrumented; no agency or self-regulation scale was administered, and [[equity-in-ai-education|equity]] claims rest on reflections rather than measured subgroup effects.
- **Fidelity unchecked.** Although the prompts specified different initiative rules, no independent manipulation-check coding of the realized agent turns is reported.
- **Instrument.** The GLAT analysis relied on published validation evidence without sample-specific reliability or tests of equivalence across disciplines.

## Citation

Jin, Y., Yang, K., Martinez-Maldonado, R., Gašević, D., & Yan, L. (2026). [*The agency gap in AI-supported writing: How reactive and proactive agent designs shape multimodal reasoning*](https://doi.org/10.1016/j.caeai.2026.100655). *Computers and Education: Artificial Intelligence*. Advance online publication
