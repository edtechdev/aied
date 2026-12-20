---
title: "Human metacognition and AI metacognitive-like behavior in mathematics learning"
created: "2026-12-20T05:34:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
published: "2026-12-16"
type: article
authors: ["Zargeh, C."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1998975"
source_url: "https://doi.org/10.3389/feduc.2026.1998975"
evidence_context: educational
page_kind: [commentary]
research_method: [theoretical analysis]
discipline: [math education]
audience: [instructors, researchers]
foundations: [cognitive-offloading]
pedagogy: [metacognition, distributed-cognition, desirable-difficulties, productive-failure, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
ethics: [ai-sycophancy]
sources: ["raw/papers/zargeh-human-metacognition-ai-math-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-sycophancy, cognitive-offloading, desirable-difficulties, distributed-cognition, generative-ai, intelligent-tutoring, learners, math-education, metacognition, problem-solving, productive-failure, scaffolding, self-regulated-learning]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zargeh (2026) analyzes how [[generative-ai|generative AI]] is reshaping cognitive and metacognitive activity in mathematics learning. The paper asks which metacognitive-like processes contemporary generative AI systems display during [[problem-solving|problem solving]], how delegating mathematical activity redistributes the roles of learner and AI, and under what forms of human–AI interaction systems might substitute for, augment, or reconfigure students' engagement. It is a conceptual analysis that synthesizes literature on [[metacognition]], [[math-education|mathematics education]], [[cognitive-offloading]], [[distributed-cognition]] and [[intelligent-tutoring|intelligent tutoring]] rather than reporting new data. Its central argument is that the functional resemblance between human monitoring and AI self-correction is real but unreliable, so the educational question is not whether AI can perform these functions but which ones [[learners|learners]] still need to exercise themselves. Zargeh proposes three interaction modes — substitution, augmentation and reconfiguration — and two design principles: progressive delegation of mathematical activity and progressive transfer of metacognitive responsibility. The framework is a theorized typology requiring empirical validation, not a tested model.

*This page summarizes a conceptual paper. It reports no new data: there is no sample, instrument or result, and every empirical claim in it is cited from other work or asserted. Its method is a conceptual-analytical synthesis of 60 references, 26 of which form the core literature analyzed.*

## Key Findings

1. **Generative AI shows metacognitive-like behavior, not dependable metacognition.** Systems can plan, monitor, detect errors, express uncertainty and revise, but the paper treats these as context-dependent analogues whose reliability varies with model, task and prompting.
2. **The question is redistribution, not replacement.** Since planning, monitoring, evaluation and regulation are no longer exclusively the learner's, the unit of analysis is who performs each process and who initiates it.
3. **Initiation is the hinge.** A learner who verifies only because a teacher or an AI asked is participating in regulation but has not shown they would recognize the need to verify independently.
4. **Three modes describe how activity is divided.** Substitution has AI take over a function; augmentation has AI support a function the learner still owns; reconfiguration changes the learner's role itself, adding duties such as deciding what to delegate and judging AI reliability.
5. **Efficiency and development can diverge.** The paper cites evidence that unrestricted AI help can raise performance while available yet leave students worse once it is removed, and that a structured tutor with safeguards mitigated this.
6. **Two design principles follow.** Progressive delegation lets AI take on more work only as learners gain understanding and control; progressive transfer of metacognitive responsibility recedes prompts so learners increasingly initiate monitoring and regulation.

## What the conceptual analysis does

The paper follows a conceptual-analytical approach based on theory synthesis rather than an exhaustive systematic review. Google Scholar was the main source, with terms covering metacognition, mathematics education, monitoring, intelligent tutoring, generative AI and cognitive offloading. Of the 60 references, 26 formed the core literature.

The comparison was organized by five dimensions: the process involved, who performs it, who initiates it, what happens to the learner's original responsibility, and which interaction mode results. That scheme yields a typology, not a measured classification.

## Where the comparison holds and where it breaks

The paper cites work showing that verification and iterative correction can be built into model-based reasoning, that model uncertainty can sometimes discriminate between answers, and that models can be trained to self-correct step by step. Against this it sets evidence that models often fail to correct their own reasoning without external feedback and may degrade initially correct answers, can be poorly calibrated in expressed confidence, and can shift correct responses to accommodate a user's stated position. [[ai-sycophancy|Sycophancy]] is one failure mode named.

The same split appears in tutoring research: one cited study reported that GPT-4 could diagnose student errors with relatively high accuracy, while a substantial proportion of hints were general, incorrect, or revealed the answer too directly. Earlier [[intelligent-tutoring|intelligent tutoring systems]] relied on predefined learner models and constrained feedback; generative systems make feedback more flexible and less predictable, requiring stronger quality control.

## Substitution, augmentation, and reconfiguration

In undergraduate proof construction, one cited study found that students who first constructed proofs independently tended to use AI to revisit and revise their own reasoning, whereas students who interacted with AI first more often used AI-generated reasoning as a guide. In university calculus, another showed students could be [[scaffolding|scaffolded]] from simple checking of AI-generated solutions toward more structured validation. In mathematical modeling, a third describes collective knowledge production.

The clearest evidence on consequences comes from a large-scale experiment in high-school mathematics: unrestricted GPT-4 access substantially improved performance while AI was available, but students subsequently performed worse than control students when AI was removed, and a carefully structured tutor with safeguards and hints largely mitigated this. The paper reads that through research on [[desirable-difficulties|desirable difficulties]] and [[productive-failure|productive failure]]: conditions that ease short-term performance are not always those that produce the strongest learning.

The paper closes with coupled regulatory loops, where human and AI monitoring interact through prompting, feedback and revision, which it relates to [[self-regulated-learning|self-regulation]] and co-regulation.

## What this means for practice

- **Instructors.** Protect the processes students must initiate themselves: asking a model to locate an error without revealing it, then requiring the student to diagnose it, exercises monitoring the learner owns.
- **Instructional designers.** Build fading into AI-supported tasks so prompts recede as competence grows, and assess whether students verify unprompted.
- **Educational technology developers.** Separate "identify that an error exists" from "show the answer" in tutoring features; diagnostic capacity appears more dependable than generated hints.
- **Researchers.** Operationalize the three modes by recording who performs and initiates each process, compare outcomes across modes, and test whether repeated delegation reconfigures monitoring.

## Limitations

- The framework is conceptual and empirically unvalidated; the paper offers no data, instrument or tested classification.
- The boundaries among the three modes may vary across tasks and levels of expertise, and the paper offers no criteria for placing an interaction reliably.
- The synthesis is selective, not an exhaustive systematic review, with Google Scholar as the main source and 26 core references.
- Much cited evidence comes from school mathematics or model benchmarks rather than university learning outcomes.
- Whether repeated delegation weakens, supports or reconfigures independent regulation over time is presented as an open question.
- The coupled-loop model is interpretive; distinguishing it from self-regulation and co-regulation remains future work.

## Citation

Zargeh, C. (2026). [Human metacognition and AI metacognitive-like behavior in mathematics learning](https://doi.org/10.3389/feduc.2026.1998975). *Frontiers in Education, 11*, 1998975.
