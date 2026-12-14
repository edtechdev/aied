---
title: "AI Agents in Immersive Learning Environments: Types, Techniques, and Implementation Challenges"
source_url: "https://icce2026.csse.canterbury.ac.nz/wp-content/uploads/proceedings/paper_318.pdf"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
published: "2026"
sources: ['raw/papers/ding-song-ai-agents-immersive-learning-review-2026.md']
confidence: medium
contributors: [editor]
evidence_context: educational
discipline: [learning sciences]
level: [higher ed]
methods: [qualitative-research]
research_method: [literature review]
audience: [instructors, researchers]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---
> **Synthesis:** Ding and Song report selected findings from a systematic review of 22 empirical studies on AI agents in immersive learning environments — virtual, augmented and mixed reality, and metaverse settings — asking what roles those agents play, how they are built, and what goes wrong in implementation. They sort agents into four roles: scaffolding and instructional mediation, orchestration and adaptation, assessment and diagnosis, and companion or persona. Techniques fall into four families, and the authors argue the field has moved from single-algorithm designs toward multimodal hybrids wired into immersive platforms. Challenges divide into pedagogical tensions — support against learner [[agency]], personalization against appropriateness, presence against coherence — and infrastructural constraints such as latency and fragile real-time integration. The authors concede that 22 heterogeneous studies cannot be compared directly, so the review maps a design space rather than estimating effects.

## Key Findings

1. **Four roles describe the reviewed agents, and most agents occupy more than one.** Agents appear as scaffolding and instructional mediators, orchestrators that adapt paths and pace, assessors that score and diagnose, and companions that sustain presence and motivation. Several studies assign one agent to several roles, and pure persona-only designs are rare. The paper never counts studies per role: Table 1 lists examples, not totals, so scaffolding may be dominant or merely the best illustrated.
2. **Technical designs have consolidated into hybrid multimodal architectures.** Four technique families recur: generative language and conversational pipelines, learner modeling with adaptive control, structured knowledge with rule-based reasoning, and embodied integration with the platform. Designs moved from single algorithms toward combinations — typically a language model with retrieval over domain material and a speech pipeline, so the agent can answer and be heard.
3. **Rule-based components have not been displaced.** Symbolic logic survives for interpretability, for detecting errors against a domain model, and for constraining output that drifts from curriculum goals. The architectures the paper calls hybrid are hybrids because the generative layer alone is unreliable enough to need a rule layer underneath.
4. **The sharpest problems are pedagogical, not technical.** Responsive agents improve immediate performance while reducing exploratory talk and independent monitoring of understanding. Support that helps novices intrudes on more knowledgeable learners — expertise reversal. And presence does not guarantee coherence: learners report disorientation when spatial guidance is weak, and poor timing undermines authenticity even when content is accurate.
5. **Latency is the binding infrastructural constraint.** Language-model agents respond too slowly for smooth immersive dialogue, breaking the rhythm of a task. Speech adds a second failure layer, since recognition errors in accented, multilingual or noisy settings produce mistimed replies. Integration is the third: wiring a game engine to several AI services in real time demands capacity and connectivity prototypes rarely have.
6. **Short-term gains may be novelty, and the review says so.** Performance improvements may reflect interface appeal rather than durable learning, and the concern has been raised in longer immersive interventions. Reporting of interaction-process data — dialogue timing, navigation support, physical comfort — remains uneven, so most studies cannot separate an agent that taught something from one that was merely interesting.

## Study Design & Method

The review followed PRISMA 2020. Eligible work was peer-reviewed journal articles reporting empirical research, quantitative, qualitative or mixed, involving at least one AI agent or agentic system inside an immersive learning environment. Two exclusions did most of the shaping: agents lacking generative or automation capability, with uncustomised ChatGPT as the example, and any study published before 2023. Searches ran in ACM Digital Library, EBSCOhost, Web of Science and Scopus, crossing agent terms with immersive terms covering virtual, augmented and mixed reality and with education, learning or teaching.

The search returned 2,786 records. After removing 541 duplicates, 2,245 were screened, and title, abstract and full-text review left 22 empirical studies, with further records added through snowball sampling. The paper does not say how many full texts were assessed and rejected, how the 22 split across disciplines and immersive modalities, or how many arrived through snowballing.

