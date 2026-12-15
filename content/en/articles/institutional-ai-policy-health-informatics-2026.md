---
title: "Institutional approaches to artificial intelligence policy and guidance in health informatics and information management education: emerging trends and inconsistencies"
doi: "10.1093/jamia/ocag150"
created: "2026-09-15T17:05:00-04:00"
updated: "2026-12-15T17:42:00-05:00"
type: article
foundations: [curriculum-design]
technology: [generative-ai]
ethics: [ethics, privacy]
pedagogy: [professional-training]
sources: ['raw/papers/institutional-ai-policy-health-informatics-2026.md']
audience: [administrators, curriculum designers, faculty developers, institutions, medical educators, policymakers, researchers]
level: [higher ed]
research_method: [policy analysis]
discipline: [medical education, information technology]
confidence: high
institutions: [educational-policy-ai, governance]
methods: [mixed-methods-research, qualitative-research, quantitative-research]
assessment: [academic-integrity]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
---

> **Synthesis:** Eldredge et al. (2026) report that **Institutional approaches to AI policy and guidance in health informatics and information [[business-education|management education]]** — A convergent [[mixed-methods-research|mixed-methods]] environmental scan of all 48 CAHIIM-accredited health informatics (HI) and health information management (HIM) master's programs in the United States found that 40 programs (83%) published at least one AI-related document, but most of those documents function as advisory guidance rather than formal policy. Content clusters tightly around [[academic-integrity|academic integrity]] and responsible student conduct, while [[privacy|privacy]], intellectual property, health-data [[regulation|regulation]], and equitable access appear far less often, and health-data terms such as electronic health records are absent entirely. Latent Dirichlet Allocation topic modeling identified four themes: academic integrity and [[student-ai-interaction|student AI use]], student use of [[generative-ai|generative AI]] tools, AI and data tools in university research, and [[student-engagement|student engagement]] with ChatGPT. The authors argue that [[educational-policy-ai|academic AI policy]] in HI and HIM education has been separated from [[curriculum-design|curriculum design]] and from healthcare [[governance|governance]] competencies, leaving [[professional-training|professional preparation]] for AI governance outside the reach of the documents that students actually receive.

## Key Findings

1. **Coverage is broad but not universal.** Of 48 CAHIIM-accredited HI and HIM master's programs listed in November 2025, the great majority had at least one qualifying publicly available AI-related document while a handful had none, yielding a final analytic sample of 40 distinct documents.
2. **Guidance, not policy, is the dominant form.** Documents were primarily guidelines, followed by informational documents, formal [[educational-policy-ai|policies]], and other types such as mixtures, statements, or task force outputs, which the authors read as institutional attention to AI without commensurate binding commitment.
3. **Delivery mode does not predict policy design.** Most programs used online delivery, and Fisher's exact tests found no significant association between delivery mode and policy type or audience; the authors caution that cell counts were too low to detect meaningful differences.
4. **Audiences skew toward faculty in much of the corpus.** Intended audiences were predominantly faculty and students together, followed by faculty-only and student-only documents, while a small share did not specify an intended audience.
5. **Policy availability tracks regional accreditors unevenly.** The Higher Learning Commission and the Southern Association of Colleges and Schools Commission on Colleges accounted for a majority of the dataset, followed by the Middle States Commission on Higher Education, the Northwest Commission on Colleges and Universities, and the New England Commission of Higher Education, with no policies identified for WSCUC-accredited institutions.
6. **Academic integrity dominates the vocabulary of [[higher-ed|higher education]] AI documents.** Academic integrity was the most frequent keyword across all categories, ahead of citation, [[assessment|assessment]], and plagiarism; less frequent were authorship, [[ai-detection|detectors]], and misuse, while proctoring, [[ai-use-disclosure|disclosure of AI]], and contract cheating were nearly absent, and [[remote-proctoring|remote proctoring]] language did not feature as a policy instrument.
7. **Health-data regulation is mentioned rarely in AI-specific academic documents.** Integrity language dwarfed HIPAA, FERPA, and IRB guidance; ethics and legal terms were similarly infrequent, and the authors suggest these matters are handled through broader institutional compliance policies rather than academic AI policies.
8. **Intellectual property references are broad rather than operational.** Policies referenced intellectual property and property, but rarely addressed licensing or patents, and copyright appeared only rarely, indicating abstract rather than actionable [[ethics|ethical]] and ownership guidance.
9. **Data ethics terms appear unevenly, and the strongest ones are technical.** Within the data ethics category the most frequent terms were bias, security, and privacy, while transparency, fairness, accountability, and risk assessment were scarce; the coded terms civil rights, [[explainable-ai|explainability]], and robustness were not present in any policy.
10. **Equity and digital inclusion are a clear gap.** Mentions of inclusion, accessibility, devices, accommodations, and equitable access were limited, with broadband and an apparent typo variant of underserved also minimal, indicating little engagement with [[equity-in-ai-education|equity]].
11. **Health-specific and training terminology is thin.** Personal health records and confidentiality appeared infrequently and electronic health records were not mentioned at all, which is consistent with the academic scope of the documents; general instructional training terms were common whereas references to workshops were limited, suggesting little [[educational-development|faculty development]] [[scaffolding|scaffolding]] inside the policies themselves.
12. **Topic modeling yields four stable themes with limited vocabulary overlap, consistent with wider higher-education trends.** Using Latent Dirichlet Allocation with the topicmodels package in R, the model produced four clusters: academic integrity and policy on student use of AI and tools; student use of generative AI tools; AI and data tool use in university research; and student engagement with ChatGPT in academic tasks. The authors situate these themes against a cross-national review of universities that found approaches ranging from bans to instructor-driven discretion with nearly half adopting flexible policies, research on U.S. Research Level 1 institutions showing support for generative AI alongside a need for significant [[pedagogy|pedagogical]] revision, and case studies of governance models that distribute AI responsibility across institutional roles.

