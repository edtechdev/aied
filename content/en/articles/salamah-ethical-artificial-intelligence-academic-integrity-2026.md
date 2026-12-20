---
title: "Ethical implications of artificial intelligence-based academic integrity systems in Palestinian higher education: a systematic review"
created: "2026-12-20T16:59:25-05:00"
updated: "2026-12-20T16:59:25-05:00"
published: "2026-08-26"
type: article
authors: ["Walid Salamah"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1905889"
source_url: "https://doi.org/10.3389/feduc.2026.1905889"
evidence_context: educational
page_kind: [synthesis]
research_method: [literature review]
methods: [meta-analysis-systematic-review]
level: [higher ed]
audience: [administrators, assessment designers, instructors, policymakers, researchers]
technology: [learning-analytics, generative-ai]
assessment: [academic-integrity, ai-detection]
ethics: [privacy, equity-in-ai-education]
institutions: [governance]
sources: ["raw/papers/salamah-ethical-artificial-intelligence-academic-integrity-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, agency, ai-detection, digital-divide, equity-in-ai-education, explainable-ai, generative-ai, governance, higher-ed, learning-analytics, meta-analysis-systematic-review, privacy, remote-proctoring]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Salamah (2026) conducts a [[meta-analysis-systematic-review|systematic review]] of English-language peer-reviewed literature published between 2012 and 2024 on the ethical implications of [[academic-integrity|academic integrity]] systems that use [[ai-detection|AI detection]], [[learning-analytics|learning analytics]], and related tools in [[higher-ed|higher education]]. The review synthesizes 33 studies and identifies four themes: fairness and algorithmic bias; transparency, accountability, and due process; privacy, surveillance, and student autonomy; and contextual justice in resource-constrained settings. It finds that these systems misclassify writing by non-native English speakers at elevated rates, conceal the basis of their judgments, and expand student surveillance while offering weak channels for challenge. Salamah draws on AI ethics, Rawlsian justice, epistemic injustice, and critical algorithm studies, then argues for [[governance]] that treats [[privacy]], [[equity-in-ai-education]], and contextual validation as conditions of deployment rather than aspirations. The Palestinian application is a theoretical extrapolation: no included study examined a Palestinian institution. The evidence base predates recent [[generative-ai|generative AI]] detectors and was screened by a single reviewer.

*This page summarizes a review. It reports no new primary data: it synthesizes 33 studies from 2012 to 2024 into four ethical themes and a six-principle governance framework, then applies them to Palestinian higher education as theoretical extrapolation.*

## Key Findings
1. AI integrity tools produce error patterns that track language background, so false accusations fall on non-native English writers.
2. Opaque scores leave students unable to contest allegations and instructors unable to exercise judgment.
3. Treating algorithmic output as decisive evidence in disciplinary cases fails procedural justice.
4. Integrity systems gather extensive student data, and continuous monitoring discourages intellectual risk-taking.
5. Prevailing ethical guidelines assume resource-rich Western institutions and leave under-resourced systems unaddressed.
6. No study examined Palestinian higher education, which the review treats as an epistemic injustice.
7. The proposed framework makes transparency, human oversight, student rights, data minimization, equity auditing, and contextual justice deployment preconditions.

## Four themes, one structural pattern

Across the 33 studies, 27 (82%) were published from 2018 through 2024. On fairness, Liang et al. (2023) found that GPT detectors misclassified more than half of TOEFL essays by non-native English speakers as AI-generated while accuracy on native-English essays was close to perfect. Williamson and Eynon (2020) reported higher false positives for non-anglophone pedagogies, and Weber-Wulff et al. (2023) found wide variation across detectors, none reliably accurate across all text types. Stamatatos (2018) showed that authorship verification underperforms when writing differs from training data. No reviewed study offered a validated remedy for stylometric bias.

On transparency, systems that return similarity scores without disclosing which features mattered create what Crawford (2021) calls a structural accountability deficit. Rawls (1971) distinguishes perfect from imperfect procedural justice; the review argues that integrity procedures can meet only the latter, and only if AI output remains prima facie rather than dispositive evidence. On privacy, remote proctoring and text tools collect writing samples, submission metadata, engagement logs, and biometric data. Coghlan, Miller, and Paterson (2021) and Swauger (2020) show [[remote-proctoring|remote proctoring]] combining surveillance, algorithmic judgment, and high-stakes consequences while encoding assumptions about normal bodies. Zuboff (2019) frames the power asymmetry: students cannot refuse monitoring without risking penalty. Holmes et al. (2022) and Williamson and Eynon (2020) add that continuous scrutiny chills unconventional writing.

## From detection to education, and the objections

The reviewed literature converges on a shift from punitive detection toward educational integrity. Bretag (2019), Eaton (2020), and Bertram Gallant (2017) describe automated, suspicion-centered systems as generating distrust without reducing dishonesty. McCabe et al. (2012) found that educational and relational approaches grounded in shared values outperformed surveillance and punishment. The review grounds this shift in Kant's (1785/1996) imperative to treat people as ends and in Chan (2023) on integrating AI writing assistants as resources.

Three objections receive answers. Weak oversight also harms honest students and devalues credentials, so adoption should proceed under preconditions rather than be banned. Bias may be technically improvable, which justifies future systems rather than current ones. Dawson (2020) holds that an imperfect tool is better than none; Rawls's principle, the review replies, forbids making the least advantaged bear costs incurred for institutional convenience. AI can support integrity through learning analytics (Baker and Inventado, 2014), as a supplement to human judgment under [[explainable-ai|explainable]] processes.

## A six-principle governance framework

The framework specifies transparency and explicability, human oversight and accountability, student rights and contestation, data minimization and consent, equity auditing, and contextual justice. Unlike the ENAI recommendations (Foltynek et al., 2023), each principle is tied to ethical theory, contextual justice is core, and the framework is a precondition for deployment. The EU AI Act and GDPR Article 22 bind EU and EEA institutions, not Palestinian universities. For those universities it requires validation on second-language English and Arabic corpora, compensation for documented bias through human review, genuine consent, review capacity before disciplinary use, challenge mechanisms, and Palestinian scholars' participation. It also calls for capacity-building in AI literacy and integrity pedagogy, Arabic-language validation corpora, and supportive interventions. Institutional capacity and [[digital-divide|digital inequality]] amplify every theme.

## What this means for practice

- **Assessment designers.** Treat detector output as a prompt for inquiry, and require documented review, explanations, and an appeal route before sanctions.
- **Instructors.** Do not treat authorship verification as proof in multilingual classes; explain how stylistic variation triggers false positives.
- **Administrators.** Use the six principles as procurement preconditions: data minimization, consent, disaggregated audits, and reviewer capacity.
- **Policymakers.** Require local validation and public audit reporting before institution-wide adoption, and fund Arabic-language corpora.
- **Researchers.** Build an empirical agenda in Palestinian and comparable institutions, including surveillance effects on [[agency]].

## Limitations

- A single author conducted the review, so inter-rater reliability could not be calculated and screening was not externally verified.
- The English-only search excluded Arabic-language regional indexes, in tension with the review's own epistemic injustice argument.
- No protocol was registered, leaving post-hoc decisions open to bias.
- The corpus closed in December 2024, before the manuscript's mid-2026 finalization, so detector claims describe a changed landscape.
- No included study examined Palestinian universities; the Palestinian analysis is theoretical extrapolation.

## Citation

Salamah, W. (2026). [Ethical implications of artificial intelligence-based academic integrity systems in Palestinian higher education: a systematic review](https://doi.org/10.3389/feduc.2026.1905889). Frontiers in Education, 11, 1905889.
