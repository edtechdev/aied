---
title: "Behavioural engagement patterns in an AI-powered student support chatbot: an exploratory learning analytics study"
created: "2026-12-20T17:39:24-05:00"
updated: "2026-12-20T17:39:24-05:00"
published: "2026-07-17"
type: article
authors: ["Nondumiso Shabangu", "Phiwayinkosi Richmond Gumede", "Khulekani Yakobi"]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.1851891"
source_url: "https://doi.org/10.3389/feduc.2026.1851891"
evidence_context: educational
page_kind: [evaluation]
research_method: [secondary analysis]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [administrators, educational technology developers, institutions, learning analytics designers, researchers]
pedagogy: [student-engagement, student-support-and-success]
technology: [conversational-ai, learning-analytics, technology-acceptance-model]
ethics: [privacy]
institutions: [institutional-ai-infrastructure]
sources: ["raw/papers/shabangu-behavioural-engagement-patterns-powered-student-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [conversational-ai, digital-divide, global-south, help-seeking, higher-ed, human-in-the-loop-ai, institutional-ai-infrastructure, learning-analytics, privacy, quantitative-research, student-engagement, student-support-and-success, technology-acceptance-model]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Shabangu, Gumede, and Yakobi (2026) analyze a complete set of [[conversational-ai|chatbot]] interaction records from a [[student-support-and-success|student support]] system at a South African [[higher-ed|university]] of technology, using an exploratory, descriptive [[learning-analytics|learning analytics]] approach with [[quantitative-research|quantitative]] summary statistics in Microsoft Power BI. They read the logs through the [[technology-acceptance-model|Technology Acceptance Model]] as an interpretive lens and add engagement sustainability as a behavioral dimension for what students do after first use. The purpose is to study [[student-engagement|behavioral engagement]] as recorded in system logs instead of in self-reported adoption surveys. Engagement was highly uneven: a small set of users accounted for most activity, many disengaged after a single exchange, and usage concentrated in administrative queries. The authors also argue that the system operated as a [[institutional-ai-infrastructure|hybrid arrangement]] in which automated replies and human escalation produced the response times, so slow resolutions reflect institutional workflows. The qualification is that the study is exploratory, confined to one institution and one period, and built on [[privacy|anonymized]] logs that record behavior but not satisfaction or perceived usefulness.

## Key Findings
1. Engagement was highly uneven, with a small subset of users accounting for a disproportionately large share of activity.
2. Most users disengaged after a single interaction, while a limited number showed sustained conversational engagement.
3. Usage concentrated in administrative topics such as admissions, general registration, and IT support.
4. System-classified completion rates were high for structured queries, though resolution meant workflow status rather than confirmed student satisfaction.
5. The chatbot operated in a hybrid model in which escalated cases went to human support units and took far longer to resolve.
6. Escalated cases showed greater conversational persistence, with complex queries generating more exchanges than routine ones.

## What the logs show at three levels
The study analyzed 1,495 chatbot interaction records, and the analysis used three units with separate record totals: query category, user, and institutional support team. The authors report n = 252 at query level, 484 at user level, and 759 at team level, which they explain as aggregation choices rather than inconsistencies. At query level the chatbot was mostly an administrative front door for [[help-seeking|help seeking]]. Admissions queries made up the largest group (n = 111), followed by general registration (n = 63) and IT support (n = 31), with examinations (n = 17) and financial aid (n = 9) far behind. The system recorded a completion rate of 96.83%, with 244 interactions marked complete and 8 remaining open. Across categorized queries the average first response time was 23.03 h and the average response time was 7.51 h. Depth varied: 16 interactions stopped at a single exchange, 12 ran to two or three exchanges, and a further 12 reached four or more turns, a mix the authors read as transactional use alongside a few involved cases.

## Participation was concentrated and mostly transactional
User-level records (484) show a strongly skewed distribution. One user accounted for 360 interaction instances, and most users contributed fewer than five interactions, while 14 users showed four or more conversational exchanges. The user-level completion rate was 89.26%, slightly below the query-level figure. The authors propose four behavioral patterns for reading such logs, exploratory, transactional, sustained, and intensive, and stress that these are interpretive lenses rather than validated user categories. Because the logs lack surveys, Technology Acceptance Model constructs are inferred: repeated use stands for usefulness and continuity for ease of interaction. The tension is that the same logs show high completion and shallow engagement. Escalated cases were more persistent, with 15 interactions reaching four or more exchanges compared with 9 single interactions, which suggests that problem complexity, more than system appeal, drove sustained use.

## Response times reflect institutional workflow
Team-level analysis (759) shows that the system was also an entry point into human support. TLDC general support handled 607 interactions, First-Year Experience (FYE) support 69, and MSEU support 45. Average first response time at this level was 172.74 h and average response time was 158.15 h, far above the query-level figures. The authors attribute the difference to asynchronous institutional processes such as routing, departmental coordination, and follow-up, not to chatbot processing. Resolution is a system-classified status without independent validation of student satisfaction. The study positions engagement sustainability as a behavioral interpretive construct for a resource-constrained setting where [[global-south|Global South]] institutions face uneven access, and where [[digital-divide|digital divide]] conditions shape participation. The authors argue the chatbot complements rather than replaces existing support, with human escalation part of a [[human-in-the-loop-ai|human-in-the-loop]] design.

## What this means for practice
- **Institutions.** Read chatbot completion rates together with the workflow behind escalated cases, and report resolution as a system status rather than as a satisfaction outcome.
- **Administrators.** Staff the support units that receive escalated queries, since those handoffs set the response times students experience.
- **Learning analytics designers.** Track participation across query, user, and team levels, because high completion at query level can hide concentrated use and early drop-off.
- **Educational technology developers.** Design routing and feedback so a student's question can move between automated and human handling without losing its conversational thread.
- **Researchers.** Combine log data with lightweight perception measures before treating behavior as evidence about perceived usefulness or engagement sustainability.

## Limitations
- The dataset comes from one chatbot deployment at one institution, so the patterns reflect that architecture and support context.
- The period ran from July to November 2025, which includes registration and examination cycles, so interactions may reflect calendar-driven administrative demand.
- Behavioral logs record what users did but not their perceptions, and TAM constructs are inferred rather than measured.
- Resolution is defined by internal workflow status, with no independent student satisfaction check.
- Shared devices and multiple accounts could not be resolved, so user-level counts are uncertain.
- Digital literacy, device access, and connectivity were not measured, and engagement sustainability was not empirically validated.

## Citation

Shabangu, N., Gumede, P. R., & Yakobi, K. (2026). [Behavioural engagement patterns in an AI-powered student support chatbot: an exploratory learning analytics study](https://doi.org/10.3389/feduc.2026.1851891). Frontiers in Education, 11, 1851891.
