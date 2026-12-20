---
title: "CoDeRS: a computing degree program recommender system using machine learning algorithms"
created: "2026-12-20T17:51:57-05:00"
updated: "2026-12-20T17:51:57-05:00"
published: "2026-07-01"
type: article
authors: ["Christian Alexandra Rances", "Rassel Aviel Sipe", "Sherwin Baris", "Adrian Lopez", "Asia Dominic Rosaldo", "Rex Bringula", "Saida Ulfa"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1874202"
source_url: "https://doi.org/10.3389/frai.2026.1874202"
evidence_context: educational
page_kind: [evaluation]
research_method: [system development, user study]
methods: [quantitative-research, usability-research]
discipline: [cs education]
level: [higher ed, secondary]
audience: [administrators, curriculum designers, educational technology developers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [career-development-and-readiness]
technology: [recommender-systems-and-learning-paths, machine-learning, educational-nlp]
ethics: [explainable-ai, trust]
sources: ["raw/papers/rances-coders-computing-degree-program-recommender-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [career-development-and-readiness, cs-education, educational-nlp, explainable-ai, higher-ed, human-ai-collaboration, human-in-the-loop-ai, machine-learning, privacy, quantitative-research, recommender-systems-and-learning-paths, secondary-education, trust, usability-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Rances et al. (2026) report the development and initial evaluation of CoDeRS, a web-based [[recommender-systems-and-learning-paths|recommender system]] that suggests a computing degree program from a senior [[secondary-education|high school]] student's hobbies, interests, career aspirations, academic records, and Big Five personality type. The software was built through a six-stage prototype process and combines [[machine-learning]] classification of open-ended profile text, [[educational-nlp|natural language processing]] of aspirations, content-based filtering of grades and national test scores, and cosine similarity on personality traits, with majority voting across the signals. The authors frame the tool as [[career-development-and-readiness|career guidance]] for students whose attributes may not match their program choice. A [[usability-research|usability study]] with twenty senior high school students covered reliability, user experience, and satisfaction through [[quantitative-research|quantitative]] ratings alongside accuracy of 81.6%, and the authors describe the dashboard output as [[explainable-ai|explainable]]. Participants reported high [[trust]] in the output yet many hesitated to act on it. The evidence is an initial single-institution study: the model learned from one university, the sample was small, and no follow-up tracked enrollment. The authors position the tool as a [[human-ai-collaboration|decision-support]] aid rather than an authority.

## Key Findings

1. The system produces a single degree recommendation by combining three algorithms through majority voting.
2. Open-ended questions about hobbies, interests, and aspirations supplied profile signal that fixed option lists usually discard.
3. Academic records and national test scores were matched against the grade profiles of current computing students.
4. Personality matching on Big Five scores contributed to the recommendation alongside the academic and text signals.
5. Participants found the interface easy to navigate and easy to use, and most accepted the recommendation.
6. Users reported trust in the output yet a sizable share remained hesitant to act on it.
7. Accuracy on a held-out test split exceeded precision, while recall was higher than both.

## Building the recommendation engine

CoDeRS was assembled through a six-stage prototype process that moved from requirement gathering and a paper quick design to a working prototype and launch. The reference dataset came from 352 computing students at one university in Manila, against a Slovin's formula target of 333 (N = 2,000; e = 0.05). It spanned Information Technology (236), [[cs-education|Computer Science]] (102), Data Science (6), Animation (4), and Game Development (4). Profiles were preprocessed into a corpus of 26 unique words with a total word count of 663. Academic inputs were Math, Science, and English grades plus NCAE and NAT scores, converted to ordinal bands by rule-based discretization; the personality module used the 46 items of the OCEAN inventory. Three signals then vote: a Multinomial Naive Bayes classifier on profile text, content-based filtering on academic bands, and cosine similarity on personality vectors. A degree is recommended when at least two algorithms agree, and the dashboard shows how the system reached its result.

## What the evaluation showed

Twenty senior high school students from a university in Manila tried the deployed system in a purposive sample across all six strands. On usability, 85.7% of respondents reported that moving between modules was easy and 81% felt comfortable using the software, while 69.1% strongly agreed that the software required minimal effort. On relevance, 71.5% agreed that the output aligned with their interests and goals, 76% considered the recommendation reliable and helpful, and 76.2% trusted the output; 62% said they would consider following it, 66.7% would recommend it to peers, and 52.4% expected to keep using it. Performance on the held-out 30% of the reference data reached 81.6% accuracy, 84.2% recall, and 77.9% precision. The authors read the pattern as favorable evidence on both criteria, and the [[usability-research|usability]] ratings as a sign that the interface suited first-time users.

## Mechanisms, evidence, and tensions

Hybrid filtering and deep learning were excluded because the dataset lacked user interaction data and the attribute set was modest, and the authors argue that the chosen methods need less training data, are easier to verify, and keep recommendations transparent. That [[explainable-ai|explainability]] is the feature the paper leans on when it claims trust.

The sharpest tension sits between endorsement and action. Most participants said they would consider the recommendation and two-thirds would recommend the tool to peers, yet about 40% hesitated to follow it. The authors suspect the model omits attributes that shape Filipino students' choices, including scholarship availability, kinship patronage, and school reputation. They flag that training data came from one institution, that grade indicators reflect school quality and access, and that recommendations could steer students toward or away from programs. Their prescription is [[human-in-the-loop-ai|human oversight]]: the output guides a conversation and should never replace student or counselor judgment in [[higher-ed|higher education]].

## What this means for practice

- **Administrators.** Treat the system as an advising supplement, audit its training data for single-institution bias, and publish how student records are handled before piloting at scale.
- **Curriculum designers.** Ask open-ended interest and aspiration questions rather than fixed option lists.
- **Educational technology developers.** Combine several simple, inspectable signals with visible reasoning.
- **Learners.** Use the recommendation as a starting point for a conversation with a counselor and family rather than as a final decision.
- **Researchers.** Replicate the build outside one institution, add socio-economic and external attributes, and track whether students actually enroll in the recommended program.

## Limitations

- The reference dataset came from 352 computing students at one university in Manila, so outputs reflect that institution's profiles and context.
- Usability evidence rests on 20 senior high school students selected purposively, with participation limited by class schedule and policy constraints.
- The evaluation captured perceived quality and held-out accuracy only; no follow-up checked enrollment, persistence, or satisfaction.
- Data Science, Animation, and Game Development were represented by 6, 4, and 4 students, thinning the reference profiles for those programs.
- The system omits hybrid filtering and deep learning, and the survey instrument was researcher-made.
- Academic indicators reflect school quality and access to resources, and [[privacy|data privacy law]] prevents sharing the dataset, which limits replication.

## Citation

Rances, C. A., Sipe, R. A., Baris, S., Lopez, A., Rosaldo, A. D., Bringula, R., & Ulfa, S. (2026). [CoDeRS: a computing degree program recommender system using machine learning algorithms](https://doi.org/10.3389/frai.2026.1874202). Frontiers in Artificial Intelligence, 9, 1874202.
