---
title: "Using Without Understanding: How Awareness, Routine Ambient Services, and Generative AI Use Shape AI Literacy"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-30"
type: article
authors: ["Tsang, S. J."]
venue: "Arts, Communication & Digital Media"
doi: "10.68791/acdm202601005"
source_url: "https://j.starnexus.press/acdm/article/download/66/23"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [adult learning]
audience: [instructors, instructional designers, administrators, researchers]
foundations: [ai-literacy, critical-thinking]
pedagogy: []
technology: [generative-ai, llm]
assessment: []
ethics: [equity-in-ai-education]
sources: ["raw/papers/tsang-using-without-understanding-ai-literacy-2026.md"]
confidence: low
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Tsang (2026) asked whether using AI teaches people about AI. A quota survey of 1,605 Hong Kong adults measured four things: how many AI-equipped products they recalled using, use of routine ambient services such as navigation feeds and recommendations, use of eight [[generative-ai|generative AI]] platforms, and an eight-item objective literacy test. Only 18.9% reported three or more AI-equipped products, while average ambient use covered three to four service categories. Awareness and ambient use were positively associated with literacy, but generative AI use was associated with higher literacy only among respondents low in ambient use. Among heavier ambient users that association vanished. **The interaction is the paper's central claim,** resting on one cross-section and a short factual test. Men reported more ambient use and women more generative use.

## Key Findings

1. **Recognized AI use is narrow.** 81.1% of respondents reported using two or fewer AI-equipped products in the past week.
2. **Background use is broad.** Mean reported use was 3.45 on a five-point scale across seven ordinary service categories.
3. **Ambient use runs ahead of generative use.** The same scale produced 3.45 for ambient services and 2.25 for the eight generative platforms.
4. **Awareness tracks literacy.** With demographics controlled, subjective awareness was positively associated with test scores.
5. **Generative use alone was negatively associated with literacy.** The coefficient ran the other way from the hypothesis.
6. **Heavy ambient immersion erased the generative benefit.** For low ambient users the association was positive and substantial; for high ambient users it was not significant.
7. **Gender split by modality, not by literacy.** Men reported more ambient use, women more generative use, and gender did not predict awareness or test scores.

## The survey

Data came from a compensated Qualtrics panel of Hong Kong residents in February 2026, with quotas on age and gender and slight relaxation for respondents aged 55 and over. The final sample was 1,605: 880 women (54.8%), mean age 43.4 (SD 15.28, range 18 to 81), 99.4% with at least secondary schooling and 67.2% with a bachelor's degree or higher. Subjective AI awareness was a single behavioral count: how many products equipped with AI features the respondent had used in the past week, on a scale from none to seven or more (mean 2.69). Routine ambient use was a seven-item index covering virtual assistants, navigation, weather, social media, streaming, online shopping, and smart devices (mean 3.45, alpha .79). Use of [[generative-ai|generative AI]] platforms averaged frequency across ChatGPT, Claude, Copilot, DeepSeek, Gemini, Grok, Perplexity, and Poe (mean 2.25, alpha .86). Literacy was an eight-item multiple-choice test adapted from Pew Research Center items, covering how [[llm|large language models]] generate text, how deepfakes are made, and which applications are deterministic rather than probabilistic (mean 4.78 of 8, SD 2.24). That test is the study's measure of [[ai-literacy|AI literacy]]. Analysis used hierarchical regressions with demographics in the first block.

## Awareness and use diverge

On the awareness count, 13.6% reported no AI-equipped product, 37.5% one, 30.0% two, and 12.1% three; the remaining categories were small. On the ambient index the same respondents averaged three to four categories, with navigation reported by a substantial majority and virtual assistants by more than half. Generative platform use was moderate: ChatGPT had the highest mean (2.77), then Gemini (2.62) and DeepSeek (2.58), and Gemini had the largest share of frequent users at 31.5%. Tsang flags the limit of this comparison herself: the measures capture different behaviors and are aggregated, so the gap does not prove respondents failed to recognize AI in the services they use. It does show that self-reported AI-product use is a poor proxy for exposure.

## What predicts literacy, and the interaction

Among demographics, only education predicted literacy. Awareness added a positive coefficient, and so did ambient use, but generative use entered with a negative one. The interaction between generative and ambient use was negative: at one standard deviation below the ambient mean, generative use was associated with higher literacy (b = .90, 95% CI [.70, 1.11]); at one standard deviation above, the association was not significant (b = -.21, p = .125). Tsang reads this as evidence that frictionless background automation neutralizes the learning value of an explicit tool: when generative platforms are one more invisible layer, they discourage [[critical-thinking|critical thinking]] rather than invite inquiry. The study cannot show that process, because it has no observation of use and no time dimension.

## The divide the results imply

The paper frames itself inside the two-level [[equity-in-ai-education|digital divide]]: access first, then the skills to use what is accessed. Age was a negative predictor of awareness, ambient use, and generative use, while education and income were positive for all three, which is the familiar stratification pattern. Gender behaved differently by modality. Tsang suggests, as an interpretation rather than a tested mechanism, that men may accumulate passive utilities while women adopt interactive tools, and she draws an equity concern from it: different modalities may carry different kinds of task autonomy and labor. Her policy conclusion is that literacy work should target understanding of the mechanism, not operational access, and she notes that formal education was the only demographic variable that predicted test scores.

## What this means for practice

- **Instructors.** Test what students know about how a model produces text before teaching prompting, since frequency of use did not translate into understanding in this sample.
- **Instructional designers.** Build activities that make background automation visible, such as comparing a recommendation with a search result, rather than adding another generative tool.
- **Administrators.** Treat staff AI training as conceptual, not procedural: the study's literacy gap appeared even among frequent users.
- **Researchers.** Use behavioral logs and longitudinal designs, because a single count of recognized products and an eight-item test cannot show whether understanding grows or decays with use.

## Limitations

- The design is a single cross-section in one region, Hong Kong, collected in one month, so no causal or developmental claim follows.
- Literacy was an eight-item factual test aimed at conceptual knowledge; it does not measure critical or ethical evaluation, which the paper itself defines as part of the construct.
- Use measures are self-report, and the ambient index names services that "may incorporate AI" without establishing that respondents knew this, which the author concedes.
- The study samples the general adult population, not students or teachers, so the educational implications are inferential.
- The journal is in its first volume and has no citation record; confidence is low.

## Citation

Tsang, S. J. (2026). [*Using Without Understanding: How Awareness, Routine Ambient Services, and Generative AI Use Shape AI Literacy*](https://doi.org/10.68791/acdm202601005). *Arts, Communication & Digital Media, 1*(1), 13–22.
