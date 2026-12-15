---
title: "Teachers' AI Belief Profiles and Their Associations with AI Use, Pedagogical Applications, and Barriers: A Person-Centered Analysis of TALIS 2024"
created: "2026-09-30T12:56:30-04:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
sources: ['raw/papers/10.3390_bs16101762.md']
confidence: high
published: "2026"
doi: "10.3390/bs16101762"
page_kind: [evaluation]
research_method: [latent profile analysis, survey, secondary analysis]
level: [secondary]
audience: [instructors, faculty developers, administrators, policymakers, researchers, institutions]
foundations: [ai-education, teacher-ai-competency, teacher-role, limitations-in-aied-research]
pedagogy: [professional-training]
technology: [ai-technologies, generative-ai, technology-acceptance-model]
assessment: [self-report-measures]
methods: [latent-profile-analysis, quantitative-research]
institutions: [regulation]
ethics: [trust, privacy]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-30"
    agent: hermes-agent
reviewed_by: [editor]
---

> **Synthesis:** Fang and Jin ran a person-centered [[latent-profile-analysis|latent profile analysis]] on 40,680 lower-secondary teachers in 49 education systems from TALIS 2024, using ten items that measured perceived AI utility and perceived AI risk as two separable dimensions rather than one attitude. After assessing cross-system measurement comparability with fixed alignment, four profiles were retained: Indifferent, Skeptical, Measured Endorsement, and Risk-Aware Strong Endorsement, with Measured Endorsement holding just over half the sample and Indifferent the smallest share. Reported AI use ran from about one teacher in eight in the Indifferent Profile to about three in four in the Risk-Aware Strong Endorsement Profile, which also reported the highest proportion of every one of the eight [[pedagogy|pedagogical]] applications. The key qualification is design: TALIS 2024 is cross-sectional and all measures are self-reports, so the associations are concurrent, no causal direction is established, and the profiles are belief configurations rather than fixed [[teacher-role|teacher]] types.

## Key Findings

1. **Four belief configurations, not a single positive-to-negative attitude.** A four-profile solution fitted the data better than three, and the five- and six-profile solutions produced small profiles without substantively meaningful belief configurations. Changing the alignment reference system barely moved classification, leaving agreement above 99%.
2. **Utility carried almost all of the differentiation; risk added a smaller subdivision.** Perceived AI utility separated all four profiles in one order, C4 > C3 > C2 > C1, with large gaps between them; perceived AI risk separated them far more weakly, in the order C4 > C2 > C3 > C1. The utility ordering held in all 49 education systems; the risk ordering varied across systems.
3. **AI-related professional learning tracked profile membership more consistently than background characteristics.** Relative to non-participation, participation raised the odds of membership in C2, C3 and C4 rather than C1, from about one and a half times to nearly six times. Age was not significant in any profile contrast.
4. **Reported AI use followed the utility gradient.** The overall weighted use rate was 49.5%, and profile rates ran from about 76% in the Risk-Aware Strong Endorsement Profile down to about 13% in the Indifferent Profile.
5. **Users applied AI most for preparation, least for assessment and learning data.** Among the 20,394 AI users, the most reported applications were working with instructional content and designing lessons and activities, at about three in four for each, and the least were supporting assessment and analyzing [[student-engagement|student engagement]] and performance, at about a third. The Risk-Aware Strong Endorsement Profile reported the highest share for all eight applications, including about 83% for designing lessons and activities.
6. **Non-users’ barriers differed by profile.** Among the 20,286 non-users, the most common barrier was insufficient knowledge and skills, at about two in three, followed by reservations about pedagogical appropriateness, at about half, and resource and infrastructure constraints, at just over two in five. Pedagogical reservations were highest in the Indifferent and Skeptical Profiles and lowest in the two endorsement profiles; the Measured Endorsement Profile was constrained mainly by knowledge and skills, and the Risk-Aware Strong Endorsement Profile by knowledge and skills plus resource constraints.

## How the study was run

The analytic sample came from 194,521 teachers in the TALIS 2024 ISCED level 2 sample; 64,904 received the questionnaire form carrying the AI items, and after recoding official missing-value and out-of-range codes the initial valid sample was 47,984, reduced to 40,680 teachers in 49 systems once at least two valid responses per belief dimension were required. The 22,769 teachers answering all ten AI belief items formed a complete-response subsample used for sensitivity analysis, and the sample split into 20,394 AI users and 20,286 non-users. The two-factor structure of utility and risk fit the data well, χ2 (34) = 5721.068, CFI = 0.984, RMSEA = 0.059, SRMR = 0.043. Fixed alignment flagged 122 of 980 intercept and loading parameters (12.4%) as non-invariant, with 3.5% of loading parameters affected. In the pooled variable-centered comparison, perceived AI utility was positively associated with AI use (OR = 2.740) and perceived AI risk negatively associated with it (OR = 0.820); across the 49 systems, utility was positively associated with use in all 49, while risk was negatively associated in 40 systems and positively associated in nine.

## What this means for practice

- **Program designers.** Segment professional learning by belief profile, not by overall attitude. The four profiles ranged from 6.13% (Indifferent) to 56.29% (Measured Endorsement), and the same non-use status masks opposite needs: address pedagogical reservations with the 83.3% share reporting them in the Indifferent Profile, and build knowledge and skills with the 66.2% reporting that constraint in Measured Endorsement.
- **Faculty developers.** Diagnose the barrier before designing the fix. Insufficient knowledge and skills (64.7%) and reservations about pedagogical appropriateness (50.1%) call for different provision — practical competence in one case, examination of AI’s instructional value and limits in the other.
- **Faculty developers.** Do not read risk awareness as resistance to use. The Risk-Aware Strong Endorsement Profile combined the highest utility with the highest risk and also had the highest use rate (76.3%), so risk-alert teachers need scrutiny-supporting training, not persuasion to adopt.
- **Administrators.** Separate breadth of use from quality. Applications concentrated in content preparation (73.9%) and lesson design (72.6%) rather than supporting assessment (34.4%), so counts of tools used say nothing about pedagogical appropriateness or teacher oversight.
- **Program designers.** Treat AI-related professional learning as the most consistent correlate available. Teachers who took part were nearly six times as likely to sit in the risk-aware profile as in the indifferent one, making participation a stronger targeting signal than age or educational attainment.

## Limitations

- TALIS 2024 is cross-sectional, so the associations among teachers’ AI beliefs, AI-related professional learning and AI use are concurrent, and their temporal ordering and causal direction cannot be established.
- AI use, pedagogical applications and barriers were all teacher self-reports, so the study measures reported use status and range of applications, not frequency, depth, instructional quality or responsible integration.
- AI-related professional learning was a binary indicator of participation in the previous 12 months; because it was the correlate most consistently associated with profile membership, the findings show that exposure matters but not what kind of provision matters.
- The profiles capture belief content under TALIS’s broad definition of AI, which names no specific tool or application context, and they generalize only to the 49 education systems that administered the items.

## Citation

Fang, J., & Jin, Z. (2026). [Teachers' AI Belief Profiles and Their Associations with AI Use, Pedagogical Applications, and Barriers: A Person-Centered Analysis of TALIS 2024](https://doi.org/10.3390/bs16101762). *Behavioral Sciences*, 16(10), 1762.