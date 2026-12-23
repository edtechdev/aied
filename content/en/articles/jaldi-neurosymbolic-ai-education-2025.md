---
title: "Education in the era of Neurosymbolic AI"
created: "2026-12-22T22:23:02-05:00"
updated: "2026-12-22T22:23:02-05:00"
type: article
sources: ["raw/papers/jaldi-neurosymbolic-ai-education-2025.md"]
authors: ["Jaldi, C. D.", "Ilkou, E.", "Schroeder, N.", "Shimizu, C."]
venue: "Web Semantics: Science, Services and Agents on the World Wide Web"
published: "2025"
doi: "10.1016/j.websem.2024.100857"
source_url: "https://doi.org/10.1016/j.websem.2024.100857"
source_depth: full text
evidence_context: educational
page_kind: [framework]
research_method: [position paper]
audience: [researchers, curriculum designers, educational technology developers, instructors]
level: [k 12, higher ed]
discipline: [learning sciences, cs education]
foundations: [curriculum-design]
pedagogy: [retrieval-spacing-interleaving]
technology: [knowledge-graph, generative-ai, llm, pedagogical-agent, personalized-learning, adaptive-learning, rag, multimodal]
ethics: [accessibility, explainable-ai]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-22"
    agent: hermes-agent
verified: [citation, numbers, links]
---

> **Synthesis:** Jaldi, Ilkou, Schroeder, and Shimizu (2025) propose a hybrid neuro-symbolic architecture for education that couples an educational [[knowledge-graph|knowledge graph]], [[generative-ai|generative AI]] including [[llm|large language models]], and embodied [[pedagogical-agent|pedagogical agents]] into NAI-augmented pedagogical agents (NaPAs). They argue that current adaptive tools offer generic paths and that language models reason without grounded knowledge, while a curriculum graph supplies prerequisite structure, [[explainable-ai|explainability]], and context for [[rag|retrieval-augmented generation]] in [[personalized-learning|personalized]] and [[adaptive-learning|adaptive]] instruction. The agents add social presence, enact evidence-based pedagogy such as [[retrieval-spacing-interleaving|retrieval practice]], and deliver [[multimodal|multimodal]], multilingual content designed for [[accessibility]]. The [[curriculum-design|curriculum]] claims rest on exploratory generation exercises with personas and a hand-built curriculum graph, not a classroom evaluation, so the paper is a design vision: architecture, rationale, and open problems such as missing curriculum graphs, no formal model of pedagogical frameworks, and equitable access.

*Position paper proposing a hybrid knowledge-graph, LLM and pedagogical-agent architecture; the evidence offered is exploratory generation work, not a classroom evaluation.*

## Key Findings

1. **Existing tools stop short of deep personalization.** Intelligent tutoring systems, learning management systems, and adaptive apps have broadened access, but the authors argue they still rely on generic curricula and lack contextual adaptability.
2. **LLMs need structure to reason reliably.** Language models produce fluent interaction and content, but the authors describe them as ungrounded black boxes that struggle with reasoning and can state hallucinations as fact.
3. **The proposed hybrid has three layers.** A knowledge-engineering backend holds curriculum graphs, pedagogical framework information and resources; an LLM layer supplies conversation and generation; an embodied pedagogical agent acts as the front end.
4. **Grounding runs through retrieval.** Retrieval-augmented generation over the curriculum graph supplies context to the LLM, and personal knowledge graphs supply the learner's profile, preferences and progress.
5. **Pedagogical agents add a social layer and teaching strategies.** Drawing on decades of research showing agents improve learning and motivation, the paper proposes agents that enact retrieval practice and other evidence-based strategies.
6. **Multimodal and multilingual delivery is the accessibility pitch.** The authors describe agents that convert text to audio, diagrams, captions and translated versions, including for visually impaired, deaf and multilingual learners.
7. **The evidence is exploratory.** The authors report generation exercises with personas and graph-grounded retrieval, but no learner outcomes, no comparison group and no reported measurements.

## What the paper is responding to

The paper starts from a limitation familiar in educational technology. Intelligent tutoring systems, learning management systems and adaptive apps have improved access to knowledge, but the authors argue that they still deliver generic, one-size-fits-all curricula. They also lack the depth of understanding and contextual adaptability that deeply personalized instruction requires. Traditional AI models, in this account, cannot recognize or respond to each learner's pathway, which leaves both content selection and real-time [[feedback|feedback]] poorly tailored.

The authors then place large language models on both sides of the problem. LLMs can interpret and generate natural language, support [[conversational-ai|conversational]] interaction, build tutoring systems, automate grading and generate educational content. But the paper describes them as black-box approximations of knowledge: expensive to retrain or fine-tune, hard for a layperson to interpret and lacking a ground truth of knowledge representation. The authors say LLMs "struggle with reasoning tasks" and may present hallucinations as fact, which is especially risky in education. Knowledge graphs are offered as the corrective layer, with structured nodes and edges that organize domain knowledge and let a system recognize relationships and prerequisites. Pedagogical agents are the third ingredient: embodied software characters that interact with learners, add a social dimension and have a research base showing benefits for learning and motivation.

## What the proposed architecture combines

The proposed system has a knowledge-engineering backend and an embodied agent at the front. The backend contains a curriculum knowledge graph, information about the pedagogical framework and additional educational resources. The graph encodes hierarchical and prerequisite relations, which the authors say allows the agent to detect a learner's current knowledge state and identify missing prerequisites. Retrieval-augmented generation pulls relevant material from the graph into the LLM's context, which the authors argue improves accuracy and relevance. So-called personal knowledge graphs capture a learner's learning analytics, preferences, recommendations and questions. The system also draws on [[student-modeling|student models]] to build a learner profile.

