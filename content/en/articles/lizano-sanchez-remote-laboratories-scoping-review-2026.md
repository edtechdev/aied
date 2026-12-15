---
title: "Development, Use, and Educational Impact of Remote Laboratories in Natural Sciences: A Scoping Review"
created: "2026-12-01T17:40:00-05:00"
updated: "2026-12-15T17:06:00-05:00"
type: article
pedagogy: [experiential-learning, situated-learning]
technology: [simulation, virtual-and-augmented-reality, llm]
methods: [meta-analysis-systematic-review]
sources: ['raw/papers/lizano-sanchez-remote-laboratories-scoping-review-2026.md']
source_url: "https://doi.org/10.3390/laboratories3030021"
doi: "10.3390/laboratories3030021"
source_depth: full text
confidence: medium
evidence_context: educational
research_method: [literature review]
discipline: [science education, engineering education]
level: [higher ed, k 12]
audience: [instructors, curriculum designers, administrators, researchers]
page_kind: [synthesis]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-12-01"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Lizano-Sánchez and colleagues (2026) screened Web of Science, Scopus, and Springer Nature and kept 470 articles published between 2021 and 2026 on laboratories mediated by technology in natural-science and engineering teaching, splitting them into Development (211 articles on building the infrastructure) and Educational Implementation (259 on using it in a classroom). Their central finding is an asymmetry rather than an effect: research concentrates on university engineering, [[physics-education|physics]] appears at intermediate volume, [[chemistry-education|chemistry]] in a sustained minority and [[biology-education|biology]] almost not at all, and the imbalance repeats in both halves of the corpus — engineering builds the technology and engineering studies it afterwards. A second finding is methodological. Much of the literature, especially in engineering, treats student learning as secondary [[assessment-validity|validation]] that a platform works rather than as the research question, and only a minority of studies measure scientific reasoning, experimental competence or [[critical-thinking|critical thinking]] at all. Fewer still propose an explicit didactic model for placing the [[virtual-labs|remote laboratory]] inside a science teaching sequence, which the authors name as the field's clearest research gap, most acute before university. One recent sub-category inverts the pattern: of the nine articles that put AI inside a remote laboratory for teaching, three are chemistry.

## Key Findings

1. **Engineering dominates both halves of the corpus.** Development holds 211 articles and Educational Implementation 259, and in nearly every sub-category the studies come from electronics, robotics, automatic control and manufacturing, with the imbalance larger at pre-university level than in [[higher-ed|higher education]].
2. **The natural sciences are unevenly served.** Physics has an intermediate presence, chemistry a sustained minority one, and biology almost none; of the fifteen articles on developing specific competencies, only two concern chemistry or biology.
3. **Learning is often the validation, not the question.** Many engineering studies report student perception or post-test performance only to demonstrate that a new platform functions, whereas the natural-science studies more often design specifically to measure what students learn — though these remain a minority of the total.
4. **Explicit pedagogy is rare.** The review found well-built infrastructure — digital twins, [[virtual-and-augmented-reality|extended reality]], AI — with comparatively few didactic frameworks conceived to carry that resource through a science teaching sequence.
5. **AI inside the lab is a 2025–2026 line with two shapes.** Four development articles add AI to an operating laboratory (a synthesized-voice tutor, face recognition to confirm who ran an experiment, embedded vision); nine implementation articles add conversational assistants, automatic correction and guidance, and this is the one sub-category where chemistry carries proportional weight.
6. **Production peaked during the pandemic and has flattened or declined since.** The corpus concentrates in Europe, North America and Asia, led by Spain, Germany and the United States, with Costa Rica and Brazil the strongest Latin American producers.
7. **Access is studied as its own problem.** Thirteen articles treat the remote laboratory as a tool for closing geographic, economic, gender or disability gaps, including the R3 project in rural Spain and pan-African infrastructure-sharing work.

## What the 470 articles are and how they were sorted

