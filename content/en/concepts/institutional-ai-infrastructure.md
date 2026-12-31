---
title: Institutional AI Infrastructure
connected_faqs: [future-directions-aied]
created: "2026-11-12T07:36:15-05:00"
updated: "2026-12-31T12:16:46-05:00"
type: concept
connected_resources: [mindrouter, amplify-genai, canvas-mcp]
technology: [llm, generative-ai, open-source, edtech-platform]
ethics: [privacy]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed, k 12]
discipline: [information technology]
confidence: high
reviewed_by: [editor]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: drafting
    date: "2026-11-12"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-15"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-20"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-21"
    agent: hermes-agent
  - model: "openai/gpt-6.2"
    role: revision
    date: "2026-12-31"
    agent: "ChatGPT"
connected_concepts: [open-source, rag, privacy, governance, edtech-platform, llm, digital-divide, assessment, shadow-ai, critiques-of-ai-in-education]
connected_articles: [huijts-suilen-institutional-ai-sovereignty-gateway-2025, rodenbeck-purdue-on-prem-genai-inference-2025, rahaman-soa-on-prem-ai-gateway-2026, sheneman-mindrouter-institutional-ai-sovereignty-2026, guadalupe-academic-chatbot-local-llm-2026, zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026, pardos-borchers-institutional-workflows-oecd-2026, mcnamara-aim-cai-continuous-assessment-2026, on-premises-rag-tutoring-business-education-2026, lata-ferpa-compliant-local-llm-autograder, making-ai-work-for-students-ofs-2026, watson-generative-ai-meaning-mediating-infrastructure-2026, badarneh-obstacles-faculty-ai-jadara-university-2026, asare-strategic-foresight-ai-readiness-2026, yang-multi-level-barriers-generative-adoption-2026, natarajan-faculty-readiness-driven-digital-transformation-2026, sumra-institutional-support-students-interest-mediating-2026, gabia-ranking-challenges-adoption-elementary-education-2026, gorbunova-barriers-artificial-intelligence-adoption-instructors-2026, hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026, elger-usc-aihub-design-empirical-characterization-2026, browser-sized-agents-slm-webllm-tutor-2026]
---

> **Institutional AI infrastructure** — the computing, serving, routing and control layer an institution operates so that models can be used across teaching, research and administration under its own rules. It spans the GPUs and clusters that hold the weights, the inference servers that answer requests, the [[llm|gateway]] that meters and routes them, the model cards and audit logs that make the arrangement inspectable, the data pipelines that connect student records to models, and the staff who keep all of it running. It is not the same object as an [[edtech-platform|edtech platform]] (the learner-facing container) or [[governance|governance]] (the policy that constrains both).

## Questions to Consider

- Where does the model actually run in your institution, and can anyone name the person who could answer that without checking?
- Which of the six adoption shapes below are you already in, and which one did you think you were in?
- If ninety percent of usage came from ten percent of users, would a per-seat license or a metered gateway serve your budget better, and do you know which shape your usage has?
- A policy document says requests must not leave the jurisdiction. What in your stack enforces that, rather than asking people to remember it?
- Who is accountable when a course-articulation recommendation is wrong, and does your infrastructure record enough to answer that later?
- For a [[primary-education|primary school]], what changes when the model is small and runs in the building rather than frontier-scale and remote?

## Introduction

Institutions spent the first years of [[generative-ai|generative AI]] buying access: a [[conversational-ai|chatbot]] license here, a writing assistant there, each with its own terms and its own data path. The result is a portfolio nobody can describe in one sentence, and a set of questions (where did that prompt go, who approved this model, what did we spend) that no single office can answer. The argument that this layer mediates meaning rather than merely delivering tools is developed under [[critiques-of-ai-in-education|Critiques of AI in Education]].

Treating AI as infrastructure is the response. It means a shared serving layer, a gateway that applies the institution's rules to every request, and enough telemetry to see cost, load and failure. The claim in the literature is not that this is cheaper. It is that it makes the institution the party that decides, which is a different kind of claim and a harder one to test.

[[asare-strategic-foresight-ai-readiness-2026|Asare et al. (2026)]] test one pathway on the student side: in a survey of 311 university students, strategic foresight was associated with AI readiness through digital transformation capability and, separately, through perceived institutional agility. The mediation model turns 'the institution decides' into a measurable capability argument, though its cross-sectional, self-report design and single-campus sample mean the direction of the pathway remains untested.

