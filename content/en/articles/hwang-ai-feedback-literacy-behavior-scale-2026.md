---
title: "AI Feedback Literacy Behavior Scale (AI-FLBS): Mapping Item-Level Network Structures Among University Students in Generative AI-Supported Learning"
created: "2026-12-08T23:15:00-05:00"
updated: "2026-12-15T02:10:00-05:00"
type: article
published: "2026"
authors: ["Gwo-Jen Hwang", "Zhiqiang Ma", "Yun-Fang Tu"]
venue: "Computers and Education: Artificial Intelligence, 100703"
discipline: []
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, researchers]
pedagogy: [self-regulated-learning]
foundations: [critical-ai-literacy]
technology: [generative-ai, conversational-ai]
assessment: [feedback, feedback-literacy, self-report-measures, evaluative-judgment]
methods: [network-analysis]
research_method: [instrument development, network analysis, survey]
page_kind: [framework]
sources: ["raw/papers/hwang-ai-feedback-literacy-behavior-scale-2026.md"]
source_url: "https://doi.org/10.1016/j.caeai.2026.100703"
doi: "10.1016/j.caeai.2026.100703"
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Hwang, Ma, and Tu built an instrument for what university students report doing with [[feedback|feedback]] from [[generative-ai|generative AI]] — asking for it, judging it, using it, and arguing with it — and then mapped how its items hang together. The AI Feedback Literacy Behavior Scale has 26 items across four dimensions: information seeking, critical judgment, making use of feedback, and probing and interaction. A [[network-analysis|network analysis]] of 489 students' responses found the densest ties around credibility judgment and around questioning and criticizing the model, and located [[evaluative-judgment|evaluative judgment]] and [[critical-ai-literacy|critical AI literacy]] at the junction between seeking and using. The items that bridged the four dimensions were judging whether AI advice fits one's need, questioning it, and applying it to the current task. A directed analysis produced hypotheses about direction but no stable starting point, and the authors are explicit that neither centrality nor an arrow establishes cause. What the scale captures is [[self-report-measures|reported tendency]], not observed [[feedback-literacy|feedback literacy]] in action.

## Key Findings

1. **The four-dimension structure held up.** A confirmatory factor analysis of the 26 items fit acceptably, with standardized loadings from .60 to .81 and latent correlations from .72 to .88, so the four scales describe related rather than separate behaviors.
2. **Credibility judgment is the densest cluster in the network.** The strongest conditional association in the full sample, and in the female subsample, linked believing AI information needs checking to weighing its credibility when deciding what to do.
3. **Critical interaction forms a second cluster.** Questioning AI, criticizing its responses and challenging it with evidence were tightly connected, which the authors read as probing being more than asking again.
4. **Judgment and use are joined at specific items.** Cross-dimension links ran from judging relevance to questioning the model, and from recognizing AI's fallibility to asking follow-up questions.
5. **Centrality spreads across the four dimensions.** In the full sample the most connected items were referring to AI suggestions, weighing credibility and criticizing responses, with applying feedback to the current task also high.
6. **Bridging is done by needs judgment and by application.** Judging whether AI advice matches what the student needs had the highest bridge strength, followed by questioning AI, applying feedback to the task, using feedback to solve difficulties, and expressing views clearly.
7. **The directed analysis supports sequences inside probing and seeking, not across the whole scale.** No single item emerged as a behavioral starting point, and several apparently strong judgment edges had directional support close to chance.

## What the scale measures and how it was built

The instrument extends Dawson and colleagues' behavior-oriented feedback literacy scale to [[generative-ai|generative AI]] by keeping its item-level stance and adding the two properties that general feedback scales do not cover: AI output can be wrong in fluent ways, and it can be interrogated. The four dimensions follow that logic. Information seeking is asking the model for comments, examples or suggestions; critical judgment is comparing what comes back against criteria and evidence and deciding whether it is credible and relevant; making use of feedback is revising work and checking whether the revision helped; probing and interaction is asking for reasons, challenging a recommendation, or explaining a disagreement so the model can respond. The authors separate seeking from probing by the function of the request: asking for a sample introduction is seeking, while asking why a suggested introduction serves the argument is probing.

Items were drafted, reviewed by two experts in AI and feedback assessment, piloted with 32 students, and revised. In the main study, 515 students enrolled in educational technology courses at [[higher-ed|universities]] in China were surveyed and 489 valid responses were retained, a retention rate of 94.95%, after removing students without generative AI experience and responses that were uniform or implausibly fast. The sample was 362 female and 127 male students with a mean age of 19.81 years (SD = 0.92), and every retained participant had at least three months of experience using generative AI for learning. The 26 items used a five-point agreement scale; dimension reliabilities were .88 for seeking, .89 for judgment, .88 for use and .89 for probing, with .96 for the whole scale. The four-factor model fit the data acceptably, χ²(293) = 729.65, CFI = .943, TLI = .936, RMSEA = .055, 90% CI [.050, .060].

## Where the network is dense

Treating each item as a node and each partial correlation as an edge changes what the data say. Dimension scores had already shown the four constructs were related; the network shows which specific behaviors move together once everything else is controlled. The strongest edge in the full sample, 0.31, ran between the belief that AI information is not always correct and the habit of considering credibility when deciding how to handle AI advice. The next, 0.26 and 0.25, ran among questioning AI, criticizing its responses, and challenging it with evidence. Those two clusters are where variance was best explained: node predictability ranged from 30.0% to 61.2%, and the highest values belonged to weighing credibility (61.2%), judging which of several AI opinions to adopt (57.2%), and asking follow-up questions when information is unclear (56.5%).

