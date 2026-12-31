---
title: "Designing Child–AI Relationships: Parents’ Perspectives on AI Companions"
created: "2026-12-31T04:07:51-05:00"
updated: "2026-12-31T04:07:51-05:00"
published: "2026-12-30"
type: article
authors: ["Liu, L.", "Yu, Y.", "Jin, H.", "Yao, Y."]
venue: "Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems (CHI '27)"
doi: "10.1145/3856830.3875985"
source_url: "https://arxiv.org/abs/2612.49151"
evidence_context: mixed
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research, qualitative-research]
discipline: [learning sciences]
level: [primary education, middle school, secondary]
audience: [parents and families, instructors, administrators, researchers, educational technology developers]
pedagogy: [developmental-psychology, social-emotional-learning, well-being]
technology: [conversational-ai, generative-ai, pedagogical-agent]
assessment: [self-report-measures]
ethics: [privacy, trust, guardrails]
sources: ["raw/papers/liu-child-ai-relationships-parents-companions-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-31"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Liu et al. (2026) surveyed 488 U.S. parents with a vignette-based experiment crossing an [[conversational-ai|AI companion]]'s appearance, memory retention, and the child's age. Parents of children under 10 saw both more benefit and more concern than parents of teenagers, and human-like companions raised the most worry about influence and blurred relationship boundaries, while puppy-like versions seemed safer but wrong for learning or health support. Memory retention made no measurable difference to overall ratings, though open-ended answers exposed a trade-off between [[privacy|privacy]] and continuity. Parents expected clear relational roles, safeguards over what a companion generates and remembers, and oversight that does not become surveillance. The study frames these as relational risks: familiar technology harms embedded in an ongoing child–AI relationship.

## Key Findings

1. **Younger children drew both more benefit and more concern.** Parents of children under 10 rated companions as more beneficial and more concerning than parents of teens, and were more willing to buy one.
2. **Human-like companions raised the most concern.** Human-like designs were seen as less beneficial than robot-like ones and raised the most worry about influence, content risk, and blurred human–machine boundaries.
3. **Puppy-like companions felt safe but limited.** Parents worried less about them yet accepted them less for learning or health support, reading them as pets rather than knowledgeable helpers.
4. **Memory retention changed no overall ratings.** The three memory conditions did not differ on perceived benefit, concern, or purchase intention, but open answers surfaced a trade-off between privacy and interaction continuity.
5. **Parents wanted relational boundaries, not just features.** They expected companions to complement rather than replace human relationships, to make their AI identity clear, and to occupy a defined role with appropriate authority.
6. **Oversight was wanted, surveillance was not.** Parents favored blocking topics and approval prompts over reading every conversation, and disagreed about how much access they should have to older children's chats.

## How the survey was designed

The study used a 4 × 3 × 3 between-subjects vignette design with 488 parents in the United States recruited through Prolific, each evaluating one of 36 hypothetical companions. Appearance varied across puppy-like, fairy-like, robot-like, and human-like forms; memory varied across no memory, scheduled deletion, and permanent memory; and the target child's age was under 10, 10–14, or 15–18. After reading a scenario, parents rated perceived benefits and concerns on five-point scales, chose which support functions and relationship roles were acceptable (authority figure, peer partner, or younger companion), and selected the mediation features they would want. Open-ended questions asked them to explain their reasoning, and a pilot with 39 participants preceded the final survey. Participants were paid three dollars for a survey that took about 15 minutes.

## What the vignette results showed

Parents of children under 10 stood apart: they perceived greater benefits than parents of older children and greater concerns, preferred joint parent–child activities and restrictions over no monitoring, were more accepting of close bonding, and reported higher purchase intention. Appearance mattered more than memory. Human-like companions raised more concern than robot-like or puppy-like ones and were rated less beneficial than robot-like ones, while puppy-like companions raised fewer concerns than fairy-like or robot-like ones but were far less accepted for learning and health support. Memory conditions produced no statistically significant pairwise differences in perceived benefit, concern, acceptance of functions, or purchase intention, which the authors read cautiously because the study may lack power for small effects. The open-ended answers showed why memory still mattered to parents: privacy and data collection were the most frequent memory-related concerns, and both permanent and scheduled memory raised more data and privacy concern than no memory.

## What parents said about roles, memory, and oversight

Parents described the companion as a relationship rather than a tool. They wanted it to complement human relationships, keep a clear AI identity, and occupy a defined role whose authority matched the child's age: younger roles were valued for giving children responsibility, peer roles for autonomy, and authority roles for structured guidance that backs up parental teaching. On memory they described a trade-off between protecting children's [[privacy|privacy]] and keeping interactions coherent, because a companion that forgets can confuse a child. They expected [[guardrails|safeguards]] over both what the companion generates and what it retains, transparency about models and data, and privacy controls they could configure. For oversight, the most frequently chosen features were blocking certain topics, requiring parental approval, and setting time limits; monitoring features such as activity logs drew support but also objections that they invade children's privacy and [[trust|trust]], especially for older children.

## What this means for practice

- **Parents and families.** Treat an AI companion as a relationship, not just an app: check what role it plays, what it remembers, and whether it is being used for learning or for companionship.
- **Instructors.** When a child mentions an AI companion at home, ask what it is for; these parents accepted less learning support from toy-like companions and worried most about human-like influence.
- **Administrators.** Include AI companions in school guidance, since parents expected configurable data controls and transparency about what is retained.
- **Educational technology developers.** Make the companion's role and boundaries explicit, let parents control memory and oversight without reading every conversation, and align appearance with the functions the companion is meant to serve.

## Limitations

- The 488 U.S. parents evaluated hypothetical vignettes; the study did not observe actual use or test whether the preferred features work.
- Analyses did not account for parental characteristics, so differences by child age are associations and may reflect broader family contexts.
- Comprehension of the memory conditions was not checked, and the sample may lack power to detect small effects, so equivalence across memory conditions cannot be established.
- Memory and companion capabilities were described in broad terms, and the authors note vignettes cannot represent the diversity of current [[llm|LLM]] capabilities.

## Citation
Liu, L., Yu, Y., Jin, H., & Yao, Y. (2026). [*Designing Child–AI Relationships: Parents’ Perspectives on AI Companions*](https://doi.org/10.1145/3856830.3875985). In Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems (CHI '27).
