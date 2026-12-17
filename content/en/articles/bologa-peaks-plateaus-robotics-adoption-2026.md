---
title: "Peaks and Plateaus: A Conceptual System Dynamics Framework for AI-Enabled Educational Robotics Adoption, with Evidence from Romania"
created: "2026-12-17T05:53:13-05:00"
updated: "2026-12-17T05:53:13-05:00"
type: article
authors: ["Răzvan Bologa", "Andrei Toma", "Corina-Marina Mirea", "Dimitrie-Daniel Plăcintă", "Aura Elena Grigorescu", "Iulian Întorsureanu", "Dragoș-Marcel Vespan", "Alina-Mihaela Ion", "Lorena Bătăgan", "Sergiu Costan"]
venue: "Computers"
published: "2026"
doi: "10.3390/computers15060385"
evidence_context: educational
technology: [educational-robotics, ai-technologies]
methods: [longitudinal-research, quantitative-research]
institutions: [educational-policy-ai, governance]
ethics: [equity-in-ai-education, digital-divide, accessibility]
discipline: [stem education, cs education]
level: [primary education, secondary]
audience: [policymakers, administrators, instructors, researchers]
page_kind: [framework]
research_method: [longitudinal study]
sources: ["raw/papers/bologa-peaks-plateaus-robotics-adoption-2026.md"]
confidence: medium
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
source_depth: full text
verified: [citation, numbers]
---

> **Synthesis:** Bologa et al. (2026) examine how adoption of a free, AI-enabled [[educational-robotics|educational robotics]] platform in Romania evolved between 2020 and 2025 using aggregated registration records for urban and rural students and teachers. Enrollments peaked early and declined steadily despite free kits, platform access, and resources, which sets cost explanations aside. To interpret that trajectory, the authors combine innovation diffusion theory with a System Dynamics model of schools, trained teachers, early and late starters, and skilled students, presenting outputs as structural hypotheses rather than validated forecasts. The framework points to teacher capacity and direct human support as the binding constraint on sustained participation, reports pronounced urban–rural disparities, and gives higher simulated learning efficiency to students entering at ages eight to ten. The authors conclude that AI may extend [[adaptive-learning|adaptive learning]] in robotics education but cannot substitute for dedicated teachers; without sustained investment in human capacity, even a free platform loses enrollments.

## Key Findings

1. **Free access did not prevent a plateau.** Registrations fell steadily after an early peak even though hardware, platform access, and learning resources were free.
2. **The framework is a feedback model.** Grounded in innovation diffusion theory, it links schools, teachers, early and late starters, skilled students, visibility, capacity, and attrition.
3. **Teacher capacity is the binding constraint.** Sensitivity analysis and the contrast between supported and unsupported years implicate teacher availability and training.
4. **Urban and rural trajectories diverge.** Simulated adoption is stronger in large cities, and non-city schools lag even with free participation.
5. **Early entry yields a larger simulated skill stock.** Children starting at ages eight to ten get higher learning efficiency and lower attrition.
6. **Platform features were used unevenly.** Teachers used progress reports often; students favored video tutorials and external tools such as ChatGPT over the embedded assistant.

## The peak and plateau in the registration data

The empirical record is six years of registrations on robo.nextlab.tech, a national robotics competition and adaptive learning platform launched in 2018 with Ministry of Education and sponsor support. Student registrations numbered 31,184 in 2020, fell to 10,669 in 2021, rose to 15,799 in 2022, and then declined each year to 6,516 in 2025; teacher registrations fell from 2,526 to 405. The 2020 counts include 2018 registrations. Urban users outnumbered rural ones: 31,196 students and 1,789 teachers versus 11,973 students and 837 teachers.

Because kits, platform access, and resources were free, cost cannot explain the decline. The first and third years included structured teacher training, live support, and guided onboarding; later years relied mainly on social media and the platform, and enrollment was higher with direct engagement. The authors call this a signal rather than a cause.

## Modeling adoption as stocks and feedback

The model represents the school system as city and non-city stocks and flows. Schools, trained teachers, early and late starters (ages 8–10 and 11–14), and skilled students change through adoption, training, enrollment, skill acquisition, decay, and attrition. Adoption extends a Bass diffusion model with visibility, funding, and teacher-readiness multipliers; teacher capacity grows through training and shrinks through attrition; enrollment is capped by capacity; reinforcing loops (visibility, teacher pipeline, urban advantage) meet balancing loops from limits, saturation, and attrition. Relative advantage, trialability, compatibility, and complexity map onto model variables.

The authors call it a first-generation calibration model to test as data accumulate, not a predictive engine. They embed [[learning-analytics|learning analytics]] and AI-robotics components and stress that simulated curves reflect assumptions: contact rates, attrition coefficients, visibility weights, and funding indices lack empirical grounding.

## Why teacher capacity is the binding constraint

The empirical and modeled strands converge on [[teacher-role|teacher capacity]]. Sensitivity analysis makes teacher capacity the binding constraint on sustained adoption, especially in non-urban contexts, with attrition among the non-city trajectory's most sensitive parameters. The platform's use pattern fits: its virtual assistant guided students through tutorials and generated progress reports for teachers. Video tutorials drew consistent use and teachers used reports often, but the student-facing question-answering feature saw limited uptake because students preferred external tools such as ChatGPT. The authors infer that AI's value to students lies more in external tools and video than in embedded assistants.

Geography is structural: large cities receive higher contact rates, more funding, stronger teacher training capacity, and readier infrastructure, and successful city schools raise visibility and legitimacy for non-city schools. The resulting [[digital-divide|digital divide]] in adoption capacity persists even when participation is free.

## What this means for practice

- **Policymakers.** Fund teacher training and rural infrastructure together, not hardware alone; teacher capacity is the model's constraint on whether free robotics programs last.
- **Administrators.** Budget for sustained teacher support and protected time for training and reporting; treat an initial enrollment surge as a plateau risk.
- **Instructors.** Use video tutorials and progress reports, but plan teacher-led onboarding, peer contact, and follow-up rather than assuming the assistant replaces support.
- **Researchers.** Treat the modeled trajectories as testable hypotheses and seek comparable, anonymized longitudinal data from other national initiatives.

## Limitations

- The model's outputs depend entirely on structural assumptions and initial parameters; the authors claim only structural validity, report no out-of-sample validation, and call the trajectories hypotheses, not forecasts.
- The empirical input is aggregated registration and participation counts, imperfect proxies for engagement; GDPR constraints exclude individual-level behavioral and learning data, so it cannot show whether registrants used it or learned.
- Location data are self-reported and incomplete, so some users appear in totals but not the urban-rural split; the binary also masks differences among metropolitan centers, county towns, and rural areas.
- The direct-engagement comparison is confounded; several parameters are author assumptions; several authors are affiliated with Nextlab.Tech; and the methodology and implementation report different integration steps, 0.25 and 0.1 years.

## Scope and open questions

- The paper does not establish that teacher involvement causes sustained enrollment; the authors call for pilot studies and longitudinal validation.
- It cannot say whether the mechanisms generalize beyond Romania; comparable data from other countries and richer anonymized behavioral indicators (session frequency, tutorial completion) are needed.

## Citation

Bologa, R., Toma, A., Mirea, C.-M., Plăcintă, D.-D., Grigorescu, A. E., Întorsureanu, I., Vespan, D.-M., Ion, A.-M., Bătăgan, L., & Costan, S. (2026). [*Peaks and Plateaus: A Conceptual System Dynamics Framework for AI-Enabled Educational Robotics Adoption, with Evidence from Romania*](https://doi.org/10.3390/computers15060385). *Computers, 15*(6), 385.
