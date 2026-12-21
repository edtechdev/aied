---
title: "Cultivating AI literacy in young learners: a blockchain enhanced framework for trustworthy and privacy preserving educational experiences"
created: "2026-12-21T16:30:09-05:00"
updated: "2026-12-21T16:30:09-05:00"
published: "2026-03-10"
type: article
authors: ["Meysam Abedi", "Ismaila Temitayo Sanusi", "Markku Tukiainen"]
venue: "AI, Brain and Child"
doi: "10.1007/s44436-026-00029-3"
source_url: "https://doi.org/10.1007/s44436-026-00029-3"
evidence_context: educational
page_kind: [framework, evaluation]
research_method: [design and evaluation study]
methods: [design-based-research]
discipline: [learning sciences]
level: [primary education]
audience: [instructors, administrators, educational technology developers, researchers]
foundations: [ai-literacy]
pedagogy: [experiential-learning]
technology: [generative-ai]
ethics: [privacy, trust, explainable-ai]
institutions: [governance]
sources: ["raw/papers/abedi-cultivating-literacy-young-learners-blockchain-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-21"
    agent: hermes-agent
connected_concepts: [ai-literacy, critical-ai-literacy, design-based-research, experiential-learning, explainable-ai, generative-ai, governance, information-and-media-literacy, mixed-methods-research, primary-education, privacy, scaffolding, trust]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Abedi et al. (2026) propose a blockchain-enhanced framework for [[ai-literacy|AI literacy]] in young learners that treats the ledger as a teaching interface for [[trust]] and provenance rather than an administrative record. The Blockchain-Enhanced AI Literacy framework rests on three principles: tangible trust through verifiable content origins, [[experiential-learning|experiential]] privacy in which children inspect how their data are shared, and [[explainable-ai|explainable systems]] built on progressive disclosure. Working through [[design-based-research|design-based]] cycles, the team gathered expert reviews of an alpha prototype and then ran a one-week beta pilot with 22 children aged 10 to 12. Descriptive pre-post scores rose on trust evaluation, provenance tracing, and [[privacy]] awareness, and the authors report provenance comprehension moving from 35% to 80%. Children asked for evidence before accepting [[generative-ai|generative AI]] stories and described verification as detective work. The authors qualify the result sharply: a ledger records only what a validator attests, so the design shifts reliance onto the [[governance]] of initial review. The evidence is a small, single-site, self-reported pilot with no inferential testing.

## Key Findings
1. Children who used the framework treated source verification as an evidence-seeking task rather than a slogan.
2. Pre-post scores rose across trust evaluation, provenance tracing, and privacy awareness, with the largest descriptive change on provenance.
3. An expert panel judged the prototype able to make complex trust and privacy concepts tangible for children.
4. Children borrowed metaphors from familiar school practices to explain what a verification record certifies.
5. The framework's credibility depended on the accuracy and fairness of whoever entered validations, a limit children themselves raised.
6. Usability and metadata gaps constrained verification until interfaces were simplified and adults scaffolded early sessions.

## Designing trust into the interface

The contribution is architectural: credentials and records are set aside. A permissioned ledger sits behind a child-facing Content Verifier that returns a visual timeline of creator, date, and review status. The system is organized into three layers: a user interface holding an AI Storyteller, the verifier, and a My Data Vault dashboard; a logic layer with a local model, an explanation engine, and smart contracts that encode pedagogical rules; and a trust layer combining the ledger with a federated learning aggregator and a differential privacy module. Each layer maps to one principle and one gap the authors find in prior work: blockchain confined to administration, AI literacy instruction without embedded practice, and privacy tools left invisible. Progressive disclosure carries the instructional load: children meet the ledger as a digital diary that cannot be erased before they meet its technical structure. The design assumes the environment itself teaches, so verification should return an explanation a child can read in [[primary-education|primary school]] terms.

## What the pilot found

The evaluation was a design-based pilot, not a full multi-cycle study. In the first cycle, experts in AI pedagogy, blockchain, and data privacy ethics reviewed wireframes, rated the framework 8.2 out of 10 for making complex concepts accessible, and confirmed latency under two seconds. The second cycle ran five 45-min sessions over one week with 22 children. At baseline only 35% could articulate why AI-generated content should be questioned, and privacy mostly meant not sharing passwords. The descriptive table reports trust evaluation rising from 2.1 (0.8) to 4.2 (0.6), provenance tracing from 1.8 (0.7) to 4.0 (0.7), privacy awareness from 2.3 (0.9) to 3.9 (0.8), and overall ALCS from 6.2 (1.9) to 12.1 (1.8). The authors summarize comprehension of provenance rising from 35 to 80%, privacy awareness by 52%, and critical evaluation of AI outputs from 28 to 70%. [[mixed-methods-research|Mixed-methods]] triangulation, observations and stimulated recall set against questionnaire gains, supported that reading. The authors call the ALCS a descriptive composite, not a validated scale, and note the small sample precludes inferential statistics.

## Where verification ends and trust begins

The most instructive result is a child's question: who checks if the teacher is right? Immutability makes validation consequential, because an error or bias entered once stays. The framework relocates trust instead of dissolving it, moving dependence from platform to validator. Two constraints appeared: verification fails when creators are not logged, and children initially needed help reading fields such as trust indicators. The authors answer with five design principles that generalize past this prototype: transparency as pedagogy, agency through design, guardianship of immutability, progressive complexity, and equity and accessibility. Children also formed detective teams, comparing timestamps and recruiting peers into source checking. That suggests peer inquiry can carry some of the [[scaffolding]] adults otherwise provide, though the study did not measure collaboration separately. The contribution is to make [[critical-ai-literacy|critical AI literacy]] and [[information-and-media-literacy|media literacy]] practice inside the artifact children use.

## What this means for practice
- **Instructors.** Make verification a habit: ask children to check creator, date, and review status before acting on an AI-generated claim, and discuss unverified items openly.
- **Curriculum designers.** Pair provenance checks with media literacy activities, so students practice evidence seeking on stories and articles they already read.
- **Educational technology developers.** Log creators at entry, expose review status in child-readable form, and sequence onboarding from a memorable metaphor to technical detail; [[educational-technology-developers|teams building educational tools]] should treat the element as a child-facing question rather than a credential.
- **Administrators.** Decide and publish who may validate content and how errors are corrected, since the ledger can preserve only what validators enter.
- **Researchers.** Test retention and transfer beyond one week, with larger and more diverse samples and validated instruments.

## Limitations
- The sample was 22 children from one urban, high-resource, culturally homogeneous primary school, so generalization to rural or under-resourced settings is unestablished.
- The pilot ran in a controlled workshop with researcher support, not under ordinary classroom time and staffing constraints.
- Gains were measured over one week, so retention and transfer to settings without a blockchain interface remain unverified.
- The project ran one cycle with experts and one with children, described by the authors as inspired by design-based research rather than full multi-cycle design-based research.
- Questionnaires and interviews relied on children's self-report, which may be affected by social desirability bias, and the composite measure was not validated psychometrically.

## Citation

Abedi, M., Temitayo Sanusi, I., & Tukiainen, M. (2026). [Cultivating AI literacy in young learners: a blockchain enhanced framework for trustworthy and privacy preserving educational experiences](https://doi.org/10.1007/s44436-026-00029-3). AI, Brain and Child, 2(1), 3.
