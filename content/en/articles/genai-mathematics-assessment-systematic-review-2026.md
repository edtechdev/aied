---
title: "Generative AI in mathematics assessment: a systematic review of applications, benefits, and implementation challenges"
created: "2026-12-08T09:15:00-05:00"
updated: "2026-12-18T15:17:04-05:00"
type: article
authors: ["Mensah, F. S.", "Enu, J.", "Acheampong, P. A."]
published: "2026-12-07"
venue: "Frontiers in Education"
source_url: "https://doi.org/10.3389/feduc.2026.2025713"
doi: "10.3389/feduc.2026.2025713"
foundations: [ai-education, interpreting-and-applying-aied-research, limitations-in-aied-research, human-ai-collaboration]
pedagogy: [metacognition]
technology: [generative-ai, llm, ocr-handwriting-recognition]
assessment: [assessment, automated-assessment, assessment-validity, formative-assessment, feedback, educational-measurement, self-assessment, academic-integrity]
methods: [meta-analysis-systematic-review]
discipline: [math education]
level: [k 12, higher ed, secondary]
ethics: [automation-bias]
audience: [instructors, researchers]
research_method: [literature review]
page_kind: [synthesis]
sources: ['raw/papers/genai-mathematics-assessment-systematic-review-2026.md']
confidence: medium
evidence_context: educational
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-08"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-18"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Mensah et al. (2026) review what the empirical research shows about [[generative-ai|generative AI]] in mathematics [[assessment|assessment]], from item generation and scoring to diagnosis, [[feedback|feedback]], [[self-assessment|self-assessment]] and analytics. Across 28 empirical studies published from late 2022 onward, the evidence is strongest on technical feasibility and on task-specific agreement with human scores, and it weakens as the claim moves toward [[assessment-validity|validity]], durable learning or changed teacher decisions. Mathematical errors, sensitivity to prompts, exemplars and model versions, and near-universal reliance on expert verification limit how far any individual result travels. The authors' organizing claim is that performing an assessment operation, judging mathematics correctly, and improving learning are three separate claims that need three kinds of evidence. The review also maps where generative AI is actually used: scoring, diagnosis and formative feedback dominate, while item generation, [[educational-measurement|psychometric support]], self-assessment and analytics remain thin. It maps what primary studies reported rather than re-testing any model.

## Key Findings

1. **Scoring, diagnosis, and feedback absorbed most of the research.** Most studies examined automated scoring or error diagnosis, with formative feedback next; [[automated-question-generation|item generation]], psychometric support, self-assessment, and analytics trailed far behind.
2. **Agreement with human judgment held, but only locally.** Each strong result — [[agentic-ai|multi-agent]] coding of teacher knowledge, scoring of advanced mathematics, grading of [[ocr-handwriting-recognition|handwritten]] calculus — was obtained on its own task against its own reference scores.
3. **Efficiency was claimed far more than measured.** It was the most frequently reported benefit, yet only one study quantified a time saving, and that on generating a single problem type.
4. **Generated feedback did not reliably produce learning.** In the studies that measured learning, GenAI feedback performed about as well as instructor feedback and produced lower [[cognitive-load-theory|cognitive load]]; error correction elsewhere was short-term.
5. **Inaccuracy persisted underneath fluent output.** Studies documented wrong calculations, misread notation, inconsistent error detection, and plausible whole-solution grades that concealed invalid reasoning; many reported technical or mathematical accuracy problems.
6. **Human verification was the most consistent condition.** Many studies required expert verification, though some demonstrated the need through observed errors, others built it into system design, and others merely recommended it.
7. **Teacher decision support was the thinnest benefit.** Only a couple of studies produced assessment information intended to support instructional decisions, and neither showed teachers interpreting, contesting, or acting on it in ways that improved teaching.

## What the review examined

The team searched Web of Science, Scopus, and ERIC for peer-reviewed English studies of [[math-education|mathematics education]] published between 1 November 2022 and 31 August 2026, following PRISMA 2020 but, notably, without registering a protocol. Searches returned 1,437 records; 408 duplicates were removed, 1,029 were screened, 993 excluded at title and abstract, and of 36 full texts assessed, 8 were dropped, leaving 28 studies. Inclusion turned on what the model actually did: studies that only used [[llm|language models]] to embed, classify, or predict were excluded, so a study counted as GenAI only when a model generated, interpreted, or diagnosed assessment evidence. Because designs, models, tasks, and outcomes differed, the authors ran a thematic rather than statistical [[meta-analysis-systematic-review|synthesis]]. Twenty-two of the 28 studies used OpenAI's GPT family; ten were set in [[higher-ed|higher education]], eight [[secondary-education|secondary]], four [[primary-education|primary]].

## Where generative AI is actually used

Eight assessment functions emerge, unevenly distributed. [[automated-assessment|Automated scoring]] is the center of gravity: correctness judgments, [[rubrics|rubric]] classification, partial credit, and evaluation of handwritten or multistep work. Diagnosis follows, and the review insists it is a different operation — naming a [[misconceptions|misconception]] or locating a procedural failure demands different validation evidence than assigning a wrong score. [[formative-assessment|Formative feedback]] is the third cluster, linking a judgment about a response to guidance for revising it.

