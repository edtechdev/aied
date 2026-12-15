
---
title: "Calibrating Instruction to the Learner: Artificial Intelligence as the Teacher’s Field of View in a Hybrid Model of Individualised Exam Preparation"
created: "2026-12-15T09:33:29-05:00"
updated: "2026-12-15T10:35:30-05:00"
type: article
published: "2026-12-15"
authors: ["Göksal, Z."]
venue: "EdArXiv preprint"
source_url: "https://osf.io/preprints/edarxiv/wu93c_v1/"
doi: "10.35542/osf.io/wu93c_v1"
sources: ['raw/papers/goksal-ai-teacher-field-of-view-exam-prep-2026.md']
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [design and evaluation study]
audience: [administrators, instructors, researchers, educational technology developers]
level: [k 12, secondary]
discipline: [learning sciences]
technology: [generative-ai, llm, intelligent-tutoring, adaptive-learning, personalized-learning, learning-analytics, student-modeling]
pedagogy: [scaffolding, mastery-learning, retrieval-spacing-interleaving]
assessment: [formative-assessment, assessment, feedback]
methods: [design-based-research, qualitative-research]
foundations: [human-ai-collaboration, learning-environments-as-systems]
ethics: [privacy]
institutions: [institutional-ai-infrastructure, governance]
contributors: [editor]
source_depth: full text
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Göksal (2026) argues that [[generative-ai|generative AI]] belongs inside an examination-preparation institution not as a replacement tutor but as a wider field of view for the teachers and counselors who decide what each learner does next. Through [[design-based-research|design-based research]] at one private institution in İzmir, Türkiye, the author describes a hybrid model in which every tool — dialogue tutoring, simulations, practice exams, study plans, supplementary sessions — reads from and writes to one shared record of each learner. The record turns item-level exam answers and conversation signals into usable evidence: which topics are weak, what is due for review, which learner needs a check-in. The central condition is that staff keep judgment and act on what they see; measurement and preparation are automated, while scheduling a session or calling a family stays with people. The model also depends on an institution that owns its records and can hold its tools to written standards. It offers practitioners a concrete design for [[formative-assessment|formative assessment]] at the frequency of interaction, with [[feedback|feedback]], [[intelligent-tutoring|intelligent tutoring]] features and [[human-ai-collaboration|human–AI collaboration]] organized around a single learner record, and it offers researchers seven testable propositions rather than outcome claims.

## Key Findings

1. **Individualized instruction is bounded by what staff can see.** A tailored answer to one learner does not change the decisions that shape that learner's preparation; the model widens what teachers and counselors can perceive when they decide.
2. **One shared learner record keeps every tool consistent.** Dialogue tutoring, simulations, examinations, plans and sessions all read from and write to the same record, so the counselor and the learner are told the same facts.
3. **Every classical tool becomes a measurement.** Practice examinations are recorded item by item, supplementary sessions are dated and read against later topic results, and counseling notes become role-addressed signals.
4. **Conversation reveals what examinations cannot.** Structured signals from dialogue capture confidence, study habits, goals and recurring misconceptions without passing quotations from a learner's conversation to staff or to an AI model.
5. **Learners extend the curriculum through their questions.** Unanswered concept questions enter a gap queue and verified errors are written back as misconceptions, so the shared concept bank grows along gaps learners actually meet.
6. **Quality judges keep the tools fit to measure.** Anchored in the institution's reference verdicts, judges score dialogues and other outputs, trigger repairs, and withhold their scores when calibration lapses or agreement drops.
7. **The model is a proposal, not proof of learning gains.** The paper reports design sizes and seven falsifiable propositions but no learning outcomes, and its author is the institution's owner-operator describing his own system.

## The setting and the design method

This is a design account from a private examination-preparation institution in İzmir, Türkiye, where learners prepare for the national university entrance examination (TYT and AYT) and the upper-secondary examination (LGS). Its ordinary instruments are classroom lessons, a weekly practice examination in the national format, report cards, short supplementary sessions called etüt, and guidance from counselors who follow a class through the year. Its AI system is its own: staff reach it through a dashboard called Kurum OS, and learners through a messaging channel and web application. It runs on the institution's server and writes into its records under role-based access rules.

The model was developed by iterative design in this live setting, with design questions drawn from practice and answers built into the system and observed in use. The author is the institution's owner-operator and designer, so this is an insider account restricted to the system's code, the institution's operating rules and dated decision records, and read-only aggregate measurements taken on 5 December 2026. Those measurements report design and process sizes, not counts of learners or staff, use, or outcomes.

## The shared record and the two calibration loops

The central construct is the teacher's field of view: the learner states, events and relations a staff member can perceive and act on when an instructional decision is made. A teacher's natural view is wide in judgment but narrow in time (a learner disappears between examinations), in relation (a subject teacher sees one subject; a counselor sees meeting notes but not missed items), and in resolution (a total score hides which items and misconceptions caused the loss). The model widens the field along these dimensions and leaves judgment with staff: measurement and preparation are automated, while scheduling a session, contacting a family or redirecting a plan remains human. Learners see the same values about themselves that staff see.

