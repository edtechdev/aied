---
title: Explainable AI
created: "2026-09-07T10:15:00-04:00"
updated: "2026-12-31T13:20:00-05:00"
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
reviewed_by: [editor]
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, boujmiraz-student-performance-prediction-review-2026, karran-multi-stakeholder-responsible-ai-2025, cai-eduagent-visual-feedback-python-2026, darban-enhancing-knowledge-gain-virtual-learning-2026, qiang-explainable-education-integrating-educational-domain-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-29"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-17"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent

---

> **Explainable AI (XAI) in education** is the design and study of making an AI system's decisions legible to its educational stakeholders — [[learners|learners]], teachers, [[administrator|administrators]], [[parents-and-families|parents]], researchers, and [[stakeholders|policymakers]]. The central distinction the field insists on: explaining **subject matter** (why a fact is true) is not the same as explaining an **AI system's decision** (why this learner was assigned this activity, why this response was marked incorrect, what evidence supports a risk prediction). Education brings distinctive explainability needs — noisy learning data, explanations that can directly support [[metacognition|metacognition]] and [[self-regulated-learning|self-regulated learning]], and stakeholders who require fundamentally different explanation types. The operative design question is **explanation quality**, not mere explanation availability: an explanation that is technically present but unreadable, misleading, or misaligned to its audience can do more harm than no explanation at all.

## Questions to Consider

- When an [[intelligent-tutoring|AI tutor]] tells you why a hint was given, is that explaining the *subject matter* or explaining the *system's decision*? Can you name three examples of each in your own use of educational AI?
- Who needs explanations in education — and do learners, teachers, and policymakers need the *same* kind? What would each use an explanation for?
- An AI flags a student as at-risk for dropping out. What does a [[teacher-role|teacher]] need to know to act on that, versus what the student needs to know? Is the same explanation appropriate for both?
- Explanation *quality* matters more than explanation *availability*. What makes a technically present explanation fail — can you think of a time an explanation was there but useless, or worse, misleading?
- [[trust-calibration|Trust]] and explanation are linked but not identical. Why might a confident, fluent explanation create *false* confidence in a flawed system — and how would you detect that happening?

## Introduction

Explainable [[ai-education|AI in education]] names the growing expectation that AI systems in classrooms should not be black boxes. Because AI in education affects consequential decisions — grades, risk flags, [[recommender-systems-and-learning-paths|learning paths]], resource recommendations — stakeholders increasingly demand to know not just *what* the system concluded but *why*. Education sharpens this into two distinct questions: explaining the subject matter being learned, and explaining the AI system's own decision-making. Conflating them is a category error with practical consequences: an AI that explains a [[physics-education|physics]] answer perfectly still gives a student and teacher no insight into why the *system* ranked them at-risk, recommended a certain activity, or marked a response incorrect.

## Explaining subject matter vs. explaining the system's decision

The field's founding contribution — the XAI-ED framework (Khosravi et al., 2022) — insists education has *distinctive* explainability needs beyond general-purpose XAI. Chief among them is the split between two explanation targets:

- **Subject-matter explanations** clarify *content*: why a hint addresses a [[misconceptions|misconception]], why an answer is incorrect, how a physics result follows from principles. These are [[pedagogy|pedagogical]] explanations that support [[scaffolding|scaffolding]], [[feedback|feedback]], and [[metacognition|metacognition]].
- **System-decision explanations** clarify *the model*: why this learner was assigned this activity, why the system predicts this student is at risk, what evidence supports a knowledge-tracing or [[learning-analytics|learning analytics]] prediction. These are transparency explanations that support [[trust-calibration|trust calibration]], [[bias-mitigation|bias mitigation]], and accountability.

The distinction matters because they serve different stakeholders and different purposes. A learner answering "why is this marked wrong?" mostly needs the *subject-matter* explanation; a teacher deciding whether to act on a risk flag, or a policymaker auditing for bias, needs the *system-decision* explanation. Designing a single explanation that serves both is rarely possible — which is why multi-stakeholder design is a core XAI-ED theme.

