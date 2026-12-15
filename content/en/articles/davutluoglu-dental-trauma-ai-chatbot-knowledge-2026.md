---
title: "Guideline-based assessment of traumatic dental injury knowledge among dental students and AI chatbot interfaces: a comparative study with repeated AI sessions"
created: "2026-11-30T09:15:00-05:00"
updated: "2026-12-15T17:42:00-05:00"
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
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Davutluoğlu, Ulubaş, and Karaca (2026) scored fourth- and fifth-year dental students at one Turkish dental school against a 30-item [[assessment|assessment]] built from the International Association of Dental Traumatology guidelines, then put the same items to four consumer [[conversational-ai|chatbot]] interfaces running [[llm|large language models]] across repeated sessions. Every response was checked against one predefined answer key, so the study measures guideline recall and, for the chatbots, whether that recall held across repeated queries. Fifth-year students outscored fourth-year students, and the interfaces ranged from a high for ChatGPT down to a low for DeepSeek; no chatbot outperformed fifth-year students after correction across all pairwise comparisons. The more consequential result is item-level: every interface changed its correctness status on many of the questions across sessions, and student and chatbot accuracy profiles on individual items were weakly correlated. Because students sat a timed Turkish examination while the chatbots answered English questions in separate conversations without an overall time limit, the contrasts are protocol-specific [[benchmark|benchmarks]] rather than head-to-head comparisons of ability.

## Key Findings
1. **Fifth-year students outperformed fourth-year students.** Fifth-year students scored higher, a gap that survived adjustment for item difficulty and two-way clustering.
2. **Chatbots scored higher on average, but not significantly so.** The four interfaces ranged widely, yet ChatGPT's advantage over fifth-year students did not survive Holm correction across all pairwise comparisons.
3. **No interface separated itself from fifth-year students.** None of the four chatbot–student contrasts remained significant across all pairwise comparisons once multiplicity was controlled.
4. **Item-level errors recurred across sessions.** Each interface generated many distinct correctness patterns and changed its answer on many of the questions over repeated sessions.
5. **The agreement statistics ranked the interfaces differently.** ChatGPT led on raw agreement and Gwet's AC1 but had the lowest Fleiss' kappa; Claude's kappa was highest.
6. **Questions students knew well were not reliably chatbot questions.** Student and interface item-accuracy profiles correlated weakly and none significantly, and on one item Claude answered correctly far less often than fifth-year students.
7. **The instrument was moderately reliable.** KR-20 was moderate overall, with a wide range of item difficulty and two items with low discrimination.

## What the 30-item assessment measured

The instrument comprised 30 items, mostly five-option single-best-answer questions plus eight true/false statements, written against the current IADT guidelines for fractures, luxations, avulsion, and primary-dentition injuries. A four-member panel of pediatric dentists and oral and maxillofacial surgeons rated every item with the Davis technique against a pre-set content-validity threshold; a few fell short, were revised and reassessed, and final content-validity indices were maximal.

Items were assigned a priori to Signs and Diagnosis, Intervention and Treatment, and Splinting and Follow-Up. The students sat the Turkish version in supervised classrooms with a 20-minute limit and no notes, phones, or [[generative-ai|AI tools]]; unanswered items scored incorrect, preserving a small number of partial assessments in the analysis.

## How students and chatbots scored

The academic-year gap was the cleanest result. Fourth-year students averaged lower totals than fifth-year students, a difference that held under nonparametric and parametric tests with a moderate effect size. Descriptively the domains diverged: fourth-year students were lower across Signs and Diagnosis, Intervention and Treatment, and Splinting and Follow-Up, though fifth-year students were more similar across the three.

The large gap in Splinting and Follow-Up looked like a curricular weak spot, but the academic-year-by-domain interaction was not significant, and removing three items cut the gap substantially. Among the interfaces, mean totals ran from a high for ChatGPT to a low for DeepSeek; domain strengths differed — ChatGPT was strongest in Intervention and Treatment, Gemini in Signs and Diagnosis.

## Why the average hides the item-level picture

The strongest contribution is the item-level audit. On a radiographic assessment item, ChatGPT answered correctly in only a few sessions while Gemini answered correctly in every session. On another item, Claude answered correctly far less often than the other three; on a third, Claude and DeepSeek both answered far less often than the others. Several items separated the academic years after Holm adjustment, one of them by a wide odds ratio.

All AI observations carried a single recorded alternative, with no audit discrepancies. What varied was which alternative the systems chose: ChatGPT gravitated to one imaging option for one item, Gemini to a particular rinse for another, Claude to extrusion rather than intrusion. Session-level score variability stayed small, yet almost every item moved at least once, and Fleiss' kappa ranked the interfaces differently from Gwet's AC1.

## What this comparison can and cannot support

The protocols were not equivalent, and the authors say so. Students answered the items in Turkish in one timed sitting with nothing external available. The interfaces answered the English version, one item per newly opened conversation with memory cleared, across three blocks a day for a week in July 2026, without an overall time limit. Assessment language was therefore completely confounded with respondent type.

Within those limits the defensible claims are narrower than a leaderboard. Academic-year differences are interpretable because both cohorts sat the same test under the same conditions; interface differences describe what four consumer products did on the questions over one week; the student–chatbot contrasts are exploratory. Because correctness varied by item and session, and familiarity did not predict which items an interface would get right, checking an individual [[hallucination-risk|AI-generated answer]] against the guideline is the practice the data support.

## What this means for practice

- **Instructors.** Teach verification against the guideline item by item; an aggregate accuracy figure says nothing about the specific answer a student receives.
- **Medical educators.** Use the domain profile as a discussion prompt, not a curriculum verdict: the Splinting and Follow-Up gap fell substantially when three items were removed.
- **Assessment designers.** Report internal consistency and discrimination alongside totals; a moderate KR-20 and two items with low discrimination change how a score should be read.
- **Researchers.** Match language, time limits and conversational format before testing whether a chatbot outperforms students; until then, differences cannot be attributed to the system rather than the protocol.

## Limitations

- **Language and protocol were confounded.** Students were assessed in Turkish with a time limit; interfaces in English with no equivalent limit and one conversation per item.
- **The interfaces could not be audited.** Backend versions, sampling parameters and routing were inaccessible, and complete transcripts and tool-use logs were not retained.
- **Sample and design.** Data came from one Turkish dental school in a cross-sectional design, with no record of individual trauma-specific case exposure.
- **The item set was small and partly contested.** A few items were flagged as ambiguous and some as negatively worded; the audit could not show whether a recorded answer carried qualifications the key ignored.
- **Domain comparisons rest on thin item sets.** The three domains held few items each, and item-level bootstrap intervals were not adjusted for multiplicity.
- **Article in Press.** The paper carries a permanent DOI but is not the final edited version.

## Citation

Davutluoğlu, D. M., Ulubaş, E., & Karaca, İ. R. (2026). [*Guideline-based assessment of traumatic dental injury knowledge among dental students and AI chatbot interfaces: a comparative study with repeated AI sessions*](https://doi.org/10.1186/s12909-026-10955-8). BMC Medical Education (Article in Press).
