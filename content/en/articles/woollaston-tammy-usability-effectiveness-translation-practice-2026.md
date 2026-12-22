---
title: "TAMMY: Usability and effectiveness of a translation practice chatbot for Japanese EFL learners"
created: "2026-12-21T22:53:24-05:00"
updated: "2026-12-21T22:53:24-05:00"
published: "2026-03-16"
type: article
authors: ["Steven Woollaston", "Brendan Flanagan", "Patrick Ocheja", "Yiling Dai", "Hiroaki Ogata"]
venue: "Research and Practice in Technology Enhanced Learning"
doi: "10.58459/rptel.2027.22003"
source_url: "https://doi.org/10.58459/rptel.2027.22003"
evidence_context: educational
page_kind: [evaluation]
research_method: [user study]
methods: [mixed-methods-research, quantitative-research]
discipline: [language learning]
level: [secondary]
audience: [instructors, researchers, educational technology developers]
pedagogy: [scaffolding, student-engagement]
technology: [conversational-ai, llm, technology-acceptance-model]
assessment: [feedback, learning-gains]
sources: ["raw/papers/woollaston-tammy-usability-effectiveness-translation-practice-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-feedback-quality, conversational-ai, feedback, formative-assessment, hallucination-risk, language-learning, learning-gains, llm, mixed-methods-research, quantitative-research, scaffolding, student-engagement, technology-acceptance-model, usability-research]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Woollaston et al. (2026) evaluate TAMMY, an [[llm|LLM]]-powered [[conversational-ai|conversational agent]] built for Japanese to English translation practice in EFL classrooms. The system supplies iterative hints and [[feedback]] instead of model answers, and asks whether that [[scaffolding]] can be delivered reliably by a chatbot. A [[mixed-methods-research|mixed-methods]] evaluation follows a voluntary deployment through chatlog analysis, a questionnaire adapted from the extended [[technology-acceptance-model|technology acceptance model]] and pre-post school test scores analyzed [[quantitative-research|quantitatively]]. Tammy's responses were judged valid in almost all cases, and about two-thirds of translation attempts ended accurately. Those signals did not reach [[learning-gains|proficiency gains]], because high-use and low-use students improved by similar amounts. Learners called the bot friendly and easy to use, yet their [[student-engagement|intention to continue]] was neutral. The authors conclude that a specialized translation bot complements instruction, and that valid responses alone do not guarantee pedagogical success.

## Key Findings
1. **Tammy's replies were accurate and contextually appropriate in nearly all interactions**, according to an LLM classifier and two human raters.
2. **About two-thirds of translation tasks ended accurately**, while a third failed or were abandoned.
3. **Learners found Tammy friendly and easy to use but rated usefulness, accuracy and reliability lower**, and intent to continue was neutral.
4. **Usage volume showed no association with change in English proficiency** on school tests.
5. **Learners praised patient explanations but asked for faster, more stable performance and clearer first hints.**
6. **Hands-on use shifted impressions of AI tools**, though familiarity with generative AI started low.

## Design and evaluation context

Tammy was built through participatory design with Japanese [[secondary-education|high school]] English teachers, runs on Google's gemini-1.5-flash, and uses a Gradio interface fed by Google Sheets. The temperature parameter was set to 0.2 to reduce [[hallucination-risk|hallucination]], and the prompt limits replies to a maximum of 50 words while requesting hints instead of translations. Content was 200 Japanese and English sentence pairs at CEFR B1 from a common senior high school textbook. The site was a co-ed public high school known for strong academic performance: two advanced classes of 50 students aged 16 to 18 preparing for university entrance exams that include translation. Use was voluntary, and 31 students returned the questionnaire. After cleaning, chatlogs held 3559 interactions in 226 unique user sessions and 1006 translation tasks. These data make this a [[usability-research|usability]] study of [[language-learning|language learning]] technology.

## Response validity and guidance

An open-source local model (Llama3.3:70b) classified all 3559 interactions, and 96.5% (n=3432) were judged valid, leaving 3.5% (n=125) invalid. Two researchers coded a random sample of 100 and reached substantial agreement (Cohen's kappa 0.662, 95% CI [0.042, 1.000]); all three raters agreed moderately (Fleiss' kappa 0.490, 95% CI [0.377, 0.603]). Invalid replies drifted off task, ignored the learner, slipped out of the requested language, gave a full translation instead of a hint, repeated or contradicted advice, or stopped after API safety filters. These cases show how [[ai-feedback-quality|feedback quality]] can fail even when a reply sounds appropriate.

Guidance succeeded less often. Of 1006 translation tasks, 643 (63.9%) ended in an accurate translation, 310 (30.8%) were unsuccessful and 53 (5.3%) showed no attempt. Raters agreed moderately on success (Cohen's kappa 0.504, 95% CI [0.330, 0.678]; Fleiss' kappa 0.441, 95% CI [0.340, 0.541]). Many failures occurred when learners stopped responding, and some found the first hint too vague, prompting a recommendation for progressive hints and feedback matched to a learner model.

## Acceptance and the proficiency result

On the extended acceptance model, perceived ease of use averaged 4.70, perceived usefulness 4.20, enjoyment 4.29, attitude 4.39 and intention to use 3.27. Impression items were highest for friendliness (4.23) and lower for usefulness (3.93), accuracy (3.83) and reliability (3.63). Familiarity with generative AI was moderate (3.50), and belief that chatbots teach English better than human teachers was low (3.37). Agreement that impressions of AI had changed since using Tammy reached 4.76. Open responses credited patience and clear corrections; top improvement requests were slow or failing performance, retyping, and unclear first feedback.

The test compared school assessments before and after about four months, converted to z-scores. At the median of 40.5 interactions, the high-use group (n=19) and low-use group (n=24) did not differ: mean change was 0.03 (SD=1.02) and -0.06 (SD=0.83), t(41)=0.34, p=0.74, Cohen's d=0.10. The authors attribute the null result to voluntary use, the short window, and a mismatch between a translation tool and broad school tests. They suggest chatlogs could serve [[formative-assessment]] and that optional tools must earn motivation through visible benefit.

## What this means for practice

- **Instructors.** Assign translation drills for homework inside a flipped classroom, then mine chatlogs for common errors to plan mini-lessons; use it to supplement instruction.
- **Instructional designers.** Replace one-shot hints with progressive tiers, and adapt granularity when errors recur, because vague first hints left some learners stuck.
- **Educational technology developers.** Treat speed and stability as learning features: slow replies, bugs and lost chat history were the top improvement requests and eroded reliability, which [[educational-technology-developers|teams building educational tools]] should log.
- **Researchers.** Pair chatbot use with standardized proficiency tests and controlled comparisons, and analyze chatlogs qualitatively to explain engagement.

## Limitations

- The sample was 50 students in one academically strong Japanese high school, with proficiency from CEFR A2 to B2 as reported by teachers, so generalization is limited.
- Use was voluntary, which made exposure uneven; only 31 students answered the questionnaire, and some appeared to straight-line their responses.
- Proficiency outcomes came from regular school assessments rather than standardized tests, and the comparison used usage groups rather than randomized assignment.
- Inter-rater agreement was moderate, and the LLM classification of thousands of interactions may miss nuance.
- Tammy relied on a proprietary model (gemini-1.5-flash) and a fixed prompt, which limits replication as models change.

## Citation

Woollaston, S., Flanagan, B., Ocheja, P., Dai, Y., & Ogata, H. (2026). [TAMMY: Usability and effectiveness of a translation practice chatbot for Japanese EFL learners](https://doi.org/10.58459/rptel.2027.22003). Research and Practice in Technology Enhanced Learning, 22, 003.
