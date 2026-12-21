---
title: "Exploring the impact of generative AI chatbot support on students’ collaborative problem-solving in a university entrepreneurship course: insights from an epistemic network analysis"
created: "2026-12-20T19:48:00-05:00"
updated: "2026-12-20T19:48:00-05:00"
published: "2026-09-23"
type: article
authors: ["Liucheng PAN", "Yanjie SONG", "Shen BA"]
venue: "Education and Information Technologies"
doi: "10.1007/s10639-026-14105-x"
source_url: "https://doi.org/10.1007/s10639-026-14105-x"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment]
methods: [quantitative-research]
discipline: [learning sciences, business education]
level: [higher ed]
audience: [instructors, researchers]
foundations: [human-ai-collaboration]
pedagogy: [collaborative-learning, scaffolding]
technology: [generative-ai, prompt-engineering]
assessment: [group-work]
sources: ["raw/papers/pan-exploring-impact-generative-chatbot-support-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [business-education, collaborative-learning, design-thinking, feedback, generative-ai, group-work, higher-ed, human-ai-collaboration, learning-analytics, network-analysis, prompt-engineering, scaffolding]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Pan et al. (2026) examined whether a tightly managed [[generative-ai]] chatbot could strengthen [[collaborative-learning]] in a [[higher-ed|university]] entrepreneurship course. Two intact freshman classes, taught by the same instructor, solved the same five-stage campus problem; one worked without chatbot support, the other requested feedback at set points using fixed [[prompt-engineering]] prompts. Coding of the audio-recorded [[group-work]] plus epistemic network analysis showed a shift toward sharing ideas and regulating the problem-solving, while self-report ratings favored the chatbot class. The design is a constrained kind of [[human-ai-collaboration]]: the tool reviewed milestone artifacts under predefined responses and teacher oversight, and [[scaffolding]] arrived as structured feedback rather than open-ended assistance. The result is a promising process signal with clear qualifications. Groups, not individual students, were the unit of analysis, no learning outcome was measured, and the comparison cannot separate extra structured feedback from the contribution of the AI itself.

## Key Findings

1. Managed chatbot feedback shifted group talk toward sharing resources and ideas, the largest difference between the two conditions.
2. Groups with chatbot support devoted more of their discourse to regulating the problem-solving, naming what the team had missed.
3. Groups without the chatbot leaned more on negotiating ideas among themselves while steering the work and keeping the mood positive.
4. Positive communication carried comparable weight in both conditions, marking it as a shared foundation of the collaboration.
5. Network structure separated the classes, with the chatbot class linking sharing to regulation and to negotiation more often.
6. Students who used the chatbot rated their collaboration as more effective across every dimension of the perception measure.

## How the chatbot was staged

The course, Innovative Thinking and Entrepreneurship, ran five weeks for two intact freshman classes at a management school in southern China: 36 students in the control class and 32 in the experimental class, forming seven and nine groups. Groups of three to six worked through a modified [[design-thinking]] cycle combined with the PISA 2015 collaborative problem-solving framework, from empathize and define through ideate, prototype, evaluate and refine to share and reflect. The experimental class used the Chatbox client with GPT-4 (gpt-4-0613, temperature = 0.7), configured by a system instruction that fixed its role and limited it to commenting on milestone group outcomes against stated criteria. A 30-minute orientation introduced the tool and the rules. Students used prewritten prompts for each stage, editable only inside bracketed slots, and the sequence was discuss, submit the artifact, then resume discussion in light of the reply. The instructor circulated in both classes.

## What changed in group talk

Coded discourse from 3,701 experimental utterances and 3,249 control utterances was sorted into four dimensions and 33 subcategories. Two coders independently coded 5% of the sample with a Cohen's kappa of 0.785. Sharing resources and ideas accounted for 15.46% of experimental talk against 9.66% of control talk (572 against 314 utterances, chi-square 51.64, p < .001), regulation rose from 18.56% to 21.37% (chi-square 8.36, p = .004), and negotiation fell from 51.31% to 43.64% (chi-square 40.55, p < .001). Positive communication did not differ, at 20.47% and 19.54%. In the [[learning-analytics]] model, the experimental class centroid sat at 0.12 and the control centroid at -0.15 on the X-axis, U = 11.00, p = .03, r = .65. In the subtraction network, the chatbot class linked sharing with negotiation, regulation with sharing, and sharing with positive communication, while the control class linked negotiation with regulation and with positive communication. That pattern suggests substitution: when a reviewer names the gaps, students coordinate around the reply instead of around each other's claims. An excerpt from group 2, designing a campus parcel locker, shows members treating the reply as hints and asking who would pay.

The shifts are modest: negotiation remained dominant in both classes, and [[network-analysis]] at this grain cannot show whether the new pattern produced better solutions.

## Perception and the crowded explanation

The perception questionnaire, 17 items on a 5-point scale, gave an overall mean of 77.34 (SD = 7.790) for the experimental class and 69.25 (SD = 9.572) for the control class, U = 312.00, p = .001, with reliability of 0.945 and 0.92. All five dimensions differed, the widest gap on learning and knowledge building, 18.16 against 15.78 (p < 0.001). The authors read this as corroborating the discourse findings. Yet the chatbot class also received an orientation, a prompt routine and artifact review that its peers lacked. Timely [[feedback]] of any kind could produce similar reflection and warmer feelings about the group. The authors acknowledge this and propose a matched non-AI scaffolding condition.

## What this means for practice

- **Instructors.** Treat the chatbot as a stage-specific reviewer of group artifacts; prewrite the prompts and keep an instructor circulating to catch errors in the reply.
- **Instructional designers.** Place the submission checkpoint between two rounds of group discussion, so the feedback has a decision to change.
- **Educational technology developers.** Support constrained chat modes with fixed stage prompts, bracketed fields and a short system instruction that limits scope to the assessment criteria.
- **Administrators.** Budget time for an orientation, a per-stage prompt bank, and instructor oversight before writing a tool like this into a course.
- **Researchers.** Pair the network and perception measures with a matched non-AI feedback condition and an outcome task before treating the pattern as evidence of learning.

## Limitations

- The study measured process only: no outcome or learning gain was collected, so better talk cannot be tied to better results.
- The control class received ordinary instructor support, with no matched non-AI scaffolding condition, so the source of the difference stays unresolved.
- Two intact classes, with seven and nine groups, were compared without random assignment, leaving baseline differences and statistical power as concerns.
- Data came from one five-week course with one instructor at one [[business-education|business school]], and the authors acknowledge possible novelty effects.
- No follow-up was conducted, so whether the pattern persists or fades is unknown.

## Citation

Pan, L., Song, Y., & Ba, S. (2026). [Exploring the impact of generative AI chatbot support on students’ collaborative problem-solving in a university entrepreneurship course: insights from an epistemic network analysis](https://doi.org/10.1007/s10639-026-14105-x). Education and Information Technologies, 31(17), 9581-9606.
