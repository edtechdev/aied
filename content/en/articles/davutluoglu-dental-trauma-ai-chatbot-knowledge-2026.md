---
title: "Guideline-based assessment of traumatic dental injury knowledge among dental students and AI chatbot interfaces: a comparative study with repeated AI sessions"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-11-30T09:15:00-05:00"
type: article
published: "2026"
doi: "10.1186/s12909-026-10955-8"
sources: ['raw/papers/davutluoglu-dental-trauma-ai-chatbot-knowledge-2026.md']
confidence: high
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
discipline: [medical education]
level: [undergraduate, higher ed]
audience: [medical educators, instructors, researchers]
pedagogy: []
technology: [llm, conversational-ai, generative-ai]
assessment: [assessment-validity, educational-measurement]
methods: [benchmark, quantitative-research]
institutions: []
ethics: [hallucination-risk, trust-calibration]
foundations: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-30"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Davutluoğlu, Ulubaş and Karaca scored 225 fourth- and fifth-year dental students at one Turkish dental school against a 30-item [[assessment|assessment]] built from the International Association of Dental Traumatology guidelines, then put the same items to four consumer [[conversational-ai|chatbot]] interfaces running [[llm|large language models]] across 21 sessions each. Every response was checked against one predefined answer key, so the study measures guideline recall and, for the chatbots, whether that recall held across repeated queries. Fifth-year students outscored fourth-year students, at 75.0% against 65.1%, and the interfaces ranged from 90.6% for ChatGPT down to 77.1% for DeepSeek; no chatbot outperformed fifth-year students after correction across all 15 pairwise comparisons. The more consequential result is item-level: every interface changed its correctness status on between 19 and 26 of the 30 questions across sessions, and student and chatbot accuracy profiles on individual items were weakly correlated. Because students sat a timed Turkish examination while the chatbots answered English questions in separate conversations without an overall time limit, the contrasts are protocol-specific [[benchmark|benchmarks]] rather than head-to-head comparisons of ability.

## Key Findings
1. **Fifth-year students outperformed fourth-year students.** Accuracy was 75.0% against 65.1%, a 9.9-percentage-point gap that survived adjustment for item difficulty and two-way clustering, with an adjusted odds ratio of 0.603.
2. **Chatbots scored higher on average, but not significantly so.** ChatGPT reached 90.6%, Gemini 84.3%, Claude 81.0% and DeepSeek 77.1%, yet ChatGPT's advantage over fifth-year students (odds ratio 3.398) did not survive Holm correction across all 15 comparisons.
3. **No interface separated itself from fifth-year students.** None of the four chatbot–student contrasts remained significant across all 15 pairwise comparisons once multiplicity was controlled.
4. **Item-level errors recurred across sessions.** Each interface generated 17 to 20 distinct correctness patterns and changed its answer on 19 to 26 of the 30 items over 21 sessions.
5. **The agreement statistics ranked the interfaces differently.** ChatGPT led on raw agreement (89.8%) and Gwet's AC1 (0.877) but had the lowest Fleiss' kappa (0.398); Claude's kappa was highest at 0.583.
6. **Questions students knew well were not reliably chatbot questions.** Student and interface item-accuracy profiles correlated from −0.216 to 0.297 with none significant, and Claude answered Q28 correctly in 14.3% of sessions where 97.4% of fifth-year students did.
7. **The instrument was moderately reliable.** KR-20 was 0.703 overall (0.656 for fourth-year and 0.685 for fifth-year students), with item difficulty from 0.378 to 0.849 and two items below 0.20 discrimination.

## What the 30-item assessment measured

The instrument comprised 30 items, 22 five-option single-best-answer questions and eight true/false statements, written against the 2020 IADT guidelines for fractures, luxations, avulsion and primary-dentition injuries. A four-member panel of pediatric dentists and oral and maxillofacial surgeons rated every item with the Davis technique against a pre-set I-CVI of 0.78; six fell short, were revised and reassessed, and final S-CVI/Ave and S-CVI/UA both reached 1.00.

Items were assigned a priori to Signs and Diagnosis (14), Intervention and Treatment (8) and Splinting and Follow-Up (8). On 1 June 2026 the 225 students sat the Turkish version in supervised classrooms with a 20-minute limit and no notes, phones or [[generative-ai|AI tools]]; unanswered items scored incorrect, preserving 25 partial assessments in the analysis.

## How students and chatbots scored

