---
title: "AI-induced Deskilling in Medicine: A Mixed-Method Review and Research Agenda for Healthcare and Beyond"
created: "2026-12-11T12:51:54-05:00"
updated: "2026-12-14T18:05:00-05:00"
type: article
doi: "10.1007/s10462-025-11352-1"
published: "2025"
sources: ['raw/papers/ai-induced-deskilling-medicine-review-2025.md']
confidence: high
contributors: [editor]
foundations: [cognitive-offloading]
pedagogy: [deskilling, professional-training, metacognition]
ethics: [automation-bias]
methods: [meta-analysis-systematic-review, qualitative-research]
research_method: [literature review]
audience: [medical educators, researchers]
page_kind: [synthesis]
discipline: [medical education]
evidence_context: non_educational
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-11"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-14"
    agent: hermes-agent

---

> **Synthesis:** Natali, Marconi, Dias Duran and Cabitza review how AI decision support erodes medical expertise, pairing a [[meta-analysis-systematic-review|PRISMA systematic review]] of 22 papers with a narrative synthesis of 62. Coding 17 distinct concerns against the clinical competencies tested by the Royal Colleges' PACES examination, they find the vulnerabilities concentrated in differential diagnosis, clinical judgment and physician–patient communication. They argue that [[deskilling]] follows from removed practice opportunities rather than individual carelessness, that the loss propagates to teams and institutions, and that it requires longitudinal study, in-situ monitoring and practice without AI.

## Key Findings

1. **The field converges on one definition.** Nine of the 22 papers defined deskilling as a reduction or decrease of existing skills due to the introduction of technology, as distinct from a failure to acquire them.
2. **Twelve of the 17 concerns mapped onto clinical competencies.** The rest described teamwork, institutional fragility and human–model interaction, forcing two added categories—operational and AI-specific.
3. **Manual skill decays where it is needed as a fallback.** Skill atrophies as practitioners depend on automation, so it is weakest in those who must manage a system failure; six papers assessed this deterioration.
4. **Upskilling inhibition is a distinct failure, not a milder deskilling.** In 72 interviews with developers, deployers and regulators of clinical AI, one participant rejected the workload-relief premise: expertise tracks the number and difficulty of cases handled.
5. **The loss is organizational before it is individual.** Automation can absorb a process until a field has no one who remembers how to perform the task; team situational awareness and institutional integrity were named alongside individual competence.
6. **Over-reliance is reported as both cause and consequence.** One strand treats reliance as what produces deskilling, another as what deskilling produces; the authors file this as conceptual confusion and put clarification before measurement.
7. **The evidence base is thin enough to be counted.** In the term co-occurrence map, deskilling appeared eight times across the 21 documents analyzed, which the authors read as a topic not yet widely researched.

## Study Design & Method

Two reviews with different rules of evidence sit inside one paper. The systematic component followed PRISMA across PubMed, Scopus and Web of Science, combining deskilling terms, a medical-sector filter and AI decision-support terms. Sixty records were identified and 31 duplicates removed, leaving 29 for abstract screening; seven failed there and 22 went to full text, where six more were excluded. Cross-citation searching added six peer-reviewed sources, giving 22 papers: interview studies, a rapid review, a mini-review, an essay, conceptual analyses and opinion pieces, spanning radiology, pathology, psychiatry and fertility medicine.

The narrative component searched Google Scholar by snowball and citation tracking, retaining 62 articles on relevance rather than quality, and coded them inductively into two dimensions and seven categories covering human–AI interaction and AI adoption. Classification used the PACES examination, whose seven clinical skills were collapsed into two merged pairs before coding, plus two added categories for concerns that did not fit. Litmaps and VOSviewer mapped citation momentum, coupling and term co-occurrence. No primary data were collected.

## Why the deficit sits in the case mix, not in the clinician

The causal claim rests on one premise: retention is use-dependent. Its anchor is experience-dependent neural plasticity, "use it or lose it," applied to manual and cognitive work alike. If skill persists through trials, the variable governing expertise is how many cases of each kind a clinician works through unaided—a scheduling decision, not a matter of character.

Automating the routine then deletes the baseline against which the difficult is read. If AI triages the simple presentations, pathologists lose familiarity with the bread-and-butter cases and most of what they encounter becomes foreign. The interview study reaches the same point from the other side, rejecting reduced workload as a benefit: fewer cases is not relief but a smaller curriculum.

