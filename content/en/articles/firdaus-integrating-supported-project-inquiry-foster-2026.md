---
title: "Integrating AI-supported project-based inquiry to foster mathematical connections in elementary education: a learning innovation framework"
created: "2026-12-20T16:59:25-05:00"
updated: "2026-12-20T16:59:25-05:00"
published: "2026-08-26"
type: article
authors: ["Fery Muhamad Firdaus", "Khairunnisa Zulfa Alifah"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1818575"
source_url: "https://doi.org/10.3389/feduc.2026.1818575"
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
methods: [design-based-research]
discipline: [math education]
level: [primary education]
audience: [instructors, researchers, curriculum designers]
pedagogy: [scaffolding, project-based-learning, inquiry-based-learning, metacognition]
technology: [generative-ai, llm]
assessment: [rubrics]
sources: ["raw/papers/firdaus-integrating-supported-project-inquiry-foster-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [design-based-research, generative-ai, inquiry-based-learning, llm, math-education, metacognition, primary-education, project-based-learning, rubrics, scaffolding, student-engagement, visualization]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Firdaus and Alifah (2026) examined how integrating [[generative-ai|generative artificial intelligence]] into a [[project-based-learning|project-based inquiry]] framework could strengthen mathematical connections among Grade 5 students. Working in one Indonesian [[primary-education|elementary school]], they used [[design-based-research|design-based research]] cycles to develop and refine a chatbot built on a [[llm|large language model]], which offered adaptive prompts alongside a staged [[scaffolding]] protocol and a lesson sequence in which students designed classroom layouts and a community park through [[inquiry-based-learning|inquiry]]. Evidence combined classroom observation, student artifacts, short interviews, and AI interaction logs, and a [[rubrics|rubric]] scored mathematical communication before and after the intervention. Students improved on every scored dimension, while interview and artifact data suggested a shift from procedural to conceptual reasoning and stronger [[metacognition]]. The authors frame the design as an innovation framework. They also qualify the result: the study covers a single well-resourced urban school and cannot establish causal effects, teachers reported needing more training, and some students grew overreliant on the assistant.

## Key Findings

1. Students used mathematical vocabulary more precisely, applying terms such as ratio and estimate correctly.
2. Students shifted from listing steps to explaining the rationale behind their layout and area choices.
3. Peer questioning, defending, and refining of ideas increased during group work on the projects.
4. Students solved geometry and measurement problems more accurately and more thoroughly.
5. Targeted AI prompts led students to translate informal estimates into area models, tables, and equations.
6. Students and teachers described greater engagement, confidence, and willingness to revisit a strategy after a challenge.

## How the design links prompting to mathematical reasoning

The intervention rests on two linked commitments. The first is a project-based inquiry cycle adapted for a 70 min lesson: question exploration, investigation and planning, project construction, and sharing and reflection, in which Grade 5 students designed a community park and a classroom layout in groups of four. The second is a scaffold protocol co-designed with teachers in three progressive tiers: exploratory prompts that activate prior knowledge, reasoning support that supplies hints and alternative representations, and reflective dialogue that ties a method back to earlier lessons.

The tool was a fine-tuned generative large language model aligned with the GPT-3.5 architecture, reached through a secure web interface on classroom tablets. The authors describe it as a cognitive scaffold operating inside Vygotsky's zone of proximal development and explicitly reject an answer-giving role. Their framing draws on Realistic Mathematics Education, which treats informal strategies as the start of progressive mathematization, so prompts such as "Can you show this in another way?" move learners toward formal models. That alignment is the study's clearest contribution: an operationalized scaffolded inquiry cycle in elementary [[math-education|mathematics]].

## Evidence on reasoning and communication

The quantitative layer is a pre/post rubric rating four dimensions of mathematical communication: precision of vocabulary usage from 38% to 76%, logical structuring of arguments from 42% to 71%, interactive discourse from 36% to 68%, and accuracy in problem-solving from 44% to 79. The figures come with no test statistics or sample counts.

Transcript excerpts show the scaffolding sequence in action: a student estimating snack and drink quantities ("maybe I'll do 10,000 for snacks and 5,000 for drinks?") was asked to express the comparison as a ratio, then reached S = 2D, then built S + D = 15,000. In interview data, one student said: "Before, I just followed the formula, but now I understand why we use it because I can see it in the park design." Teachers reported that quieter students became more active because the AI asked them to explain their thinking step by step. Artifacts showed area models, proportional scaling, and tabular comparisons, which the authors read as meta-representational awareness and stronger [[visualization]] and [[student-engagement]].

## What the study adds and where it stays thin

The study adds a worked example of AI as scaffold rather than solver, revisited across design cycles, and shows how one authentic goal can pull area, multiplication, fractions, measurement, and data display into a single activity. Attribution is the weak point: because AI prompts, project structure, and teacher facilitation changed together across iterations, the data cannot separate the assistant's contribution from the task's. The authors acknowledge that the design cannot establish causal relationships, though the paper's pre/post percentages invite a causal reading.

A second gap concerns the model: the paper says little about how AI responses were vetted for accuracy, how often prompts misfired, or what guardrails constrained it. Claims about transferable knowledge rest on artifact quality and self-report, and reported gains in peer discourse sit awkwardly beside the authors' note that some students interacted with peers less in later stages.

## What this means for practice

- **Instructors.** Select AI prompts that ask students to justify a choice, re-represent a problem, or reflect at the end of a task, and keep the assistant off answer-giving mode.
- **Curriculum designers.** Anchor a unit in one authentic design goal, such as a park or classroom layout, so geometry, multiplication, scaling, and tabular data must be used together.
- **Instructional designers.** Stage the assistant in tiers (exploratory question, targeted hint with an alternate representation, reflective debrief) and log interactions to revise prompts between cycles.
- **Faculty developers.** Train teachers on orchestration as well as tool use: when to intervene, when to let the AI prompt, and how to watch for overreliance.

## Limitations

- The study ran in one urban elementary school with stable digital infrastructure; the authors state that generalizability to under-resourced contexts remains to be tested.
- The authors describe the sample as relatively small and the design as qualitative, and state that it does not establish causal relationships with learning outcomes.
- Pre/post rubric percentages are reported without sample counts, rubric reliability evidence, or significance tests, so the size of the gains cannot be bounded.
- The AI tool is described only as a fine-tuned model aligned with the GPT-3.5 architecture, with no detail on accuracy checks or safeguards against incorrect mathematical guidance.

## Citation

Firdaus, F. M., & Alifah, K. Z. (2026). [Integrating AI-supported project-based inquiry to foster mathematical connections in elementary education: a learning innovation framework](https://doi.org/10.3389/feduc.2026.1818575). Frontiers in Education, 11, 1818575.
