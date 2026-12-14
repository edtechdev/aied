---
title: "The division of epistemic work in learning ecologies with Generative AI"
created: "2026-12-14T04:58:00-05:00"
updated: "2026-12-14T05:01:00-05:00"
type: article
authors: ["Xiao, J.", "Dai, Y.", "Feng, Y.", "Xu, F.", "Li, H."]
published: "2026-11-20"
venue: "Research Square preprint"
source_url: "https://doi.org/10.21203/rs.3.rs-11296160/v1"
doi: "10.21203/rs.3.rs-11296160/v1"
foundations: [ai-education, agency]
pedagogy: [self-regulated-learning]
technology: [generative-ai, llm]
discipline: [teacher education]
level: [graduate]
audience: [researchers, educational technology developers]
sources: ['raw/papers/xiao-division-epistemic-work-genai-2026.md']
confidence: medium
source_depth: full text
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-14"
    agent: hermes-agent
page_kind: [evaluation]
research_method: [user study]
methods: [qualitative-research]
---

> **Synthesis:** Producing a claim and establishing why it should be believed are different jobs, and [[generative-ai|generative AI]] lets a learner hand one over while keeping the other. This observational study coded 81 screen recordings from 29 graduate student groups — 1,149 events and 275 prompts — as they built education plans with DeepSeek. Students kept steering the task and judging pedagogical fit, yet asked the machine to guarantee factual accuracy, and the recordings contained no reopening of a reasoning trace and no inspection of a cited source. The authors call the pattern asymmetric complementarity: control over a dialogue does not determine who is answerable for its content.

## Key Findings
1. **Teacher design persisted while students drove the sequence.** In Task 1, 45.0% of prompts carried the teacher's task statement, and directive anchoring held at 47.2% of first prompts and 48.4% at turn four or later.
2. **Course material entered early, then faded from view.** In Task 2, material grounding dropped from 48.9% of first prompts to 14.3% at turn four or later, while elaboration requests rose from 1.2% to 40.2%.
3. **Both features expanded the machine's share of interaction time.** Machine share of coded interaction time was 49.1% with neither feature, 65.8% with reasoning display, 60.8% with web search and 86.7% with both.
4. **Students evaluated pedagogical fit, not factual accuracy.** All 25 correction or redirection prompts concerned suitability, task alignment or format; 13 addressed fit to learners or setting, and none disputed a factual claim or a source.
5. **Verification was requested from the machine, not performed on its evidence.** Seven prompts asked the system to certify that references and materials were real and authentic, while 150 turns displayed reasoning and 86 retrieved sources without a single trace reopened or cited source opened.
6. **Coordination across platforms was routine and unchecked.** Twenty-one of 29 groups (72%) used at least two feature configurations and 19 (66%) used at least two platform families, moving outputs between systems without visible tests of their evidential basis.
7. **Influence over the dialogue was not responsibility for its content.** The authors name this asymmetric complementarity, a division of labor in which students control the request and the machine is left to warrant the answer.

## Two relays: how the teacher's design enters the dialogue

The paper separates two ways a teacher's work reaches a chatbot. Directive relay carries the task statement or its required components; epistemic relay supplies course readings as grounds for an answer. They behaved differently across the two assignments. In Task 1, 45.0% of prompts reproduced the task statement and 30.8% carried a teacher-derived source; in Task 2 only 0.6% reproduced the statement, but 32.9% asked for grounding in course materials, an odds ratio of 2.17 (95% CI 1.08–4.33) for material grounding in Task 2 versus Task 1.

Directive anchoring in Task 1 stayed flat, at 47.2% of first prompts and 48.4% later (odds ratio per turn 0.94, P = 0.69), because groups split the specification into successive requests for reform goals, implementation steps, expected effects and challenges. Material grounding in Task 2 fell from 48.9% to 14.3% (odds ratio per turn 0.65, P = 0.003), even as elaboration requests climbed to 40.2%. The authors read this as a redistributed didactic contract: the productive clauses passed to students and machine while responsibility for factual judgment stayed unassigned. A reading may still be operating in the conversation after it stops being cited, so prompt-level mentions cannot distinguish content use from criteria use — a distinction [[teacher-role|teachers]] and [[scaffolding|scaffolding]] designers would need to trace from a passage through an answer to a group's decision.

## Where the boundary falls: steering versus establishing credibility

