---
title: "How Large Language Models Affect Higher Education Classroom Interaction Quality: Driving Factors and Underlying Mechanisms"
created: "2027-01-01T07:00:00-05:00"
updated: "2027-01-01T07:00:00-05:00"
published: "2026-12-23"
type: article
authors: ["Hou, J.", "Lu, H."]
venue: "Frontiers in Education"
doi: "10.3389/feduc.2026.2011045"
source_url: "https://www.frontiersin.org/journals/education/articles/10.3389/feduc.2026.2011045/pdf"
evidence_context: educational
page_kind: [evaluation]
research_method: [survey]
methods: [quantitative-research]
discipline: [learning sciences]
level: [higher ed]
audience: [instructors, instructional designers, administrators, researchers]
foundations: []
pedagogy: []
technology: [generative-ai, llm]
assessment: []
ethics: []
sources: ["raw/papers/hou-llm-classroom-interaction-quality-higher-ed-2026.md"]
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

> **Synthesis:** Hou and Lu (2026) surveyed faculty and students at 30 universities in Guangdong Province and asked which conditions shape the quality of classroom interaction when LLMs are in use. From 809 valid questionnaires the authors screened eight candidate factors with a random forest, tested paths with PLS-SEM, and searched for configurations with fuzzy-set qualitative comparative analysis. Five factors survived, and hardware facilities carried the largest direct path by a wide margin; teachers' instructional design capability was the strongest predictor of students' technological acceptance. Students' acceptance had no direct effect on interaction quality, acting only through their initiative in inquiry. The strongest configuration combined hardware, teacher design capability, and student inquiry. All measures are self-reported perceptions from one provincial sample, so the causal language in the paper outruns a cross-sectional design.

## Key Findings

1. **Hardware dominated.** Facilities carried the largest standardized path to interaction quality by a wide margin, well above the next factor.
2. **Five conditions survived screening.** Hardware, suitability of LLM functions, students' technological acceptance, teachers' instructional design capability, and students' initiative in inquiry formed the core set from eight candidates.
3. **Acceptance did not buy quality by itself.** Students' technological acceptance had no significant direct path to interaction quality; its influence ran through their initiative in inquiry.
4. **Teachers shaped acceptance most.** Instructional design capability predicted students' technological acceptance more strongly than hardware or the suitability of the tools did.
5. **The mechanism was a chain.** Tool suitability and teacher design reached interaction quality by raising students' acceptance, which raised inquiry, which raised quality; hardware also had a direct path.
6. **Three configurations, always with hardware.** No condition was necessary on its own, and every sufficient path included facilities; once tools met basic usability needs, function suitability added little.
7. **Inquiry, not enthusiasm, was the working variable.** The paper's reading is that acceptance converts to quality only when students actually question, verify, and explore.

## The survey and its three methods

Participants were faculty and students at 30 universities in Guangdong Province, covering public and private undergraduate colleges and junior colleges. Questionnaires ran online and offline from 15 December 2025 to 15 March 2026 and produced 815 responses, of which 809 were valid: 405 from faculty and 404 from students. Eight candidate factors were drawn from the unified theory of technology acceptance and use plus educational ecology theory: teachers' digital literacy, teachers' instructional design capability, students' technological acceptance, students' initiative in inquiry, suitability of LLM functions, accuracy of LLM responses, institutional policy support, and hardware facilities. All items used a five-point scale.

The analysis ran in three stages. A random forest with 100 trees ranked the eight factors, and the top five became the model. PLS-SEM then estimated paths, with reliability checks showing a Cronbach's alpha of 0.901, a KMO of 0.936, and all composite reliabilities above 0.7. Finally fsQCA, with consistency set at 0.8, case frequency at 2, and PRI at 0.75, searched for combinations. The authors state that this is a quantitative mixed-methods design and that the study is exploratory in orientation.

