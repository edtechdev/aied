---
title: "Iterative Design of an Intelligent Tutor for Science Reading Comprehension and Understanding of Visualizations"
authors: ["Andrea L. Beerwinkle", "Runzhi Chen", "Jennifer G. Cromley", "Kausalai (Kay) Wijekumar", "Ashley Devine"]
venue: "International Journal of Designs for Learning, 17(3)"
published: "2026"
doi: "10.14434/ijdl.v17i3.42093"
source_url: "https://doi.org/10.14434/ijdl.v17i3.42093"
created: "2026-12-18T06:05:00-05:00"
updated: "2026-12-20T12:25:00-05:00"
type: article
sources: ['raw/papers/beerwinkle-prism-tutor-science-reading-2026.md']
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [design case]
research_method: [system development]
level: [middle school]
audience: [curriculum designers, instructors, researchers, instructional designers]
discipline: [science education, reading education]
pedagogy: [scaffolding, cognitive-load-theory]
technology: [intelligent-tutoring, visualization, multimodal]
foundations: [learning-design]
methods: [usability-research, qualitative-research]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-18"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Beerwinkle et al. (2026) describe how a transdisciplinary team built the first lessons for PRISM, a web-based intelligent tutor that teaches [[secondary-education|middle school]] students to read science texts and interpret the diagrams, graphs, and tables that carry scientific content. The lessons combine the Knowledge Acquisition and Transformation (KAT) reading framework with the Integrated Model of Text and Picture Comprehension, and align each passage to a frequently tested Texas science standard and a single text structure. Development proceeded through standards analysis, passage and diagram drafting, internal team review, four cycles of practitioner [[feedback|feedback]] with middle school [[teacher-role|teachers]], and an expert physicist review. Teachers shaped the wording, visuals, and questions. The case documents design decisions and revisions only: no student outcome data were collected, and direct student feedback was outside the project's IRB approval. The team's central lessons are that heterogeneous expertise prevents wrong turns, that lessons aimed at a single idea resist pressure to cover a whole standard, and that adding depth trades against clarity and text-structure signaling. The case shows how the instruction was built, not whether it works.

## Key Findings

1. **Validated frameworks carried the design.** KAT supplied the comprehension tasks—signaling words, graphic organizers, main idea stems, summaries—while ITPC guided text–diagram integration, so the team could focus on science content.
2. **Standards were mapped to text structures first.** The team analyzed released grade 8 science exams and matched frequent standards to comparison, cause-and-effect, or problem-solution structures before drafting passages.
3. **Teachers changed wording, visuals, and questions.** Across four review cycles they replaced terms such as photoautotrophic, requested chemical symbols on element diagrams, and flagged figure-question mismatches.
4. **Single-idea lesson scope was protected.** When teachers asked for lessons covering whole multi-part standards, designers kept them focused because textbook-length treatment would overload working memory with too many diagram tips.
5. **Student misunderstanding surfaced only through teacher reports.** With direct student contact barred, one teacher reported that students read a raw tellurium zoom-out as part of a computer chip, revealing a need for decoding tips.
6. **Clarity, not completeness, ended revision.** Four drafting rounds usually sufficed; extra depth weakened the top-level structure and its signals, so the team stopped when the intended idea was clear.
7. **Expert review caught errors.** A physicist corrected the roller coaster's friction treatment, while internal review replaced a desktop with a laptop and fixed misleading bone and false colors.

## Building on tested frameworks and high-frequency standards

PRISM targets a gap in [[science-education]]: middle-grade students struggle to read science texts and decode their figures. The team reused the ITSS infrastructure for [[intelligent-tutoring]], the KAT framework for [[reading-education]], and the ITPC text–picture model. Topics came from teacher interviews and analysis of released grade 8 science STAAR forms from 2018 to 2022. Each standard was assigned one dominant text structure—comparison, cause and effect, problem and solution, or a combination—while description and sequence were avoided because they nest inside those structures. A standard on metals, nonmetals, and metalloids moved from description to comparison because identifying elements requires comparing properties. Lessons were standalone and single-concept, so districts with different sequences could fit them into their own [[curriculum-design]].

