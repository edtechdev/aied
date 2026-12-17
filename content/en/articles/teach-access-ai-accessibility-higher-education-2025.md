---
title: "Where AI Meets Accessibility: Considerations for Higher Education"
created: "2026-12-17T09:00:00-05:00"
updated: "2026-12-17T09:00:00-05:00"
type: article
authors: ["Teach Access"]
venue: "Every Learner Everywhere"
published: "2025"
source_url: "https://www.everylearnereverywhere.org/resources/where-ai-meets-accessibility-considerations-for-higher-education/"
sources: ["raw/papers/teach-access-ai-accessibility-higher-education-2025.md"]
source_depth: full text
confidence: medium
evidence_context: educational
page_kind: [commentary]
research_method: [position paper]
level: [higher ed]
audience: [instructors, administrators, curriculum designers, faculty developers, software developers]
technology: [generative-ai, adaptive-learning, learning-analytics]
foundations: [ai-literacy]
ethics: [accessibility, inclusive-learning, neurodiversity, universal-design-for-learning, bias-mitigation, equity-in-ai-education, privacy]
institutions: [governance, educational-policy-ai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: drafting
    date: "2026-12-17"
    agent: hermes-agent
verified: [citation, numbers]
---

> **Synthesis:** Teach Access, in partnership with Every Learner Everywhere (2025), produced a practitioner toolkit on the intersection of artificial intelligence and disability [[accessibility|accessibility]] in higher education. The toolkit treats accessibility as a core part of inclusion and quality, not a compliance add-on, and it argues that AI can either remove barriers or create new ones depending on how it is designed, purchased, and taught. It summarizes the WCAG principles and [[universal-design-for-learning|Universal Design for Learning]], explains how classifier, predictive, and [[generative-ai|generative AI]] can misread disabled users or encode ableist assumptions, and catalogs ways AI can support assistive technology and accessible content, including captions, transcription, alt text, text-to-speech, and plain-language summaries. Its recommendations cover policy, procurement, teaching, [[ai-literacy|AI literacy]], and continuous review. The report is a guidance document drawing on expert contributors and illustrated examples, not a new empirical study of learning outcomes.

## Key Findings

1. **Accessibility belongs in the AI conversation.** The report grounds accessibility in law, social justice, educational quality, and institutional sustainability. It notes that approximately 1.3 billion people worldwide experience some form of disability and that an estimated 3.5 million students with disabilities are enrolled in U.S. higher education.
2. **AI can reproduce ableist assumptions.** Classifier and predictive systems trained on non-disabled populations can misread speech, bodies, and communication. The report points to automated grading that penalizes nonstandard responses and AI video-interview tools that treat normative behavior as a measure of competence.
3. **Generative AI creates both access and risk.** It can produce captions, image descriptions, simplified text, and accessible documents, but its output must be checked. The report cites an evaluation of 9 widely used AI tools that found hundreds of accessibility problems, including issues that made some platforms unusable with assistive technology.
4. **AI is already part of assistive technology.** Screen readers, speech-to-text, captioning, text-to-speech, and planning tools increasingly rely on AI. The report describes AI-supported tools for disabled students and educators, while warning that accessibility features are uneven across products.
5. **Policy should expand access, not narrow it.** Blanket bans on technology can force disabled students to disclose a disability to use note-taking, transcription, or other AI-enabled supports. AI policies should explicitly allow assistive tools and should not treat accessibility as cheating.
6. **Procurement is a leverage point.** Institutions should require accessibility conformance, ask for accessibility compliance reports, test tools with assistive technology, involve disabled users, and be prepared to provide alternative ways to participate when a tool is inaccessible.

## Why accessibility belongs in the AI conversation

The toolkit begins with the legal and moral case, and it treats accessibility as part of [[inclusive-learning|inclusive learning]] rather than a separate compliance track. In the United States, the Americans with Disabilities Act and Section 504 of the Rehabilitation Act require educational institutions to provide accessible environments, resources, and services, and Department of Justice guidance clarifies that Title II of the ADA applies to web accessibility. Other countries have their own digital accessibility laws, including Canada's AODA, the European Union's Web Accessibility Directive, and Kenya's Persons with Disabilities Act. The report also frames accessibility as a matter of social justice, educational quality, and institutional sustainability: accessible design improves the experience for all learners and reduces legal and reputational risk.

Its design vocabulary comes from WCAG and [[universal-design-for-learning|Universal Design for Learning]]. WCAG's POUR principles ask whether content is perceivable, operable, understandable, and robust; UDL asks institutions to provide multiple means of engagement, representation, and action and expression. The toolkit presents these frameworks as practical lenses for evaluating AI rather than as compliance checklists to hand to a vendor. It also emphasizes that disability is diverse: people with the same diagnosis can have different needs, preferences, and ways of working.

## Where AI creates barriers for disabled learners

The report separates AI into classifier, predictive, and generative types to show how each can create different problems. Classifiers can fail on outliers, such as a wheelchair user not recognized as a pedestrian or a speech-recognition tool that cannot parse nonstandard speech. Predictive systems can amplify the underrepresentation of disabled people in training data, and generative systems can spread misinformation or reproduce stereotypes about disability. The authors argue that bias is sometimes built into the design itself, not only the dataset: systems designed around cost savings or a narrow definition of “normal” behavior will disadvantage disabled users even if the data are more representative.

For higher education, the most immediate risks appear in assessment, communication, and admissions. Automated grading may penalize alternative forms of expression or responses that do not follow an expected pattern. AI-powered video interviews may score eye contact, facial expression, or speech patterns as indicators of engagement, even though those features can be inaccessible or misleading for disabled candidates. The report also warns that tools marketed as accessible can still fail users, leaving disabled students to explain and prove the failure. This is why it treats accessibility as a property of the whole system, including procurement, policies, and support, not just a feature of the interface.

## Where AI can support access

The toolkit also documents the positive side, starting with assistive technology. Screen readers and text-to-speech tools use AI to produce more natural reading, captioning tools can generate real-time transcripts, and speech-recognition systems can support people with motor or speech disabilities. AI can generate initial alt text and image descriptions, summarize dense texts into plain language, simplify complex documents, create accessible templates, and help educators identify missing headings or other structural problems. For disabled educators and students, these tools can reduce the time and effort required to access the same material as their peers.

Those benefits are conditional. The report repeatedly says generated captions, alt text, and plain-language summaries should be reviewed by a person, especially for technical terms, assessment items, and contexts where an error changes meaning. It recommends teaching educators how to review and refine AI outputs using accessibility guidelines, and it encourages institutions to offer alternative ways of participating when a tool is not accessible. It also notes that [[ai-literacy|AI literacy]] should include accessibility: students and educators need to understand not only what AI can do but who it can exclude.

## What this means for practice

- **Instructors.** Do not impose blanket AI bans that prevent students from using assistive technology or AI-supported note-taking, captioning, and transcription. Offer alternatives when an AI tool is inaccessible, and state clearly what uses are allowed.
- **Administrators and policy makers.** Treat accessibility as part of AI policy, not a separate compliance track. Include disabled students, faculty, and disability-services staff in review boards and policy discussions, and monitor whether AI changes create new barriers.
- **Procurement teams.** Require WCAG conformance, accessibility compliance reports, and evidence of compatibility with assistive technology. Ask vendors about bias and testing, and build a process for checking accessibility after purchase, not only before.
- **Faculty developers and curriculum designers.** Teach accessibility alongside AI literacy. Help faculty evaluate AI-generated materials for accuracy and accessibility, and design assignments that do not depend on a single tool or format.
- **Researchers and institutional leaders.** Support research on disability bias in AI, involve disabled people at every stage of design, and collect feedback from disabled students and staff about how AI tools actually work in practice.

## Limitations

The report is a guidance toolkit, not an empirical study. Its claims about practice rest on expert contributors, examples, and an overview of existing evidence rather than on a controlled evaluation of student outcomes. It notes that its examples are illustrative and that some evaluated tools may have changed since testing. The legal discussion focuses on U.S. law, and the report was written for higher education rather than K-12 or informal learning. It also does not resolve the deeper measurement problem: accessibility and inclusion are difficult to capture with a single score or compliance check.

## Scope and open questions

The toolkit covers digital accessibility for disabled students, faculty, and staff in higher education, with a particular emphasis on how AI can support or obstruct assistive technology, accessible content, assessment, and institutional policy. It leaves open how institutions can test AI for disability bias at reasonable cost, how to evaluate whether AI-generated descriptions improve learning rather than simply providing more text, how procurement rules should handle rapid changes in vendor systems, and how AI should change the accommodation process in practice. It does not test whether the recommended practices improve learning outcomes or whether they work equally well across disabilities, disciplines, and institutional resources.

## Citation

Teach Access. (2025). [*Where AI Meets Accessibility: Considerations for Higher Education*](https://www.everylearnereverywhere.org/resources/where-ai-meets-accessibility-considerations-for-higher-education/). Every Learner Everywhere.