Two authors independently coded agent types, techniques and challenges against a shared rubric; agreement was high, reported as a kappa of 0.82. Categories were not mutually exclusive, which suits multi-role agents but means the coding describes which functions appear, not how studies distribute across them. No quality appraisal or effect synthesis is reported, and the underlying review's outcome evidence is not presented here.

## Alignment, not labels, is the design problem

The review's central argument is that an agent's educational value depends less on its category than on whether its role, its technical capability and the learning moment are configured together. An agent that [[scaffolding|scaffolds]] well in one phase of a task may be exactly wrong in another; one that adapts difficulty for a novice may patronise a learner who has moved past the need. The authors frame design as a sequencing question: at this point in this task, for this learner, should the agent support, adapt, evaluate, or hold presence?

That framing generates a testable criterion. Agents should be assessed on whether learners can continue productively once support is reduced — a fading test, and a harder standard than most included studies meet, because it requires measuring the learner after the agent has been withdrawn rather than during the session when the agent is fluent. It also explains why the authors resist calling agents platform features: a feature either works or does not, whereas a contributor can be well or badly matched to a task.

## The missing middle between prototype and classroom

The second argument concerns what the evidence can support. The review is explicit that much of the work is short-term and prototype-oriented, and that long-term classroom adoption remains an open question. The infrastructural findings explain why: real-time integration across multiple AI services is a systems problem before it is a pedagogical one, and the conditions that make an immersive agent reliable — bandwidth, device management, maintenance, the latency budget of a live conversation — are conditions a prototype is allowed to ignore.

The authors' response is a reporting agenda: capture interaction process alongside outcomes, and plan for whether a system survives several services running together. They look forward to agent memory, skills and autonomy as capabilities that would deepen immersion, while noting that greater autonomy raises exactly the support-versus-agency tension the reviewed studies already report. The paper does not resolve that tension; it locates it as where design work has to go next.

## Connection to the broader knowledge base

This review sits where two literatures usually tracked separately meet. Its role taxonomy is a granular version of the [[pedagogical-agent]] tradition, which described agents by metaphor — tutor, peer, coach — rather than task function. Its technique discussion belongs with [[agentic-ai]], because the autonomy and adaptivity it treats as constitutive of an agent are the properties that make agentic systems hard to evaluate. The embodied findings connect to [[multimodal]] work on presence, where realism is costed in frame rate rather than in learning.

## What this means for practice

- **Learning designers.** Decide what the agent is for at each phase of the task before choosing a model. An agent specified as "supportive" cannot be evaluated; one specified as "gives orientation cues for ten minutes, then withholds them" can.
- **Instructors and facilitators.** Build the unaided segment into the design. If learners cannot finish the task once the agent is switched off, the session measured compliance rather than learning.
- **Developers and technical leads.** Budget latency as a pedagogical constraint. A delay tolerable in a chat window breaks turn-taking in a shared immersive space, and recognition errors in accented or noisy settings read as misunderstanding.
- **Researchers.** Report interaction-process data — dialogue timing, navigation support, physical comfort, what learners did when support was withdrawn — alongside performance.

## Limitations

- The 22 studies span different disciplines, modalities and agent designs, and the authors state that this makes comparison difficult; the review does not rank approaches.
- The pre-2023 exclusion removes the tutoring and dialogue-system work the newer designs were built on, so the shift toward multimodal hybrids is asserted rather than demonstrated: the reviewed studies begin after the shift had started and can only show where the field landed.
- The selection flow is too thin to reconstruct the sample, and no per-category counts are given for the four roles.
- The paper reports selected findings from a larger review, so outcome evidence and any quality appraisal sit outside what is presented here.
- The coding rubric is described but not reproduced, and the illustrative studies are named without sample sizes, durations or settings, so a reader cannot judge how much of the sample is school-based, higher education or training.
- It also offers no account of cost, the constraint most likely to decide whether these designs reach ordinary classrooms.

## Citation

Ding, J., & Song, Y. (2026). [*AI Agents in Immersive Learning Environments: Types, Techniques, and Implementation Challenges*](https://icce2026.csse.canterbury.ac.nz/wp-content/uploads/proceedings/paper_318.pdf). In Y. Song et al. (Eds.), *Proceedings of the 34th International Conference on Computers in Education (ICCE 2026)*. Asia-Pacific Society for Computers in Education.
