---
title: "Presumed Effective: The Manufacturing of an Evidence Base for AI-in-Education Through Flawed Meta-Analysis"
created: "2026-09-05T12:00:00-04:00"
updated: "2026-12-20T19:54:25-05:00"
type: article
foundations: [ai-education, limitations-in-aied-research]
technology: [generative-ai]
assessment: [assessment-validity, learning-gains, peer-assessment, academic-integrity]
research_method: [secondary analysis]
level: [k 12, higher ed, adult learning]
page_kind: [synthesis, evaluation]
sources: ['raw/papers/oneill-presumed-effective-meta-analysis-2026.md']
confidence: high
audience: [researchers, policymakers, institutions]
methods: [ai-ed-evaluation, meta-analysis-systematic-review, research-methods-aied]
institutions: [educational-policy-ai]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
---

> **Synthesis:** O'Neill (2026) subjects 14 peer-reviewed [[meta-analysis-systematic-review|meta-analyses]] that claim AI, GenAI, or [[generative-ai|ChatGPT]] improves education to a forensic [[research-methods-aied|methodological]] audit, and finds that none provided a valid basis for the claims it advanced. The most basic failures are conceptual: all but two of the meta-analyses define the treatment as a tool rather than a [[pedagogy|pedagogical]] intervention, and multidimensional outcomes are pooled as though their dimensions were interchangeable. An evidentiary audit of 59 vetted primary studies found that 61% of the randomly selected studies were problematic, most often because the outcome measured did not match the meta-analysis claim. One primary study carried by six of the meta-analyses listed six references to ChatGPT articles dated before ChatGPT existed and reported a mathematically impossible value for an effect size whose maximum is 1, and four of the five meta-analyses that formally rated study quality still included it. Reported [[limitations-in-aied-research|heterogeneity]] was high in every meta-analysis that provided I², no moderator analysis met the minimum subgroup size, and no meta-analysis offered a valid and sufficient accounting of publication bias. O'Neill argues these failures point to failed editorial and reviewer gatekeeping rather than isolated errors, and recommends mandatory data transparency for meta-analyses together with stronger [[peer-assessment|peer review]] and retraction practice.

## Key Findings

1. **Audit design.** A forensic methodological audit of 14 peer-reviewed meta-analyses published after January 2023 that claimed AI improved [[learning-gains|academic achievement]] or [[critical-thinking|higher-order thinking]], combining structured document analysis, a vetting of 59 primary studies, and a citation-uptake analysis of two heavily cited syntheses.
2. **No coherent construct.** All but two meta-analyses defined the treatment as a tool such as ChatGPT or GenAI rather than a pedagogy; outcomes were pooled as though their dimensions were interchangeable, and the population boundary was absent in most syntheses, leaving "students" to span children through medical trainees.
3. **Primary-study vetting.** Of the randomly selected primary studies, 61% raised validity concerns and every targeted study was problematic, most often through mismatched variables; a study with references dated before ChatGPT existed and impossible statistics was included by six meta-analyses, including most of those using formal quality metrics.
4. **Independence and heterogeneity.** Twelve of the 14 meta-analyses treated multiple effect sizes from the same primary study as independent; reported heterogeneity was high everywhere it was supplied, the only two prediction intervals both included zero, and no moderator analysis met the minimum subgroup size.
5. **The supporting analyses were invalid.** No meta-analysis provided a valid and sufficient accounting of publication bias; low-power nonsignificant tests were read as proof that bias was absent, conventional thresholds were applied even when they missed likely effects, and a discredited fail-safe N metric was the only check in several syntheses.
6. **A cascade of errors produced a concrete policy recommendation.** Two meta-analyses mistook participant counts for the team unit of analysis when re-extracting one primary study, so a miscalculated effect size drove their shared finding that 21 to 40 students is the ideal intervention size, on which both recommended designing interventions.
7. **Flawed evidence circulates as authority.** The audited meta-analyses appeared in major-publisher journals and had accumulated thousands of citations; papers published after a key retraction still cited it as authoritative, and later papers misread Lee and Kwon's ambiguous effect of AI education as evidence that AI improves general learning, so O'Neill locates the fault in editorial screening and peer review for [[ai-education|AIED]] work rather than isolated author error.

## What the audit found in detail

**Constructs and primary studies.** Across the 14 meta-analyses, 11 set no population boundary, all but two defined the intervention as a tool rather than a designed learning activity, and outcomes such as academic achievement bundled test scores, homework quality, motivation, [[self-efficacy|self-efficacy]], attitudes, and engagement into one estimate. In the primary-study audit, 28 of 46 randomly selected studies (61%) raised validity concerns, and all 13 targeted studies were problematic. The most frequent problems were dependent-variable mismatch (n = 15) and independent-variable mismatch (n = 11), followed by experimental-design problems (n = 7), data extraction (n = 6), no control group (n = 6), and nonrandom group assignment (n = 6). Six meta-analyses included Alneyadi and Wardat (2023), which listed six references about ChatGPT dated before ChatGPT existed, misreported η² = .0403 as "greater than 0.14," and reported η² = 1.374 even though η² cannot exceed 1; four of the five meta-analyses that used formal study-quality metrics included it.

