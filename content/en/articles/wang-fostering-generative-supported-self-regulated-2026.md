---
title: "Fostering generative AI-supported self-regulated learning (GenAI-SRL) in informal digital language learning through literacy and interactions: A two-stage PLS-SEM-ANN approach"
created: "2026-12-21T05:27:19-05:00"
updated: "2026-12-21T05:27:19-05:00"
published: "2026-07-13"
type: article
authors: ["Xiaoqi Wang", "Lawrence Jun Zhang"]
venue: "ReCALL"
doi: "10.1017/s0958344026100524"
source_url: "https://doi.org/10.1017/s0958344026100524"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed]
audience: [instructors, researchers, educational technology developers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning, self-directed-learning, student-ai-interaction]
technology: [generative-ai]
sources: ["raw/papers/wang-fostering-generative-supported-self-regulated-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, evaluative-judgment, generative-ai, human-ai-collaboration, metacognition, quantitative-research, scaffolding, self-directed-learning, self-regulated-learning, sociocultural-learning, student-ai-interaction]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Wang and Zhang (2026) examined how [[ai-literacy|GenAI literacy]] and three forms of interaction relate to [[self-regulated-learning|self-regulated learning]] when Chinese [[higher-ed|university students]] use [[generative-ai|generative AI]] for [[self-directed-learning|self-directed]] [[language-learning|language practice]] outside formal courses. In a [[quantitative-research|quantitative survey]] of 343 foreign language learners, they combined partial least squares structural equation modeling with artificial neural networks (ANN) to test linear and nonlinear paths. Student-student, student-teacher, and [[student-ai-interaction|student-GenAI]] interactions all predicted GenAI-supported self-regulated learning (GenAI-SRL). Awareness and evaluation, two literacy dimensions, predicted it directly, while usage and ethics did not. Peer and teacher interaction also operated partly through awareness and evaluation, whereas student-GenAI interaction worked only through direct paths. The three interactions predicted most literacy dimensions, though student-teacher interaction did not predict ethics. The ANN ranked student-student interaction as the strongest predictor, with student-GenAI interaction close behind, suggesting that linear estimates understate how strongly tool use contributes to regulation. Because all measures were self-reported in one cross-sectional survey, the paths remain associations rather than evidence of causal change.

## Key Findings

1. All three interaction types, student-student, student-teacher, and student-GenAI, positively predicted GenAI-supported self-regulated learning in informal language learning.
2. Student-student interaction was the strongest predictor of GenAI-supported self-regulated learning across the linear and neural network models.
3. Awareness and evaluation were the literacy dimensions that predicted self-regulated use of GenAI, while usage and ethics showed no significant direct effect.
4. Student-student and student-teacher interactions predicted GenAI literacy, although student-teacher interaction did not predict its ethics dimension.
5. Awareness and evaluation partly mediated the effects of peer and teacher interaction on GenAI-supported self-regulated learning, whereas student-GenAI interaction produced no significant indirect path.
6. The neural network placed student-GenAI interaction close behind peer interaction and lifted awareness above teacher interaction in relative importance, revealing nonlinear patterns that linear modeling missed.

## Interactions as regulatory resources

Across the sample, the structural model explained a substantial share of the variance in GenAI-SRL (R2 = .590). All three interaction types had positive direct paths. Peer interaction carried the largest effect (.063), followed by student-GenAI (.035) and student-teacher (.033). The authors read this ordering through [[sociocultural-learning|sociocultural accounts]] of co-regulation: peers provide a relatively equal space for negotiating goals, strategies, and feedback, while GenAI acts as an external regulatory resource that supplies on-demand suggestions. Teacher interaction remained meaningful because teachers helped learners interpret GenAI output and align it with their goals. The pattern fits the study's transactional distance framing, where dialogue reduces distance under minimal structure.

## What GenAI literacy contributes

Only two of the four literacy dimensions predicted GenAI-SRL: awareness (.023) and evaluation (.018). The authors interpret awareness as knowing what GenAI can and cannot do, and evaluation as judging whether its output fits the learning goal. Usage and ethics were nonsignificant. In an informal setting, learners who initiate GenAI use may already be fluent in basic operation, and ethical concerns may feel remote from immediate personal goals. Mediation results sharpen this reading. Student-student interaction reached GenAI-SRL through awareness (β = .049) and evaluation (β = .041); student-teacher interaction did the same through awareness (β = .032) and evaluation (β = .044). No indirect path through usage or ethics was significant, and student-GenAI interaction had no significant indirect path at all. The authors conclude that frequent tool use does not by itself build regulatory capacity; learners need [[metacognition|metacognitive]] and [[evaluative-judgment|evaluative]] work to turn interaction into strategy.

## Nonlinear signals from the neural network

The ANN ranked student-student interaction first at 100% normalized importance. Student-GenAI interaction followed at 95.43%, then awareness at 64.38%, student-teacher interaction at 61.19%, and evaluation at 55.71%. Usage (43.84%) and ethics (36.07%) trailed. The two methods agreed on five of seven predictors, yet the ranks of awareness and teacher interaction swapped. Standardized coefficients in the linear model put peer interaction (.252) well above student-GenAI interaction (.169), while the neural network narrowed that gap. The authors take this as evidence that [[human-ai-collaboration|human-AI collaboration]] contributes through nonlinear patterns that regression treats as a single slope. For practice, peer networks deserve as much design attention as the tools.

## What this means for practice

- **Instructors.** Treat students' existing informal GenAI use as a starting point for teaching regulation: model how to gauge what a tool can do and how to test whether an output suits the task, since awareness and evaluation were the dimensions linked to GenAI-SRL.
- **Instructors.** Build structured peer routines into out-of-class work, such as comparing two GenAI-generated revisions and justifying a choice, because peer interaction was the strongest predictor across methods.
- **Educational technology developers.** Design tools that provide [[scaffolding|scaffolding]] for planning, monitoring, and evaluating rather than leaving learners to invent these moves; the authors suggest prompt templates tied to learning activities, participant roles, proficiency level, and target speech acts.
- **Curriculum designers.** Prepare teachers to illustrate GenAI limits with concrete examples, such as grammatically correct emails with inappropriate politeness, and then coach students to judge which suggestions to accept or modify.
- **Researchers.** Combine linear and nonlinear models when studying interactions and GenAI-SRL; the ANN re-ranked predictors and raised student-GenAI interaction toward peer interaction, so a single regression slope gives an incomplete picture.

## Limitations

- The design is cross-sectional, so it captures learners' perceptions at one moment and cannot show how GenAI-SRL develops or how interaction effects unfold over time.
- The sample came from Chinese universities through snowball sampling, and 343 of 393 initial responses were retained, which limits cultural and demographic generalizability.
- All variables were measured with self-report scales in one survey, so the associations may share method variance, and the study collected no behavioral logs of GenAI use.
- The study did not collect the frequency of participants' interactions with peers, teachers, or GenAI tools, leaving open when and for whom these interactions matter.
- PLS-SEM and ANN can detect linear and nonlinear patterns separately, but they cannot show how those patterns intersect; a configurational method such as fsQCA would be needed.

## Citation

Wang, X., & Zhang, L. J. (2026). [Fostering generative AI-supported self-regulated learning (GenAI-SRL) in informal digital language learning through literacy and interactions: A two-stage PLS-SEM-ANN approach](https://doi.org/10.1017/s0958344026100524). ReCALL, 38(3), 382-398.
