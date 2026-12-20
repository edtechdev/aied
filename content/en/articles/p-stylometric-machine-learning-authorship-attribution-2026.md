---
title: "A stylometric machine learning framework for authorship attribution of ChatGPT and student generated texts"
created: "2026-12-20T16:59:25-05:00"
updated: "2026-12-20T16:59:25-05:00"
published: "2026-08-24"
type: article
authors: ["Mani P.", "Adaikalam Arulanandam"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1921847"
source_url: "https://doi.org/10.3389/frai.2026.1921847"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [language learning]
level: [higher ed, undergraduate]
audience: [instructors, assessment designers, researchers]
technology: [generative-ai, machine-learning, llm]
assessment: [ai-detection, academic-integrity]
ethics: [multilingual-learning]
sources: ["raw/papers/p-stylometric-machine-learning-authorship-attribution-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, ai-detection, assessment-validity, creative-writing, generative-ai, language-learning, llm, machine-learning, multilingual-learning, quantitative-research, undergraduate-education, writing-education]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Mani and Arulanandam (2026) evaluate whether a stylometric [[machine-learning|machine learning]] pipeline can attribute short story adaptations to a non-native German learner or to [[generative-ai|generative AI]]. They built a balanced corpus of matched student and ChatGPT adaptations of the same source stories, extracted lexical, syntactic, structural, readability and semantic features, reduced the feature set, and compared classifiers under cross-validation. ChatGPT text was longer, lexically richer, syntactically more complex and closer to the source plots. A support vector machine reached 94.8% accuracy, ahead of a random forest, with lexical diversity, sentence length and readability carrying the most weight. The authors present the framework as a contribution to [[ai-detection|AI detection]] and [[academic-integrity|academic integrity]] in [[multilingual-learning|multilingual learning]] environments, grounded in [[language-learning|second language acquisition]] theory and reported through a [[quantitative-research|quantitative]] design. The qualification is scope: one small corpus, one [[llm|large language model]], one task and one prompt set, so the classifier separates these two writers rather than AI writing in general.

## Key Findings
1. ChatGPT adaptations differed from student adaptations on nearly every lexical measure, with wider vocabulary, more descriptive adjectives and less repetition in the machine text.
2. Student adaptations relied on shorter, simpler sentences and a narrow set of coordinating conjunctions.
3. Readability and narrative coherence scores separated the two groups, with ChatGPT text judged closer to the source stories.
4. A support vector machine distinguished the two authorship classes more accurately than a random forest on every reported metric.
5. Lexical diversity ranked as the most influential feature, followed by sentence length and readability.

## Building the stylometric pipeline

Thirty students in [[undergraduate-education|undergraduate]] German courses at one institution rewrote classic short stories in their own words, and ChatGPT produced thirty adaptations from the same stories, prompts and guidelines. Preprocessing normalized and lowercased text, removed special characters, segmented sentences, tokenized, lemmatized, filtered stop words and tagged parts of speech. Features covered lexical richness (type-token ratio, lexical density, hapax legomena), syntax (sentence length variance, subordination and coordination indices, part-of-speech and function-word frequencies), structure (paragraph counts, dialogue, punctuation), and readability and semantics (Flesch Reading Ease, Flesch-Kincaid Grade Level, Automated Readability Index, narrative coherence, semantic similarity). Information gain, chi-square ranking and correlation-based feature selection removed redundant variables before binary classification. The abstract names four classifiers; results are reported only for a support vector machine tuned on a radial basis kernel and a random forest, both scored with stratified 10-fold cross-validation.

## Where the two writing styles diverge

ChatGPT text led the lexical comparisons: more words (537.0 against 482.0), higher type-token ratio (0.74 against 0.58), more hapax legomena (29.7% against 18.3%) and less repetition (9.7% against 22.8%). Its readability score was lower, 62.4 against 71.2, consistent with longer, denser sentences. Average sentence length was 21.4 against 14.8, complex sentences were 47.8% against 24.1%, simple sentences 13.6% against 44.5%, and the subordination index 0.78 against 0.42. Narrative ratings followed: plot preservation 95.1% against 73.4%, character consistency 96.5% against 76.8%, theme preservation 94.8% against 79.1%, coherence 0.91 against 0.68. Tests included independent samples t-tests, Mann-Whitney U tests, Pearson correlations and Cohen's d at p < 0.05, with lexical diversity, sentence length, vocabulary richness and narrative coherence significant at p < 0.001 and readability at 0.002.

The support vector machine reported 94.8% accuracy, 93.7% precision, 95.2% recall, 94.4% F1 and 0.97 ROC-AUC; the random forest reported 92.3%, 91.2%, 90.8%, 91.0% and 0.94. The confusion matrix leaves only three errors among the 60 texts. Random forest importance ranked lexical diversity (0.182), sentence length (0.156), readability (0.141), function-word frequency (0.128), vocabulary richness (0.117), subordination index (0.103), narrative coherence (0.092) and punctuation (0.081).

## What the framework adds and where it strains

The contribution is context: creative narrative adaptation by second-language writers, a setting thinner than the essay corpora that dominate the field. Grounding features in second language acquisition and interlanguage theory also makes the feature list defensible, and reporting importance scores supports the interpretability the authors claim for [[writing-education]] and [[assessment-validity]].

The strain is that the strongest markers, lexical diversity, sentence length and subordination, are also markers of advanced second-language writing, so the learned boundary may be proficiency rather than authorship. The paper cites evidence that GPT detectors can be biased against non-native English writers (Liang et al., 2023), a risk sharpened in [[multilingual-learning]] classrooms where students are rewarded for the complexity the model associates with AI. Shared prompts and batch corpus construction limit the claim further: the classifier separates this assignment's student drafts from one model's output rather than human from machine writing in general. [[creative-writing]] tasks with process evidence would test whether the signal survives a change of task.

## What this means for practice

- **Assessment designers.** Treat a stylometric score as one indicator among several and calibrate it on local writing before it shapes a grade or misconduct finding.
- **Instructors.** Collect drafts, notes and reflections with final texts, since product-only classification cannot see the composing process and may read strong learner prose as machine-like.
- **Assessment professionals.** Check false positives by first language and proficiency, and report accuracy on a held-out corpus rather than the one used for feature selection.
- **Administrators.** Write policy expecting error, require human review before sanction, and distinguish AI assistance from wholesale generation.

## Limitations

- The corpus has 60 texts, 30 student and 30 ChatGPT, from one institution and one task; cross-validation reuses those texts.
- Only ChatGPT is tested under one prompt set, so newer models, other prompts and other genres may shift the features.
- The 30 student writers were intermediate learners with mixed first languages, entangling proficiency and authorship.
- Feature importance comes from the random forest although the support vector machine produced the headline accuracy.
- The abstract names four classifiers, though decision tree and Naïve Bayes results are absent, and the paper has no limitations section.
- The objectives include a stray reference to native Italians although methods describe non-native German learners.

## Citation

P., M., & Arulanandam, A. (2026). [A stylometric machine learning framework for authorship attribution of ChatGPT and student generated texts](https://doi.org/10.3389/frai.2026.1921847). Frontiers in Artificial Intelligence, 9, 1921847.
