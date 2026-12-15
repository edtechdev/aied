---
title: "Understanding Behavioral Intention to Use AI Note-Taking Tools in Online Learning: A Self-Determination Theory Perspective"
created: "2026-11-27T13:14:50-05:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
published: "2026-11-11"
doi: "10.3390/bs16112142"
sources: ['raw/papers/xia-ai-notetaking-intention-sdt-2026.md']
confidence: low
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, structural equation modeling]
discipline: []
level: [higher ed]
audience: [instructors, researchers]
pedagogy: []
technology: []
assessment: []
methods: []
institutions: []
ethics: []
foundations: []
contributors: [editor]
ai_assist:
  - model: tencent/hy4-flash:free
    role: drafting
    date: "2026-11-27"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Xia and colleagues examined why online learners intend to use AI note-taking tools. In a survey of 380 responses, 308 valid cases were retained after screening, and structural equation modeling tested a model based on [[self-determination-theory|self-determination theory]]. Processing fluency and learning agility were each positively associated with perceived autonomy, competence, and relatedness, and all three needs were positively associated with behavioral intention. However, the indirect associations with intention ran through competence and relatedness, not autonomy. A context-specific cognitive-load measure moderated several first-stage paths; because higher scores reflected more favorable ratings of information presentation and comprehension support, the interactions indicate variation across score levels rather than differences between higher and lower overall load. The study measured intention, not actual tool use or learning outcomes.

## Key Findings
1. **Ease of processing and adaptability both mattered.** Processing fluency and learning agility were each positively associated with perceived autonomy, perceived competence, and perceived relatedness.
2. **Two needs carried the indirect associations.** Intention was linked indirectly to both predictors through competence and relatedness; the autonomy routes were not statistically significant.
3. **Autonomy still had a direct link.** Perceived autonomy was positively associated with behavioral intention, though the indirect route through autonomy was not supported.
4. **Cognitive-load scores changed some paths.** After false-discovery-rate correction, the interaction between learning agility and load scores for autonomy and between processing fluency and load scores for competence remained significant.
5. **The model explained a large share of intention.** The structural model accounted for 68.2% of the variance in behavioral intention.
6. **Discriminant validity was not fully clean.** Four pairs of constructs missed the Fornell–Larcker criterion, although all heterotrait–monotrait ratios stayed below the 0.85 threshold.

## What the study measured

The survey drew 380 responses from undergraduate and [[graduate-education|postgraduate]] students and working professionals in adult self-study [[undergraduate-education|undergraduate education]] at Guangdong University of Technology. Eligibility required prior use of an AI note-taking assistant. Responses completed too quickly or failing an attention check were excluded, leaving 308 valid responses. The final group included more women than men, most were young adults, and smaller numbers were in older brackets. Participants reported experience with several tools, including Tingnao AI, DingTalk, NotebookLM, Youdao, and Tongyi; multiple responses were permitted.

Tingnao AI was shown as an example of a tool with real-time transcription, automatic note generation, content structuring, and note export, but participants were not asked to rate one application. All items used a five-point Likert scale. Processing fluency was adapted to the ease of locating and understanding AI-generated note material; learning agility concerned adapting to the tool and to new learning tasks. The cognitive-load items were adapted from cognitive-load research and covered clarity, organization, redundancy, and comprehension support. Because all four items were positively worded and averaged without reverse coding, higher scores meant more favorable responses to those aspects, not higher overall load.

The seven-factor measurement model fit acceptably, with strong fit indices. Cronbach's alpha values were acceptable. The authors report that four construct pairs — cognitive load with processing fluency, processing fluency with relatedness, competence with intention, and relatedness with intention — did not meet the Fornell–Larcker criterion, while heterotrait–monotrait values stayed below the conventional threshold. A seven-factor model fit better than a six-factor model combining fluency and load. The structural model also fit acceptably, explaining substantial variance in perceived autonomy, competence, relatedness, and behavioral intention.

## Which pathways were supported

All nine proposed structural paths were significant. Standardized estimates were moderate to strong for learning agility to autonomy, competence, and relatedness; processing fluency to autonomy, competence, and relatedness; and autonomy, competence, and relatedness to intention, with relatedness-to-intention and competence-to-intention among the stronger links. Adding direct paths from the two predictors to intention did not improve fit, and neither direct path was significant.

Bootstrap indirect effects confirm the split. The indirect paths through competence and relatedness were substantial, while those through autonomy were small and nonsignificant. In separate PROCESS Model 7 analyses, the learning-agility-by-load interaction predicted autonomy, and the fluency-by-load interaction predicted competence; both survived Benjamini–Hochberg correction. Simple slopes for fluency to competence were steeper at lower load scores than at higher scores. Moderated mediation was significant for learning agility through autonomy and for fluency through competence. The authors caution that two other interactions with marginal adjusted p values require cautious interpretation.

## What this means for practice
- **Tool developers.** Consider interfaces and tutorials that support users' sense of competent, [[self-directed-learning|self-directed]] use, while recognizing that the paper says their effectiveness still requires evaluation.
- **Instructors.** Consider giving guidance on how to use AI note-taking tools in [[online-teaching-and-learning|online courses]], subject to further empirical evaluation rather than assuming benefit.
- **Tool designers.** Keep generated notes easy to process and clearly structured, since processing fluency was positively associated with competence and relatedness.
- **Researchers.** Treat perceived relatedness with an AI assistant as perceived relational support, not as interpersonal relatedness in the original theoretical sense.
- **Instructors.** Do not read the intention findings as evidence of better learning: the study measured intention, not actual tool use, note quality, or achievement.

## Limitations
- **Convenience sampling.** Many participants came from university-associated networks, most were aged 18–25, and institutional and geographic backgrounds were not collected.
- **Unmeasured usage.** Frequency and duration of AI note-taking use were not assessed, and tool examples varied even though Tingnao AI was shown as an illustration.
- **Measurement caveats.** Four construct pairs failed the Fornell–Larcker criterion; learning-agility and need-satisfaction items were context-specific, and PA4 may reflect control over tool functions more than autonomy.
- **Cognitive-load interpretation.** The positively scored, context-adapted load items did not separately measure intrinsic, extraneous, and germane load, so higher scores cannot be read as higher overall load.
- **Statistical caution.** Some interactions were only marginally significant after false-discovery-rate correction, and the Bollen–Stine bootstrap indicated exact model fit was not supported.
- **Cross-sectional single-source design.** Causal interpretation is limited; common method bias cannot be ruled out, and behavioral intention was not observed as actual use or learning outcomes.

## Citation

Xia T, Zhou M, He X, and Mo X (2026) [Understanding Behavioral Intention to Use AI Note-Taking Tools in Online Learning: A Self-Determination Theory Perspective](https://doi.org/10.3390/bs16112142). *Behavioral Sciences*, 16, 2142.
