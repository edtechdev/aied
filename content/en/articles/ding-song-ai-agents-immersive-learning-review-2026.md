---
title: "AI Agents in Immersive Learning Environments: Types, Techniques, and Implementation Challenges"
source_url: "https://icce2026.csse.canterbury.ac.nz/wp-content/uploads/proceedings/paper_318.pdf"
created: "2026-12-11T16:20:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---
> **Synthesis:** Ding and Song (2026) reviewed empirical studies of [[agentic-ai|AI agents]] in immersive learning environments — [[virtual-and-augmented-reality|virtual, augmented and mixed reality]], and metaverse settings — to ask what these agents do, how they are built, and what goes wrong when they are deployed. They group agents into four roles: [[scaffolding|scaffolding]] and instructional mediation, orchestration and adaptation, [[assessment|assessment]] and diagnosis, and companion. Techniques have moved toward hybrid [[multimodal|multimodal]] designs wired into the platform. The challenges are as much [[pedagogy|pedagogical]] as technical: agents that answer readily can reduce exploratory talk and independent checking, support that helps novices may intrude on experienced learners, and presence does not guarantee coherence. Latency, physical load and fragile real-time integration limit what can be deployed. With studies spanning different subjects and modalities, the review maps a design space rather than measuring effects. The authors recommend reporting interaction data — timing, navigation, comfort — alongside outcomes, and testing whether learners can continue once support is withdrawn.

## Key Findings

1. **Agents take four roles in immersive settings.** They scaffold instruction, orchestrate pace, assess and diagnose, or act as companions; many studies give one agent several roles.
2. **Technical designs have converged on hybrids.** A [[llm|language model]], retrieval over course material, speech and adaptive control are combined, often with rule-based layers for interpretability.
3. **Rule-based components remain.** Symbolic logic is still used alongside generative pipelines to check errors, enforce domain constraints and keep outputs inside goals set by the course.
4. **The sharpest risks are pedagogical.** Responsive agents can improve immediate task performance while reducing exploratory talk, peer negotiation and independent checking of understanding among students.
5. **[[personalized-learning|Personalization]] is not uniformly good.** Support that helps a novice can intrude on a more knowledgeable learner and make the agent a distraction from the task.
6. **Latency and load are real constraints.** Slow replies break the rhythm of immersive dialogue, and headset weight and cybersickness shorten how long learners stay engaged.

## What the review covered

The authors define an AI agent as a system that can act with some autonomy, adapt to the learner, and interact in an educational role. Immersive settings add a shared physical space: agents often appear as [[ai-avatars-and-synthetic-instructors|avatars]] beside the learner rather than as text in a chat window.

The review followed the standard [[meta-analysis-systematic-review|systematic-review procedure]]. It included peer-reviewed empirical studies of at least one AI agent or agentic system in an immersive learning environment, published from 2023 onward; uncustomized [[generative-ai|ChatGPT]] used without agentic features was excluded. The search returned thousands of records, most removed as duplicates or by screening, and 22 studies remained. Two authors [[qualitative-research|coded]] agent types, techniques and challenges independently against a shared [[rubrics|rubric]], with high agreement.

The authors note that the included studies span different disciplines, modalities and designs, which makes comparison hard; the paper reports selected findings from a larger review and pools no effects.

## What agents do and how they are built

Four roles run through the studies. Scaffolding and instructional mediation covers task guidance, orientation cues and [[feedback|feedback]]. Orchestration and adaptation covers adjusting paths, difficulty, pace or content as the learner goes. Assessment and diagnosis covers [[automated-assessment|automated scoring]] and rubric-based evaluation, for example in a simulated interview. Companion and persona covers encouragement, [[motivation|motivation]] and [[community-of-inquiry|social presence]]. Several studies gave one agent more than one role, and the authors note that a pure companion design is rare.