## Research agenda

The separation of academic policy from curriculum and governance is the paper's structural argument, and it is also its practical recommendation. The authors call on accrediting bodies and professional organizations such as CAHIIM, AMIA, and the U.S. Department of Labor's 2026 [[ai-literacy|AI Literacy]] Framework, released February 13, 2026 with foundational content areas covering understanding AI principles, exploring AI use, directing AI effectively, evaluating AI outputs, and using AI responsibly, to reduce variability through shared frameworks, while warning that standardizing language is not the same as operationalizing it. Programs should expect their AI policies to be revised repeatedly as technology and institutional priorities shift, and should treat [[professional-training|workforce preparation]] in AI governance as a distinct line of work rather than a byproduct of the integrity handbook.

## What this means for practice

- **Administrators.** Audit what your AI document actually governs instead of counting its existence as evidence of readiness: of all 48 CAHIIM-accredited HI and HIM master's programs, 40 (83%) published at least one AI-related document, but 53% of those documents were guidelines and only 18% were formal [[educational-policy-ai|policies]].
- **Administrators.** Name where health-data obligations live and require students to meet them in coursework — the corpus mentions HIPAA 5 times, FERPA 11 times and IRB guidance 8 times, and electronic health records not at all, in a field whose graduates handle protected health information.
- **Faculty developers.** Replace statements of value with working mechanics: academic integrity was the corpus's most frequent term (n = 139) while AI-use disclosure (n = 1) and contract cheating (n = 1) were nearly absent, so specify disclosure requirements, detection limits and procedures for handling suspected misuse.
- **Designers.** Put access and accommodation provisions in the same document that requires AI use — inclusion (n = 9), accessibility (n = 9), accommodations (n = 4) and equitable access (n = 2) appear too rarely to support any claim that [[equity-in-ai-education|equity]] has been addressed.
- **Researchers.** Read the thin privacy and equity language as a finding about published guidance rather than about institutional practice, and pair document analysis with interviews or compliance review before reporting what programs actually do.

## Limitations

- **Public documents only.** Eight of the 48 programs had no qualifying publicly available AI document — the methods narrative reports 5 with none at all, leaving 43 with at least one — so programs with strong but private compliance structures may be underrepresented and the observed absences are absences in published guidance.
- **One field, 40 documents, one moment.** The analytic sample is 40 documents from CAHIIM-accredited health informatics and health information management master's programs collected in November 2025, a cross-sectional snapshot that cannot show whether policies are converging or diverging.
- **Keyword counts are not enforcement.** Frequencies such as academic integrity (n = 139) or privacy (n = 55) describe vocabulary use, not compliance, and one coded equity term survives only as a typo variant of "underserved" (n = 1).
- **Unsupervised topic modeling and thin cells.** The 4-topic LDA solution cannot capture institutional intent, and the delivery-mode comparisons rested on cell counts too low to detect meaningful differences (policy type P = .85, audience P = .71).

## Citation

Eldredge, C., Dolezel, D., Jones, J., Vooppala, N., & Bronsburg, S. E. (2026). [Institutional approaches to artificial intelligence policy and guidance in health informatics and information management education: emerging trends and inconsistencies](https://doi.org/10.1093/jamia/ocag150). *Journal of the American Medical Informatics Association*.
