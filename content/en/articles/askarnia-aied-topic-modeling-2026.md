---
title: "Identifying Research Trends and Themes in Artificial Intelligence in Education: A Topic Modeling Approach"
created: "2026-11-30T07:41:12-05:00"
updated: "2026-11-30T07:41:12-05:00"
type: article
authors: ["Askarnia, M."]
published: "2026"
venue: "Manuscript"
sources: ['raw/papers/askarnia-aied-topic-modeling-2026.md']
source_depth: full text
confidence: high
evidence_context: educational
research_method: [bibliometric]
page_kind: [synthesis]
audience: [researchers, instructional designers, administrators]
foundations: [ai-education, teacher-role, limitations-in-aied-research, interpreting-and-applying-aied-research]
technology: [generative-ai, llm, intelligent-tutoring, learning-analytics]
methods: [quantitative-research, meta-analysis-systematic-review, research-methods-aied]
connected_concepts: [ai-education, generative-ai, llm, intelligent-tutoring, language-learning, learning-analytics, teacher-role, limitations-in-aied-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
---

> **Synthesis:** Askarnia applies Latent Dirichlet Allocation to 5,821 abstracts of peer-reviewed articles indexed in Web of Science and published between 2016 and 2025, and reports ten latent topics, each labeled from its most salient terms and from representative articles with strong topic membership. The most prevalent theme across the decade is language learning with chatbot support, which rises sharply after 2022 and stays dominant through 2025; the [[generative-ai|generative AI]] and [[llm|large language model]] topic peaks in 2021–2022 and then declines. Askarnia reads that decline as absorption into applied work rather than lost interest. The study maps what the field writes about; it says nothing about what works.

[[ai-education|AI in education]] has produced, in a decade, more literature than any manual review can read: tutoring systems, chatbots, learning analytics and generative tools, each with its own vocabulary, published across education, psychology and computer science journals. A systematic review answers a question about a bounded slice of that output; it cannot say what the whole corpus is about, which themes are crowded and which are thin. Unsupervised topic modeling offers a different kind of answer: a description of where scholarly attention sits, not of what the evidence shows.

*(Unpublished manuscript: no DOI, not peer reviewed.)*

## Key Findings

- **The corpus is 5,821 abstracts from a single index.** A keyword search of the Web of Science Core Collection returned 5,975 records. After restricting to English-language publications in four categories (Education, Psychology, Computer Science, Interdisciplinary Research) and to peer-reviewed journal articles, review articles, proceedings papers and early access articles, and after removing duplicates and records without abstracts, 5,821 articles published between 2016 and 2025 remained.
- **Ten topics, and every abstract assigned to one.** Several solutions were compared and the ten-topic model chosen on topic coherence and conceptual interpretability. Each article was labeled with its dominant topic — the one with the highest probability in that abstract — so each paper counts once.
- **The labels were read off the model, not imposed on it.** Topic names were assigned from each topic's most salient keywords and from reading representative articles with strong topic membership. The ten run from generative AI tools and LLMs, through ethics and [[intelligent-tutoring|intelligent tutoring systems]], to curriculum analytics, [[language-learning|language learning]] with chatbots, [[teacher-role|teacher perspectives]], serious games, prediction, student support and deep learning infrastructure.
- **[[language-learning|Language learning]] with chatbots is the largest theme and the fastest growing.** The topic appears most frequently across the dataset, ahead of serious games and simulations and then deep learning models and infrastructure, rises sharply after 2022, and stays dominant through 2025 with only a slight fall from its peak.
- **Generative AI's share peaks in 2021–2022 and then declines.** The topic is consistently prominent from 2016 to 2020, rises markedly across 2021–2022, then declines steadily through 2025 — while remaining among the more visible themes for the whole period.
- **Teacher-facing work grows steadily after 2022.** Technology integration and teacher perspectives climbs through the end of the corpus; intelligent tutoring systems and machine learning for prediction rise more gradually, peaking around 2024 and holding stable.
- **Two areas stay thin.** Student support and personalization is the least represented topic and grows only incrementally across the decade, as does theoretical and ethical foundations; both remain less prominent than the applied domains.
- **Some topics move in cycles rather than trends.** Curriculum design and [[learning-analytics|learning analytics]] and serious games and simulations peak around 2024 and then decline moderately; deep learning models and infrastructure peaks around 2022 before falling through 2024. A PyLDAvis projection puts the curriculum and games topics close together in the semantic space, sharing concerns with engagement, feedback and adaptive instructional design.

## How the ten topics got their names

The interpretive work happens after the model runs. LDA returns probability distributions over words, not the phrase "language learning and chatbot support." Askarnia's table shows how thin the bridge is: the language-learning topic is summarized by student, teacher, learner, chatbot, language, and the student-support topic by data, system, ml, application, human. Those lists fit the labels and would fit several others. The description printed beside them — chatbot use in ESL and foreign language learning, learner engagement and teacher support — is the author's reading of representative articles, not a model output.

That is a normal and defensible procedure, and it is where a reader should slow down. The paper reports no coherence value for the chosen solution, no table of the alternatives it rejected, and no reliability check on the labeling: no second coder, no agreement statistic. The labels are the author's, applied consistently but unchecked. When the trends describe movement between themes, the themes are these interpreted categories rather than the latent dimensions themselves.

## Why generative AI's share falls while the field grows

The declining generative AI topic is the finding most easily misread, and the assignment rule explains why. Because each abstract goes to its single highest-probability topic, an article about a ChatGPT-supported conversation in an English class can land in the generative AI topic or in the language-learning topic; a small shift in vocabulary moves it. A falling share therefore records reclassification as readily as reduced activity.

Askarnia argues for the substantive reading: generative AI was absorbed rather than displaced. The post-2022 rise of the language-learning topic and the steady climb of teacher perspectives through 2025 are where the generative work went, as the field moved from conceptual discussion of a new technology toward classroom-ready applications. The two readings are not exclusive, and the data cannot separate them. What the trajectory establishes is that in this corpus generative AI stopped being a subject in its own right and became a component of other subjects — a claim about how the field organizes its writing.

## What the map is a map of

Every boundary in the corpus becomes a boundary in the findings. The search ran in one index, in English, across four subject categories, with keyword queries built from "AI in education," "artificial intelligence," "generative AI," "ChatGPT," "AIED," "AI literacy" and "AI tools in classrooms." Work indexed elsewhere, in other languages, or framed without those terms is absent from the map, and the paper says so: abstracts emphasize conceptual framing over implementation detail, and the corpus privileges established academic discourse over early-stage and region-specific work — the coverage bias that [[limitations-in-aied-research|AIED's limitations literature]] keeps documenting.

The 2016 start sets the baseline too: ten years covers the rise of the field's current vocabulary but not its [[intelligent-tutoring|intelligent tutoring]] inheritance, which the paper treats as the mature stream against which newer topics are read. The last year is incomplete, since articles indexed later in 2025 were unavailable at extraction — a caution applied to 2025 frequencies, not to topic composition.

## What this means for practice

- **Researchers positioning a study.** Use the map to see where attention is concentrated rather than where evidence is needed. A crowded topic is crowded with claims, not with settled findings; a thin one is thin on designs, which is an opportunity only if you can supply the comparison the area lacks.
- **Instructional designers and developers.** If you are building student support, personalization or predictive analytics, expect a sparse comparable literature: few designs to borrow, few evaluation templates to reuse. Budget for primary design work rather than adaptation.
- **Administrators and policymakers.** Frequency is not quality. A topic's size measures how many abstracts use its vocabulary, so it cannot tell you which tools have been shown to help learners; treat the trend lines as a map of the field's interests, not of its results.
- **Anyone reading a trend claim.** Ask for the corpus, the index, the year range, the number of topics, and how the labels were assigned. Those choices produce the trend more than the data do.

## Limitations

- The study reports no outcome data. Topic proportions and trajectories describe publication patterns, so nothing here establishes that any approach improves learning; the paper's applications are to research agenda setting, design priorities and policy.
- It is an unpublished manuscript with no DOI and no peer review, so the analysis has not been through external methodological checking.
- Prevalence and trend figures appear only in charts. The text names the ordering — language learning first, then serious games, then deep learning, with student support last — but prints no per-topic percentages, no per-year counts and no coherence score, so the rankings cannot be recomputed.
- Assigning each abstract one dominant topic compresses papers that mix concerns and makes the generative AI decline partly a classification artifact, as the absorption argument concedes.
- The corpus is English-language Web of Science only, built from abstracts rather than full texts; work outside that index, in other languages, or in practitioner venues is missing, and 2025 is incomplete at extraction.
- The model is static. Temporal change is read from year-by-year shares of one fitted model rather than from a dynamic topic model, so a topic's internal vocabulary could shift without its label changing, and the trends are coarser than the years suggest.

## Citation

Askarnia, M. (2026). *Identifying Research Trends and Themes in Artificial Intelligence in Education: A Topic Modeling Approach*. Unpublished manuscript.
