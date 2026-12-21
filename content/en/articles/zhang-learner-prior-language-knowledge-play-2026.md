---
title: "How Does Learner Prior Language Knowledge Play in GenAI-Assisted Project-Based Learning for Creative Thinking?"
created: "2026-12-21T10:07:04-05:00"
updated: "2026-12-21T10:07:04-05:00"
published: "2026-05-16"
type: article
authors: ["Zhihui Zhang", "Cheng-Huan Chen", "Zihao Guo", "Thomas K. F. Chiu"]
venue: "Technology, Knowledge and Learning"
doi: "10.1007/s10758-026-09984-5"
source_url: "https://doi.org/10.1007/s10758-026-09984-5"
evidence_context: educational
page_kind: [evaluation]
research_method: [quasi-experiment, interviews]
methods: [quantitative-research, mixed-methods-research]
discipline: [language learning]
level: [middle school]
audience: [instructors, researchers]
foundations: [teacher-role]
pedagogy: [scaffolding, cognitive-load-theory, project-based-learning, prior-knowledge, creativity]
technology: [generative-ai]
ethics: [differential-effects-across-learner-groups]
sources: ["raw/papers/zhang-learner-prior-language-knowledge-play-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [cognitive-load-theory, creativity, differential-effects-across-learner-groups, generative-ai, language-learning, metacognition, mixed-methods-research, prior-knowledge, project-based-learning, prompt-engineering, quantitative-research, scaffolding, teacher-role, worked-examples]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zhang et al. (2026) ask whether [[generative-ai|generative AI]] scaffolding in [[project-based-learning|project-based learning]] should be matched to a learner's prior language knowledge rather than offered uniformly. Their 10-week study paired a [[quantitative-research|quasi-experiment]] with interviews and artifact analysis in a convergent [[mixed-methods-research|mixed-methods]] design: 118 Chinese EFL students aged 13 to 15 wrote English picture books with a custom chatbot that either supplied worked examples and structured guidance or responded with open-ended reflective questions. The central finding is a crossover. [[scaffolding|Supportive scaffolding]] compensated for linguistic gaps, so students with lower [[prior-knowledge|prior language knowledge]] showed more [[creativity|creative thinking]] and reported lower [[cognitive-load-theory|cognitive load]], while reflective prompts better activated the [[metacognition|metacognitive]] resources of higher-proficiency students, most visibly on originality. Interviews and artifacts echoed this pattern, read by the authors as a [[differential-effects-across-learner-groups|differential effect]] consistent with aptitude-treatment interaction. The qualification matters: both conditions improved, the scaffolds did not differ on average, and teachers must act as [[teacher-role|scaffolding diagnosticians]] who shift the mix as proficiency develops.

## Key Findings
1. Supportive scaffolding raised creative thinking and lowered perceived mental effort for learners with weaker prior English knowledge.
2. Reflective scaffolding suited learners with stronger prior English knowledge, who reported less mental effort and produced more original work.
3. Prior language proficiency predicted creative outcomes more strongly than scaffolding type did on its own.
4. The moderation appeared mainly in originality, while fluency and flexibility tracked proficiency alone.
5. Neither scaffold outperformed the other on average, so the benefit lay in the match between learner and treatment.
6. Interview accounts and picture book artifacts corroborated the crossing pattern found in the regressions.
7. Higher-proficiency learners experienced worked examples as interference, whereas lower-proficiency learners experienced open-ended prompts as overwhelming.

## What the intervention compared
Participants were 121 [[language-learning|EFL]] students at a private bilingual junior [[secondary-education|secondary]] school in Hangzhou, with 118 retained after three missed an assessment. They were randomly assigned to a supportive or reflective condition. Prior language knowledge came from a Cambridge A2 Key reading and writing test with a maximum of 30. Both chatbots ran on DeepSeek-V3.1 with different [[prompt-engineering|prompt designs]]: InspireBot gave sample openings, sentence patterns, and vocabulary explanations, while Meta-Creation Mentor answered with counter-questions and never supplied the actual word or correction. Over the 10-week project, groups met in standardized 40-min workshops. Creative thinking was assessed with an Alternate Uses Test scored for fluency, flexibility, and originality to 36 points, alongside a nine-point mental effort item, picture book coding, and 24 interviews.

## Where the moderation appears
No overall difference emerged between conditions on post-test creative thinking, and the main effect of scaffolding type was not significant (p = .581). Adding the scaffolding-by-proficiency interaction raised explained variance (ΔR2 = .022, F(4, 113) = 24.843, p < .001) with a significant coefficient (B = 0.87, t = 2.28, p = .025). Proficiency predicted creativity in the supportive group (slope = 2.40, p < .001) and more strongly in the reflective group (slope = 4.01, p < .001). The moderation was sharpest for originality, where the interaction accounted for an additional 6.2% of variance (B = 1.13, t = 3.20, p = .002), with a slope of 1.34 for supportive scaffolding and 3.09 for reflective scaffolding. Fluency and flexibility tracked proficiency alone (B = 0.94 and B = 1.02, both p < .001). For mental effort, proficiency lowered perceived load, and the interaction (B = − 0.32, t = − 2.12, p = .036) showed a steeper decline in the reflective group (slope = − 1.45, p < .001) than the supportive group (slope = − 0.49, p = .002).

## Mechanism, tensions, and contribution
Under [[cognitive-load-theory|cognitive load theory]], second-language writers spend working memory on vocabulary retrieval and grammar, leaving less for ideation; [[worked-examples|supportive examples]] act as an external mediator that frees capacity, matching Salomon's compensatory model. Learners with stronger [[prior-knowledge|prior language knowledge]] already hold those resources, so complete examples become redundant and risk an expertise reversal effect, while open questions activate [[metacognition|metacognitive]] strengths, the preferential model. Interviews fit: lower-proficiency students called ready-made patterns a lifeline, while lower-proficiency students given reflective prompts felt overwhelmed, though one succeeded with sustained teacher guidance.

The authors also note contrary results: ChatGPT as a direct writing aid lowered originality in Niloy et al. (2024), and a GenAI chatbot produced no science learning gain in Huang and Chen (2025). Zhang et al. argue that embedding AI as [[scaffolding]] inside structured inquiry changes the outcome. Their contribution is the differentiated account in which the same scaffold is compensatory for one learner and redundant for another; practically, it implies a scaffolding transition from direct support toward reflective prompts as proficiency grows.

## What this means for practice
- **Instructors.** Diagnose proficiency before choosing a prompt style: worked examples for weaker English writers, open questions for stronger ones, and watch for crutches forming.
- **Instructional designers.** Build both modes into one tool so scaffold type can be switched, and prompt for fluency and flexibility, not originality alone.
- **Educational technology developers.** Log scaffold use and surface proficiency signals so the chatbot can suggest a mode change while the teacher decides.
- **Curriculum designers.** Protect time for sustained projects long enough for scaffolds to fade, and plan transitions from direct support to reflective prompting.
- **Researchers.** Test the crossover with a no-AI control, multidimensional load measures, and settings beyond a well-resourced bilingual school.

## Limitations
- The sample came from one private bilingual school in Hangzhou with strong digital resources, limiting generalization.
- Different instructors taught the two conditions, introducing a possible teacher effect.
- A single-item mental effort scale cannot separate intrinsic, extraneous, and germane load.
- No non-AI control group was included, so absolute advantage over conventional teaching remains untested.
- Measurement focused on terminal products, and only originality showed moderation, narrowing the claim about creative thinking.
- The interaction added little variance beyond the main effects despite adequate power (Cohen's f2 = 0.068).

## Citation

Zhang, Z., Chen, C., Guo, Z., & Chiu, T. K. F. (2026). [How Does Learner Prior Language Knowledge Play in GenAI-Assisted Project-Based Learning for Creative Thinking?](https://doi.org/10.1007/s10758-026-09984-5). Technology, Knowledge and Learning.