Students were active evaluators, but of one kind of object. Of 25 correction or redirection prompts, 13 concerned fit to learners or setting, seven re-anchored the answer to the task or course materials, and five addressed scope or format. None disputed a fact. The seven verification prompts instead asked the system to "list the real web addresses for reference", insisted that "the materials must not be fabricated", or required that "the resources must be authentic" — standards stated to the machine rather than applied to evidence.

The recordings show how little inspection followed. Review was the first student action after an answer in 69.8% of eligible cycles without features and 55.1% with reasoning display, but the estimates were imprecise and a permutation test gave P = 0.32. More telling, Answer-to-Review probabilities across the four configurations were 0.68, 0.52, 0.43 and 0.33, while in search-only sequences students moved from a citation to reading more answer text with a conditional probability of 0.71. Elaborate interaction with GenAI therefore coexisted with no visible checking, because the two concern different functions rather than different amounts of effort. This is where [[cognitive-offloading|cognitive offloading]] and [[self-regulated-learning|self-regulated learning]] meet: students kept [[agency|agency]] over the task while delegating assurance, and asking a system to guarantee its own output does not independently establish credibility. The instructional target the authors derive is narrower than reducing reliance — it is connecting a capacity students already show, rejecting an unsuitable recommendation, to the evidence needed to justify accepting a suitable one.

## What a longer machine turn changes for the learner

Both features bought machine time. Mean machine share rose from 49.1% with neither feature to 65.8% with reasoning display, 60.8% with search and 86.7% with both, and a mixed model estimated increases of 18.7 percentage points for reasoning (95% CI 8.6–28.8) and 19.2 points for search (95% CI 8.5–29.9). Median machine turns ran 35.5 s without features and 68.5 s with both, a duration ratio of about 1.65 per feature. Reasoning phases averaged 20.3 s and retrieved-page counts 37.

What students did with that interval is less clear. Post-answer student time showed no established difference (ratios 0.73 and 0.69, both intervals spanning 1), though review share fell 8.8 points with reasoning display and compose share fell 7.6 and 8.7 points. On an [[icap-framework|ICAP]] reading, elapsed machine time carries no educational meaning by itself: a longer turn is an opportunity to state a criterion, read, or discuss, not a loss or a gain. Coordination added another layer. Groups exported plans as PDFs from three configurations into another agent, extracted keywords with one system to prompt another, and prepared 33 prompts (12.0%) in notes or shared documents; the criteria for choosing among outputs were not visible in the recordings. Retaining, for a selected recommendation, its originating platform, its supporting passage and the reason for preferring it would turn an invisible selection into something a teacher could respond to — the practical edge of [[ai-literacy|AI literacy]].

## What this means for practice

- **Instructors.** Require each group to check one claim its recommendation depends on — opening the cited source where search is enabled, or testing an assumption against the course reading where reasoning is displayed — and to state why the answer was kept or changed.
- **Instructors.** Do not count "the materials must not be fabricated" as verification; a standard addressed to the machine is not a standard applied to evidence, so ask for the opened source or the examined trace instead.
- **Assessment designers.** Credit the quality of the evidential decision, including a documented decision to retain the original answer for a well-supported reason, rather than rewarding revision for its own sake.
- **Educational technology developers.** Preserve the link between a claim and the student's judgment about it — originating platform, supporting passage, stated reason — and make that record available to the teacher, extending classroom-awareness tools from activity to evaluation.
- **Researchers.** Compare ordinary feature selection with a structured verification requirement, measuring final plan quality alongside later unaided explanation and recorded group discussion.

## Limitations

- The evidence comes from one graduate course at a single university in Macao: 29 groups of three to five first-year master's students, so transfer to other levels, disciplines and institutions is untested.
- Feature use was self-selected and could change mid-task, so differences between configurations may partly reflect the purposes for which students chose them; the sample with both features enabled was small, at five timed segments.
- Screen recordings capture visible actions only; audio, gaze, learning outcomes and product quality were outside the analysis, so an unrecorded check cannot be ruled out.
- Teacher presence was identified only through task requirements and course materials, not through planning records or interviews.
- Some keyframe-based event boundaries had a resolution of approximately 5 s, and reliability was human–LLM agreement (κ = 0.81 across 40 codes) on pre-segmented events rather than independent human coding.

## Citation
Xiao, J., Dai, Y., Feng, Y., Xu, F., & Li, H. (2026). [*The division of epistemic work in learning ecologies with Generative AI*](https://doi.org/10.21203/rs.3.rs-11296160/v1). Research Square preprint. https://doi.org/10.21203/rs.3.rs-11296160/v1
