---
title: "Designed, not delegated: Human-centred prompt engineering as a promising approach to AI-supported learning design"
created: "2026-11-29T06:49:31-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Mair, R."]
published: "2026"
venue: "Proceedings of ASCILITE 2026"
source_url: "https://doi.org/10.65106/apubs.2026.3249"
doi: "10.65106/apubs.2026.3249"
sources: ['raw/papers/mair-designed-not-delegated-prompt-engineering-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [theoretical analysis]
page_kind: [framework]
level: [higher ed]
audience: [instructors, instructional designers, faculty developers, librarians, administrators]
technology: [prompt-engineering, llm, generative-ai]
pedagogy: [tpack, pedagogical-partnerships, scaffolding, socratic-method, metacognition]
foundations: [learning-design, teacher-ai-competency, teacher-role, human-ai-collaboration]
ethics: [privacy, ethics]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-29"
    agent: hermes-agent
---

> **Synthesis:** Mair argues that an individual educator can practice a genuine form of human-centered AI design without institutional infrastructure, by encoding pedagogical content knowledge into a [[prompt-engineering|prompt]] and treating that prompt as a live [[pedagogical-partnerships|partnership with students]] rather than a one-time build. The illustrative case is an AI peer tutor for evaluating peer-reviewed sources, developed through five major iterations, each layer answering a misconception the designer had watched students hit. The claim is modest and the evidence matches it: the prompt got better at peer tutoring, and no learning gain is asserted.

*This is a conceptual paper; its case is illustrative rather than an evaluation of learning, and every figure is attributed to the source that reports it.*

## Key Findings

- **A role instruction is not pedagogy.** A persona line casting the model as a Socratic tutor, plus a prohibition, is not a design; the work is encoding the representations a teacher would reach for and the misconceptions students arrive with, as planned branches.
- **Decide what the model withholds before you write it.** Provide-and-withhold boundaries follow the learning objective: recall objectives can take direct answers, application and evaluation objectives cannot.
- **Write a response for each confusion you have already seen.** That turns prompt writing into lesson planning, and it is what makes a prompt proactive rather than reactive.
- **Bring students in as designers, not respondents.** The deepest contribution came from an undergraduate who edited the working prompt files, added a [[metacognition|metacognitive]] look-back the author had rejected, and tested across platforms; her change altered the design.
- **Expect upkeep, not completion.** Model and policy changes mean a prompt that produced one pedagogical behavior can stop producing it, so iteration is maintenance, not a phase.
- **Ethical design is not ethical practice.** Privacy and inclusion can be built into a prompt, but whoever adopts that prompt owns the classroom scaffolding around it.

## What the paper argues

The opening tension is Yan et al.'s (2025) generative AI paradox: tools that raise immediate performance can reduce the cognitive work durable learning requires. Khosravi et al. (2026) answer with adaptive, pedagogically grounded AI learning companions, but those need platform engineering, governance, and development teams beyond an individual instructor. Mair takes their critique in part: two of the three limits they attribute to prompt-based approaches are not intrinsic. A prompt built on pedagogical content knowledge (Shulman, 1986) can anticipate misconceptions before a student arrives, and one revised through partnership with students accumulates knowledge of their difficulties. The third, task-level rather than trajectory-level adaptivity, the paper concedes.

Encoding that knowledge is TPACK work (Mishra & Koehler, 2006). Mair works from Mishra's position that generative AI changes what fills TPACK's categories rather than the categories themselves, against Chiu's (2026) call for new domains, and treats design as a way for TPACK to keep developing.

## The case: a peer tutor for source evaluation

The setting is a senior reading practicum in teacher education, where students design an action research project around a K-12 student and support it with a literature review. Students consistently named finding, identifying, evaluating, and synthesizing sources as hardest. The objective was narrow: students would identify and evaluate a peer-reviewed article for a specific assignment.

That narrowness is the design: the interaction opens only after a student uploads a source and the assignment directions. The tutor may explain what characterizes a peer-reviewed source and where to verify it; the student must decide whether the source qualifies and explain that reasoning. It asks Socratic questions and may help phrase reasoning academically, but cannot add arguments the student has not supplied.

Branches came from practice. Students assumed that an article in a peer-reviewed journal is itself peer-reviewed, so the tutor distinguishes article types and walks students through a publication's review process. Students offered thin credibility reasoning, such as a [[higher-ed|university]] affiliation standing in for an argument, so the tutor questions it instead of replacing it. Missing sources and unopened files got their own guidance.

Five iterations were judged against five criteria: cognitive congruence, scaffolded sequential dialogue, adaptability, metacognitive transparency, and following assignment directions. Student involvement deepened from student workers testing the prompt, to classroom use that exposed requests to find a source for them, to Yuqing Li, an undergraduate who edited the prompt files, tested across platforms, and added the metacognitive look-back the author had decided against.

## What the case does and does not show

The evaluation reports substantial improvement in peer-tutoring behavior, with stronger performance on cognitive congruence, adaptability, and avoiding giving answers, and favorable student perceptions. But the final evaluation used one proficient student and a common assignment under controlled testing, while earlier rounds had more diverse students and authentic conditions. The criteria were the author's own, and the study measured tutoring fidelity, not learning.

## What this means for practice

- **Instructors.** Write the misconceptions you have watched students hit into the prompt as planned branches, and set the provide-and-withhold boundary from the objective.
- **Instructional designers.** Budget iteration after deployment, and test against named behavioral criteria, not only satisfaction.
- **Faculty developers.** Frame prompt design as [[tpack|TPACK]] work rather than tool training; it is pedagogical judgment applied to a technology.
- **Librarians.** The source-evaluation case transfers to information literacy instruction, where the same misconceptions recur.
- **Administrators.** Provide institutionally licensed [[llm|LLM]] access and a review path for classroom prompt projects, both of which this project used.

## Limitations

- The argument is conceptual, and its case was designed, run, and evaluated by the author, who set the criteria used to judge it.
- The evaluation measured peer-tutoring fidelity and student perceptions, not learning gains or transfer.
- The final evaluation used one proficient student and a common assignment, so the comparison across iterations is not like for like, and the samples were small.
- The claim that such prompts are proactive and cumulative is argued from theory and one case, not demonstrated across disciplines or platforms.

## Citation

Mair, R. (2026). [*Designed, not delegated: Human-centred prompt engineering as a promising approach to AI-supported learning design*](https://doi.org/10.65106/apubs.2026.3249). In *Proceedings of ASCILITE 2026: The Future is Connection* (pp. 304–313).