On top of this, an NAI-augmented pedagogical agent acts as the conversational front end. It can adapt content complexity, preferred modality, examples and pacing; propose actions such as taking a small break; and present content in multiple modalities. The paper gives concrete examples. An agent could generate an audio or podcast version of written notes, transcribe a lecture into notes, create diagrams to accompany text, or turn a graph into a narrated description for a visually impaired learner. It could also caption video for deaf learners or translate a physics topic into Spanish for multilingual students. The authors also describe intelligent textbooks and simulated debates or critical questioning that probe a learner's reasoning in real time. The claimed result is deeper personalization than current tools deliver, with the agent supplying the agency that standalone LLMs lack.

## What the exploratory work showed

The paper's own evidence comes from a series of exploratory exercises described in its fourth section. The authors prompted various LLMs to generate educational module content under a sequence of conditions. These were zero-shot generation as a baseline; prompts adding persona contexts for different audiences such as college learners, designers or business stakeholders; retrieval-augmented generation over a manually curated curriculum knowledge graph; and, later, explicit prompts to redesign curricula and learning paths while incorporating established pedagogical techniques.

The authors report qualitative observations rather than measured results. Persona contexts changed how content was tailored. RAG over the curriculum graph improved the "quality and relevance" of modules. The system could reorganize an existing curriculum by adding prerequisite modules and revisiting broader topics, generate new curricula and learning paths for each persona, and adapt its language to the audience. The paper also says the system could integrate explicit pedagogical strategies when prompted. It reports no counts, scores, human judgments or comparisons, and describes the exercises as preliminary. Readers are pointed to the project's public [GitHub repository](https://github.com/kastle-lab/EduNAILearning-Research) for procedural details.

## What still blocks the vision

The paper's fifth section lists the problems that stand between the architecture and a deployable system. Curriculum knowledge graphs do not exist across all domains, and the authors call their construction a well-known technical burden that blocks any domain-agnostic agent. They also know of no ontologies or knowledge graphs that formalize pedagogical frameworks. RAG by itself will not fill the gap, they argue: someone must translate formal knowledge into prompts, graph queries and instructional structures that follow a pedagogy. Personal knowledge graphs are tied to [[student-modeling|student modeling]], where the hardest problem is automated inference of knowledge gaps and prescription of a learning path. Integrating agents with knowledge graphs as "system-level glue" remains unexplored, as does generating missing multimodal material on demand.

The authors also stress bias, data, privacy and equitable access. A footnote concedes that the vision assumes a device and internet connection, citing One Laptop Per Child and UNICEF's Project Connect. The conclusion calls for attention to ethics and equitable access, and it frames the key advancement as an agent that understands when a learner needs a different approach, a modified example, a native-language definition or a new modality. That meta-level judgment, rather than any single adaptive technique, is what the authors hope neurosymbolic agents will supply.

## What this means for practice

- **Instructors.** Treat the architecture as a checklist: define the concept map for your course, decide which evidence-based strategies the assistant should use, and check that generated explanations respect prerequisites before students see them.
- **Curriculum designers.** Build or borrow the curriculum graph first, since the personalization claims rely on prerequisite and gap data; plan audio, diagram, caption and translation alternatives as part of design, not as afterthoughts.
- **Educational technology developers.** The hard engineering is grounding LLM output in curriculum graphs and learner models; retrieval over a hand-curated graph improved outputs in the authors' exercises, so invest there before agent persona polish.
- **Administrators.** Ask vendors where their knowledge graph comes from, who validates it, how student data is governed, and how accessibility and bias are tested; the vision assumes device and internet access that not all learners have.
- **Researchers.** The gaps the paper names are tractable study targets: formal ontologies for pedagogical frameworks, automated gap inference from student models, and evaluations of neurosymbolic agents against human tutoring or plain LLM output.

## Limitations

- **No empirical evaluation.** The paper is a position and design paper. Its exploratory exercises are described in prose without sample sizes, materials, scoring or comparison conditions, and it reports no learner outcomes.
- **Affordances argued, not tested.** Claims that the architecture will reduce bias, deepen personalization and widen accessibility rest on literature synthesis and design rationale; the paper cites no test of them in its own system.
- **Pedagogy treated abstractly.** Pedagogical frameworks are discussed as something that could be encoded in a graph, but retrieval practice is the only strategy worked through as an example; assessment, feedback, sequencing and domain-specific pedagogy are left open.
- **Equity and cost left as caveats.** The vision assumes a device, internet connection and on-demand generative AI services; the authors acknowledge this gap in a footnote and by citing One Laptop Per Child and UNICEF's Project Connect, without cost, privacy or deployment analysis.
- **Literature synthesis without systematic appraisal.** The discussion draws on referenced work across LLMs, knowledge graphs and pedagogical agents, but there is no search protocol or quality appraisal, so it is a rationale rather than a review.

## Citation

Jaldi, C. D., Ilkou, E., Schroeder, N., & Shimizu, C. (2025). [*Education in the era of Neurosymbolic AI*](https://doi.org/10.1016/j.websem.2024.100857). *Web Semantics: Science, Services and Agents on the World Wide Web, 85*, 100857. https://doi.org/10.1016/j.websem.2024.100857
