---
title: "Learning Evaluation Model Innovation for Early Detection of Student Cognitive Disengagement in Generative AI Use"
created: "2027-01-02T07:00:00-05:00"
updated: "2027-01-02T07:00:00-05:00"
published: "2026-12-30"
authors: ["Pradnya Dana, G. W.", "Kumara, I. M. S.", "Putra, T. C."]
venue: "Jurnal Riset dan Inovasi Pembelajaran"
source_url: "https://etdci.org/journal/jrip/article/download/5832/4513"
evidence_context: educational
page_kind: [evaluation]
research_method: [design and evaluation study]
methods: [quantitative-research]
discipline: [cs education]
level: [higher ed]
audience: [instructors, assessment designers, researchers]
foundations: [cognitive-offloading, ai-literacy]
pedagogy: []
technology: [generative-ai, llm, educational-nlp]
assessment: [formative-assessment, assessment-validity, academic-integrity]
institutions: []
ethics: []
sources: ["raw/papers/dana-cognitive-disengagement-evaluation-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-02"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

*Original title: Inovasi Model Evaluasi Pembelajaran untuk Deteksi Dini Cognitive Disengagement Mahasiswa pada Penggunaan Generative AI*

> **Synthesis:** Pradnya Dana et al. (2026) build a computational screening model that flags Indonesian computer-engineering essays for signs of **cognitive disengagement**, meaning reduced active engagement in understanding and evaluating ideas, without claiming to detect [[generative-ai|generative AI]] use. The model reads 78 essays taken retrospectively from a learning management system and combines three text features: lexical density, n-gram structural variance, and agreement between in-text citations and the reference list. Quartile heuristics sort the essays into 43 low-risk, 23 moderate-risk, and 12 high-risk essays. The authors then test indicator robustness with 95th-percentile Winsorizing and rank correlations. Correlations involving essay length shift sharply once extreme documents are accommodated, while negative links between the risk score, citation use, and lexical density hold. No external cognitive or AI-use measure validates the scores.

## Key Findings

1. **The labels describe text, not students or tools.** Every band is an operational label computed from essay features; the paper does not claim to detect generative AI use or diagnose an individual learner.
2. **Most essays looked unremarkable.** Forty-three essays, 55.1 percent of the essay set, met the model's criteria for authentic cognition and low textual risk.
3. **The middle band is mostly padding.** Essays labeled moderate risk combined extended length with lexical density below the lower quartile, a pattern the authors call textual redundancy.
4. **The high-risk band draws on structure and citation practice.** Twelve essays showed compressed paragraph structure, disrupted cohesion, and a reference list without matching in-text citations.
5. **Essay length is the fragile feature.** Correlations involving word count changed sign or size once extreme documents were down-weighted, whereas the score's negative association with citations and density stayed negative.
6. **The model is not a validated instrument.** No indicator weights, aggregation formula, significance tests, or accuracy against independent labels are reported, so scores cannot support sanctions or grades.
7. **The intended use is triage for feedback.** The authors position the output as a prompt for a teacher to read further and discuss sources and writing choices with the student.

## Three indicators, one heuristic band

The study is a retrospective document analysis in a quantitative, educational data mining frame. The essays came from an essay assignment in the Computer Engineering program at Universitas Warmadewa, Bali. Of 85 initial documents, seven were dropped for damaged metadata, leaving 78 conceptual, individual, PDF essays selected purposively from the learning management system. The unit of analysis is the essay; the authors state that unique students cannot be counted because those data were not reported. Text was extracted with PyMuPDF in Python, and regular expressions separated the reference list so feature counts would exclude bibliography entries.

Three indicators feed the model. Lexical density is the share of information-bearing words in the total, read alongside essay length. N-gram structural variance compares word-sequence probability profiles across documents, using maximum likelihood estimates and a normalized dissimilarity measure. Citation agreement compares references in the body with entries in the reference list. A heuristic rule then assigns each essay using quartile thresholds: stable density with good citation fit indicates authentic cognition; long text with low density indicates moderate risk; n-gram structural anomalies plus citation mismatch indicate high risk. The paper reports neither the indicator weights nor the aggregation formula, which limits reproduction.

## What the three bands contain

The classification produced mean scores that rose with the assigned band: 21.90 percent for the 43 low-risk essays, 53.00 percent for the 23 moderate-risk essays, and 76.70 percent for the 12 high-risk essays. The authors are explicit that these proportions describe the analyzed essays and are not prevalence estimates for student populations.

Two textual patterns carry the interpretation. Moderate-risk essays tended to run long while using a narrow share of information-bearing vocabulary, which the paper treats as a signal of elaboration that did not keep pace with word count. High-risk essays more often showed broken paragraph structure and reference lists disconnected from the body. The authors also report that the three bands overlap when plotted by length and lexical density: some moderate-risk essays exceeded 2,000 words at density below 70 percent, but others had higher density, and no single threshold separated the groups. A figure legend from the early model calls the high band "AI risk" and the low band a "healthy cognition" diagnosis; the text disowns those readings and keeps only the operational risk labels.

## How stable are the links between indicators?

Robustness testing concerned outliers. The longest document reached 12.640 words, so the authors applied 95th-percentile Winsorizing with a cap of 3.012 words and compared correlation matrices with and without extreme cases. Removing extremes changed the correlation between total words and average words per paragraph from 0.85 to −0.18, and the correlation between total words and lexical density from 0.01 to −0.38. In contrast, the disengagement score's correlation with in-text citations moved only from −0.48 to −0.47, and its correlation with lexical density from −0.34 to −0.37. Rank correlations on the full data and Pearson correlations on the Winsorized data showed the same negative direction for those two pairs, at −0.60 and −0.50 for citations and −0.38 and −0.36 for density.

The authors read the stable direction as weak evidence of internal consistency, not construct validity. The score is built from these indicators, so correlation with its own components partly reflects the arithmetic. They also note that outlier treatment and coefficient type were changed together, so their separate effects cannot be identified, and no significance values are reported.

## What the model can and cannot claim

The paper separates this screening logic from binary AI-text detection, citing evidence that detectors misclassify writing by non-native English speakers and degrade when text is edited. The theoretical frame is [[cognitive-offloading|cognitive offloading]]: external tools can support learning when they free attention for analysis, and undercut it when they replace the work. The indicators are therefore read as signals on a written product that might prompt [[formative-assessment|formative assessment]], not as evidence about a student's mind.

That framing matters for disputes about [[academic-integrity|academic integrity]]. An uncited reference entry does not prove a fabricated source, and irregular style can reflect language proficiency, task genre, or habit. The authors treat [[assessment-validity|validity]] as an open question and recommend consulting experts on argument quality, interviewing students about task strategies, and using an appropriate measure of cognitive engagement. Their own analysis remains a plausibility case for [[ai-literacy|AI literacy]] support rather than a test of it.

## What this means for practice

- **Instructors.** Use the band as a reason to read an essay closely, then ask the student to verify sources, defend citation choices, and explain how generative AI entered the writing process.
- **Assessment designers.** Treat the score as one signal in a human-reviewed workflow; keep rubric criteria on argument quality and referencing, and avoid a single length or density cutoff.
- **Administrators.** Do not use these labels in misconduct proceedings or AI-use findings; the authors state the model cannot establish either.
- **Researchers.** Test the indicators against expert ratings, process data, and student interviews, and report the weights and thresholds needed for replication.

## Limitations

- The essay set covers one computer-engineering program at one university, with 78 purposively selected essays and no count of unique students.
- No independent measure of cognitive engagement or generative AI use was collected, so the core construct rests on a theoretical link.
- Classification accuracy was not tested against reference labels, detection tools, or human judges; indicator weights, aggregation rules, and significance tests are absent.
- Lexical density, n-gram variance, and citation agreement are sensitive to language background, assignment genre, and editing, and citation mismatch does not establish fabricated references.
- The venue is a young Indonesian education journal, and the authors' own editing used generative AI, so the study should be read as exploratory until replicated across programs and languages.

## Citation

Pradnya Dana, G. W., Kumara, I. M. S., & Putra, T. C. (2026). [*Inovasi model evaluasi pembelajaran untuk deteksi dini cognitive disengagement mahasiswa pada penggunaan generative AI* (Learning evaluation model innovation for early detection of student cognitive disengagement in generative AI use)](https://etdci.org/journal/jrip/article/download/5832/4513). *Jurnal Riset dan Inovasi Pembelajaran, 6*(3), 2531–2544. https://etdci.org/journal/jrip/article/download/5832/4513
