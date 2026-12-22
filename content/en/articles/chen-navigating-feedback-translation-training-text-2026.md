---
title: "Navigating AI feedback in translation training: how text type, proficiency, and attitude shape students’ acceptance behaviors"
created: "2026-12-21T14:27:52-05:00"
updated: "2026-12-22T07:40:10-05:00"
published: "2026-03-12"
type: article
authors: ["Shiyue Chen", "Jie Lou"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1727544"
source_url: "https://doi.org/10.3389/frai.2026.1727544"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey, interviews]
methods: [mixed-methods-research]
discipline: [language learning]
level: [higher ed, undergraduate, graduate]
audience: [instructors, researchers, curriculum designers]
foundations: [ai-literacy]
pedagogy: [self-regulated-learning]
technology: [llm]
assessment: [feedback, ai-feedback-quality, feedback-uptake]
ethics: [trust-calibration]
sources: ["raw/papers/chen-navigating-feedback-translation-training-text-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
  - model: "openai/gpt-6"
    role: revision
    date: "2026-12-22"
    agent: "Codex"
connected_concepts: [ai-feedback-quality, ai-literacy, automation-bias, desirable-difficulties, explainable-ai, feedback, human-ai-collaboration, llm, mixed-methods-research, self-regulated-learning, trust-calibration]
source_depth: full text
verified: [citation, numbers]
connected_faqs: [disagree-with-ai-feedback]
---
> **Synthesis:** Chen and Lou (2026) report an explanatory sequential [[mixed-methods-research|mixed-methods study]] of how 78 [[undergraduate-education|undergraduate]] and [[graduate-education|postgraduate]] translation students at two Chinese [[higher-ed|universities]] judged [[llm|large language model]] [[feedback]] on sentence-level translation tasks. Students translated texts across genres, decided whether each ChatGPT suggestion would improve their sentence, and recorded a rationale at the moment of decision; a subsample was later interviewed. The authors describe selective engagement rather than deference: acceptance was substantial yet far from uniform, and no participant accepted or rejected everything. They attribute this variation to the interplay of text type, baseline attitude toward AI, and proficiency, and they read rejection as a potentially generative act. The paper's explanatory value lies in connecting the acceptance criteria students articulate with the deficiencies they perceive in [[ai-feedback-quality|AI feedback quality]] and the [[trust-calibration|calibrated trust]] they extend. Its limitation is equally clear: the design captures how students judged the feedback, not whether those judgments were correct, so its implications for [[ai-literacy|AI literacy]] instruction and [[self-regulated-learning|self-regulated learning]] remain proposals rather than tested effects.

## Key Findings
1. Students accepted most suggestions while rejecting a substantial minority, showing selective [[feedback-uptake|uptake]].
2. No student accepted or rejected every suggestion, which rules out both blanket deference and blanket dismissal.
3. Text type shaped acceptance more strongly than any other factor, with technical and news texts drawing the highest approval and literary and tourism texts the lowest.
4. Baseline attitude toward AI predicted acceptance, as optimists accepted more suggestions than skeptics.
5. Proficiency raised criticality, since students with higher course grades accepted less within each academic level and postgraduates were more selective than undergraduates.
6. Students accepted corrections of clear errors, fluency gains, and suggestions that resolved uncertainty, while rejecting changes they saw as culturally blind, stylistically reductive, weakly justified, or risky.
7. Rejection often started further work, including self-revision, external checking, dialogue with the model, or referral to a teacher.

## A hierarchy of influences

Overall, participants accepted 68.2% (SD = 8.5%) of suggestions. Text type exerted the strongest effect in the three-way ANOVA (F(5, 360) = 28.5, p < 0.001, η2 = 0.112), followed by baseline attitude (F(1, 144) = 22.4, p < 0.001, η2 = 0.061) and proficiency (F(2,144) = 12.8, p < 0.001, η2 = 0.043). Acceptance ran highest for technical texts (82.1) and news (79.5), and lowest for literary excerpts (48.6) and tourism brochures (50.8), with legal clauses at 54.2% and academic abstracts at 75.8%. Proficiency worked through two routes: higher course grades predicted greater selectivity within each academic level, with 45.7% for postgraduate A students against 72.9% for postgraduate B students, while postgraduates as a group were more selective than undergraduates with the same grade. The authors also report a strong negative correlation between proficiency and baseline attitude (ρ = −0.82, p < 0.001), which they read as evidence that disciplinary training may cultivate skepticism.

## Rejection as productive friction

The authors argue that rejection need not signal disengagement. In their logs and interviews, students who declined a suggestion often revised their own wording, checked dictionaries or corpora, queried the model, or marked the sentence for a teacher. The authors call this productive friction and compare it to [[desirable-difficulties|desirable difficulties]], arguing that disagreement forces the forethought, monitoring, and reflection associated with self-regulated learning. Acceptance, they argue, was bounded trust: confidence extended when feedback corrected objective errors or came with a convincing rationale. Explanation quality mattered more than its presence. Students called substantive rationales "mini-lessons", but formulaic phrases such as "this sounds more natural" or inaccurate explanations eroded confidence, a result that qualifies strong claims for [[explainable-ai|explainable AI]] and fits the wider finding that [[automation-bias|automation bias]] is most dangerous when system confidence outruns user expertise. The same exchanges show [[human-ai-collaboration|human-AI collaboration]] as dialogue rather than one-way uptake.

## Defects students detect

Three themes recurred in students' critiques: cultural blind spots, stylistic flattening, and contextual myopia. Students said the model had knowledge but no cultural sense, that its preferred style was stiff, and that it optimized sentences locally without tracking earlier terminology. Explanations were often mechanical, and suggestions arrived as single mandates rather than options, which students contrasted with a teacher's habit of offering alternatives. These defects cluster around one constraint the authors name: the model rewards local linguistic plausibility over global coherence or interpretive depth. Students leaned least on the model where it was most needed and most on it where they needed it least, since technical and news texts received the highest approval while culturally rich genres received the lowest, even though those genres are where expert judgment matters most.

## What this means for practice
- **Instructors.** Require a written rationale for each accept or reject decision; justifying a rejection can turn it into analysis.
- **Curriculum designers.** Teach generative AI as an object of critical inquiry in translation programs, with genre-organized tasks where cultural judgment matters most.
- **Educational technology developers.** Make feedback dialogic by offering alternatives, explaining reasoning in specific terms, and signaling uncertainty instead of authoritative corrections.
- **Assessment designers.** Do not read high acceptance rates as evidence of learning; look for verification, revision, and growing selectivity instead.
- **Learners.** Treat a suggestion you doubt as a prompt to check a dictionary, corpus, or instructor rather than a verdict to accept or dismiss.

## Limitations
- No independent expert benchmark of feedback correctness or final translation quality was collected, so justified rejections cannot be distinguished from missed improvements.
- The design used one model (ChatGPT-3.5) with a standardized prompt and analyzed only the initial response.
- Participants were Chinese translation students at two universities translating into [[language-learning|English]], which limits generalization to other language pairs and settings.
- Data came from a single session, so the study cannot show how acceptance and trust calibration change with experience.
- Written rationales are self-reported and may reflect post-hoc rationalization or socially desirable explanations.
- Attitude was reduced to an optimist or skeptic binary derived from TAM scores, leaving other learner dispositions unmeasured.

## Citation

Chen, S., & Lou, J. (2026). [Navigating AI feedback in translation training: how text type, proficiency, and attitude shape students’ acceptance behaviors](https://doi.org/10.3389/frai.2026.1727544). Frontiers in Artificial Intelligence, 9, 1727544.
