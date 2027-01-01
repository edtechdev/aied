---
title: "Who Frames, Who Acts, Who Learns? Allocating Decision Rights for Agentic AI in Graduate Medical Education, Clinical Research, and Clinical Care"
created: "2027-01-01T07:25:07-05:00"
updated: "2027-01-01T08:00:00-05:00"
published: "2026-12-29"
type: article
authors: ["Rao, S."]
venue: "INNOVAPATH"
doi: "10.63501/7f0x8r55"
source_url: "https://innovapath.us/index.php/IN/article/view/330"
evidence_context: educational
page_kind: [framework]
research_method: [theoretical analysis]
methods: []
discipline: [medical education]
level: [higher ed]
audience: [administrators, instructors, researchers]
foundations: [human-ai-collaboration, agentic-ai]
pedagogy: []
technology: []
assessment: []
ethics: []
sources: ["raw/papers/rao-who-frames-who-acts-who-learns-agentic-ai-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2027-01-01"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Rao (2026) asks who holds authority when [[agentic-ai|agentic AI]] moves from predicting to acting in [[medical-education|graduate medical education]], clinical research, and clinical care. The article adapts MIT's AI Decision Matrix, which sorts decisions by ambiguity and risk, to 18 recurring health-care decisions. Structured conceptual analysis places five decisions in Routine, four in Consequential, four in Exploratory, and five in Strategic quadrants. Rao finds that licensure and learning obligations override the matrix's defaults: a named professional must remain accountable for the act in five decisions, and a human must own outcomes affecting patients, trainees, or participants. The proposed adapted matrix is untested and needs Delphi validation and institutional audits.

## Key Findings

1. **The matrix becomes useful only after health-care duties are added.** The original matrix classifies who frames, acts, and learns; licensure and training rules impose floors that the original framework does not contain.
2. **Five decisions require a licensed professional to act.** In two of these the source framework would assign the act to AI, so the default cannot be imported unchanged.
3. **Learning is never delegated.** Every decision affecting a patient, trainee, or research participant keeps human ownership of the outcome, including Routine decisions.
4. **Quadrant membership is not stable.** Tools introduced as low-risk pilots can drift into high-risk use without reclassification, which the paper calls quadrant drift.
5. **The 18-decision inventory spans three settings.** The review classifies examples from residency education, trial operations, and clinical practice; it does not test how often each decision occurs.
6. **Accountability duties differ by component.** A person may frame a question, rely on a system to act, and still retain responsibility for learning from the result.
7. **Validation is the next step.** Rao recommends a modified Delphi study and prospective institutional audits rather than adoption of the adapted matrix as settled policy.

## From default allocations to health-care floors

The AI Decision Matrix was built from interviews with executives outside health care. Its two dimensions are useful: ambiguity describes how clearly the data determine the answer, and risk describes the cost of being wrong. Rao operationalizes these dimensions with health-care anchors and classifies 18 decisions that recur across graduate medical education, clinical research operations, and clinical care. The result is an inventory rather than a prevalence estimate: it shows how the framework behaves on concrete decisions, not how often those decisions arise in a hospital.

[[human-in-the-loop-ai|Human oversight]] then meets two constraints. Licensure rules tie some acts to named professionals, so a matrix that assigns an act to a software agent may be unusable even when the prediction is accurate. Learning rules tie outcome ownership to people whenever a patient, trainee, or research participant is affected. Rao treats both as floors rather than preferences: they override the matrix even in its Routine quadrant. The article also names [[governance|governance]] guidance from accreditation, clinical-research, device, and AI regulations, and argues that those rules are organized by system or risk tier rather than by decision component.

The resulting map has practical consequences for [[human-ai-collaboration|human-AI collaboration]]. A residency program might let an agent draft a schedule while a program director remains accountable for the schedule's learning consequences. A trial site might let a system screen candidates while an investigator retains responsibility for eligibility and consent. A hospital might use an agent to draft a note while a clinician retains the act of signing and the learning loop from the outcome. These examples are Rao's conceptual applications, not observed deployments.

## Quadrant drift and the learning floor

The most distinctive failure is quadrant drift. A tool can enter as a low-risk pilot, become embedded in a workflow, and start making decisions with higher stakes without anyone reclassifying it. Rao recommends a reclassification trigger: when scope, data access, or dependence changes, the decision should be reassessed instead of inheriting its original quadrant. The recommendation follows from the matrix's own logic, but the paper does not estimate how common drift is or test a trigger.

The adapted matrix also separates framing from acting. A patient or trainee may not choose the agent, the data, or the threshold that frames a decision. The framework therefore asks who has voice before asking who clicks approve. That question is central to [[medical-education|medical education]], because residents learn from the systems they are asked to supervise; if the system frames the problem badly, the learning is distorted even when the final signature belongs to a human.

## What this means for practice

- **Administrators.** Inventory agentic uses by decision component and add licensure and learning floors before approving a pilot.
- **Program directors.** Require a named professional for acts that regulation assigns to a license and keep outcome review with a human even in low-risk workflows.
- **Clinical and research leaders.** Write a quadrant-drift trigger into procurement and monitoring: new scope, data access, or dependence forces reclassification.
- **Researchers.** Treat the adapted matrix as a hypothesis to test with Delphi consensus and prospective audits, not as a validated allocation rule.

## Limitations

- The analysis is conceptual. It does not measure decision frequency, error rates, or the effects of the proposed allocation on patients or trainees.
- The 18 decisions are a purposive inventory, not a sample; other settings and allied health roles may produce different quadrants.
- The framework was developed from executives in other industries, and its transfer to health care has not been empirically validated.
- Regulatory references are jurisdiction-specific and time-bound; the paper does not test how organizations interpret them in practice.
- The article is a review in a new journal, and its proposed reclassification trigger has not been evaluated.

## Citation

Rao, S. (2026). [*Who Frames, Who Acts, Who Learns? Allocating Decision Rights for Agentic AI in Graduate Medical Education, Clinical Research, and Clinical Care*](https://doi.org/10.63501/7f0x8r55). *INNOVAPATH, 2*(4). https://doi.org/10.63501/7f0x8r55