The review separates the kinds of loss rather than treating deskilling as one quantity: technical, decision-making, social, moral and semiotic. Semiotic deskilling is a progressive loss of responsiveness to heterogeneous patient signs in favor of structured data from records and decision support. That is not unwillingness to look but a reorganization of attention produced by the information environment, which no motivational account explains.

Responsibility then stays with the person whose capability was removed. The review borrows the idea of moral crumple zones: the operator absorbs blame for a failure of a system too complex for them to control. Beneficence, non-maleficence and consent all assume a competence the workflow has withdrawn.

What the review supports is a mechanism, not a magnitude. Its unit of evidence is a concern, so 17 describes attention in the literature rather than incidence in practice. The nearest outcome study is a 2003 experiment reported secondhand, in which residents' diagnostic accuracy on electrocardiograms fell when a computer-aided system misannotated the tracings; no effect size is given, and nothing in the reviewed literature follows a cohort over time.

## Connection to the broader knowledge base

The education literature names the same delegation [[cognitive-offloading]], measured item by item and scored against a later unaided test. This review moves the unit from the item to the case mix and from the test to the career, supplying the institutional address the learning-science account usually lacks: the case load is the curriculum.

The medical version differs in two ways. The feedback loop is longer: a resident's skill may go untested unaided for years, so loss surfaces after the training that would have caught it. And the cost is externalized onto a patient rather than absorbed by the learner, which turns an [[assessment]] problem into a safety event and explains why the remedies here are procedural.

The AI-specific concerns are calibration problems. Over-trust in output a clinician cannot evaluate is [[automation-bias]], and the remedy—outputs the user can interrogate and learn from—is the case for [[explainable-ai]] made on retention rather than accuracy grounds. Abstention and double reading keep a trial inside the [[human-ai-collaboration]] loop, the [[cognitive-load-theory]] argument in reverse: freed capacity helps only if spent on practice.

One ordering matters. Diminished confidence and autonomy appear as consequences of deskilling, not causes. That inverts the framing in which a [[motivation]] or [[self-efficacy]] deficit precedes the loss; here confidence falls because practice did, which makes attitude-targeted interventions mistimed. Requiring unaided diagnosis is [[metacognition]] and [[critical-thinking]] work in all but name, and metrics beyond accuracy are an argument about what evaluation should count.

## What this means for practice

- **Schedule unaided practice.** Aviation is the precedent: regulators urged airlines to guarantee pilots regular manual flying, and simulators supply practice for low-frequency, high-stakes events. Clinical equivalents are periodic reasoning exercises without decision support, logged as proficiency requirements.
- **Fix the order of looking.** In double reading, clinician and model interpret independently then compare; in a human-first protocol, AI output appears only after the human judgment is committed.
- **Protect the training case mix.** Simple cases are what trainees need most, because the difficult one is read against them; if AI absorbs them, rebuild them in simulation.
- **Measure retention, not throughput.** Evaluation should include skill retention, engagement and autonomy alongside accuracy, and require failure reports, since the published record skews toward what worked.

## Limitations

- The competency framework is the authors' stated weak point: PACES was designed to assess students in controlled settings and may not capture the complexity of real clinical work. They adopted it as the closest measurable proxy and call for empirical work the review does not supply.
- The design cannot establish prevalence. With no primary data and 22 heterogeneous sources, the 17 concerns record what authors worried about, not incidence, and the counts are not effect sizes. The narrative layer selects on relevance rather than quality, so it can map a discourse but not weigh it.
- Two limits the authors name run through the argument. Erosion and upskilling inhibition remain conflated, with no defined metrics for either, so the typology is conceptual rather than operational. Publication bias toward successful implementations compounds this, and a review is outstripped by a technology that moves faster than the publication cycle it depends on.

## Citation

Natali, C., Marconi, L., Dias Duran, L. D., & Cabitza, F. (2025). [*AI-induced Deskilling in Medicine: A Mixed-Method Review and Research Agenda for Healthcare and Beyond*](https://doi.org/10.1007/s10462-025-11352-1). *Artificial Intelligence Review, 58*(11), article 356.