One procedural point is recorded plainly: ethical approval was not formally obtained because the authors' institution lacks a dedicated social science ethics committee, though participants gave written informed consent and procedures followed the Declaration of Helsinki. Generative AI was declared as used to inspire research ideas.

## What predicts quality, and through what path

The random forest ranked hardware facilities first at 0.498, then suitability of functions at 0.158, students' technological acceptance at 0.062540, teachers' instructional design at 0.062093, and students' initiative at 0.059996. The remaining three factors were dropped from the model.

In the structural model, hardware had the strongest path to interaction quality, at 0.650, against 0.081 for students' initiative and a non-significant 0.047 for acceptance. Teachers' instructional design had the largest effect on acceptance, at 0.631, followed by suitability of functions at 0.132 and hardware at 0.129. Suitability of functions also predicted initiative at 0.578, and acceptance predicted initiative at 0.280. The model explained 48.6% of the variance in interaction quality, with predictive Q² values for acceptance, initiative, and quality all above zero. Mediation analysis found two supported simple paths and three chained paths, the largest being teacher design through acceptance and initiative.

The configurational results agreed. Three paths reached a solution consistency of 0.8669 and a coverage of 0.6744. All three included hardware and combined three core conditions each, and suitability of functions appeared in none of them. The most distinctive path, labeled technology–instruction dual drive, combined hardware, acceptance, and teacher design and had 0.0958 unique coverage; the most logically rigorous combined hardware, teacher design, and student inquiry. No single condition reached the 0.9 consistency needed to count as necessary.

## Why hardware dominated

The authors read the hardware result as a stage effect rather than a claim about wires. Most universities rely on publicly hosted models, which carry data leakage risk, while locally deployed models are functionally limited; standardized third-party tools also constrain teachers and students. On that reading, facilities are the binding precondition of an emerging practice, and the finding is as much a statement about the current phase of [[generative-ai|generative AI]] adoption in [[higher-ed|Chinese universities]] as about what would matter at maturity.

There is a measurement issue worth flagging. Every factor, including interaction quality, came from the same questionnaire and the same respondents' judgments, so shared method and perception can inflate some paths and hide others, and the paths the paper calls causes are associations measured once. The authors are careful that acceptance, not [[teacher-role|teacher design]] alone, is the proximal student condition.

The claim most likely to travel is the chain: [[llm|large language models]] change interaction quality only when students' acceptance converts into inquiry behavior, and [[student-engagement|student inquiry]] is shaped by what teachers design and what the tool can do. That fits the configurational result, where hardware appears in every sufficient path but where the highest-consistency route adds teacher design and student inquiry.

## What this means for practice

- **Instructors.** Plan the questions students will ask of the model, since acceptance alone did not track interaction quality and inquiry did.
- **Instructional designers.** Design tasks that cannot be finished by pasting a prompt, and treat tool suitability as a floor rather than an advantage once basic usability is met.
- **Administrators.** Separate investment questions: facilities remain the constraint at the current stage, while teacher development in instructional design is what moves students toward using the tools.
- **Researchers.** Test the chain with observed interaction data or a longitudinal design, since all variables here are perceptions collected once from the same respondents.

## Limitations

- Data come from one province with advanced economic and educational development, and the authors note the findings may not generalize to regions with different conditions.
- The design is cross-sectional and every construct is self-reported on one questionnaire, so common-method effects are possible and temporal order is not established.
- Interaction quality was measured by perception, not by coding of classroom talk, and no learning outcome was assessed.
- Screening used random forest feature importance, which can favor correlated or coarse measures such as facilities, and the later SEM used only the five retained factors.
- Ethical approval was not obtained because the institution lacked a suitable committee, which is disclosed rather than resolved.

## Citation

Hou, J., & Lu, H. (2026). [*How Large Language Models Affect Higher Education Classroom Interaction Quality: Driving Factors and Underlying Mechanisms*](https://doi.org/10.3389/feduc.2026.2011045). *Frontiers in Education*, 11, 2011045.
