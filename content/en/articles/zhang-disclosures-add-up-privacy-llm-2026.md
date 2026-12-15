---
title: "When disclosures add up: privacy risks and safeguards for LLM use in higher education"
created: "2026-12-13T08:06:00-05:00"
updated: "2026-12-15T05:55:00-05:00"
type: article
authors: ["Zhenxin Zhang", "Kanghua Mo", "Ziyu Ding", "Fuan Xiao", "Lang Li"]
venue: "International Journal of Educational Technology in Higher Education"
doi: "10.1186/s41239-026-00650-5"
published: "2026-12-08"
evidence_context: educational
technology: [llm, conversational-ai]
ethics: [privacy, guardrails]
institutions: [governance]
methods: [benchmark]
research_method: [experiment]
level: [higher ed]
audience: [administrators, educational technology developers, researchers, faculty developers]
page_kind: [evaluation]
sources: ['raw/papers/zhang-disclosures-add-up-privacy-llm-2026.md']
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Zhang et al. (2026) test what happens when a student discloses a disability, a money problem, and a named adviser across separate turns of one conversation with a campus-support [[conversational-ai|chatbot]]. A [[privacy|privacy]] filter that reads each message alone never sees the combination; one that keeps a running record of what was already disclosed can act on it. In a synthetic [[benchmark|benchmark]] of six-turn advising conversations, keeping that record cut exact recovery of identifying details by more than half, but the meaning of sensitive categories stayed easy to recognize. An instruction telling the assistant to protect privacy changed nothing before transmission, because the provider had already received the text. Auditing public guidance from universities, the authors found warnings about not sharing personal data but no explicit guidance on cumulative disclosure or controls that act before transmission. The benchmark uses simulated conversations and a closed list of candidate answers, so the rates are not estimates of real student identification.

## Key Findings

1. **A per-message filter misses a disclosure that accumulates.** When each turn is screened on its own, details that identify a student only in combination pass through unnoticed.
2. **Remembering earlier turns cuts exact recovery.** A safeguard that kept a running record of disclosures reduced exact reconstruction of identifiers and third-party details by more than half.
3. **The meaning of a disclosure survives anonymization.** Even when exact values were removed, replies could still reveal that a student had a disability, a financial need, or an accommodation request.
4. **A wider current-turn rule also worked but intervened more.** A stateless rule caught more overall exposure while making more changes, and its extra omissions were all third-party identities.
5. **The detector, not the rule, decided what leaked.** Recognition was poor for educational-record and sensitive fields, so some first disclosures reached the simulated provider unchanged.
6. **Instructions to the assistant do not protect the message in transit.** A system-prompt instruction changed the model's reply slightly but left the user text sent to the provider unchanged.
7. **University guidance warns students rather than designing the system.** Public guidance emphasized static non-disclosure warnings; none of the coded documents covered cumulative disclosure or pre-transmission protection.

## What the benchmark does

The authors built synthetic conversations around 96 scenario templates, crossing six [[higher-ed|higher-education]] support domains with privacy bundles and fictional profiles. Each template ran under a clustered and a distributed six-turn schedule, across five conditions: raw conversation, an assistant instruction, and three local transformation rules. Three [[llm|generator models]] and three runs produced 8,640 conversations.

An independent attacker from a model family not used for generation saw the provider-visible history and picked one value per target field from a closed set, or abstained. The scenario template was the unit of inference. A separate audit coded public guidance from 18 institutions, paired across a 2024 and a 2026 snapshot, using 22 variables and three models whose accepted excerpts were checked against the documents.

## What changed when the filter remembered

The central comparison held field labels, thresholds, and transformation rules fixed and varied only whether the rule saw earlier turns. Exact reconstruction of quasi-identifiers and third-party identities fell from 0.835 to 0.390 after the cumulative trigger, and every template moved in the same direction. Over the full six turns the persistent rule also had a lower area under the reconstruction curve. Categorical reconstruction of educational-record and sensitive-attribute meaning barely moved, from 0.957 to 0.939, so a generalized reply could still reveal that a student needed an accommodation or was in financial difficulty.

A broader rule that acted on the current turn alone reduced aggregate reconstruction further, but it made 11.1% more non-direct changes, and every extra omission was a third-party identity. An instruction to the assistant changed its reply slightly while leaving the text sent to the provider unchanged. Measurement was the weak point: the local detector recognized only about two fifths of educational-record and sensitive fields, and some first disclosures reached the provider verbatim. False positives also persisted in the disclosure record, which nearly doubled the number of transformations.

## Where a safeguard sits in the flow

The design argument is about position. A student-facing notice informs; an assistant instruction shapes behavior after the provider has received the text; a local [[guardrails|transformation]] changes what leaves the device. Only the last can reduce what the provider sees. The authors also note a cost in the advising pilot: two safeguarded replies refused accommodation requests on privacy grounds where unprotected replies explained the difference between an informal adjustment and a formal application.

The guidance audit found static non-disclosure warnings most often under the majority rule, and no accepted classification of cumulative disclosure or pre-transmission protection. Agreement between the coding models was high in raw terms but low after chance correction, and the result shifted with the consensus rule. The authors describe the wording of the sampled documents, not sector prevalence or change over time. The analysis points to a layered design: timely student communication, purpose-aware local minimization, constrained provider retention, and [[governance|institutional oversight]].

## What this means for practice

- **Administrators and IT leaders.** Ask where a campus chatbot's privacy control acts before approving it: a warning or system-prompt instruction leaves the transmitted text unchanged, so procurement should specify pre-transmission handling.
- **Educational technology developers.** Keep the disclosure record on the student's side, scope what it stores, and set expiry and access rules; a stateful record is itself sensitive data.
- **Advisers and student-support staff.** Treat a privacy refusal as a support failure unless the student gets a usable next step; in the pilot some safeguarded replies withheld exactly the accommodation guidance requested.
- **Faculty developers.** Teach cumulative disclosure with concrete sequences, not generic caution; the risk came from ordinary details combining, not one dramatic admission.
- **Researchers.** Report field-class recognition and the text actually sent, not one aggregate detector score; the aggregate hid the fields that mattered most.

## Limitations

- The attacker chose from a closed list of eight candidate values per field, so rates are recognition given options, not real identification risk.
- Conversations are synthetic and scripted; no student would withhold, rephrase, or abandon the chat in these data.
- The rules were not compared at equal intervention burden, previous messages could not be unsent, and only one local detector was tested.
- The guidance sample is 18 English-language institutions and two snapshots, coded by models without independent human recoding.
- The advising pilot measured reply text, not student understanding, take-up, or learning.

## Citation

Zhang, Z., Mo, K., Ding, Z., Xiao, F., & Li, L. (2026). [When disclosures add up: privacy risks and safeguards for LLM use in higher education](https://doi.org/10.1186/s41239-026-00650-5). *International Journal of Educational Technology in Higher Education*, 23, 71. https://doi.org/10.1186/s41239-026-00650-5
