---
title: "More than getting the answer: How students engage with generative AI in technical problem solving"
created: "2026-12-20T19:48:00-05:00"
updated: "2026-12-20T19:48:00-05:00"
published: "2026-09-22"
type: article
authors: ["Aparajita Jaiswal", "Gaurav Nanda"]
venue: "International Journal of STEM Education"
doi: "10.1186/s40594-026-00646-7"
source_url: "https://doi.org/10.1186/s40594-026-00646-7"
evidence_context: educational
page_kind: [evaluation]
research_method: [thematic analysis]
methods: [qualitative-research]
discipline: [engineering education, stem education]
level: [undergraduate, higher ed]
audience: [instructors, instructional designers, assessment designers, curriculum designers, researchers]
foundations: [ai-literacy]
pedagogy: [icap-framework, student-ai-interaction, student-engagement, problem-solving]
technology: [generative-ai, prompt-engineering]
assessment: [assessment]
sources: ["raw/papers/jaiswal-more-than-getting-answer-students-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [ai-literacy, assessment, generative-ai, icap-framework, learning-gains, prior-knowledge, problem-solving, process-oriented-assessment, prompt-engineering, qualitative-research, reflection, scaffolding, student-ai-interaction, student-engagement, transfer-of-learning, undergraduate-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Jaiswal and Nanda (2026) analyze how 38 [[undergraduate-education|undergraduate]] students in an operations management course engaged with [[generative-ai|generative AI]] during a linear programming [[problem-solving|problem-solving]] task they first completed by hand. Their primary data were written [[reflection|reflections]], analyzed through a deductive [[qualitative-research|thematic analysis]] guided by the [[icap-framework|ICAP framework]]; available ChatGPT interaction records were used to validate classifications and construct cases. They identify Passive, Active and Constructive patterns and report no documented Interactive engagement, though incomplete records limit that conclusion. They caution that the task had a known method and answer, students encountered AI only after a manual attempt, and the design did not test learning. The study adds a vocabulary for [[student-ai-interaction|student-AI interaction]] and argues that [[student-engagement|cognitive engagement]] depends less on access than on the [[prompt-engineering|prompting]], [[assessment|assessment]] expectations and task design that make reasoning necessary. [[ai-literacy|AI literacy]], the authors conclude, includes judging and reasoning with AI output rather than merely operating the tool.

## Key Findings
1. Students used generative AI in three distinct ways: to receive an answer, to check completed work, or to seek conceptual explanation.
2. Passive use meant receiving a complete AI-generated solution without comparing, verifying, reinterpreting or extending understanding.
3. Active use centered on confirmation, as students compared AI output with manual work to check their steps and answer.
4. Constructive use appeared when students sought explanations of sensitivity analysis, shadow prices, and binding constraints that remained unclear after manual solving.
5. No reflection or available interaction record provided sufficient evidence of Interactive engagement, including in exchanges with multiple turns.

## Three modes inside one task

The setting was a junior-level undergraduate operations management course during a linear programming unit in manufacturing contexts. All 38 students solved a problem with the graphical corner-point method, then the same problem with ChatGPT. All 38 submitted written reflections; usable AI interaction records were available for 32 of the 38 students and ranged from full copied chats to screenshots and output artifacts. Two independent raters coded the reflections and reached 92% agreement, resolving disagreements by discussion.

The coding placed 10 students in Passive, 17 in Active and 11 in Constructive. Passive students received a worked solution without using it to compare, verify, reinterpret or extend understanding. Some noticed representational differences or an omitted point, but did not use them for checking. Active students used AI to confirm their own steps or answer; for Student 2, a second prompt for sensitivity analysis extended the content but kept the interaction confirmatory. Constructive students sought explanation of sensitivity analysis, shadow prices and binding constraints, concepts they said remained unclear after manual solving. Seven linked cases were checked: five aligned clearly, two sat at category boundaries, and none contradicted the reflection code.

## Why the task invited checking

Assignment structure helps explain the distribution. Students met ChatGPT only after a manual attempt, so the tool entered a staged workflow of comparison and confirmation. The problem was convergent and well structured, with a known method and a correct answer. The assignment specified no prompt strategy, turn count or dialogue expectation, and grades were for completion rather than depth. These conditions made answer production and verification easier than exploration, and multi-turn exchanges could remain request-response without contingent refinement. The authors read the absent Interactive category as an absence of documented evidence, not proof that no such exchange occurred in lost interactions. They also treat it as a design signal: dialogic co-construction must be deliberately invited, [[scaffolding|scaffolded]] and rewarded, not assumed from a conversational interface.

Passive use also varied in prompting: some students pasted the problem with little direction, while another uploaded course slides so the AI could follow the class method. That difference did not change the classification; the evidence showed no intentional verification or extension.

## What the study adds and does not settle

The contribution is a behavior-based operationalization of ICAP for generative AI. It codes the function and structure of students' interactions rather than the sophistication or accuracy of AI output. The cases make this concrete: a correct worked solution could still be Passive, and detailed sensitivity output did not make an exchange Constructive unless the student used it to interpret concepts. The validation subsample showed where classification is most fragile, at the Passive-Active and Active-Constructive boundaries.

The design cannot show that explanation seeking improved [[learning-gains|learning]]. The authors report no post-activity assessment or [[transfer-of-learning|transfer task]], and the reflections were written after students had seen the AI solution. They also did not measure [[prior-knowledge|prior domain knowledge]], AI literacy, prior GenAI experience, course performance or beliefs about AI, so variation within categories remains unexplained. It adds a vocabulary and design guidance, not evidence that Constructive engagement produces durable gains.

## What this means for practice

- **Instructors.** Require an independent attempt before AI consultation, then ask students to compare the output with their manual solution and explain differences.
- **Assessment designers.** Grade the reasoning students submit, not only the final answer; [[process-oriented-assessment|process-oriented assessment]] that rewards explanation, justification and revision can make Constructive use visible and worthwhile.
- **Instructional designers.** Build tasks in which an answer alone is insufficient, so students must interpret results, compare methods or examine changed assumptions.
- **Curriculum designers.** Teach prompting as a cognitive and epistemic practice, with practice in asking follow-up questions, checking explanations against disciplinary principles and judging AI responses.

## Limitations

- The study examined one task in one course, limiting generalization to other disciplines, problem types and instructional settings.
- Reflections were retrospective, and only seven linked cases were checked; five aligned clearly and two sat near category boundaries, so classifications are reported patterns rather than complete reconstructions.
- AI records covered 32 of the 38 students and varied in completeness, so the absence of Interactive engagement is not proof that it never occurred.
- The staged task and unmeasured learner characteristics limit interpretation: students used AI only after manual solving, and the study did not measure prior knowledge, AI literacy, prior experience, course performance, beliefs, post-activity learning or transfer.

## Citation

Jaiswal, A., & Nanda, G. (2026). [More than getting the answer: How students engage with generative AI in technical problem solving](https://doi.org/10.1186/s40594-026-00646-7). International Journal of STEM Education, 13(1), 58.
