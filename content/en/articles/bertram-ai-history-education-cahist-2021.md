---
title: "Artificial intelligence in history education. Linguistic content and complexity analyses of student writings in the CAHisT project (Computational assessment of historical thinking)"
created: "2026-12-20T10:03:00-05:00"
updated: "2026-12-24T07:30:00-05:00"
published: "2021"
type: article
authors: ["Christiane Bertram", "Zarah Weiss", "Lisa Zachrich", "Ramon Ziai"]
venue: "Computers and Education: Artificial Intelligence"
doi: "10.1016/j.caeai.2021.100038"
source_url: "https://doi.org/10.1016/j.caeai.2021.100038"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [history education]
level: [secondary]
audience: [instructors, researchers]
foundations: [ai-literacy, critical-thinking]
technology: [educational-nlp]
assessment: [automated-essay-scoring]
sources: ["raw/papers/bertram-ai-history-education-cahist-2021.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-24"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Bertram et al. (2021) report a feasibility study from the CAHisT project (Computational Assessment of Historical Thinking) on whether computational-linguistic methods can help evaluate students' open-ended written answers in [[history-education|history education]]. Open tasks reveal historical thinking better than multiple-choice items, but reliable human rating with a coding system and interrater checks is slow and expensive. The authors reanalyze answers written by 962 ninth-grade students to seven tasks about the march on October 9, 1989 in Leipzig. One study trains a [[machine-learning|machine-learning]] classifier to score content validity against human ratings; a second trains a classifier to recover task-complexity level from 295 linguistic measures. Automatic content scores reached substantial agreement with human raters, strongest where answers could be taken from the text and weaker on interpretive tasks; task complexity was recoverable from language far above the majority baseline. The authors present this as a feasibility study dependent on a human gold standard, not as a replacement for expert judgment.

## Key Findings

1. **A classifier trained on human ratings can score the content of open history answers.** The CoMiC system reached at least substantial agreement with human ratings across all seven tasks.
2. **Agreement was strongest where the answer could be quoted from the source.** Information-spotting tasks reached the near-perfect range; Task 3, which required interpretation and inference, was clearly harder.
3. **Raters struggled with the same kind of task.** Task 3 was harder to rate reliably than most others, while Tasks 2 and 5 reached near-perfect agreement.
4. **Task complexity can be inferred from the language of the answer.** A classifier using 187 linguistic features identified the complexity level of unseen answers with 85.37% accuracy, far above the majority baseline.
5. **More demanding tasks elicited more elaborate sentences.** Answers carried more words, verbs and clauses per sentence, more connectives and longer grammatical dependencies.
6. **Lexical diversity moved the other way.** Answers to more complex tasks used more frequent vocabulary and a lower type-token ratio, which the authors link to students writing in their own words.

## How the study was built

The data come from a 2011–2012 intervention study in 35 ninth-grade classes in Baden-Württemberg, Germany: a six-hour unit on the Peaceful Revolution of the German Democratic Republic. On the posttest, 962 students answered seven open-ended tasks about the march on October 9, 1989 in Leipzig from a textbook excerpt, an appeal and an eyewitness transcript. Tasks were grouped by operation: locating facts (C1: Tasks 1, 4 and 5), interpreting a source's implicit message (C2: Tasks 2 and 3) and constructing an argued account (C3: Tasks 6 and 7).

Two raters scored 141 answers with a [[rubrics|rubric]] built from model answers, awarding points for named facts and semantic roles and, in Tasks 6 and 7, argumentation level. Correlations ranged from .75 for Task 6 argumentation level to .96 for Task 2. Because the ratings were not yet consolidated, the system was trained and evaluated against each rater separately.

For content scoring, 100 answers were used for training and 41 for testing. For complexity, 5,390 non-empty answers were scored with 295 linguistic measures; the 4,403-answer working set used 187 features, split into 3,084 for training and 1,319 for testing.

## What the classifier could and could not judge

The content result was encouraging but uneven. Automatic scores agreed substantially with human ratings, including on unseen answers. Yet the system did best where answers could be taken directly from the texts — information spotting — and less well where students had to interpret or infer. Their conclusion is that open tasks can be scored automatically with acceptable [[assessment-validity|validity]], while interpretative tasks still require human expertise.

That dependence is structural: target answers, the coding system and the raters' judgments defined correctness before any model was trained, and the authors note that if annotators do not agree the computer cannot learn to score precisely. They also flag two cases the system cannot handle: "over-achievers," whose valid answers go beyond the expected answer, and answers copied from sources. Neither appeared among the 331 manually coded answers, though the authors expect they could occur in the remaining 631.

## Language as a signal of historical reasoning

The second study turns on a claim about form: the operation a task demands is expressed in how students write. Answers to complex tasks became more elaborate at the sentence level — more words, verbs and clauses per sentence — with more connectives, longer dependency spans and more varied verb modifiers. They also used more frequent vocabulary and showed lower type-token diversity, which the authors link to C1 answers being lifted from sources while complex tasks made students articulate ideas in their own words.

Co-reference also increased across task levels, seen in the pronoun-to-noun ratio, propositional idea density and verb-to-noun ratio, though it leveled off at C2; morphological features were not informative. Most confusions were between adjacent levels, except that C1 answers were confused with C3 more often than with C2. For a field that relies on judgment about [[humanities-education|source-based reasoning]], the claim is limited but useful: linguistic form carries information about the thinking a task was meant to elicit.

## What this means for practice

- **Instructors.** Expect auto-scoring to work best where answers map onto specific facts in a document. Keep human review on inference and argument tasks.
- **Assessment designers.** Treat the coding system and agreed target answers as the foundation, and test rater agreement before trusting a model's agreement with raters.
- **Researchers.** Budget for the human gold standard before promising scale. Reading this paper as evidence that the coding problem is solved would invert its claim.
- **Administrators.** Open-ended assessment at scale depends on sustained rater training and calibration; the cost moves earlier rather than disappearing.

## Limitations

- A feasibility study of classifiers for one set of seven tasks; the authors state the models apply only to future data collected with the same tasks.
- Human ratings were not consolidated into a single gold standard; the system was trained and tested against each rater separately.
- Automatic content scoring was weaker for interpretive tasks and cannot identify valid answers beyond the expected answer or answers copied from sources.
- The manual analysis rests on 141 answers, and the German student writing appears in translation; the authors call for generalization work.

## Citation

Bertram, C., Weiss, Z., Zachrich, L., & Ziai, R. (2021). [Artificial intelligence in history education. Linguistic content and complexity analyses of student writings in the CAHisT project (Computational assessment of historical thinking)](https://doi.org/10.1016/j.caeai.2021.100038). *Computers and Education: Artificial Intelligence, 2*, 100038.
