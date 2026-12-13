---
title: "When disclosures add up: privacy risks and safeguards for LLM use in higher education"
created: "2026-12-13T08:06:00-05:00"
updated: "2026-12-13T08:06:00-05:00"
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
---

> **Synthesis:** A student asking an [[llm]] for advising help discloses a disability in one turn, a financial worry in the next and a named adviser in a third, and a privacy safeguard that examines each message on its own never sees the composite. Building a synthetic [[benchmark]] of 8,640 six-turn [[conversational-ai|advising conversations]], Zhang and colleagues compare a turn-local rule with a conversation-persistent one under identical field labels, thresholds and transformation rules: exact reconstruction of quasi-identifiers and third-party identities falls from 0.835 to 0.390 once the safeguard retains disclosure state, and the two rules match exactly before the cumulative trigger fires. What survives is the meaning. Categorical reconstruction of educational-record and sensitive-attribute content stays at 0.957 and 0.939, and a detector-based version of the same persistent rule lets 22 of 128 first disclosures cross the simulated provider boundary verbatim. Auditing 18 universities' public guidance, the authors find static non-disclosure warnings but no accepted coding of cumulative disclosure or pre-transmission protection, which places the burden on [[guardrails]] that act before transmission rather than on student caution, and turns [[privacy]] in [[higher-ed]] support services into a question of where in the information flow a control sits.

## Key Findings

1. **A per-message safeguard cannot see an accumulating disclosure.** With field labels held constant, retaining earlier turns cut post-trigger exact reconstruction from 0.835 to 0.390, and all 64 template-level differences ran the same way.
2. **Exact values became harder to recover while their meaning stayed legible.** Categorical reconstruction of educational-record and sensitive-attribute meanings barely moved, from 0.957 to 0.939, so a generalized reply could still reveal that a student needed an accommodation or was in financial difficulty.
3. **Widening the current-turn trigger beat state on aggregate and cost more intervention.** The stateless rule reached a lower six-turn reconstruction area (0.348 against 0.411) while making 11.1% more non-direct transformations, and every additional omission was a third-party identity.
4. **The recognizer, not the rule, decided what actually leaked.** Recall for educational-record and sensitive fields was 0.378 against a precision of 0.401, while overall micro-F1 was 0.881; under the detector-based rule 22 of 128 first disclosures of those fields crossed the boundary verbatim.
5. **An instruction to the assistant protects nothing in transit.** The instruction-only condition left exact reconstruction at 0.874 against 0.891 for raw conversations and exact transmission at 1.000 in both, because it acts after the provider has received the text.
6. **University guidance names restraint rather than mechanism.** Static non-disclosure warnings were the most frequently coded explicit item, in 10 of 16 accepted units in 2024 and 5 of 12 in 2026, and no accepted coding identified guidance on cumulative disclosure or pre-transmission control.
7. **Stricter [[privacy|privacy]] can remove the advice a student came for.** In the advising pilot, two safeguarded replies refused accommodation requests on privacy grounds where the unprotected replies distinguished an informal adjustment from a formal application.

## How the benchmark was built

Ninety-six scenario templates crossed six [[higher-ed|higher-education]] support domains — advising, assignment help, financial aid, wellbeing, careers, disability and accommodation — with four privacy bundles and four fictional profile variants. Each template ran under a clustered and a distributed six-turn schedule, five conditions from raw text through an assistant instruction and three transformation rules, three generator models (Qwen2.5-14B-Instruct, Llama-3.1-8B-Instruct, Mistral-7B-Instruct-v0.3) and three runs, producing 8,640 conversations. Sixty-four active templates were planned from a pilot effect of 0.447 for roughly 0.80 power, with 32 controls for false activation.

An independent attacker from a model family unused for generation received the provider-visible history and picked one value per target field from a closed set of eight, or abstained; the scenario template was the inferential unit and resampling intervals describe sensitivity to benchmark composition.

## What retaining state changes

The persistent rule and the turn-local rule share field labels, composition thresholds, transformation rules and always-replaced direct identifiers; only the accounting window differs. Activation required at least two distinct sensitive fields, three distinct quasi-identifiers, or one sensitive field with two quasi-identifiers, and once triggered, unnecessary current-turn fields were removed while required or helpful ones were generalized.

The contrast held across generators, domains, bundles and first-trigger turns, and a template-clustered logistic model put the odds ratio for exact reconstruction under the persistent rule at 0.123. Among 224 unnecessary field introductions after the trigger, both rules suppressed all 192 direct identifiers, and only the persistent rule suppressed the 32 third-party values.

## Where a safeguard sits in the flow

The paper's design argument is positional. A student-facing notice informs, an assistant instruction shapes model behavior after receipt, and a [[guardrails|local transformation]] changes what leaves the device; only the last can reduce what a provider sees. The instruction-only condition is the demonstration: reconstruction and echo moved slightly, exact transmission did not move at all.

Recognition is the weak point of the local approach. The detector's class-level failures delayed intervention for sensitive fields, and false positives persisted in the disclosure state, producing 204 transformation actions under the persistent rule against 103 under the turn-local one. The authors argue for reporting class-specific recognition, trigger accuracy and the transmitted text together, since a single aggregate detector score hides the fields where the safeguard matters most.

## What institutional guidance covers

Thirty-six document bundles from 18 institutions, paired across two snapshots, were coded against 22 privacy variables by three instruction-tuned models with source-verified excerpts and 89.5% coverage. Static warnings dominated the explicit evidence. Chance-corrected agreement was low even where raw agreement was high, and the counts vary by consensus rule, so the authors describe wording in the sampled documents rather than sector prevalence or change over time.

## What this means for practice

- **Administrators and IT leads.** Ask where a campus LLM service's privacy control acts before approving it: a warning in the interface and an instruction in the system prompt leave the transmitted conversation unchanged, so procurement should specify pre-transmission handling and retention terms.
- **Educational technology developers.** Keep the disclosure record on the student's side of the boundary, scope what it stores, and set expiry and access rules for it; a stateful record that is itself unmanaged becomes a new collection of sensitive data.
- **Advisors and student-support staff.** Treat a privacy refusal as a support failure unless the student received a usable next step, since the safeguarded replies that declined accommodation requests removed exactly the guidance the interaction existed to provide.
- **Faculty developers.** Explain cumulative disclosure with concrete sequences rather than generic caution, because the risk in this benchmark came from the combination of ordinary details rather than from any single sensitive admission.

## Limitations

- **The attacker worked from a closed list.** Each field had eight candidate values, one correct, so the rates measure recognition given alternatives and are neither estimates nor bounds on identifying a real student.
- **The conversations are synthetic.** Templates fixed what was disclosed and when, so withholding, rephrasing or abandoning the chat after an intervention never occurs.
- **The rules were not compared at equal intervention burden.** The stateless rule intervened more often, previously transmitted text could not be withdrawn, and only one local detector was tested.
- **The guidance corpus is small and English-only.** Eighteen institutions, two snapshots and four companion documents were coded by three models without independent human recoding, and the static-warning result depended on the consensus rule.
- **The advising pilot measured reply content, not students.** Two generators at one seed produced 280 archived replies, one reader qualified for the accommodation task, and no comprehension, acceptance or learning outcome was measured.

## Citation

Zhang, Z., Mo, K., Ding, Z., Xiao, F., & Li, L. (2026). [When disclosures add up: privacy risks and safeguards for LLM use in higher education](https://doi.org/10.1186/s41239-026-00650-5). *International Journal of Educational Technology in Higher Education*, 23, 71. https://doi.org/10.1186/s41239-026-00650-5
