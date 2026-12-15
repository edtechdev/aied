---
title: "Leveraging Interview-Informed LLMs to Model Survey Responses: Comparative Insights from AI‑Generated and Human Data"
created: "2026-11-05T20:00:00-05:00"
updated: "2026-12-15T17:21:00-05:00"
type: article
sources: ['raw/papers/zhang-interview-informed-llms-survey-response-modeling-2026.md']
confidence: medium
page_kind: [evaluation]
research_method: [secondary analysis]
audience: [researchers]
level: [adult learning]
technology: [generative-ai, llm, simulating-students, prompt-engineering]
assessment: [educational-measurement, self-report-measures]
methods: [mixed-methods-research, ai-assisted-educational-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-05"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Zhang, Liang, Deng, Bonge, Tan, Zhang, and Zarrett test whether [[llm|large language models]] told to impersonate a real person — using that person's own interview transcript and demographics in the prompt — can reproduce their [[self-report-measures|survey responses]]. Using the 15-item Behavioral Regulation in Exercise Questionnaire (BREQ) and semi-structured interviews from 19 after-school program staff, three commercial models generated responses under 24 prompt-by-temperature conditions. Interview content improved alignment and diversity for some models while demographics added little, and although the models captured overall response patterns they produced less variable responses than humans and could not reconstruct the survey's test-level psychometric structure — a result the authors position as a triangulation aid for [[mixed-methods-research|mixed methods]] rather than a replacement for human respondents.

## Key Findings

1. **The sample paired qualitative and quantitative data for 19 people.** From after-school program staff and directors interviewed across several programs in the Southeastern United States, 19 completed both a semi-structured interview and the BREQ. The sample had a mean age of 35.5 years and was predominantly female and Black.
2. **The design crossed models, prompts, and temperatures.** The design fully crossed the three chatbots with four prompts and two temperature settings, generating one response per participant per item per condition.
3. **Models captured the overall pattern but overshot the extremes.** All three models reproduced the item-mean shape yet generated more extreme responses than humans, and response variances were much lower than human variances under all conditions; higher temperature and interview-containing prompts raised variance for some models.
4. **Interview data beat demographics for alignment.** Prompts containing the personal interview correlated more strongly with human responses than the baseline and the demographics-only prompt; adding demographics to an interview prompt produced minimal improvement.
5. **Model choice mattered, with claude aligning best.** claude tracked human responses most closely under all four prompts and made the smallest item-level errors, followed by gpt and then gemini; model–human agreement ran from medium to high and varied reliably with prompt and temperature.
6. **Negatively worded items were the hardest to reproduce.** Items 6, 7, and 11 — "I feel ashamed when I miss an exercise session", "I feel like a failure when I haven't exercised in a while", and "I get restless if I don't exercise regularly" — showed the highest item-level RMSEs, which the authors attribute to their negative emotional words.
7. **Interviews helped identify which respondents and which structure LLMs miss.** Longer interviews did not reliably predict closer person-level alignment, and at the scale level only claude with the interview prompts improved agreement, so models could mimic individual items without rebuilding the scale's weighted structure.

## How the simulation study was built

The study treats interview-informed LLM responses as an analytical tool for evaluating qualitative and quantitative data, following the convergence design model of mixed-methods research. The BREQ is a 15-item, 6-point Likert measure of exercise motivation covering four subscales: external, introjected, identified, and intrinsic regulation. For each participant the authors built four prompt variants from four components — research background, item information (wording plus the 6-point response scale), the participant's de-identified personal interview transcript, and demographic information (age, race/ethnicity, gender). Prompt 1 (research background and item information only) served as the baseline; Prompt 2 added the interview, Prompt 3 added demographics, and Prompt 4 combined all four components. Because Prompt 1 carries no person-level content it was run once per participant so all conditions could be compared against the same 19 humans.

Prompt length varied with content: the baseline prompt was shortest, while the interview-bearing prompts were several times longer. The authors note that length does not equal richness, since Prompts 2 and 4 vary by their person-level content. Alignment was quantified at three levels: item-level RMSE, person-level RMSE, and test-level RMSE computed on the relative autonomy index, a weighted composite of the four subscale scores.

## What the models captured and where they diverged

The headline consistency result is that post-trained LLMs reproduce the central tendency of human survey responses: item means tracked the human pattern across prompts and temperatures, and gpt and claude correlated most closely with each other, with correlations slightly higher at temperature 0 and for prompts carrying interview data. The divergence findings are the more instructive ones. LLM-generated responses were systematically less diverse than human responses — variance was lower in every condition — and the models pushed extreme items further toward their poles, rating already-low items lower and already-high items higher. On the negative-emotion items (6, 7, 11) the LLMs produced extreme means where humans gave moderate ones, a pattern the authors read as evidence that either the items or the interview questions fail to capture true attitudes, or that models respond to emotionally valenced tokens as surface cues.

Person-level results reinforce the interview-first conclusion. Two respondents aligned best with the models under the interview prompts, and the null correlation between interview token count and person-level error suggests relevance of content rather than length drives alignment — though the small sample (n = 19) leaves that claim inconclusive. Finally, the test-level result is the sharpest limitation: because the relative autonomy index requires theoretical knowledge of how the four subscales relate, and only claude with Prompts 2–4 improved on it, the authors conclude that item-level mimicry does not extend to the test's psychometric structure. The R code and supplementary materials are available on the OSF platform.

## What this means for practice

- **Mixed-methods researchers.** Use interview-informed LLM responses as a diagnostic bridge between narrative and questionnaire data: the models flagged the negatively worded items (6, 7, 11) as the points where interviews and self-reports diverge, which is exactly the review signal qualitative–quantitative triangulation is meant to produce.
- **Researchers generating synthetic survey data.** Plan for restricted variability: LLM responses were less diverse than human responses in every condition, so raising temperature (0.5) and including real interview content in the prompt are the levers that partially restore diversity, for some models, without fixing it.
- **Prompt designers.** Prioritize person-level content over demographics when building respondent personas: interview prompts beat the demographics-only prompt on alignment with humans, and adding demographic information on top of an interview (Prompt 4 vs Prompt 2) produced minimal gain.
- **Measurement specialists.** Do not treat LLM-generated responses as psychometric data: item-level mimicry did not reproduce the BREQ's weighted composite structure (only claude with Prompts 2–4 improved test-level alignment on the relative autonomy index), so validation against real respondents remains necessary.

## Limitations

- The analysis sample is small (n = 19) and domain-bound: one instrument (BREQ), 19 after-school program staff, and one point in time for each model version, so the interview-length null may reflect limited power rather than a true absence of effect.
- Each condition produced one realization per participant and item rather than repeated draws, so the deterministic (temperature 0) versus stochastic (temperature 0.5) comparison does not characterize the full sampling distribution.
- The four prompts confound content with length, so the contribution of individual prompt components cannot be fully separated.
- LLM outputs may carry training-data biases and arise from decision mechanisms that differ from human cognition, and both human survey responses and interview-informed LLM responses are imperfect proxies for the latent constructs of interest.
- Results reflect three specific commercial models (GPT-4.1, Gemini 2.0 Flash, Claude 3.7 Sonnet) at the time of the study, and prompt wordings were limited to four structurally similar variants.

## Citation

Zhang, J., Liang, X., Deng, A., Bonge, N., Tan, L., Zhang, L., & Zarrett, N. (2026). [*Leveraging Interview-Informed LLMs to Model Survey Responses: Comparative Insights from AI-Generated and Human Data*](https://doi.org/10.5281/zenodo.18733538). *Journal of Educational Data Mining*, 18(1), 1-24.