The academic-year gap was the cleanest result. Fourth-year students averaged 19.54 ± 4.10 of 30 and fifth-year students 22.50 ± 3.84, a difference that held under the Mann–Whitney and Welch t-tests (Cohen's d = 0.747). Descriptively the domains diverged: fourth-year students reached 69.7%, 62.3% and 60.0% across Signs and Diagnosis, Intervention and Treatment and Splinting and Follow-Up, against 76.5%, 73.0% and 74.3% for fifth-year students.

The 14.3-percentage-point gap in Splinting and Follow-Up looked like a curricular weak spot, but the academic-year-by-domain interaction was not significant (Wald χ2(2) = 1.57, p = 0.457), and removing Q12, Q19 and Q28 cut the gap to 8.1 points. Among the interfaces, mean totals ran from 27.19 ± 0.98 for ChatGPT to 23.14 ± 1.01 for DeepSeek; domain strengths differed: ChatGPT scored 95.2% in Intervention and Treatment, Gemini 88.8% in Signs and Diagnosis.

## Why the average hides the item-level picture

The strongest contribution is the item-level audit. On Q20, a radiographic assessment item, ChatGPT answered correctly in 5 of 21 sessions (23.8%) while Gemini answered correctly in every session. On Q28, Claude reached 14.3% where the other three each reached 95.2%; on Q29, Claude and DeepSeek both reached 14.3% against 90.5%. Ten items separated the academic years after Holm adjustment, the largest being Q28 at 97.4% against 65.5% (OR 19.704).

All 2,520 AI observations carried a single recorded alternative, with no audit discrepancies. What varied was which alternative the systems chose: ChatGPT gravitated to occlusal radiography alone for Q20, Gemini to saline rinsing for Q11, Claude to extrusion rather than intrusion for Q4. Session-level score variability stayed small, with standard deviations of 0.98 to 1.23 points, yet almost every item moved at least once, and Fleiss' kappa ranked the interfaces differently from Gwet's AC1.

## What this comparison can and cannot support

The protocols were not equivalent, and the authors say so. Students answered 30 items in Turkish in one 20-minute sitting with nothing external available. The interfaces answered the English version, one item per newly opened conversation with memory cleared, across three blocks a day for seven days in July 2026, without an overall time limit. Assessment language was therefore completely confounded with respondent type.

Within those limits the defensible claims are narrower than a leaderboard. Academic-year differences are interpretable because both cohorts sat the same test under the same conditions; interface differences describe what four consumer products did on 30 questions over one week; the student–chatbot contrasts are exploratory. Because correctness varied by item and session, and familiarity did not predict which items an interface would get right, checking an individual [[hallucination-risk|AI-generated answer]] against the guideline is the practice the data support.

## What this means for practice

- **Instructors.** Teach verification against the guideline item by item; an aggregate accuracy figure says nothing about the specific answer a student receives.
- **Medical educators.** Use the domain profile as a discussion prompt, not a curriculum verdict: the Splinting and Follow-Up gap fell from 14.3 to 8.1 points when three items were removed.
- **Assessment designers.** Report internal consistency and discrimination alongside totals; a KR-20 of 0.703 and two items below 0.20 discrimination change how a score should be read.
- **Researchers.** Match language, time limits and conversational format before testing whether a chatbot outperforms students; until then, differences cannot be attributed to the system rather than the protocol.

## Limitations

- **Language and protocol were confounded.** Students were assessed in Turkish with a 20-minute limit; interfaces in English with no equivalent limit and one conversation per item.
- **The interfaces could not be audited.** Backend versions, sampling parameters and routing were inaccessible, and complete transcripts and tool-use logs were not retained.
- **Sample and design.** Data came from one Turkish dental school in a cross-sectional design, with no record of individual trauma-specific case exposure.
- **The item set was small and partly contested.** Six items were flagged as ambiguous and four as negatively worded; the audit could not show whether a recorded answer carried qualifications the key ignored.
- **Domain comparisons rest on thin item sets.** The three domains held 14, 8 and 8 items, and item-level bootstrap intervals were not adjusted for multiplicity.
- **Article in Press.** The paper carries a permanent DOI but is not the final edited version.

## Citation

Davutluoğlu, D. M., Ulubaş, E., & Karaca, İ. R. (2026). [*Guideline-based assessment of traumatic dental injury knowledge among dental students and AI chatbot interfaces: a comparative study with repeated AI sessions*](https://doi.org/10.1186/s12909-026-10955-8). BMC Medical Education (Article in Press). https://doi.org/10.1186/s12909-026-10955-8