## Who needs explanations: multi-stakeholder design

- **Learners** need explanations that support their own learning and self-regulation — why a hint was given, why their answer was marked incorrect, why this resource is recommended (supporting [[self-regulated-learning|self-regulated learning]]). The [[student-perspectives-ai-writing-grading-2026|student-perspective evidence]] shows learners draw a sharp line between accepting AI *feedback* (useful for revision) and ceding *grading authority* (reserved for the human instructor) — a calibrated, function-matched stance activated by transparency about AI involvement. [[ko-hughes-vsd-student-centered-its-2026|Value-sensitive design work with community college students]] sharpens the point: students preferred *collaborative, humanized* explanations (e.g., "the AI might be uncertain here, so let's check this together") over raw model confidence or technical transparency, because transparency alone has little value unless it directly supports their learning. The study surfaced a transparency-vs.-interpretability tension that pushes explanation design toward learner-facing semantics rather than feature-importance output.

EduAgent offers a worked example of learner-facing explanation built into tutoring rather than appended after it. In its Python tutor, Cai et al. (2026) show students an 83-concept knowledge graph path and a ranked, traceable list of retrieved sources alongside each reply, so the evidence behind a hint can be inspected in the same interface ([[cai-eduagent-visual-feedback-python-2026|Cai et al., 2026]]). The six-person pilot rated the interface positively, but it did not test whether students used the evidence well or learned more; visible provenance is a design hypothesis about explanation quality, not evidence that it calibrates trust.

- **Teachers** need explanations that inform intervention — which students are at risk and *why*, on what evidence. [[xai-teachers-trust-edtech-recommendations-2026|Explainability studies with teachers]] show [[discipline-specific-aied|domain-specific]], [[curriculum-design|curricular]]-language explanations build acceptance and calibrated [[trust|trust]] more effectively than generic feature-importance ones, yet teachers still want real classroom experience before full reliance — explanation alone does not confer [[trust-calibration|calibration]].

- **Explainability works through perceived benefit, and only in some scenarios.** In Karran et al.'s (2025) four-scenario vignette survey, explainability did not directly predict intention to use in the mediation models ([[karran-multi-stakeholder-responsible-ai-2025|Karran et al., 2025]]). It raised perceived global utility and usefulness for teachers in grading and for students in emotion support, and had no effect in the tutor scenario, so explanation's audience and application matter more than its availability.
- **Developers and researchers** need explanations to debug model behavior and detect [[bias-mitigation|bias]] — surfacing which features drive predictions.
- **Administrators and policymakers** need explanations for accountability, [[privacy|privacy]], and [[regulation|regulation]] compliance (e.g. the right to explanation), and to audit whether AI-driven decisions are fair and [[equity-in-ai-education|equitable]].
- **Explanations can matter for learning in virtual teams, especially cohesive ones.** [[darban-enhancing-knowledge-gain-virtual-learning-2026|Darban (2026)]] followed MBA students at a Midwestern US university in semester-long collaborative teams that used ChatGPT as a team member. In a three-wave multilevel survey, perceived AI explainability was positively associated with knowledge gain, and the association was stronger in more cohesive and more highly virtual teams. Explainability was measured as a learner perception rather than a technical property, and self-regulation and objective learning were not measured.

## Approaches and formats

The XAI-ED framework catalogs the main explanation modalities: **visual** (heatmaps, decision trees), **textual** (natural-language justifications), **example-based** (counterfactuals, nearest neighbors), **feature-importance** rankings, **rule extraction**, and **model simplification**. It also maps approaches to model classes:

- **White-box** models (decision trees, linear models, rule-based) are inherently interpretable.
- **Black-box** models ([[machine-learning|neural networks]], ensembles) require post-hoc explanation methods.
- **Glass-box** approaches try to balance accuracy with transparency.

