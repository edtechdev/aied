---
title: "Socratic Conversational AI for Critical Thinking: When Challenge Feels Productive or Adversarial"
created: "2027-01-01T04:05:16-05:00"
updated: "2027-01-01T04:05:16-05:00"
published: "2026-12-31"
type: article
authors: ["Han, B.", "Hua, L.", "Akyol, H.", "Nagashima, T."]
venue: "Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems (CHI '27)"
doi: "10.1145/3856830.3875686"
source_url: "https://arxiv.org/abs/2612.50525"
evidence_context: educational
page_kind: [evaluation]
research_method: [experiment]
methods: [quantitative-research, mixed-methods-research, qualitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, researchers]
foundations: [critical-thinking, human-ai-collaboration]
pedagogy: [socratic-method, self-explanation]
technology: [conversational-ai, generative-ai, llm]
assessment: [rubrics, evaluative-judgment]
sources: ["raw/papers/han-socratic-conversational-ai-critical-thinking-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Han, Hua, Akyol, and Nagashima (2026) compared three ways a [[generative-ai|generative AI]] assistant can support [[critical-thinking|critical thinking]] during an ethical argumentation task. In a between-subjects experiment, 165 U.S. [[higher-ed|university]] students wrote an argument, then revised it with one of three supports: adaptive [[socratic-method|Socratic questioning]] that withheld answers (SocCA), an AI-written reference argument with optional chat (AnsCA), or the same reference argument alone (NonCA). Arguments improved in all three conditions, but the answer-providing formats finished higher, an edge concentrated among students who copied substantial amounts of the AI's wording. SocCA students reused little AI text and articulated reasoning strategies in more depth, yet they reported greater frustration. Whether the questioning felt like productive challenge or adversarial pushback depended on whether students could see its purpose and accepted the system's standing to question them. The authors argue that critical-thinking support should make challenges legible, guide evaluation, and calibrate how direct its help is.

## Key Findings

1. **Answer-giving AI produced the strongest final arguments.** After controlling for first drafts, adjusted scores were highest with the reference argument plus chat, next with the reference alone, and lowest with Socratic questioning.
2. **The advantage tracked reused AI wording.** Most students given a reference argument copied substantial stretches of it; among students who did not reuse AI wording, final argument scores did not differ across the three conditions.
3. **Socratic questioning left the words to the student.** Almost no SocCA participants copied AI text, and they articulated more reasoning strategies afterwards than students in either answer-providing condition.
4. **Every format improved the argument.** Mean scores rose from first to final draft in all three conditions, so answer-providing tools helped students complete the task as well as changing how they did it.
5. **Socratic questioning frustrated more.** Students rated SocCA as more frustrating than either answer-providing format while positive affect, mental effort, and perceived usefulness for completing the task did not differ.
6. **Challenge felt productive when its purpose was clear.** Students accepted probing questions they could see advancing their own reasoning, and read the same questions as adversarial when they doubted the system's supportive intent or standing to challenge them.
7. **Optional chat rarely became reasoning support.** About two-thirds of students who could chat with the reference argument used it minimally, and most of the rest asked for polishing or submission-ready text rather than explanations.

## How the three formats were compared

Participants were 165 university students in the United States recruited through Prolific (175 enrolled, 10 excluded). They read a vignette about a university proposing an AI system that would predict student success and trigger interventions, then wrote an initial argument of at least 100 words on whether the use was ethically acceptable. They were randomly assigned 1:1:1 to SocCA, AnsCA, or NonCA and revised their argument while or after using the support. All three formats were generated from the participant's own initial argument by the same underlying [[llm|LLM]] and reasoning framework, so the comparison isolates the format: SocCA asked one response-contingent question at a time and withheld conclusions; AnsCA presented a reference argument followed by optional chat; NonCA presented only the reference argument. Two raters blind to condition and draft order scored the arguments on a 20-point [[rubrics|critical-thinking rubric]].

## What the scores and revision traces showed

Argument quality rose within every condition, but the adjusted final scores were 14.36 for AnsCA, 12.53 for NonCA, and 11.14 for SocCA out of 20 (F(2,161) = 20.31, partial η² = .201). Substantial AI-wording reuse was far more common in AnsCA (54.5%) and NonCA (37.0%) than in SocCA (1.8%), and near-complete replacement of the student's draft with AI text was more frequent in AnsCA than NonCA (34.5% vs. 11.1%). Among low-reuse students, final scores and gains did not differ significantly. SocCA participants scored highest for [[metacognition|awareness and articulation of reasoning strategies]] (H(2) = 13.59, ε² = 0.072) and reported more frustration (F(2,106.0) = 4.57, p = .012). They also interacted much longer, with a median of 21.2 minutes against about five minutes in the other conditions, so time on task is confounded with format.

## Why Socratic challenge felt productive or adversarial

In their post-task accounts, 38 of 56 SocCA participants described the experience as productive, 12 as adversarial, and 6 as neutral. The same interaction could be both: some students reported initial irritation and later recognized that successive questions were exposing assumptions they had overlooked. Reassessment was less likely when students doubted the agent's standing to challenge them — particularly in a scenario about AI, where questions about potential benefits could read as the system defending AI. By contrast, AnsCA was experienced as an efficient revision partner, with the risk that polished text displaced the student's own authorship. The authors conclude that frustration alone does not show a challenge is educationally productive — a [[desirable-difficulties|productive difficulty]] has to be legible — and recommend making the purpose and progress of questioning visible while calibrating how direct the assistance becomes.

## What this means for practice

- **Instructors.** Tell students why a Socratic assistant withholds answers and that they keep the final judgment, because students who saw the purpose judged the challenge as support rather than opposition.
- **Instructors.** Keep the revised argument in the student's own words and ask what changed and why; a polished final text can hide limited engagement with the reasoning.
- **Instructional designers.** Show what each question targets and how far the dialogue has progressed, and let students request a direct explanation when missing knowledge blocks their reasoning.
- **Assessment designers.** Grade the grounds students give for accepting or rejecting AI contributions alongside the finished argument, since the highest-scoring condition improved most through reused AI wording.
- **Researchers.** Test unaided pre-tests, delayed assessments, and transfer rather than relying on immediate post-task reports of reasoning strategies.

## Limitations

- The 165 U.S. Prolific participants completed one short ethical-argument task about AI, so answers may differ on other topics, populations, or tasks that do not require defending a contested stance.
- The AI-focused scenario may have amplified adversarial interpretations, and the "AI assistant" label may have fed expectations of direct help.
- SocCA's identification of reasoning gaps and selection of follow-up questions were not systematically validated, and pilot testing covered 27 students.
- AI-wording reuse measures lexical overlap only: low overlap does not prove independent reasoning, and high overlap does not prove absent evaluation.
- Post-task reports of reasoning strategies capture awareness and articulation, not demonstrated skill, and interaction time differed fourfold across conditions.

## Citation
Han, B., Hua, L., Akyol, H., & Nagashima, T. (2026). [*Socratic Conversational AI for Critical Thinking: When Challenge Feels Productive or Adversarial*](https://doi.org/10.1145/3856830.3875686). In Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems (CHI '27).