Every instrument reads from and writes to one shared learner record with four layers per learner and one shared curriculum layer: assessment (item-level examination answers, topic results), [[student-modeling|learner model]] (mastery estimates, review schedules, subject trends), dialogue (concepts asked about, misconceptions, study habits, goals and signs of mood or confidence, in structured form rather than raw text), institutional (attendance, timetables, plans, sessions, counseling notes), and curriculum (concept bank, topic graph, simulation library).

Two loops realize calibration. In the first, a measurement enters the record, is interpreted, triggers a decision, and the learner's response becomes the next measurement. In the second, judges score the instruments' outputs against criteria anchored in the institution's reference verdicts; defects become repairs and are judged again. Learners' unanswered questions and verified errors return to the curriculum as data. The dialogue system runs the dashboard's own calculations, and a nightly check compares every displayed field with the dashboard value; at baseline it compared 19,836 fields and found no difference.

## What the instruments do

The concept bank is the curriculum in a form every tool can read: 22,375 cards across the 16 subjects of the national programs, comprising 970 topic cores and 21,405 short concept atoms. Every card has been audited by two independent referees, and 4,208 were corrected only where the referees agreed; any later change returns a card to audit. The bank also grows from learners: unmatched concept questions enter a gap queue, and verified errors in drafted answers are written back as misconceptions, producing 72 card revisions between 24 October and 3 December 2026.

[[intelligent-tutoring|Dialogue tutoring]] classifies each request and serves it with a separate mechanism. Concept answers are built from the bank and recent results, with factual claims checked independently before sending; questions about a learner's own results are computed by code from a query plan the model writes. Photographed questions are solved twice independently and refereed when the solutions disagree, solving 44 of 44 on the author's measurement set. The library holds 1,129 predict–observe–explain simulations across six subject areas, audited for observable behavior and frozen once they pass.

[[assessment]] is recorded item by item: the current season holds 178,030 item-level answers from 44 examination papers, or 124,407 topic-level results across 1,594 topics. Results are compared only within an examination type, and a topic is interpreted only after at least three questions in it. Mastery estimates are shrunk toward the subject average when evidence is thin, and a [[retrieval-spacing-interleaving|review schedule]] in the FSRS family targets retention of 0.90 across 70,513 learner–topic records. Plans choose topics from the record and doses from written norms, with facts produced by code and sentences checked against them. Sessions pass through a server-side write gate, and dialogue signals reach staff only as structured role-addressed cards; no quotation reaches an AI model or staff member.

## What the model claims, and what it does not

The paper makes no claim about learning outcomes. It specifies a mechanism and seven propositions, P22 to P28, each with a falsification condition: whether the staff's field of view bounds individualized instruction, whether one record reduces contradictions, whether behavior rather than explicit objection is the calibration signal, whether learners' questions improve curriculum coverage, whether code-computed facts beat model-computed ones, whether classical and new instruments are complementary, and whether a longer record improves decisions. Five follow-up studies are planned, none reported here.

The design builds in [[privacy|safeguards against surveillance]]: structured signals rather than quotations, role-based visibility, raw conversation text and personal identifiers limited to the owner-administrator, few notifications, and results released only after audit. The paper treats these as conditions of using the model as instruction rather than monitoring, though their assessment is the author's own. Transfer is argued rather than demonstrated: the model presupposes an institution owning its records and instruments, staff able to act, and governance holding tools to written criteria, and its only evidence is one institution's design.

## What this means for practice

- **Administrators.** Treat the learner record as shared infrastructure, not a feature of one tool: require every platform to read from and write to it, and choose which roles see which fields before launch.
- **Instructors.** Use item-level results and dated session records together to ask whether a topic recovered after support, and distinguish what a learner has not practiced from a prerequisite that broke.
- **Educational technology developers.** Keep selection and arithmetic in deterministic code and let language models phrase or interpret it; verify factual claims before display, and release results only after an audit.
- **Researchers.** Turn the seven propositions into studies that compare decisions made from a full record with decisions made from the latest examination alone, and add independent ratings and outcome measures.
- **Policymakers.** Before requiring such systems, check the conditions they presuppose: institutional ownership of records, staff time and authority to act, written criteria for tool quality, and safeguards against surveillance.

## Limitations

- One private institution in Türkiye, described by its owner-operator and system designer; the insider role is acknowledged as a source of partiality.
- A design account reporting sizes, audits and calibration results, not learning, teaching or use outcomes; no learner or staff counts are given.
- The seven propositions are stated with falsification conditions but untested here; the five follow-up studies are only planned.
- The model presupposes an institution that owns its records and instruments, staff able to act, and governance holding tools to written criteria.
- Measurements are a 5 December 2026 snapshot of the institution's own records, with no external evaluation or ethics committee review.
- Transfer beyond Turkish examination preparation is argued by treating examinations and curriculum as parameters, but not tested elsewhere.

## Citation

Göksal, Z. (2026). [*Calibrating Instruction to the Learner: Artificial Intelligence as the Teacher’s Field of View in a Hybrid Model of Individualised Exam Preparation*](https://osf.io/preprints/edarxiv/wu93c_v1/). EdArXiv preprint. https://doi.org/10.35542/osf.io/wu93c_v1