**Statistics and publication bias.** Twelve of 14 meta-analyses treated effect sizes from the same primary study as independent. Reported heterogeneity (I²) ranged from 77.2% to 94.4% among the 13 that supplied it, 12 of those 13 exceeded 80%, and the only two prediction intervals both included zero. Eight meta-analyses tested more than five moderators, up to 13, without adjusting the critical value, and five included a moderator subgroup with a single study. For publication bias, seven of ten Egger tests were declared nonsignificant, although the recommended p < .10 threshold would have made five more significant; three meta-analyses relied solely on fail-safe N. O'Neill also cites a study of AIED calls for papers finding that 65.8% explicitly invited research on benefits, which makes positive-result bias predictable.

**Circulation and policy consequences.** The 14 meta-analyses were published by Springer Nature, Wiley, SAGE, Taylor & Francis, MDPI, and Athabasca University, and had drawn 2,467 citations by 25 July 2026. Wang and Fan (2025) had been cited 712 times; of 20 papers citing it after its 22 April 2026 retraction, none acknowledged the retraction and 12 (60%) cited it as authoritative evidence that AI improves learning. Of 14 citations to Lee and Kwon (2024), 8 interpreted an "AI education" effect as evidence that AI improves general learning and 4 misrepresented it in other ways. Separately, Liu et al. (2025) and Sun and Zhou (2024) extracted Ji et al. (2023) using participant counts (n = 21 and n = 15) instead of teams (n = 5 and n = 3), then turned the resulting sample-size subgroup into advice that 21 to 40 students is the ideal intervention size.

## How the audit was built

O'Neill screened peer-reviewed meta-analyses published after 1 January 2023 whose abstracts claimed that AI, GenAI, or ChatGPT affected academic achievement, learning outcomes, or higher-order thinking, then excluded narrower topics such as language education and autism spectrum disorder, leaving 14 meta-analyses. The audit applies threshold-level best-practice benchmarks across four areas: construct coherence, primary-study vetting, statistical independence and heterogeneity, and publication bias.

To test whether each meta-analysis's evidence base holds up, O'Neill vetted 59 primary studies: 46 drawn randomly, five from each of 12 of the 14 meta-analyses, plus 13 selected for a priori suspicion of methodological problems. The audit separately traced how later papers cited two of the meta-analyses: Lee and Kwon (2024), whose abstract used ambiguous wording about the effect of "AI education," and the retracted Wang and Fan (2025). This is a threshold-level audit by design: it asks whether the syntheses meet minimum evidentiary standards, not whether their effect sizes are educationally meaningful, durable, or scalable.

## What this means for practice

- **Researchers.** Before citing an AIED meta-analysis, check whether the treatment is a designed learning activity or a product name, whether outcomes are interchangeable, and whether the synthesis handled dependent effect sizes and publication bias. Ask for the search protocol, coded study characteristics, extracted statistics, effect-size calculations, and analytic code before treating a pooled estimate as stable.
- **Journal editors and peer reviewers.** Do not assume that having published a meta-analysis makes someone qualified to review one. Require external statistical review when a journal lacks that capacity, ask at least one reviewer to inspect a subset of primary studies, and require data transparency sufficient to reproduce pooled estimates, moderator analyses, heterogeneity statistics, and publication-bias tests.
- **Policymakers.** Require independent methodological vetting before an AIED meta-analysis informs procurement, grant priority, or [[educational-policy-ai|national AI-in-education policy]]. The 14 audited meta-analyses sat in major-publisher journals and had accumulated 2,467 citations by 25 July 2026; the question "Does AI improve learning?" is a market question about a product category, not a pedagogical design question.
- **Administrators and librarians.** Add explicit retraction flags and notes to indexes, reading lists, and citation exports. Of 20 post-retraction papers citing Wang and Fan (2025), none acknowledged the retraction and 12 (60%) still treated it as authoritative evidence; journals should also watermark retracted PDFs and mark citation exports.
- **Instructors and curriculum leaders.** When an AI rollout cites a meta-analysis, ask what learning activity and outcome were actually pooled; all but two of the audited meta-analyses defined the intervention as a tool such as ChatGPT or GenAI, and 11 of 14 set no population boundary. Evidence about a product category is not evidence that a particular course design will help students.

## Limitations

- The audit assesses threshold-level validity only: whether meta-analyses met minimum evidentiary standards. The author states that deeper educational validity failures (whether an effect size is educationally meaningful, durable, or scalable) were minimally assessed.
- Only part of the primary-study sample was selected randomly: 5 studies were drawn at random from each of 12 of the 14 meta-analyses (60 selections representing 46 unique publications) and 13 more were targeted for a priori suspicion. The 61% prevalence figure (28/46) applies only to the random subset; targeted counts cannot be used as prevalence estimators.
- The corpus was not intended to be exhaustive: the study did not attempt to identify every AIED meta-analysis published during the review period, so the findings do not give the prevalence of validity failures across the field as a whole. The consistency of severe failures across all 14 audited syntheses is still consequential.
- Several audit thresholds are deliberately permissive operational screening criteria rather than assertions of safe practice; for example, flagging studies that tested more than five moderator variables without adjusting the critical value.

## Citation

- O'Neill, P. E. (2026). [Presumed Effective: The Manufacturing of an Evidence Base for AI-in-Education Through Flawed Meta-Analysis](https://doi.org/10.35542/osf.io/n29zd_v3). EdArXiv preprint, Version 3.
