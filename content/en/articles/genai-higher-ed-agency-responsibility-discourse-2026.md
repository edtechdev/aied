---
title: "Who Acts, Who Knows, Who Answers? A Corpus-Assisted Discourse Analysis of Agency, Epistemic Responsibility, and Accountability in Generative AI Higher Education Research"
created: "2026-09-24T09:11:51-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
sources: ['raw/papers/genai-higher-ed-agency-responsibility-discourse-2026.md']
confidence: high
page_kind: [framework]
research_method: [secondary analysis]
level: [higher ed]
audience: [instructors, policymakers, researchers]
foundations: [agency, philosophy-of-ai-in-education, human-ai-collaboration]
pedagogy: [student-ai-interaction]
technology: [generative-ai, conversational-ai]
assessment: [evaluative-judgment, academic-integrity]
methods: [qualitative-research, mixed-methods-research]
institutions: [governance, educational-policy-ai]
ethics: [ethics, ai-use-disclosure, trust]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash
    role: drafting
    date: "2026-09-24"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
source_depth: full text
---

> **Synthesis:** Poudyal (2026) reports that a corpus-assisted discourse analysis of 366 GenAI-in-higher-education abstracts finds a persistent split between what [[generative-ai|generative AI]] is said to do and who answers for it. Across a large corpus drawn from thousands of screened records, AI is the most frequent actor yet no sentence ever makes a system responsible. Students are attached to knowing, judging, and verifying; obligation lands on educators, institutions, and policy, or vanishes into passives and nominalizations. The field recognizes [[ethics|responsibility]] as a word without articulating the relational [[agency|agency]] that turns recognition into action. Because the corpus is abstracts only, the analysis describes public framing rather than what full articles report; within that limit, the divergence between naming an actor and assigning it obligation is the paper's central claim.

## Key Findings
1. **AI is the loudest actor.** Systems were named 2,050 times and entered 447 strict actor–predicate associations, but action made up 78.7% of them, while knowledge, judgment, and verification together accounted for only 29.
2. **Nothing answers for AI.** Of 166 obligation expressions, none assigned responsibility to a system; AI received zero responsibility predicates, and the one clause linking AI to accountability says AI is not accountable.
3. **Students are positioned as knowers, not doers.** Learners drew 84 knowledge, judgment, and verification predicates against AI's 29, yet only six obligation clauses named them, so verification appears as a desired competency rather than a duty.
4. **Responsibility words rarely name a relationship.** "Responsible AI/GenAI" occurs 83 times across 59 documents and "responsible use" 66 times across 44; "AI responsibility" and "student responsibility" never appear as exact phrases.
5. **Grammatical removal is routine.** The corpus holds 800 passive constructions, 780 of them without any agent reference, alongside 1,152 responsibility-related nominalizations and 241 reporting metonyms such as "the study demonstrates."
6. **Providers nearly vanish.** Developers and vendors appeared 25 times and entered six predicate associations, so choices shaping training data, interfaces, and access read as features of "AI" rather than as anyone's decisions.
7. **Labels do not predict accountability.** Tool records averaged the most AI-action predicates (119.2 per hundred records), and infrastructure discourse the most responsibility nominalizations (about 3.98 per document) with the fewest verification-judgment associations (6.3).

## Building a corpus out of abstracts
Eligibility ran from 1 November 2022 to 14 August 2026, covering English-language journal articles, reviews, and conference papers on GenAI in [[higher-ed|higher education]]. Searches across Scopus, Web of Science, IEEE Xplore, and SpringerLink yielded thousands of exported rows; removing duplicates left 8,734 unique records, and screening then excluded false positives plus a small number of Springer-only titles lacking abstracts. The frozen corpus holds 366 documents and 91,405 tokens. Five actor dictionaries were crossed with eight strict predicate dictionaries (action, knowledge, judgment, verification, responsibility, attribution, governance, agency); an association required the actor to precede a predicate within six intervening words. Nominal proximity was excluded, so "AI governance" never counted as evidence that AI governs — a rule-based approximation, not a dependency parse.

## Who acts, who knows, who verifies
AI led every actor category by a wide margin, ahead of students, institutions, educators, and providers. Its range was narrow: action predicates such as create, support, produce, and assist dominated, while students carried knowing, judging, and verifying repeatedly, positioned as able to understand, check, and dispute system output — the capacities [[critical-thinking|critical thinking]] research treats as learner achievements. AI was not absent from verification: a handful of references described a system or automation layer performing checks or validation. None held the validating system accountable; each presented validation as one more action for students to [[evaluative-judgment|evaluate]].

## Who answers, and who disappears
The corpus contained a sizeable set of obligation or answerability expressions, extracted from must, should, need to, require, responsible for, and accountable for. Institutions or policy actors bore most, followed by institution/educator metonymies, educators, and researchers, and students only six; a sizeable share of clauses left the bearer unspecified, and a dozen constrained how systems ought to be used without attaching consequences to a system. This is where [[governance|governance]] language works quietly: "governance is needed" does not say who convenes meetings or enforces anything. Policy can appear to act while the administrators who enact it stay invisible — precisely the chain that [[educational-policy-ai|educational AI policy]] decisions exist to make explicit.

## Tool, interlocutor, proxy, infrastructure
Classification split the corpus into mostly empirical articles, with policy or governance analyses, reviews, and conceptual papers as smaller shares, most of them from a partially complete 2026. Framing cut across that mix: most records centered on the tool concept, and smaller shares on infrastructure, interlocutor, and proxy. Tool records averaged the most AI-action predicates, ahead of proxy, interlocutor, and infrastructure; verification–judgment combinations peaked in proxy discourse and were lowest in infrastructure. Dialogue does not automatically displace judgment: students in one longitudinal study reported no loss of personal [[agency|agency]], another documented tool-teammate-deliberate non-use, and a third used AI as a teaching partner while preserving critical evaluation.

## What this means for practice
- **Researchers.** Write responsibility claims as auditable relationships naming the responsible actor, the decision at stake, the required action, the standard, the audience owed justification, and the consequence of failure.
- **Instructors.** Teach verification as a skill — assessing sources, holding domain knowledge, handling uncertainty — instead of assigning it after content has already been produced.
- **Assessment designers.** Judge from the revision process itself: students' defenses of revised work and comparisons between original and revised versions, not disclosure alone.
- **Administrators and policymakers.** Distribute obligation as a function of control — providers for documented system characteristics, institutions for procurement and policy consistency, educators within granted authority, students once trained.

## Limitations
- The dataset covers titles and abstracts only, so it describes public argumentation rather than what full articles do, and title-weighted filtering favors work that names who is responsible.
- Springer coverage was capped, a small number of Springer records lacked abstracts, and most records come from a partially complete 2026.
- Actor–predicate rules miss pronoun reference and negation, and passive-voice cues can surface oblique constructions; operational and publication-type coding add abstraction over mixed documents.

## Citation
Poudyal (2026). [*Who Acts, Who Knows, Who Answers? A Corpus-Assisted Discourse Analysis of Agency, Epistemic Responsibility, and Accountability in Generative AI Higher Education Research*](https://arxiv.org/abs/2609.27184). arXiv preprint.