The search strings were built around technical terms — "remote laboratory", "digital laboratory" — and broad disciplinary descriptors such as "[[science-education|science education]]" and "STEM", deliberately without [[pedagogy|pedagogical]]-design vocabulary. Two AI models ([[generative-ai|ChatGPT]] and Claude) independently classified titles and abstracts into Development or Educational Implementation, agreeing on 350 of 470 (74.5%); the research team resolved the remaining 120 and validated every one of the 12 development and 11 implementation sub-categories by hand. The authors are explicit that no category was accepted on the strength of a model's output alone.

Development splits into architectures and platforms, standards and interoperability, management and access, immersive technologies and digital twins, IoT and low-cost embedded systems, AI applied to development, virtualisation and cloud computing, digital electronics and FPGAs, robotics and automation, energy systems, physics instrumentation, and telecommunications. Implementation splits into pedagogical models, comparative studies across modalities, student perceptions, [[teacher-education|teacher training]], learning outcomes, specific competencies, [[equity-in-ai-education|equity]] and access, AI applied to teaching, assessment instruments, emergency remote teaching, and curricular and institutional matters.

## Where the learning claims are thin

The comparative-studies sub-category is where a reader expects the modality question to be settled — physical versus remote versus virtual — and it is not. Brinson's 2015 [[meta-analysis-systematic-review|meta-analysis]], cited in the corpus, is the standard reference for "no significant difference" between non-traditional and hands-on laboratories, but the studies reviewed here mostly compare a new platform against a lecture or against nothing, with small samples and short interventions. The fifteen competency studies are the exception in intent: they target critical thinking, scientific reasoning, multiple representation, micropipetting, material identification and modeling, and several report measurable gains, including a design-based study of remote electrical-circuit laboratories in Ecuador improving critical thinking from 61% to 81% across interventions.

The nine implementation articles on AI are newer and thinner still. Most come from 2025 or 2026, several are single-course experiences, and the most methodologically complete cluster documents both student and instructor perspectives on an AI assistant in a remote acid–base titration laboratory rather than measuring learning against a comparison condition.

## What the authors say the field needs

Their conclusion is a priority rather than a verdict: concrete didactic and pedagogical models for integrating remote laboratories into science teaching, judged by whether students develop authentic scientific reasoning and experimental competence, not by whether the equipment is reachable. They are careful about the evidential weight of their own gap claim — the search strings omitted pedagogical vocabulary, so the absence of frameworks is established within this search strategy rather than absolutely — and they name the AI line as the growth area a future review should follow.

## What this means for practice

- **Instructors.** Treat a remote or virtual laboratory as a lesson to be designed, not equipment to be booked. The review's repeated observation is that the platform arrives without a sequence, and the sequence is where the learning is.
- **Curriculum designers.** Check which science disciplines have infrastructure at all. Chemistry, biology and pre-university teaching are the thin spots, so a program that assumes a remote laboratory exists for them is assuming something the literature does not support.
- **Administrators.** The access argument is the strongest one in the corpus. Shared and remote laboratories are most defensible where apparatus is unaffordable, geographically out of reach or unsafe, and the equity studies document that case more convincingly than the achievement studies document [[learning-gains|learning gains]].
- **Researchers.** The gap the authors name is an opening. A study that places a remote laboratory inside a designed science sequence and measures reasoning, rather than a study that reports satisfaction with a new rig, is what the field is missing.

## Limitations

The corpus is limited to three indexed databases, so regional and non-indexed work — particularly pre-university and Latin American — is likely underrepresented. Categories came partly from model classification, with human adjudication. Most included studies are small, single-site and short, several report perception rather than learning, and the AI sub-category is too recent to have accumulated comparison studies. The review measures the shape of a literature, not the effect of remote laboratories on learning.

## Citation

Lizano-Sánchez, F., Paniagua-Orozco, L. F., Ureña-Corella, D., Jiménez-Romero, M., & Arguedas-Matarrita, C. (2026). [*Development, Use, and Educational Impact of Remote Laboratories in Natural Sciences: A Scoping Review*](https://doi.org/10.3390/laboratories3030021). Laboratories, 3, 21.
