---
title: "Learning Cannot Be Delegated: Why the Division of Cognitive Work Between Learners and Generative AI Should Shift Over Time"
created: "2026-12-20T07:43:00-05:00"
updated: "2026-12-21T01:39:46-05:00"
published: "2026-11-23"
type: article
authors: ["Faraon, M."]
venue: "TechTrends"
doi: "10.1007/s11528-026-01240-y"
source_url: "https://doi.org/10.1007/s11528-026-01240-y"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
discipline: [learning sciences]
level: [higher ed]
audience: [researchers, instructors, instructional designers]
foundations: [cognitive-offloading]
pedagogy: [self-regulated-learning, metacognition, prerequisite-skills]
technology: [generative-ai, learning-analytics]
sources: ["raw/papers/faraon-learning-cannot-be-delegated-genai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-21"
    agent: "Codex"
connected_concepts: [desirable-difficulties, generative-ai, higher-ed, icap-framework, learners, learning-analytics, metacognition, self-regulated-learning, transfer-of-learning, prerequisite-skills]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Faraon (2026) argues that research on [[generative-ai]] in education has spent three years measuring acceptance and immediate performance while the processes that produce learning recede from view, repeating the founding mistake of [[learning-analytics]]. The paper is a critical review and conceptual framework, not an empirical study: its database counts map the vocabulary of titles, abstracts, and keywords rather than research designs, and the studies it reviews were chosen for significance rather than identified through a systematic search. Building on the COPES model of [[self-regulated-learning]], Faraon develops the gradual reduction of AI delegation (GRAD) framework, in which GenAI performs, proposes, or prompts at eight task stages. His thesis is that learning cannot be delegated, because performing the operations on which a goal depends is what learning is, though tools can support it when that support fades as [[learners|learners]] improve. He offers four validity criteria for claims that GenAI improves learning and three design principles, presenting both as proposals for an agenda rather than findings.

*This page summarizes a conceptual paper. It reports no new data: there is no methods section, sample, instrument or result, and every empirical claim in it is cited from other work or asserted.*

## Key Findings
1. **The vocabulary of the field favors acceptance over learning.** In the works Faraon counts, acceptance vocabulary appears more than six times as often as terms for self-regulated learning or metacognition.
2. **Performance with a tool is not evidence of learning.** Faraon separates assisted performance, observed while GenAI is available, from unassisted performance, from which learning can be inferred.
3. **Delegation is a design variable, not a property of technology.** The same model helped or harmed learning depending on what the surrounding design left to the learner.
4. **Operations differ in whether they can be delegated at all.** Some are necessary to the goal, some can be temporarily offloaded, some delegated to widen access, and some must be performed independently because later transfer depends on them.
5. **Support has to fade.** In GRAD, GenAI can perform, propose, or prompt at each task stage, but no level secures learning on its own; wherever the goal depends on an operation, the allocation needs a withdrawal plan.

## The acceptance mirror

A Scopus search in August 2026 returned 35,701 works from 2023 to 2026 pairing GenAI with education, learning, teaching, or students. Of these, 5,433 (15.2%) used acceptance vocabulary, 7,010 (19.6%) the vocabulary of experiments or learning outcomes, and no more than 824 (2.3%) mentioned self-regulated learning or [[metacognition]]. Equivalent Web of Science queries returned similar shares.

What makes the pattern consequential is that well-designed studies show proxy and outcome moving in opposite directions. Faraon reviews Bastani et al.'s (2025) preregistered field experiment with nearly 1,000 students in some 50 mathematics classes in Turkey: practice with an unguarded GPT-4 interface left students 17% below the control mean on the subsequent unassisted examination. He reviews Fan et al.'s (2025) experiment with 117 [[higher-ed|university]] students, where essays improved most under ChatGPT while knowledge gains and [[transfer-of-learning|transfer]] did not differ from other groups. Counterevidence appears too: Kestin et al.'s (2025) structured tutor, tested with 194 physics students, more than doubled median learning gains, so the difference lay in design conditions rather than the model.

## Delegation as a design variable

The explanatory apparatus is Winne and Hadwin's COPES model, in which learners construct knowledge by performing operations on information, produce artifacts such as an argument or a solution, and evaluate those products against standards. A delegated product weakens that evidentiary link: an assessment reading only final artifacts cannot tell an effect with technology from an effect of technology. Faraon reads [[icap-framework|Chi and Wylie's ICAP framework]] the same way: unstructured interaction has learners do the thin work of prompting while the model performs the constructive operations. Fluent output also misleads the monitoring that remains, linking the account to [[desirable-difficulties|desirable difficulties]] and illusions of fluency. The design question becomes: at which stages should learners remain primary operators, at what level should GenAI be involved, and how should that allocation fade.

## From evidence to criteria

The four validity criteria are proposed as an agenda. A study claiming that GenAI improves learning should measure an outcome after assistance is withdrawn, provide process evidence that learners rather than tools performed the generative operations, include a calibration measure, and ideally manipulate fading. Among the studies he tabulates, only two manipulated withdrawal, one only in an optional session of a preprint. The three design principles follow: design so generative operations stay with learners, with hints before answers and every scaffold carrying its withdrawal plan; make GenAI products objects of learner operations such as critique and revision rather than endpoints; and reform assessment to sample unassisted performance, process evidence, and defended work. He notes the trade-offs: a rigid rule would disadvantage learners for whom GenAI expands access, capable tools are costly, and records of student work are personal data requiring governance.

## What this means for practice

- **Instructors.** Treat what students produce with GenAI as assisted performance. Check a [[prerequisite-skills|prerequisite skill]] on a fresh problem after the tool is withdrawn.
- **Instructional designers.** Build the sequence into the task: hints before answers, problems worked in order, prompts that return students to planning and self-evaluation.
- **Educational technology developers.** Design the fade deliberately. A scaffold that never withdraws is a substitute; the allocation should be documented and adjusted as competence grows.
- **Researchers.** Report assisted and unassisted outcomes as separate variables, and pair logs with think-aloud protocols or delayed tests before claiming who performed an operation.
- **Administrators.** Name, task by task, which operations students must perform themselves, and govern the records this creates.

## Limitations

- The reviewed studies were chosen for significance, not identified through a systematic search, and the base is small and rapidly changing.
- The counts map vocabulary only; records were neither deduplicated nor screened, and the self-regulated learning query omitted education terms, so its count can only overstate.
- The reviewed studies differ in systems, prompts, tasks, disciplines, and learners; many findings are short-term or task-specific, and the literature is mostly recent and in English.
- COPES serves as a theoretical lens, not an independently validated causal account; no tabulated study compared learners by language proficiency or accessibility needs.

## Citation

Faraon, M. (2026). [Learning Cannot Be Delegated: Why the Division of Cognitive Work Between Learners and Generative AI Should Shift Over Time](https://doi.org/10.1007/s11528-026-01240-y). *TechTrends*. Advance online publication.