The concrete AIED evidence base spans all of these. **Interpretable [[knowledge-tracing|knowledge tracing]]** makes learner-knowledge models inspectable directly ([[huang-interpretable-knowledge-tracing-2026|Huang et al. (2026)]], [[explainable-probabilistic-kt|Wu et al. (2026)]], [[neural-symbolic-knowledge-tracing|Hooshyar et al. (2026)]]). **[[self-explanation|Self-explaining]] surrogates** distill a black-box model into a small, interpretable [[llm|language model]] for [[learning-analytics|learning analytics]] ([[distilling-self-explaining-lm-learning-analytics-2026|Pan et al., 2026]]). **Counterfactual explanations** — "what would need to change for a different outcome" — support educational decision support and recourse ([[sc2r-counterfactual-recourse-educational-2026|Le et al., 2026]]). **Federated + explainable learning analytics** shows explanation quality can drift (calibration degrades) even when ranking stability holds, underlining that explanations are not a fixed property but a system output to be measured ([[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch et al., 2026]]). And **interpretable [[affective-computing|affective]] ITS** demonstrates explanations in [[affective-tutoring|emotion-aware]] tutoring ([[multimodal-affective-its-presentation|Suen et al. (2026)]]).
- **The field's own prediction literature explains almost nothing.** A [[meta-analysis-systematic-review|PRISMA review]] of 72 student-performance prediction studies counted only 6 post-hoc explanations among the studies that built neural or ensemble models, 14% of them, with SHAP in 5 and LIME in 1 and Anchors and integrated gradients in none ([[boujmiraz-student-performance-prediction-review-2026|Boujmiraz et al., 2026]]). The review reads the gap as organizational: explanations are built inside single institutions, and interpretability does not repair an imbalanced dataset or an unfair label.

- **External measurement sidesteps the unfaithful-account problem.** Filtered Decision Logs rebuild tool traces into a provenance tree and rank evidence with four deterministic signals, so the influence score is verifiable independently of the recommendation, and counterfactual tool removal confirmed the ranking tracked dependence ([[filtered-decision-logs-transparency-genai-2026|Anbalagan et al. (2026)]]).

## Explanation quality, not availability

Explainable models for student prediction can conflict with educational knowledge, and aligning them raises accuracy. [[qiang-explainable-education-integrating-educational-domain-2026|Qiang et al. (2026)]] trained a neural network on a public Portuguese mathematics dataset, inspected feature importance with SHAP, and found school, romantic status and going out ranked high while maternal occupation and study time ranked low. Their SPPE regularization term, based on Contextual Decomposition, raises weights for literature-supported features and lowers weakly supported ones. Alignment moved rankings toward the literature and improved accuracy by 26.9% and F1, with a McNemar test supporting the gain. Validation uses one dataset and a literature-based notion of support.

A recurring lesson across the evidence: **having an explanation is not enough**; the explanation must be right for its audience, accurate, and calibrated to stakes. The XAI-ED framework names the pitfalls explicitly:

- **Explanation overload** — too much information overwhelms the user and negates the benefit.
- **Misleading explanations** — post-hoc explanations may not reflect the model's actual reasoning, giving false confidence.
- **Confirmation bias** — users selectively attend to explanations that confirm existing beliefs.
- **Over-trust** — fluent explanations can create false confidence in flawed systems, feeding [[cognitive-offloading|over-reliance]] (the obverse of [[trust-calibration|trust calibration]]).
- **Gaming the system** — students may exploit explanations to circumvent actual learning.

Explanation quality also has an equity dimension: an explanation that is technically present but unreadable to a given stakeholder — or that obscures the [[bias-mitigation|bias]] in a prediction — fails its purpose. This is why the design question is *quality and fit*, and why human-centered, stakeholder-specific explanation design is inseparable from the technical generation of explanations. Effective XAI is a communication act designed for the recipient's cognitive needs, not merely a technical artifact.

