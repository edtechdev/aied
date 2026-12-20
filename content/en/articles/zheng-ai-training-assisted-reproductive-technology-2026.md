---
title: "On AI’s role in training professionals in assisted reproductive technology"
created: "2026-12-20T15:11:30-05:00"
updated: "2026-12-20T15:11:30-05:00"
published: "2026"
type: article
authors: ["Yingming Zheng", "Qijing Wang", "Xijing Chen", "Li Xu", "Xiangrong Xu"]
venue: "Frontiers in Artificial Intelligence"
doi: "10.3389/frai.2026.1856714"
source_url: "https://doi.org/10.3389/frai.2026.1856714"
evidence_context: educational
page_kind: [framework]
research_method: [position paper]
discipline: [medical education]
level: [higher ed, adult learning]
audience: [instructors, curriculum designers, administrators, policymakers, researchers]
foundations: [human-ai-collaboration]
pedagogy: [professional-training, experiential-learning]
technology: [simulation, virtual-and-augmented-reality, llm, adaptive-learning]
assessment: [automated-assessment, assessment-validity]
ethics: [privacy, automation-bias, bias-mitigation]
institutions: [governance, regulation]
sources: ["raw/papers/zheng-ai-training-assisted-reproductive-technology-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-20"
    agent: hermes-agent
connected_concepts: [adaptive-learning, ai-avatars-and-synthetic-instructors, automated-assessment, automation-bias, bias-mitigation, cognitive-offloading, digital-divide, ethics, governance, institutional-ai-infrastructure, llm, medical-education, privacy, professional-training, professions-education, simulation, transfer-of-learning, virtual-and-augmented-reality]
source_depth: full text
verified: [citation, numbers]
---
> **Synthesis:** Zheng et al. (2026) propose a conceptual, AI-enhanced training framework for assisted reproductive technology (ART), arguing that traditional apprenticeship in reproductive medicine cannot reliably deliver consistent clinical exposure or objective assessment. The framework joins six modules — [[adaptive-learning|adaptive theoretical learning]], clinical decision-making practice, [[simulation]] of surgical and procedural skills, embryology laboratory training, [[llm|large language model]]–driven patient communication, and [[automated-assessment|automated competency assessment]] — into one integrated ecosystem meant to make rare and invisible procedures rehearsable. The authors ground each module in published studies from ART and adjacent specialties, including [[virtual-and-augmented-reality|virtual reality]] and computer vision work, yet state plainly that the unified platform has not been implemented or validated and that its benefits are prospective rather than demonstrated. They also sketch tiered deployment models and a phased validation agenda. The paper's contribution is a design vocabulary and research road map for [[medical-education|medical education]] and [[professional-training]] in reproductive medicine, not evidence that the approach improves learning or patient outcomes.

*This page summarizes a conceptual paper. It reports no new data: it proposes a six-module framework, three deployment tiers, and a five-phase validation plan, citing external studies only as pedagogical rationale.*

## Key Findings

1. The framework links six modules covering knowledge, decision-making, procedural skills, embryology laboratory practice, patient communication, and competency assessment.
2. Its design targets three constraints of ART training: procedures that are hard to access, hard to see, and impossible to reverse.
3. Every module is justified by outside studies, while the integrated platform itself has not been implemented or validated.
4. Deployment is tiered—full-scale, cloud subscription, and a minimum viable product—to fit different institutional resources.
5. Validation is mapped across five phases, from feasibility and usability to competency outcomes, transfer, and cost-effectiveness.
6. The authors caution that evidence from surgery and nursing may not transfer to ART's dyadic patient unit, scarce gametes, and ethical weight.
7. Human mentors retain summative judgment and complex reasoning while AI handles feedback, tracking, and cognitive offloading.

## A six-module training ecosystem

The framework targets inaccessibility, invisibility, and irreversibility: many ART procedures are hard to observe, hard to rehearse, and impossible to undo once applied to patient gametes or embryos. The first module is an adaptive learning repository for embryology, andrology, endocrinology, and genetics, with LLM-generated summaries, quizzes, and error review. The second generates virtual patients for history-taking, differential diagnosis, and protocol design. The third uses immersive VR and computer vision to coach oocyte retrieval and embryo transfer; the fourth addresses the embryology lab as a "black box" through morphology calibration, virtual micromanipulation, and equipment-fault simulation. The fifth uses [[ai-avatars-and-synthetic-instructors|AI avatars]] for communication practice, and the sixth tracks progress through booster packs and assessment.

## Evidence borrowed from adjacent fields

The authors separate external findings from their design. Simulation, VR, and AI tutoring studies from surgery, obstetrics, and nursing supply most of the empirical warrant, including [[simulation]] research reporting gains in dexterity, error reduction, and procedural confidence. But ART diverges: the patient is often a couple, procedures are distributed across clinicians, embryologists, and nurses, the margin for error is constrained by scarce gametes and embryos, and ethical questions are central. For [[professions-education|professions education]], [[transfer-of-learning|transfer of learning]] from surgical or nursing studies cannot be assumed; the authors say effectiveness in ART "remains to be empirically validated."

## Deployment tiers and a validation agenda

Three implementation tiers are proposed: full-scale on-premise deployment for academic medical centers, a cloud subscription for regional teaching hospitals, and a minimum viable product on a basic PC or tablet for resource-limited and low- and middle-income settings. The tiering aims to widen capacity across the [[digital-divide|digital divide]], though the authors concede that cost figures are order-of-magnitude estimates rather than formal analyses. Validation spans five phases: feasibility and usability, satisfaction and engagement, competency outcomes in a multi-center trial, transfer to practice, and cost-effectiveness. The authors estimate three to five years and multi-institutional collaboration, inviting programs to pilot a small version.

## Ethical and professional boundaries

The paper flags adoption risks. Training data include identifiable ultrasound images, surgical video, and clinical histories, so institutions need consent, anonymization, and secure storage, raising [[privacy]] and [[ethics]] questions treated as prerequisites rather than afterthoughts. Models trained largely in high-resource Western centers may underperform elsewhere, a [[bias-mitigation|bias]] and generalizability problem requiring diverse validation samples. The authors also cite evidence that AI-assisted learning can trade efficiency for ethical reasoning or clinical judgment when learners accept output without verification — a risk framed as [[automation-bias|automation bias]] — and answer it with a hybrid model: AI handles [[cognitive-offloading|cognitive offloading]] while human experts retain summative judgment and complex reasoning. Accreditation standards remain unsettled, leaving programs to navigate [[governance]] individually.

## What this means for practice

- **Instructors.** Use the module map as a checklist for local rotations; identify which ART competencies apprenticeship covers poorly, then pilot one module.
- **Curriculum designers.** Audit the six domains for gaps in communication, ethics, and assessment, and write competency criteria before selecting tools.
- **Faculty developers.** Prepare faculty for a shift from demonstration toward coaching and summative judgment, especially around verifying AI feedback and modeling critical appraisal.
- **Administrators.** Treat tiering as an infrastructure decision aid: build feasibility and data-governance capacity before committing to a full VR lab, while [[institutional-ai-infrastructure|institutional AI infrastructure]] matures.
- **Policymakers.** Commission multi-center validation and accreditation pathways for these tools, with explicit requirements for diverse patient data and human oversight.

## Limitations

- The framework is a Perspective proposal: no prototype, learner cohort, or outcome data are reported, and the authors describe benefits as prospective.
- Evidence comes largely from surgery, nursing, and general medical education, often single-center; the authors acknowledge it may not address ART's specific demands.
- Cost figures are order-of-magnitude estimates, not formal cost analyses.
- Several supporting sources are preprints, news items, or web pages rather than peer-reviewed studies.
- The validation agenda requires multi-institutional collaboration over several years and data standardization many centers lack.
- Guidance for simulations of preimplantation genetic testing and donor conception is sketched but delegated to ethicists and patient advocates.

## Citation

Zheng, Y., Wang, Q., Chen, X., Xu, L., & Xu, X. (2026). [On AI’s role in training professionals in assisted reproductive technology](https://doi.org/10.3389/frai.2026.1856714). Frontiers in Artificial Intelligence, 9, 1856714.