Cross-dimension edges were weaker but interpretable, and they are the paper's more useful contribution. Judging the relationship between AI advice and one's information need connected to questioning AI when necessary (0.17); recognizing fallibility connected to asking follow-up questions (0.14); asking for examples of high-quality work connected to checking whether outcomes improved after adjusting (0.13); seeking feedback connected to using it on the current task (0.13); and judging relevance connected to applying advice to a learning difficulty (0.12). Read together, these say that the students who report [[evaluative-judgment|evaluating]] AI advice are also the ones who report pushing back on it — a link the authors describe as a judgment–interaction interface, and one they carefully refuse to read as one causing the other.

The centrality results are consistent with that picture but flatter. In the full sample, referring to AI suggestions had the highest strength (z = 1.617), followed by weighing credibility (z = 1.602) and criticizing responses (z = 1.292), with applying feedback to the current task (z = 1.057) and to learning difficulties (z = 1.007) also high. Bridge strength, which counts only edges to other dimensions, was led by judging relevance to one's need (z = 2.047), questioning AI (z = 1.737), applying feedback to the task (z = 1.366), solving difficulties with it (z = 1.330) and expressing one's views clearly (z = 1.098). In the female subsample the pattern shifted: using feedback to improve the current task was both the most connected item (z = 1.858) and the strongest bridge (z = 2.265). The male subsample put referring to AI suggestions first (z = 2.300, with 70.8% predictability) and judging relevance first as a bridge (z = 2.560), but its stability coefficient for strength was 0.205, below the conventional floor, so the authors report those rankings without interpreting them.

## Directional hypotheses, and why they are not a sequence

The directed acyclic graph retained 86 edges in the full sample and supported direction most consistently inside probing and inside seeking: questioning AI predicted continuing to probe until an issue was resolved (0.96), criticizing predicted challenging with evidence (0.95), referring to suggestions predicted reaching for AI when stuck (0.92), and applying feedback predicted continuing to probe (0.91). Judgment edges were the interesting failure: the three edges whose removal cost the model most were all judgment edges — ranking which opinions to adopt, weighing credibility, and recognizing fallibility — yet their orientations held in only 0.51 to 0.59 of bootstrap networks. The largest outward-reaching item, judging which of several AI opinions to adopt, looked upstream in the graph while its own outgoing arrows were barely better than a coin flip — which is exactly the reading the authors insist on, that a BIC change measures how much an edge matters to the model and not which way influence runs.

The practical translation is narrow, and the authors keep it narrow. Credibility evaluation, questioning, needs judgment, clear expression and feedback use are described as candidate foci for instruction, not as validated levers, because centrality in a cross-sectional network does not show that strengthening one item changes another. They also point to guided rather than unguided AI review as the intervention evidence available so far, and to [[self-regulated-learning|self-regulated learning]] as the frame in which seeking, monitoring, adjusting and re-inquiring become one cycle. Practitioners can act on the descriptive finding without waiting for the causal one: the students who treat AI feedback as something to interrogate are the ones who also report using it, and the scale gives a way to see which of those behaviors a course is actually eliciting.

## What this means for practice

- **Instructors.** Make judgment and probing explicit tasks rather than assumed habits: require students to check a specific AI claim against a named source, then bring the disagreement back to the model and report what changed.
- **Curriculum designers.** Separate the four behaviors in assignment design and in [[rubrics]], so that asking, judging, using and questioning are each visible and each can be practiced; a task that only rewards a revised draft measures use and hides judgment.
- **Assessment designers.** Treat the AI-FLBS as a diagnostic of reported tendency, not as a proficiency test. It can show which behaviors a course elicits, but a self-report cannot certify that a student judges credibility well.
- **Researchers.** The directed results are hypotheses, and the male subsample is underpowered for network inference. [[longitudinal-research|Longitudinal]] or task-embedded designs are what would turn these edges into claims about development.

## Limitations

- **Cross-sectional design.** Every association is measured at one time point, so the directed graph cannot order behaviors, and interpreting it causally would also require assuming no unmeasured common causes.
- **Self-report only.** The scale records what students say they tend to do, not observed interaction with AI, and the authors note that reported behavior may not match enacted depth or quality.
- **Convenience sample in one setting.** Participants were education-technology students at Chinese universities, so the structure may not [[transfer-of-learning|transfer]] to other disciplines or systems.
- **Subsample imbalance.** The male network rests on 127 students with stability coefficients of 0.205 and 0.283; those rankings are descriptive and the study ran no statistical test of gender differences.
- **Semantic overlap.** Some items are worded similarly, so part of the within-dimension association may reflect shared phrasing rather than shared behavior.
- **Pre-proof version.** This page was written from a journal pre-proof accepted 6 December 2026; copyediting and typesetting may change the final article.

## Citation

Hwang, G.-J., Ma, Z., & Tu, Y.-F. (2026). [*AI Feedback Literacy Behavior Scale (AI-FLBS): Mapping Item-Level Network Structures Among University Students in Generative AI-Supported Learning*](https://doi.org/10.1016/j.caeai.2026.100703). Computers and Education: Artificial Intelligence, 100703.