On the teaching side the institutional layer registers mainly as obstruction. Across 31 studies of university [[language-learning|English]] teachers, institutional shortcomings produced 68 coded references to competence frustration against 51 for students. Institutional support accounts for 23 competence-satisfaction references and 5 for relatedness; [[educational-policy-ai|policy]] that is unclear or missing is one of the four constraints the review names, beside training that stopped at tool functions and thin peer support. An institution that has not decided is experienced as a threat to competence rather than as a withheld permission, which is the cost side of the claim that infrastructure makes the institution the party that decides. The counts weight attention in the literature, not teachers ([[lin-contextual-factors-language-teachers-genai-2026|Lin et al., 2026]]).

A survey of 127 faculty at one Jordanian university rated the lack of sufficient AI experts (4.02 on a five-point scale) above connectivity and technical infrastructure, and university-side obstacles (3.36) above faculty-side ones (3.11). The shortage was staffed expertise and provision — seminars, professional development, AI competencies in evaluation — which puts the advisory layer inside the infrastructure rather than beside it ([[badarneh-obstacles-faculty-ai-jadara-university-2026|Badarneh et al., 2026]]).

Barriers also vary by role inside the same institution. [[yang-multi-level-barriers-generative-adoption-2026|Yang et al. (2026)]] surveyed 272 academic and professional services staff at a Russell Group university and combined regression, path modeling, and semantic clustering. Academics in non-STEM fields mainly named ethical and cultural barriers such as integrity, over-reliance, and erosion of critical thinking, while STEM and professional services staff emphasized institutional, governance, and infrastructure constraints; the authors call for role-specific support and training rather than generic guidance.

The papers collected here also widen what counts as infrastructure. Two concern inference for chat and teaching, one concerns the registrar's office, and one concerns assessment records. Once course articulation, workload [[learning-analytics|analytics]] and evidence accumulation depend on embeddings and model calls, the back office is as much a part of the stack as the GPU rack. The argument is that infrastructure is wherever an institution has quietly delegated a decision to a model.

## What you are actually choosing

Infrastructure also begins with faculty capacity to use it. [[natarajan-faculty-readiness-driven-digital-transformation-2026|Natarajan et al. (2026)]] surveyed 92 full-time faculty at the University of Buraimi in Oman, measuring AI literacy, familiarity, use, and attitudes. Familiarity and use were moderate while attitudes were markedly positive, a willingness-usage gap the authors attribute to limited experience and thin role-specific training. They read familiarity as ease of use and attitudes as perceived usefulness within the technology acceptance model; the data are cross-sectional, single-institution, and self-reported.

The field describes six shapes, not two. They differ in who holds the data, who can change the model, and who absorbs the failure.

**Free outsourced tools.** Staff or students use a vendor's service at no cost. [[intelligent-tutoring|AI Tutor]] Pro, from Contact North in Canada, is the clearest case: free, anonymous, no account required, with modes for discussion, [[self-assessment|self-checking]] and study-guide building. Playlab sits in the same band, letting [[teacher-role|educators]] construct apps grounded in their own [[curriculum-design|curriculum]] while the vendor hosts the models. The cost is not zero but deferred: no institutional audit trail, no quota control, and terms that can change without notice. This is a defensible place to pilot and a poor place to settle.

**Seats on a commercial education tenant.** A district or university buys ChatGPT Edu, Microsoft 365 Copilot, Google Gemini for Education or a comparable tenant. Procurement is fast, SSO and an admin console come included, and the vendor owns model choice and retention. The institution gains identity integration and loses the ability to route around a provider.

**A platform you host.** [Amplify GenAI](/aied/resources/amplify-genai/) deploys into the institution's own AWS account, so documents and conversations stay in infrastructure the institution controls while the vendor supplies the application. Vanderbilt's pilot reported about \$3 per user per month across 1,300 users, with half of them under \$1 in token spend. This shape buys data control without buying GPUs.

**A gateway over mixed providers.** One front door in front of local and commercial backends, with quotas, SSO, logging and regional routing attached. Fontys built this as three layers; [MindRouter](/aied/resources/mindrouter/) and SPIN implement variants. It is the shape that turns a policy document into an enforced constraint, and the one that needs a platform engineer rather than a procurement officer.

**Your own inference.** GPUs, schedulers, model servers and the people who run them. MindRouter at the University of Idaho is the reference case; SPIN at Georgia Tech is the same bet made inside an HPC center. This is the only shape in which the institution can answer a subpoena, a regulator or a vendor price change without asking permission.

**AI inside tools you already run.** A Moodle question type, a discussion platform's AI partner, an essay-[[feedback|feedback]] tool. The organizational lift is small and change arrives course by course, which is also its limit: nothing at the center learns from it.