The rest is thin. Item generation appears in four studies, usually with computer-algebra or retrieval checks attached; psychometric support in three, including Q-matrices for [[cognitive-diagnosis|cognitive diagnostic]] modeling; [[self-assessment|self-assessment]] in three, where students used generated solutions to find their own errors; and [[learning-analytics|assessment analytics]] in three, mostly mastery estimation. Two studies used generated data to improve downstream scoring models, a hybrid arrangement in which the final judgment came from a non-generative classifier. The pattern across all eight is the same: the literature shows an operation can be performed, rarely what its output is worth.

## What the evidence supports, and what it does not

Benefits skew toward speed. Efficiency and scalability appeared in 15 studies, but the authors separate automation from measured workload reduction, and only one study supplied a time saving. Agreement and scoring performance appeared in nine studies, and these are the most concrete results in the review: weighted κ = .79 for coding [[k-12|middle-school]] teachers' content and [[pedagogy|pedagogical]] content knowledge, r = .996 between trained GPT and teacher scores on Grade 12 work, and an F1-score of .934 on 1,055 handwritten calculus solutions. Each is evidence of scoring correspondence under specified conditions; none is [[assessment-validity|validity]] evidence, since agreement with a reference score cannot show that the construct was represented.

Where learning was measured, results are mixed. In the 34-student integer study, GenAI and instructor [[feedback]] produced no significant performance difference, though the GenAI condition carried lower cognitive load — feedback becoming more available without becoming more effective. Another intervention reported higher mean scores (7.61 versus 5.05, p = .0006), but multiple components and unequal participation mean the gain cannot be attributed to its assessment component.

## Why mathematics makes the validity problem harder

[[assessment|Assessment]] in mathematics is not answer checking. Valid judgment can turn on notation, intermediate transformations, diagrams, justification, and proof, which is why technical performance and educational value diverge. A response can reach the right answer through invalid reasoning; an unconventional solution can be sound. Studies found fluent explanations that were mathematically wrong, grading that lost coherence across a long solution, and arithmetic verification failures on atypical reasoning.

The challenge counts reflect this: reliability, validity, and generalization concerns appeared in 18 studies, prompt and implementation sensitivity in another 18, [[limitations-in-aied-research|evidence limitations]] in 15, and human oversight in 16. Reported performance cannot be read apart from the prompts, exemplars, and model versions that produced it. The authors therefore argue for differentiated [[human-ai-collaboration|human–AI collaboration]] rather than a generic [[human-in-the-loop-ai|human in the loop]]: machine scoring, pattern detection, and draft feedback on one side; interpretation of ambiguity, judgment of unusual reasoning, and consequential decisions on the other. The review found almost no direct evidence of how teachers use these judgments, a gap a [[teacher-role|teacher]] cannot close merely by being present.

## What this means for practice

- **Instructors.** Treat generated scores on multistep, notation-heavy, or proof-based work as provisional until you have inspected the reasoning. Agreement with human scores on final answers coexisted with misread intermediate steps.
- **Instructors.** Filter generated items before use. A study of GPT-3 simplifications of primary assessment items found many alternatives unsuitable without expert review, and generated distractors need the same scrutiny.
- **Administrators.** Before automated scoring informs a consequential decision, require the prompt, model version, reference standard, and per-construct results to be documented and retained.
- **Faculty developers.** Build training around auditing mathematical reasoning, not around whether a score looks right, and count the cost of expert verification in any workload saving you claim.
- **Researchers.** Report performance separately for answer correctness, procedural accuracy, conceptual understanding, and justification, and test competing and [[open-source]] models instead of defaulting to the GPT family.

## Limitations

- The search covered only English-language, peer-reviewed journal articles in three databases through 31 August 2026, with no citation searching; Scopus results were restricted to Mathematics and [[social-sciences-education|Social Sciences]], likely excluding [[cs-education|computer science]] venues.
- The protocol was not prospectively registered, and no standardized risk-of-bias instrument was applied across designs, so quality judgments are not directly comparable between studies.
- Twenty-two of the 28 studies used OpenAI models and 14 appeared in 2026, a partial publication year, so the evidence base describes a narrow and rapidly dated technological slice.
- Several key results rest on small or simulated evidence: nine students in the self-assessment study, synthetic rather than authentic student responses in one feedback study, and multiple studies with fewer than 20 participants.
- The review synthesized what primary studies reported; the authors did not re-run any model or verify the mathematical correctness of individual outputs.
- Learner, [[ethics|ethical]], and [[trust|trust]] concerns appeared in only six studies, so [[cognitive-offloading|overreliance]], fairness, and [[academic-integrity|academic integrity]] surface here as a research gap rather than documented effects.

## Citation

Mensah, F. S., Enu, J., & Acheampong, P. A. (2026). [*Generative AI in mathematics assessment: a systematic review of applications, benefits, and implementation challenges*](https://doi.org/10.3389/feduc.2026.2025713). Frontiers in Education, 11, 2025713.