## Texts, diagrams, and tasks that teach one structure

Passages came from national middle-grade science curricula and articles after the district's materials proved too shallow. The team built each around one dominant structure, reordered content for symmetry, and added signals such as "in comparison." For the periodic table lesson, they assumed students knew atomic structure and valence electrons, then supplied brief definitions. Diagrams followed five principles: show main ideas, remove seductive details, fit grade 6–8 comprehension, align with the text structure, and carry conventions that support a decoding tip. The team gathered 7–12 candidate images per lesson and wrote 11 decoding tips covering features such as arrows, captions, color, labels, and zoom-outs. The [[multimodal]] pairing of text and diagram was the lesson's core, and the tips acted as [[scaffolding]] for decoding. KAT-shaped tasks included signaling-word identification, graphic organizers, main-idea stems, main-idea selection, and summary writing. Diagram questions applied ideas from the diagram alone or with the text.

## Four practitioner cycles and expert review

Internal review ran weekly with the full team. Texts were checked for standard alignment, structure, accuracy, and accessibility; diagrams for accuracy, clarity, similarity to state test diagrams, and fit with students' background knowledge. External review involved teachers from one Southeast Texas district in four cycles: September 2022 (n=6), December 2023 (n=14), January 2024, and May 2024 (n=10). Comments changed terms ("photoautotrophic" to "photosynthetic"), added chemical symbols, and flagged a figure-question mismatch. Teachers often asked for lessons covering an entire standard; the team kept single-idea scope. Because the IRB barred direct student contact, only one teacher described student responses—including students reading a tellurium zoom-out as part of a computer chip. A physicist with more than 35 years of teaching reviewed content and prompted a more accurate friction treatment in the roller-coaster lesson.

## What the team learned about scope and stopping

Most lessons went through four rounds: draft text and visual ideas, choose candidate images, review images beside the text and revise both, then review the result. Revision stopped when the text clearly signaled the selected standard idea and the visual clearly conveyed its information. Added depth reduced clarity and made a single top-level structure harder to sustain, risking [[cognitive-load-theory]] overload. The authors credit their mix of reading, [[visualization]], and graphic-design expertise with avoiding wrong turns, and note that framework knowledge alone was not enough. Beerwinkle reports that the work changed how she teaches visualization literacy to pre-service teachers.

## What this means for practice

- **Instructors.** Teach a diagram's conventions before asking students to interpret it, and pair each science passage with its visual.
- **Curriculum designers.** Map each standards-aligned lesson to one text structure and one central idea; resist covering a multi-part standard in one text.
- **Instructional designers.** Reuse validated frameworks and delivery infrastructure, and write decoding tips that anticipate literal misreadings.
- **Researchers.** Collect student think-aloud or usage data during design; teacher reports alone cannot show how learners read diagrams.

## Limitations

- No student outcome data: no pre/post measure, comparison group, or analysis of student work.
- Direct student feedback was outside IRB approval. Teacher reports substituted, and only one teacher described student responses.
- Practitioner review drew on teachers from a single Southeast Texas district.
- Content was aligned to Texas standards and the grade 8 science STAAR; adoption elsewhere would require re-mapping and likely new texts.
- The team combined three faculty, a doctoral student, and a long-time ITSS graphic designer; that expertise is not typical of smaller teams.

## Citation

Beerwinkle, A. L., Chen, R., Cromley, J. G., Wijekumar, K., & Devine, A. (2026). [Iterative design of an intelligent tutor for science reading comprehension and understanding of visualizations](https://doi.org/10.14434/ijdl.v17i3.42093). *International Journal of Designs for Learning, 17*(3), 1–17.