These shapes nest. A gateway can front a hosted platform; a hosted platform can call a local model; a free tool can be the pilot that justifies none of the above. The useful question is not which shape is best but which decision each shape silently makes for you.

**The sector's real default is a seat on a vendor tenant.** Not every institution makes the choice deliberately. [[making-ai-work-for-students-ofs-2026|OfS and Advance HE (2026)]], studying 127 institutions, found most provide tools through existing Microsoft 365 licensing, most commonly Copilot Chat, valued because its closed environment keeps institutional data inside the compliance envelope. Staff at institutions without licenses reached for more powerful free tools, sometimes with student data, and participants flagged that today's free or cheap tier becomes tomorrow's unbudgeted price increase.

## The gateway layer

Three implementations now describe the same architectural move with unusual consistency.

[[huijts-suilen-institutional-ai-sovereignty-gateway-2025|Huijts and Suilen]] at Fontys ICT separate a ChatGPT-style frontend tied to institutional identity, a routing core that enforces budgets and regional constraints, and a provider layer of local and commercial models. Six months and 300 users later, a \$500 monthly cap had never been breached, and every session opened with a model card naming capabilities, hosting region, cost and alternatives.

[[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter]] pushes the same idea into scheduling. Requests are weighted by role ([[administrator|administrator]] 10, faculty 5, staff 2, student 1) through Weighted Deficit Round Robin, and backend selection adds soft scores for latency, load and administrator preference. The gateway keeps the audit log, and it meters energy as well as tokens.

[[rahaman-soa-on-prem-ai-gateway-2026|SPIN at Georgia Tech]] makes the split explicit at the API boundary: LiteLLM and PostgreSQL on a CPU-only virtual machine, vLLM and Triton on GPU nodes inside Slurm, with backend host, port and key resolved from the database at request time. Replacing a model becomes a database update invisible to clients.

The differences are instructive. Fontys governs a multi-provider portfolio, MindRouter governs scarce shared capacity, and SPIN governs inference on a batch scheduler designed to end jobs. All three converge on one claim: the API surface is the contract, and the model behind it is replaceable.

## Serving is a policy, not a benchmark

A shared campus generative AI service assembled from open components proved feasible on one four-GPU server, but nominal model accuracy hid differences in answer coverage, abstention and serving delay. [[elger-usc-aihub-design-empirical-characterization-2026|Elger et al. (2026)]] document USC AIHub and probe its serving stack across task success, latency, retrieval and visual grounding. Direct code generation beat an agentic workflow on small HumanEval tasks, and retrieval helped mainly when the uploaded documents covered the question. The authors stress that governance, privacy and educational impact remain outside the pilot.