Explanation is not always a leveler. In a 2 × 2 vignette experiment with 250 seventh-grade students, a written rationale for a [[math-education|mathematics]] score raised acceptance and perceived fairness in both conditions but widened rather than closed the gap between [[teacher-role|teacher]]- and AI-made decisions ([[decision-making-agent-student-decision-acceptance-2026|Zhang et al. (2026)]]).

Citations behave as a credibility cue rather than evidence of correctness: attaching citations and authority signals to a debate interface raised abandonment of a correct judgment for the AI's position from 15.0% to 31.8%, and cited cases were sometimes misattributed or fictitious ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo et al., 2026]]).

Reasoning displays fare no better in a teacher-facing test. [[liu-teachers-detect-ai-factual-errors-2026|Liu et al. (2026)]] showed 303 primary teachers a chain-of-thought trace before each AI answer and a source link after it: neither changed error detection or trust, and only 8.8% of those given a link clicked it, for a mean 1.4 seconds.

Two cautions sharpen this further, both central to the most recent work on the subject. First, the explanation machinery is not itself neutral: post-hoc methods such as LIME and SHAP can be unfaithful to the model's actual behavior, so a technically present explanation may mislead rather than inform ([[lund-socially-accountable-data-science-xai-2026|Lund et al. 2026]], drawing on Chuan et al. 2024). Second, **explanation is not accountability**. An account of which features drove a prediction does not reveal whether those features were appropriate to use, whether the training data was representative, or whether the system's design reflected sound judgment; explanations can create the appearance of transparency while leaving the structural conditions that produced a decision untouched (Mittelstadt et al. 2019). For education this means the question to keep asking is not whether an explanation was produced but whether the person receiving it — a student, a teacher, an advisor — could understand it, act on it, or contest the decision behind it. The same failure of legibility appears on the security side of [[automated-assessment|automated assessment]]: [[humble-prompt-injection-ai-grading-red-team-2026|Humble's (2026) red-team of an AI grading tool]] found it silently disabling the chat after blocking a prompt injection. Having announced it would never follow embedded instructions, it followed them in six further runs on the same file, leaving the user no reliable signal on which to base reliance.

Kainth (2026) argues that whether a decision can be contested is settled before any explanation is written, because a per-question classifier trained only on an educator's own marking has fully specifiable training data and repeatable outputs, while a prompted [[generative-ai|generative]] grader has neither ([[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]). Accountability then becomes an architecture choice rather than a communication problem, and the place he finds for a generative model is composing comments a marker has already approved.

**Explainable-by-design** is one answer to the post-hoc faithfulness problem. [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li, Yang, and Fang (2025)]] parameterize an explanation decoder by the same fused representation and predicted score that decide the [[assessment|assessment]], so that a low score on [[formative-assessment|formative]] questioning yields a rationale naming insufficient probing questions, and pair it with dual-lens attention over curriculum standards and subject-specific [[rubrics|rubric]] moves. Attention-to-rubric alignment reaches 78.0% against 41.7% for GPT-4 zero-shot and 32.1% for BERT, and faithfulness is probed by counterfactual deletion of rubric-critical spans alongside human ratings on a rubric-anchored checklist, giving an explanation-credibility score of 0.78 — an increase of 0.31 over BERT-base. The audit also shows where the architectural claim thins: on emotional cues the model allocates 28.4% of attention weight against an expert 15.2% (alignment 0.53), with one failure case assigning 28% to the token "frustrated", which the authors read as overfitting to affect rather than pedagogy and name as an area for refinement. Embedding explanations in the decision path makes them more faithful than post-hoc rationales; it does not make them correct.

**What a model says it used depends on the family as much as on the data.** Across seven models on one cohort, [[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar et al. (2026)]] found symbolic approaches leaning on cognitive and [[motivation|motivational]] factors, sub-symbolic models on cognitive aspects, learned knowledge and gender, and both largely overlooking metacognitive factors, while the neural-symbolic model used a more integrated set. The same students and the same indicators produced different accounts of what mattered, so alignment with [[learning-theories|learning theory]] becomes a claim about attributions rather than about accuracy.

The metrics used to certify explanation quality do not measure the fit. In a preregistered study of 166 participants comparing three saliency methods (LIME, Grad-CAM, Guided Backpropagation), satisfaction and trust ratings were flat across conditions, a task measure favored Grad-CAM, and mathematical faithfulness metrics favored Guided Backpropagation — three families of evidence pointing at three different methods ([[kares-xai-evaluation-alignment-2027|Kares et al., 2027]]). Some metric–performance relationships ran in the direction opposite to the one the metrics are meant to certify. A faithfulness score is evidence about the model, not about whether a user can act on the explanation.

A recommender can carry explanations and still fail the claim they were meant to support: on single-course Moodle logs, path-based and counterfactual explanations kept ranking quality high while catalog-level popularity bias persisted after fairness training and diversity reranking, and counterfactual stability held only moderately ([[fair-explainable-edu-recommendations|Evangelista & Bukhari (2026)]]). Naming the features behind a recommendation says nothing about whether the pool it drew from was fair.

The test is not whether an explanation is trusted but whether it enables a correction. Vasconcelos et al. (2023) compared a highlighted region against a written rationale and found the highlight cut over-reliance by 1.63 points on a medium task and 1.632 on a hard one, with the salient error driving over-reliance to a 0% mean in the hard condition; the written path explanation, which participants preferred, moved less. Explanation quality here is checkability against the case, not fluency of rationale.

## Implications for Practice

If explanation quality decides whether XAI is useful, then producing explanations has to be taught as a professional habit rather than demonstrated as a capability. [[lund-socially-accountable-data-science-xai-2026|Lund and colleagues (2026)]] propose doing this across four pillars — **answerability** (the obligation to give reasons to those affected), **responsibility** (harm anticipated across the lifecycle, not defended after the fact), **enforcement** (consequences inside the course) and **reflexivity** (documented examination of one's own assumptions) — each with its own assignments and its own classroom cost.

For explainability specifically, the assignments that matter are the ones that force explanation out of the notebook: graded model cards weighted alongside accuracy metrics, and structured explanation audits in which students apply interpretability tools to their own models and then present the results to an audience without a shared technical background. Enforcement is the pillar most often missing from ethics-adjacent courses and the one that makes the rest more than symbolic — rubrics that reward responsible documentation, projects that can be returned for revision on [[ethics|ethical]] grounds, and [[peer-assessment|peer review]] conducted against accountability criteria rather than technical ones alone. The paper is candid that the tools differ sharply in cost: model cards and positionality statements need no new software and risk only superficial compliance, whereas peer panels and stakeholder engagement require coordination and institutional buy-in, which is why it recommends a staged adoption rather than an all-or-nothing commitment. See [[curriculum-design|curriculum design]] for where these fit in a program.

## Common Misconceptions

- **"Citations make an explanation trustworthy."** Citations behave as a **credibility cue rather than evidence of correctness**: attaching citations and authority signals to a debate interface **raised abandonment of a correct judgment for the AI's position from 15.0% to 31.8%**. Provenance made the wrong answer more persuasive, which is the opposite of the intended effect.
- **"An explanation that satisfies users has explained the system."** The same failure of legibility appears on the security side of [[automated-assessment|automated assessment]]: [[humble-prompt-injection-ai-grading-red-team-2026|Humble's (2026) red-team]] found an everyday grading workflow could be manipulated by injected instructions. A plausible narrative and an auditable one are different artifacts.
- **"Faithfulness is a property you can claim without probing."** Measured faithfulness requires **counterfactual deletion of rubric-critical spans** alongside human ratings. Attention-to-rubric alignment reaching **78.0% against 41.7% for GPT-4 zero-shot and 32.1% for BERT** is a comparative result from that kind of probing, not from a claim about interpretability.

## Citation

Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
