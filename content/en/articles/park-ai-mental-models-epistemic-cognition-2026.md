---
title: "How Students' Mental Models of AI Shape Their Epistemic Cognition of AI-Generated Results: Source and Justification"
created: "2026-12-03T02:10:00-05:00"
updated: "2026-12-15T15:30:00-05:00"
type: article
authors: ["Hyunuk Park", "Toni K. Rogat"]
venue: "Proceedings of the International Conference of the Learning Sciences (ICLS 2026)"
published: "2026"
evidence_context: educational
foundations: [ai-literacy, critical-thinking, information-and-media-literacy]
pedagogy: [prior-knowledge]
technology: [generative-ai]
assessment: [evaluative-judgment]
methods: [qualitative-research]
level: [higher ed, undergraduate]
audience: [instructors, curriculum designers, researchers]
page_kind: [evaluation]
research_method: [interviews]
sources: ["raw/papers/park-ai-mental-models-epistemic-cognition-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-03"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Park and Rogat (2026) interviewed eight [[higher-ed|university]] students about how they judged the source and justification of an AI-generated answer to a deliberately open question about banning [[generative-ai|generative AI]] in schools. Two mental models of how AI works organized everything else: a *web-scraping* model, in which the system searches and assembles Internet content, and a *training-dataset* model, in which curated data and probabilistic generation produce the output. Both groups doubted the answer's reliability and its justification, but for different reasons. Web-scraping students located the problem in the Internet as a source and wanted AI to disclose its sources; training-dataset students located it in human decisions about training data and in the gap between a plausible sequence of probable words and actual evidence. The authors read [[ai-literacy|AI literacy]] as trans-disciplinary general knowledge that shapes [[critical-thinking|epistemic reasoning]] wherever AI is met.

*[[qualitative-research|Qualitative]] interview study with eight students at one Midwestern university, recruited through a flyer restricted to students with AI experience in learning: three STEM majors ([[cs-education|computer science]], computer engineering, information technology) and five non-STEM majors (education, biomedical health, psychology), two of them graduate students and the other six [[undergraduate-education|undergraduates]]. Interviews ran 39 minutes to 1 hour 5 minutes (average 49 minutes) and were thematically analyzed, with inter-coder reliability of κ = 0.82 on three transcripts.*

## Key Findings

1. **Two mental models split the sample.** Students describing AI as scraping and integrating Internet content reasoned differently from students describing curated training datasets, fine-tuning, and statistically probable word selection, and that difference organized how each group judged the output.
2. **The web-scraping model turned reliability into a sourcing question.** These students named the Internet as AI's primary and only source, attributed errors to unreliable web content, and said adequate justification would require the system to disclose where its claims came from.
3. **The training-dataset model turned reliability into a process question.** These students pointed to human choices in curating data, to embedded bias and intent, and to the absence of comprehension behind the output: the answer was a plausible arrangement of probable words, not evidence.
4. **Skepticism was the norm, not credulity.** Most participants judged the AI-generated answer insufficiently justified; two acknowledged that the system supplied explanations with its claims but doubted the credibility and evidentiary basis of those explanations.
5. **Discipline tracked the model, with one exception.** STEM majors generally held the elaborated training-dataset model and non-STEM majors a partial one, but a single non-STEM participant with extensive AI experience reasoned at the STEM level, which is the case the authors use to argue that AI literacy is not confined to a discipline.
6. **The models changed the epistemic aims, not just the verdict.** Read through the AIR framework of aims, ideals, and reliable processes, web-scraping students pursued accuracy verification while training-dataset students added bias and human-intention checks to what a good evaluation must establish.

## A short study with a deliberately open task

The design is small and the authors do not overclaim it. Eight students were interviewed remotely about their general AI experience and their understanding of how AI produces answers, and were then given an ill-structured question — whether schools should ban or encourage generative AI in learning — followed by an AI-generated response that gave four reasons for integration, four against, and a proposed balanced approach. Participants evaluated the response and explained their thinking about its source and its justification. Open scenarios of this kind are used in epistemic cognition research because they expose how people handle competing claims rather than whether they can recall a correct answer.

The analytic frame comes from epistemic cognition rather than from [[trust|trust]] research. The authors draw on models that treat knowledge and knowing as separable dimensions, and on the AIR framework's aims and values, epistemic ideals, and reliable processes, to argue that the two mental models amount to qualitatively different epistemic profiles rather than different levels of the same judgment. Coding was inductive and focused on the source and justification dimensions.

## Two models of a black box

The web-scraping model is a search-engine [[metaphors-and-analogies|analogy]]. Students in this group described a system that searches, collects, and integrates material from the Internet, and although they could not name the sources it draws on, they treated the web as the origin of both its range and its errors. One participant put the consequence plainly: ChatGPT takes information that is already on the Internet, not everything on the Internet is correct, and anyone can publish there, so a response pulled from it carries the risk of misinformation. The remedy that follows from this model is transparency about sources.

The training-dataset model adds the parts the analogy omits. These students distinguished curated datasets and [[llm-training-and-fine-tuning|fine-tuning]] from indiscriminate web collection, and described generation as probabilistic, using terms such as "statistically" and "mathematical algorithm". That model supports a different set of concerns: which human decisions selected the data, what intentions or biases those decisions embedded, and why a fluent answer is not the same thing as a justified one. One student's reference to a model refusing to discuss a political event is used to show how the model licenses reasoning about programmed constraints rather than only about web reliability.

## What the models change about justification

The important result is that both groups reached a skeptical verdict and the verdict concealed different reasoning. A web-scraping student can reject an answer because the Internet is unreliable and still accept that the system "justifies" its claims in the thin sense of attaching an explanation to each one. A training-dataset student rejects the justification at a deeper level, because the mechanism that produced the explanation is the same mechanism that produced the claim. The first student asks for citations; the second asks what the system could possibly know.

That difference is the paper's practical contribution. AI literacy, on this account, is not a list of output-checking habits but [[prior-knowledge|prior knowledge]] about how the system works, and it functions across domains wherever AI is encountered. The authors argue that teaching it may therefore improve [[evaluative-judgment|evaluative judgment]] regardless of a student's major, and that research on epistemic cognition should attend to general knowledge about AI alongside domain expertise.

## What this means for practice

- **Instructors.** Teach the mechanism, not only the checklist. Students who understand training data and probabilistic generation ask different, harder questions about an answer than students who understand AI as search, and the difference shows up in what they accept as justification.
- **Instructors.** Ask students to give both accounts — where the claim came from and how it was produced — before judging an AI answer. The two questions surface different weaknesses, and a class that can only answer the first will treat source disclosure as the whole of verification.
- **Curriculum designers.** Treat AI literacy as general knowledge taught across the curriculum rather than as a computer science topic. The one non-STEM student who reasoned like a STEM major is the authors' evidence that the understanding is learnable outside a technical major.
- **Researchers.** Measure students' mental models of AI alongside their trust or verification behavior. Two students can reject the same answer for incompatible reasons, and an outcome measure that records only the rejection cannot tell them apart.

## Limitations

- The sample is eight self-selected students with prior AI experience at one Midwestern university, so the two models are an analytic distinction rather than a population estimate.
- Participants responded to a single ill-structured scenario and one AI-generated answer, and the authors do not test whether the models hold across tasks or models.
- The study captures what students say about source and justification in an interview, not what they do when verifying an answer in their own work.
- Inter-coder reliability was established on three transcripts before the remaining interviews were coded, which bounds how much agreement the κ value certifies.
- Two of the eight participants were graduate students, so "students" in the findings spans undergraduate and graduate reasoning without separating them.

## Citation

Park, H., & Rogat, T. K. (2026). How students' mental models of AI shape their epistemic cognition of AI-generated results: Source and justification. *Proceedings of the International Conference of the Learning Sciences (ICLS 2026)*, 1923–1927.