[[rodenbeck-purdue-on-prem-genai-inference-2025|Purdue's two services]] reached over 1000 users on 10+ [[open-source|open source]] models for roughly \$100,000 in hardware, with about 40% active monthly. The decision that matters is that the team kept Ollama rather than vLLM despite vLLM's 4-5x throughput advantage, because supporting many models mattered more than raw speed for a community that wants to try things.

SPIN's load test gives the other half of the picture. Against a mocked engine at 1000 concurrent requests per second, an 8-vCPU gateway VM reached 76% of the ideal aggregate rate, while 8-worker bare metal reached 98%. The proxy tier is cheap until it is not, and the threshold is measurable rather than mysterious.

Neither result generalizes into a rule. They establish that throughput, model breadth and operational simplicity trade against each other, and that the trade should be made deliberately rather than inherited from a vendor's default.

## The edge changes the argument

**Inference on the learner's device is a different edge deployment.** A campus server still depends on a network connection to that server; browser-based inference can sometimes remove this dependency after the model and activity are downloaded. [[browser-sized-agents-slm-webllm-tutor-2026|Suvernev et al. (2026)]] propose an agentic programming tutor with a small local planner, deterministic tools, optional cloud escalation, and human help. Their prototype exposes hardware and latency constraints rather than demonstrating learning gains. Compare device-local, campus-hosted, and cloud configurations on actual student devices, including low-resource alternatives and accessible interfaces. A locally running model does not guarantee privacy if the application sends telemetry or student work elsewhere; the whole data path matters. Do not make capable hardware a condition for access to required learning activities.

[[zulfiqar-iqbal-local-ai-infrastructure-slms-primary-2026|Zulfiqar and Iqbal]] describe a school-scale alternative: a refurbished desktop or mini PC with an entry-level GPU, hosting a model between 1B and 13B parameters, at an indicative several hundred to several thousand Australian dollars per server. Their economic case is a [[k-12|school]] of 400 students that cannot absorb cumulative cloud API costs across classrooms. Their honesty is the admission that no comprehensive lifecycle cost comparison exists, so the saving is a hypothesis rather than a finding.

At course scale, [[on-premises-rag-tutoring-business-education-2026|CourseChat]] shows the same logic under a different constraint: an 8B production model kept over larger candidates that failed a classroom latency gate. [[guadalupe-academic-chatbot-local-llm-2026|Guadalupe, Topón and Iza]] met a 5-second median target at 3.57 s but missed it at p95 with 6.47 s, and traced roughly 96% of end-to-end time to generation.

Running locally changes the privacy question from contractual to physical, and it does not answer it. A local deployment with full prompt logging is still a retention system; what changes is who can be compelled to hand it over.

## The back office is infrastructure too

Instructor readiness may not be the bottleneck when the technology stack is not there. [[gorbunova-barriers-artificial-intelligence-adoption-instructors-2026|Gorbunova et al. (2026)]] surveyed 105 IT instructors across three Kazakhstan universities on AI competence, perceived benefits, barriers and readiness. Self-rated competence and perceived usefulness were high, yet competence showed essentially no relationship with integration readiness. Student academic dishonesty, missing licensed software, privacy concerns and unreliable outputs dominated. The authors call for secure infrastructure and clear rules rather than more basic skills training, while noting the convenience sample and single self-report competence item.

Adoption barriers in elementary schools can be ranked, and technical ones come first. [[gabia-ranking-challenges-adoption-elementary-education-2026|Gabia (2026)]] applied a fuzzy best-worst method to eleven challenges drawn from early-childhood and adoption literature, asking six specialists from one Philippine state university to compare them in pairs. Data-mining generalizability, reliability of unsupervised and semi-supervised machine learning, and computing cost outranked educator readiness; data quality, durability, and overfitting followed. The author reads adoption as a data-governance problem shaped by privacy rules for minors and thin institutional infrastructure. Weights are context-specific and reflect experts' own cluster.

[[pardos-borchers-institutional-workflows-oecd-2026|Pardos and Borchers]] argue that the consequential site of [[ai-education|AI in education]] is not the chat window but the registrar, the advising office and the curriculum committee. Their examples are embeddings rather than conversations: course vectors learned from enrollment histories, machine translation between two institutions' vector spaces, and tagging pipelines that map open resources onto a standard.

The numbers are specific. Embedding-based transfer prediction validated 65 existing articulations and is now piloted with 59 institutions and four systems of [[higher-ed|higher education]]. Credit hours explained only 6% of variance in perceived workload, while LMS activity features explained 36%. Collaborative AI tagging cut time by roughly 50% but reduced accuracy by 35%.

The adoption finding is the one infrastructure planners should keep. In a 2×2 experiment, hiding low-confidence outlier recommendations raised administrator acceptance and productivity, while asking users to flag recommendations lowered acceptance unless outliers were shown. A more accurate recommender can still fail because of how its output is presented, which makes interface design part of the infrastructure rather than a finishing touch.

## Assessment as a plumbing problem

A service-oriented framework can make adaptive assessment run inside a learning management system without locking analytics, feedback and task allocation together. [[hadyaoui-scalable-adaptive-assessment-collaborative-elearning-2026|Hadyaoui and Cheniti-Belcadhi (2026)]] describe SOFIA, which splits prediction, task allocation, feedback and exception handling behind a gateway and prioritizes tasks by the gap between proficiency and difficulty. In an evaluation with 250 undergraduates in an online Python course and simulated cohorts, it reported higher learning-gap accuracy than baselines plus gains in engagement, task accuracy and retention. Accuracy relied partly on simulated data. One course limits transfer.

[[mcnamara-aim-cai-continuous-assessment-2026|AIM-CAI]] argues that the evidence needed to interpret learning already exists but is fragmented across systems that cannot read one another. Its framework has six functional layers, three inferential boundaries that limit what a snapshot can support, and seven governance requirements including auditability, uncertainty estimation and human override. It is a framework rather than a deployment, and the authors say so.

[[lata-ferpa-compliant-local-llm-autograder|LaTA]] supplies the narrower case: a local reasoning model that removes the [[privacy|FERPA]] question about sending student work to a vendor rather than managing it. Together they suggest that assessment infrastructure is not a feature of a learning platform but a separate problem with its own data model and its own failure modes. This is the infrastructure level of [[learning-environments-as-systems|learning environments as systems]]: the layer that decides whether a course-level tool can be sustained at all.

## Cost, latency and the visibility problem

The recurring theme across implementations is that cost and latency become visible only when someone instruments them. Purdue's \$100,000 hardware figure is a capital number with an unstated staffing cost. SPIN's gateway benchmark bounds proxy overhead and says nothing about end-to-end latency. [[sheneman-mindrouter-institutional-ai-sovereignty-2026|MindRouter's]] energy accounting reports about 9.4 kW normal draw against a 14.1 kW observed peak and a 22.1 kW theoretical maximum, and 872,997,430 tokens over a 17-day window imply \$82,843 to \$251,806 in annual savings against commercial equivalents at the paper's rates.

District-scale hosted platforms report the same kind of arithmetic: PSD401 AI Studio claims 67 to 90% lower per-token cost than commercial alternatives. None of these numbers is comparable across institutions without the same denominator. What is comparable is the practice of measuring at all.

## Sovereignty has an equity dimension

A gateway can route to a local model that handles the institution's language poorly, and the resulting silence is not neutral. The infrastructure argument and the [[digital-divide|digital divide]] argument meet here: institutions with clusters and staff gain capability, and the ones without absorb whatever the vendor offers at whatever price the vendor sets. Free tiers are genuinely useful and genuinely fragile, which makes treating them as a permanent strategy a decision about which institutions get served.

**Infrastructure also mediates meaning.** [[watson-generative-ai-meaning-mediating-infrastructure-2026|Watson, Morgner, and Brezovec (2026)]] treat generative AI as meaning-mediating infrastructure that reformats prompts, [[rubrics|rubrics]], feedback and genres into communicatively plausible forms, so procurement and audit must ask whose communicative styles a system recognizes, what help it normalizes, and whether expectations about pace and polish drift faster than support.

## Implications for Practice

Institutional support may matter less through exposure than through students' aspirations. [[sumra-institutional-support-students-interest-mediating-2026|Sumra et al. (2026)]] developed and validated scales, then tested a structural model with an independent sample of public high school students in a centrally administered system. Grounded in self-determination theory, the model found no significant direct path from institutional support to interest once aspirations were included, while the indirect path through aspirations was significant. Gender did not moderate the relationship, though female students reported slightly higher overall interest. Data are cross-sectional and self-reported from one system.

Senior administrators can start by naming the shape each unit is actually in. The six shapes differ in who holds the data and who absorbs failure, and most institutions are in several at once: a tenant for staff, a free tool in one department, a hosted platform in another. A one-page inventory of what is in use, where the data goes and who can change the model is more useful than a strategy document that describes one of them.

IT and library leadership can make the gateway the place where policy is enforced. Fontys, MindRouter and SPIN converge on the same contract: one API surface, per-user quotas, identity integration, regional routing and a model card shown before the request goes out. A rule that lives in a PDF and a rule that lives in a router are different objects, and only the second one holds when a new model appears.

Finance and procurement staff can instrument cost before choosing a supplier. Per-seat licensing, hosted platforms and metered gateways reward different usage shapes, and the only way to know which is cheaper is to measure tokens, active users and peak load. Purdue's service reached about 1000 users on roughly \$100,000 of hardware; a hosted pilot reports about \$3 per user per month. Those figures are not comparable without the same denominator.

Teaching and learning centers can treat pilots on free tiers as pilots. Free tools are the reason many educators can try anything at all, and they come with no audit trail, no quota and terms that can change. A pilot that succeeds should move to a shape the institution can govern.

School leaders without a data center can still run a local model. A refurbished desktop with an entry-level GPU hosts a small model for a building, and the privacy gain is physical rather than contractual. It is still a retention system, so logging and access remain design decisions.

Department heads can look past the chat window. Articulation, workload analytics, tagging and assessment records are where institutions have already delegated decisions to a model, and those systems need the same governance as a chatbot, usually with less scrutiny.

## Common Misconceptions

**"On-premises is cheaper."** The license fee disappears and hardware, power, cooling and staff appear. Purdue's service cost about \$100,000 in hardware before anyone was paid to run it, and the staffing is the part that does not scale down.

**"A gateway is just a proxy."** A proxy forwards. A gateway decides which model, which region, which budget, which user, what gets logged, and what the user is told before they press send.

**"Local means private."** Locality changes who can subpoena the data, not whether it is retained. Audit logging, prompt storage and administrator access are design choices, and a local deployment with full logging is still a surveillance surface.

**"Buying GPUs is the strategy."** Capacity without scheduling, quotas and support becomes a queue. The successful cases describe governance and operations at least as much as hardware.

**"The AI problem is the chatbot."** Most institutional value described in this literature sits in articulation, workload analytics, tagging and assessment records, where no student ever opens a chat window.
