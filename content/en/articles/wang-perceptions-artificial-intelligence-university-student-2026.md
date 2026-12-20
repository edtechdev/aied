---
title: "Perceptions of artificial intelligence in university student affairs management: a quantitative study at Panzhihua University, China"
created: "2026-12-20T17:08:15-05:00"
updated: "2026-12-20T17:08:15-05:00"
published: "2026-08-21"
type: article
authors: ["Bai Chuan Wang", "Yang Guo", "Muhammad Asghar Khan"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1920133"
source_url: "https://doi.org/10.3389/feduc.2026.1920133"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
level: [higher ed]
audience: [administrators, faculty developers, instructors, researchers]
pedagogy: [student-support-and-success]
technology: [generative-ai, technology-acceptance-model]
ethics: [privacy]
institutions: [governance]
sources: ["raw/papers/wang-perceptions-artificial-intelligence-university-student-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [academic-integrity, generative-ai, governance, help-seeking, higher-ed, human-ai-collaboration, llm, privacy, quantitative-research, student-support-and-success, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Wang, Guo, and Khan (2026) surveyed 386 students, faculty, and administrative staff at a regional comprehensive [[higher-ed|university]] in Sichuan to examine how campus stakeholders perceive [[generative-ai]] tools, especially DeepSeek, in student affairs. The study uses a [[technology-acceptance-model]] and UTAUT framework to compare perceived usefulness across three [[student-support-and-success|student support]] domains, student information management, service delivery, and mental health support, and to test whether perceptions differ by institutional role or gender. Conducted as a cross-sectional [[quantitative-research|quantitative survey]], it found near-universal awareness of DeepSeek and significantly higher usefulness ratings for administrative functions than for mental health support, while the idea that AI could replace counseling drew the lowest rating. Data [[privacy]], system transparency, and ethical use were the leading concerns, but none remained a significant correlate of intention or satisfaction after correction, and role and gender differences did not survive adjustment. The authors recommend phased adoption, visible data [[governance]], and hybrid service models in mental health services. They also stress that the composites showed weak internal consistency, so the results are descriptive summaries rather than a validated test of acceptance theory.

## Key Findings
1. Awareness of DeepSeek was nearly universal.
2. AI was rated more useful for records and service delivery than for mental health support.
3. Replacing counseling functions with AI was the least endorsed use.
4. Data privacy, transparency, and ethics concerns were all elevated.
5. Behavioral intention exceeded satisfaction with current AI services.
6. Role and gender differences did not survive correction.
7. Concerns were not significantly associated with intention or satisfaction.

## Perceived usefulness differs sharply by application domain
DeepSeek is a family of open-weight [[llm|large language models]] from China, and its reasoning model DeepSeek-R1 appeared in January 2025. Its free availability, Simplified Chinese optimization, and compliance with Chinese data rules distinguish it from ChatGPT, and the authors argue that research on Western tools may miss regional dynamics. The sample held 386 valid responses from 452 collected; 30.3% came from engineering and technology.

Usefulness was highest for student information management (M = 3.74, SD = 0.44) and service delivery (M = 3.72, SD = 0.44), and lowest for mental health support (M = 3.17, SD = 0.45). A repeated-measures ANOVA showed a large domain effect, F(2, 770) = 204.54, p < .001, partial η2 = .35. Administrative composites exceeded mental health support by approximately 0.56 scale points, with Cohen's dz of 0.92 and 0.87. The lowest-rated item was the claim that AI can replace some counseling functions (M = 2.91, SD = 0.88). Stakeholders appear to distinguish routine administrative automation from psychologically consequential work, citing cultural idioms of distress and doubts about chatbot empathy.

## Concerns are salient but do not predict intention in these data
Concern scores clustered above the midpoint. Data privacy was highest (M = 3.86, SD = 0.50), followed by system transparency (M = 3.78, SD = 0.45) and ethical use (M = 3.72, SD = 0.46). The strongest items concerned personal information misuse (M = 3.96), opaque AI systems (M = 3.90), and over-reliance on AI (M = 3.81). These echo the [[academic-integrity]] worries raised in prior work and are treated as extensions of the acceptance model.

Intention to use AI (M = 3.77, SD = 0.47) exceeded overall satisfaction (M = 3.56, SD = 0.64) by approximately 0.21 scale points. Yet after Bonferroni correction for six comparisons (α = .008), no concern composite correlated with intention or satisfaction; all |r| ≤ .10. The marginal transparency-satisfaction association was r = −.10, p = .042. The authors warn that near-zero correlations cannot be read as proof of no relationship, because the measures behaved unusually.

## Uniformity across roles and the measurement problem
None of the group comparisons survived correction. Institutional role produced no significant omnibus effect for any outcome; for student information management, F(3, 382) = 0.42, p = .735, η2 = .003. The closest gender difference favored male respondents on student information management, t(369) = 2.11, p = .036, d = 0.21, which failed the corrected threshold of α = .010. Usage frequency was unrelated to role, χ2(12) = 10.29, p = .590, Cramér's V = .094. This role uniformity contrasts with an Austrian study.

The deeper tension is psychometric. The eight composites had near-zero or negative internal consistency, including Student Information Management α = −.09, Service Delivery α = .10, Mental Health Support α = .01, Behavioral Intention α = .04, Overall Satisfaction α = .07. The Kaiser-Meyer-Olkin measure was 0.49, Bartlett's test chi-squared(325) = 344.49, p = .219, and parallel analysis retained at most one factor, explaining 5.79% of variance. The authors treat composite tests as descriptive item averages and call for latent-variable replication. The study adds regional evidence on [[help-seeking]] stigma and [[human-ai-collaboration]], while making the measurement caveat explicit.

## What this means for practice
- **Administrators.** Start with records and routine inquiries, and review satisfaction before extending AI into counseling.
- **Institutions.** Publish a plain-language data charter on what DeepSeek processes, where data are stored, who can access them, and how deletion works.
- **Faculty developers.** Build AI literacy into induction and staff learning, covering output verification, algorithmic limits, and reporting concerns.
- **Instructors.** Have students check AI outputs, notice over-reliance, and treat chatbots as complements to human support.
- **Researchers.** Treat low-reliability scores as descriptive, and retest with latent-variable methods and probability samples.

## Limitations
- The sample comes from one regional university and used non-probability recruitment through email, WeChat, and snowball referral, so the high awareness rate may overstate familiarity.
- The STEM-heavy, post-DeepSeek-R1 setting limits generalization to other institutions and countries.
- The cross-sectional design cannot establish causal direction or track changing perceptions.
- All measures were self-reported, with no behavioral logs to check them.
- Composite scales had low or negative internal consistency, and the proposed eight-domain structure was not supported.
- AI anxiety, digital literacy, and AI self-efficacy were not measured, although later acceptance models treat them as key moderators.

## Citation

Wang, B. C., Guo, Y., & Khan, M. A. (2026). [Perceptions of artificial intelligence in university student affairs management: a quantitative study at Panzhihua University, China](https://doi.org/10.3389/feduc.2026.1920133). Frontiers in Education, 11, 1920133.
