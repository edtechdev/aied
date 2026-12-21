---
title: "Multimodal Engagement and Sentiment Analytics in Health Science Education: A Learning Analytics Framework Integrating AI and Pedagogical Theory"
created: "2026-12-21T18:45:37-05:00"
updated: "2026-12-21T18:45:37-05:00"
published: "2026-02-10"
type: article
authors: ["Hao Fang", "Aiwei Mu", "Guosheng Xing", "Xingyu Chen", "Seng Yue Wong"]
venue: "The International Review of Research in Open and Distributed Learning"
doi: "10.19173/irrodl.v27i1.8868"
source_url: "https://doi.org/10.19173/irrodl.v27i1.8868"
evidence_context: educational
page_kind: [evaluation]
research_method: [system development]
methods: [quantitative-research]
discipline: [medical education, professions education]
level: [higher ed]
audience: [researchers, instructors, learning analytics designers]
pedagogy: [student-engagement, cognitive-load-theory, self-regulated-learning, community-of-inquiry]
technology: [learning-analytics, multimodal, affective-computing, sensor-and-gaze-analytics]
ethics: [privacy]
sources: ["raw/papers/fang-multimodal-engagement-sentiment-analytics-health-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [adaptive-learning, affective-computing, bias-mitigation, cognitive-load-theory, community-of-inquiry, educational-nlp, explainable-ai, learning-analytics, multimodal, privacy, self-regulated-learning, sensor-and-gaze-analytics, student-engagement]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Fang, Mu, Xing, Chen, and Wong (2026) test whether a [[multimodal|multimodal]] [[learning-analytics|learning analytics]] framework infers emotion and engagement in online health science courses more reliably than facial recognition or text sentiment alone. The [[affective-computing|affective computing]] pipeline pairs convolutional classifiers of facial expression and behavioral [[student-engagement|engagement]] with a fine-tuned transformer that reads written course feedback, then merges the three outputs through a rule-based engine. Both vision models clear the 92% validation accuracy the authors report, and the merged profiles yield four learner typologies, including a substantial group whose faces read as disengaged while their writing reads as positive. [[community-of-inquiry|Community of inquiry]], [[cognitive-load-theory|cognitive load theory]] and [[self-regulated-learning|self-regulated learning]] supply the interpretation of why affect and attention can diverge. The paper is a technical demonstration of a reusable pipeline rather than a classroom trial: datasets were pooled from public image collections, session recordings and a survey, consent and [[privacy]] safeguards are described briefly, and no learning outcome, dashboard trial or replication is reported.

## Key Findings

1. Combining facial, gaze and text signals sorts learners into behavior profiles that no single channel would produce.
2. Convolutional networks separated five facial emotion categories and two engagement states at high validation accuracy.
3. Engagement classification generalized slightly better than emotion classification on held-out images.
4. A fine-tuned transformer read sentiment in course feedback well enough to separate positive, neutral and negative comments.
5. Rule-based fusion produced four learner typologies, including a group that appeared visually disengaged while writing positively.
6. A check on wellness service comments showed the sentiment model drifting toward neutral and missing strong ratings at both ends.

## How the pipeline is assembled

Online courses remove the room-level cues instructors normally read, so the authors assemble three datasets to recover them. The facial collection holds 10,000 grayscale images over five emotion categories, and a second set relabels 4,000 images as engaged or disengaged from attention span, head orientation, gaze direction and facial focus, putting the behavioral signal close to [[sensor-and-gaze-analytics|gaze and sensor analytics]] rather than to self-report. A survey of 1,825 MOOC students yields feedback on course structure, usability and engagement, of which 1,667 responses survive filtering and feed the text model as [[educational-nlp|educational NLP]]. A three-block convolutional network classifies emotion and engagement in separate models, a fine-tuned BERT base model classifies sentiment, and augmentation raises the image pool to 60,000 samples. A rule-based engine then flags disagreement above confidence thresholds of 85%.

## What the models and the fusion produced

The emotion network reached 96.3% training accuracy and 92.5% validation accuracy at epoch 180, finishing at F1 = 0.91 with macro accuracy of 92.4%; precision for the happy class reached 97.2%, while sad and disgust overlapped by 13%. The engagement network did slightly better, at 94.1% accuracy and F1 = 0.93, with disengagement sensitivity of 92.7%. Grad-CAM images showed the networks attending to eyes, eyebrows and mouth, a modest [[explainable-ai|explainability]] claim resting on attention maps. A live webcam check on over 500 blind samples returned correctness above 90%. The sentiment model returned F1 = 0.87 at 88.1% accuracy, with residual confusion between positive and neutral wording. Pooling 1,000 joint predictions yielded four clusters: fully engaged at 34%, visually disengaged but cognitively engaged at 21%, visually attentive with negative sentiment at 18%, and fully disengaged at 27%. A weak association between reported engagement and facial focus (r = 0.31, p < 0.01) is offered as support for combining channels.

## The wellness feedback check

A separate check scores 200 validated comments about student wellness services from the SMILE-College dataset with a multilingual sentiment model, mapping star ratings onto dissatisfied, neutral and satisfied labels. The model over-predicts neutral: only 7 out of 10 actual five-star comments were labeled correctly, with 3 pushed to four-star, and strong ratings in both directions collapsed toward the middle. This is the study's direct health education evidence, and its thinnest part: an external subsample, a general purpose rating model, a coarse three-way scheme.

## What the typologies can and cannot carry

The authors read divergence through cognitive presence in the community of inquiry model, extraneous load in cognitive load theory, and emotion suppression as a self-regulated strategy. Those readings are plausible and undecidable at once: the same flat expression supports deep cognitive presence and overload. Because cluster boundaries come from rules applied at a confidence threshold, a misclassified face or misread sentiment can move a learner into another category, and no evidence shows that acting on a cluster changes what a learner does next. That next step is the kind [[adaptive-learning]] systems would attempt.

## What this means for practice

- **Instructors.** Treat a disengagement flag as a prompt to check in, because the visual and textual branches disagree often enough to matter.
- **Learning analytics designers.** Report cross-modal discordance beside any engagement score, and publish the confidence threshold behind it.
- **Educational technology developers.** Ship label mappings and thresholds with the model files so dashboards show their reasoning.
- **Researchers.** Add a learning outcome, an internal unimodal comparison and a [[bias-mitigation|fairness audit]] across cultural and linguistic groups.
- **Institutions.** Settle consent, retention and camera policy for affective monitoring before a pilot, not after.

## Limitations

- The sample is English-speaking, computer-literate [[higher-ed|university]] students with established internet access, and the authors note that cultural variation in facial expressiveness can depress detection.
- The visual and textual datasets come from different sources, and the paper never shows that merged profiles link records from the same learners.
- The health education evidence rests on a subsample of 200 comments, and no classroom trial, learning outcome or replication appears anywhere in the study.
- Accuracy comparisons cite prior literature rather than internal baselines, and fairness-aware training is left as future work.
- Respondent counts differ between abstract and results, and one section opens with a stray text-generation attribution, so the pipeline claims need independent checks.

## Citation

Fang, H., Mu, A., Xing, G., Chen, X., & Wong, S. Y. (2026). [Multimodal Engagement and Sentiment Analytics in Health Science Education: A Learning Analytics Framework Integrating AI and Pedagogical Theory](https://doi.org/10.19173/irrodl.v27i1.8868). The International Review of Research in Open and Distributed Learning, 27(1), 155-179.
