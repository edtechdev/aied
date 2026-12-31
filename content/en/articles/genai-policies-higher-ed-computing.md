---
title: "A Comparative Analysis of Institutional and Course Generative AI Policies within Higher Education: Implications for Instruction in Computing Education"
created: "2026-07-15T04:33:04-04:00"
updated: "2026-12-31T13:10:00-05:00"
type: article
foundations: [ai-literacy]
technology: [generative-ai, llm]
ethics: [equity-in-ai-education]
audience: [administrators]
research_method: [secondary analysis, policy analysis]
level: [higher ed]
sources: ['raw/papers/2607.12296.md']
confidence: medium
discipline: [cs education]
institutions: [change-management, educational-policy-ai, governance]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Ganguly et al. (2026) report that a comparative content analysis of institutional [[generative-ai|GenAI]] policies and computing-course syllabi in U.S. research-intensive universities, revealing a gap between broadly pro-use institutional guidance and guarded, often prohibition-heavy classroom-level uptake.

## Key Findings

- **Data set:** secondary analysis of **116 institutional GenAI policies** (from 131 R1 U.S. universities screened) and **98 computer-science course syllabi** (from 54 R1 institutions), content-coded and then mapped across levels.
- **Institutional guidance is broadly pro-use:** a majority of universities (N = 73, 63%) encourage GenAI use, with 41% (N = 48) offering detailed classroom guidance, while just over a quarter (N = 31, 27%) discourage it. More than half (N = 64, 55%) stipulate syllabus statements using a range-of-use framing ("embrace," "limit," "prohibit").
- **Course-level uptake is far more guarded:** almost all syllabi (92%, N = 90) give explicit use guidelines, but **half (50%, N = 49) outright prohibit GenAI use**, 41% (N = 40) permit only partial use for specified activities, and few communicate encouragement (7%, N = 7).
- **The top-down vs. bottom-up gap:** institutions are comparatively supportive of GenAI while individual computing instructors often restrict or prohibit it, leaving instructors to improvise local policies that may not align with institutional guidance — the central coordination problem for [[governance|governance]].
- **Shared emphasis on transparency:** both levels stress citation and acknowledgment — 83% (N = 81) of syllabi require citing GenAI use (over two-thirds treat uncredited use as an honor-code or [[academic-integrity|academic integrity]] violation), and 38% (N = 44) of institutions provide formal citation guidance, most often referencing APA.
- **Institutional guidance is uniquely curricular and [[ethics|ethical]]:** institutions, not syllabi, emphasize [[curriculum-design|curriculum design]] (50% ask instructors to reflect on [[teacher-role|teaching]] and assessment; 29% encourage GenAI for lesson planning) and ethics, including Diversity/Equity/[[inclusive-learning|Inclusion]] (52%), privacy (57%), and classroom ethics discussions (53%).

## Study Design & Method

The study performs a **secondary/document analysis** comparing institutional policy documents against computing-course syllabi. Institutional guidance was collected from 116 R1 universities (Carnegie-classified research-intensive, collected through late 2023); course guidance came from 98 computer-science syllabi at 54 R1 universities (collected March–May 2024), chosen because CS is an early and heavy adopter of GenAI. Two [[research-methods-aied|researchers]] coded the institutional corpus with a 13-code codebook (inter-rater reliability established on a random sample); three researchers coded the syllabi with a 16-code codebook. A three-step comparative analysis then examined coverage comprehensiveness, mapped institutional codes against course-level codes to identify similarities and gaps, and presented practice examples for key codes.

## Key Results

- **Alignment is partial.** Among 131 R1 institutions, 116 had institutional guidelines, 54 had course-level guidelines, and only 47 had both — meaning a large share of institutions with top-level policy had no detectable course-level translation in computing syllabi.
- **Use-permission asymmetry.** Institutions mostly *allow and encourage* (63%) while courses mostly *restrict or prohibit* (50% outright, plus 41% partial-use); few syllabi explicitly encourage use (7%).
- **Range-of-consent categories** recur at both levels (e.g., "embrace/limit/prohibit" vs. "no use/some use/unlimited use/required use"), but the *direction* differs — institutional guidance skews permissive, course guidance skews restrictive.
- **[[anthropomorphism|Anthropomorphism]] appears only at course level:** 39% (N = 38) of syllabi describe GenAI in human terms — as a "tutor," "coach," or "assistant" — reflecting faculty and student mental models of the tools.
- **CS as the policy canary:** institutional guidance concentrates on [[stem-education|STEM]] and especially [[cs-education|computer science]] (48% of institutions mention CS), consistent with GenAI's strength in programming and its training on coding corpora (StackOverflow, GitHub, online repositories).

## What this means for practice

- **Administrators.** Translate pro-use institutional guidance into course-level instruments rather than relying on the policy document itself: of 116 institutions with GenAI policy, only 54 had detectable course-level guidance and just 47 had both, while half of the 98 computing syllabi (N = 49) prohibit GenAI use outright.
- **Administrators.** Add formal citation guidance to the policy you already have. Syllabi lead on transparency — 83% (N = 81) require students to cite GenAI use and more than two-thirds treat uncredited use as an honor-code violation — but only 38% (N = 44) of institutions provide citation guidance of their own.
- **Instructors.** Match the restriction to the activity instead of banning by default: 41% of syllabi (N = 40) permit partial use for specified activities and only 7% (N = 7) communicate encouragement, which leaves students guessing what is allowed in each course.
- **Faculty developers.** Carry into course-level templates the content institutions emphasize but syllabi omit — curriculum and assessment [[reflection|reflection]] (50% of institutions), privacy (57%), Diversity/Equity/Inclusion (52%), and classroom ethics discussion (53%).
- **Administrators.** Pilot the translation of institutional guidance into course rules in computer science first: 48% of institutions single out CS (N = 56) and student uptake there is high, so instructors improvise local rules that may contradict institutional guidance. This coordination gap connects to [[educational-policy-ai|educational AI policy]] and [[equity-in-ai-education|equity]] questions about who sets AI-use rules and how consistently they apply, and to [[teacher-ai-adoption-confidence|Sibug et al., 2026]].

## Limitations

- The data set is **restricted to R1 universities in the U.S.** (Carnegie classification), limiting generalizability to other institution types (liberal arts colleges, community colleges) and to higher-education systems outside the U.S., where [[regulation|regulatory]] environments and institutional cultures around GenAI may differ substantially.
- The course-level analysis covers **computer science only** (a deliberate design choice to study early adopters), so findings may not transfer to other disciplines; the authors note most prior literature spans multiple domains and call for cross-discipline comparisons.
- Institutional policies and course syllabi were **collected in different periods** (late 2023 vs. spring 2024), during which GenAI tools and guidance evolved rapidly.

## Citation

Ganguly, A., Johri, A., McDonald, N., Ali, A., et al. (2026). [A Comparative Analysis of Institutional and Course Generative AI Policies within Higher Education: Implications for Instruction in Computing Education](https://arxiv.org/abs/2607.12296).