The techniques come in four families. Generative language pipelines supply dialogue, often grounded with retrieval over course material and paired with speech. [[student-modeling|Learner modeling]] and adaptive control shift the amount of guidance, pacing or intervention. Rule-based reasoning persists for interpretability and for keeping outputs inside the [[curriculum-design|curriculum]]. [[embodied-learning|Embodied]] multimodal integration links speech, avatar presence, turn-taking and gaze to the immersive scene. The authors' reading is that designs have moved from single algorithms toward combinations built into the platform.

The design argument is about fit, not labels. An agent's value depends less on whether it is called a tutor or a peer than on whether its role suits the moment: should it scaffold here, adapt there, evaluate next, or hold presence? That implies an awkward test — whether learners can carry on productively once the agent is switched off.

## Where implementation breaks down

Three pedagogical tensions recur. The first is support against [[agency]]. Highly responsive agents improve immediate task performance but are linked to less exploratory talk, less peer negotiation and less independent monitoring of understanding — and immersive tasks can feel finished as soon as the agent gives a fluent answer. The second is personalization against appropriateness: scaffolding that helps a novice can intrude on a more knowledgeable learner, the expertise-reversal problem. The third is presence against instructional coherence: learners still report disorientation when spatial guidance is weak, and dialogue with poor timing or turn-taking undermines authenticity even when the content is right.

Infrastructure adds constraints. Language-model agents often reply too slowly for smooth spoken dialogue, disrupting the rhythm of the task. [[speech-and-voice-technologies|Speech recognition]] adds a layer of failure in accented, multilingual or noisy settings. Headsets bring physical and attentional load: weight, discomfort and cybersickness shorten how long learners will stay. And connecting a VR front end to several AI services in real time demands development capacity and stable connectivity that prototypes often lack.

The authors conclude that agents are configurable contributors to a learning process rather than fixed [[edtech-platform|platform]] features. They suggest aligning roles with task phase, testing what learners do when support is reduced, reporting interaction process alongside outcomes, and watching newer capabilities such as memory and autonomy, which deepen immersion while sharpening the support-versus-agency tension.

## What this means for practice

- **Instructional designers.** Decide what the agent is for at each phase of the task before choosing a model. "Supportive" cannot be evaluated; "gives orientation cues for ten minutes, then withholds them" can.
- **Instructors.** Build an unaided segment into the design. If learners cannot finish once the agent is switched off, the session measured compliance rather than learning.
- **Developers and technical leads.** Treat latency as a pedagogical constraint. A delay tolerable in a chat window breaks turn-taking in a shared immersive space, and recognition errors read as misunderstanding.
- **Researchers.** Report interaction-process data — dialogue timing, navigation support, physical comfort, what learners did after support was withdrawn — alongside performance.
- **Program leaders.** Price the system, not the prototype: bandwidth, devices, maintenance and integration capacity decide whether an immersive agent survives contact with a real course.

## Limitations

- The 22 studies span different disciplines, modalities and designs, and the authors say this makes direct comparison difficult; the review does not rank approaches.
- Excluding pre-2023 work removes the tutoring and dialogue-system studies the newer designs build on, so the shift toward hybrids is asserted rather than shown.
- Selection detail is thin: the paper does not report how many full texts were rejected or how the studies split by discipline, setting or modality.
- The paper reports selected findings from a larger review, so outcome evidence and any quality appraisal sit outside what is presented.
- The included studies are mostly short-term and prototype-oriented, and reporting of interaction-process data is uneven.
- No account of cost, the constraint most likely to decide whether these designs reach ordinary classrooms.

## Citation

Ding, J., & Song, Y. (2026). [*AI Agents in Immersive Learning Environments: Types, Techniques, and Implementation Challenges*](https://icce2026.csse.canterbury.ac.nz/wp-content/uploads/proceedings/paper_318.pdf). In Y. Song et al. (Eds.), *Proceedings of the 34th International Conference on Computers in Education (ICCE 2026)*. Asia-Pacific Society for Computers in Education.
