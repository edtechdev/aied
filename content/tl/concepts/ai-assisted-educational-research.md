---
title: "Pananaliksik na Pang-edukasyon na Tinulungan ng AI (AI-Assisted Educational Research)"
created: "2026-12-14T06:47:27-05:00"
updated: "2026-12-14T06:47:27-05:00"
type: concept
foundations: [ai-literacy, human-ai-collaboration]
technology: [generative-ai, llm, human-in-the-loop-ai, simulating-students, simulation]
methods: [research-methods-aied, meta-analysis-systematic-review, qualitative-research, quantitative-research, ai-ed-evaluation, benchmark, mixed-methods-research]
assessment: [educational-measurement, learning-gains, academic-integrity]
ethics: [ai-use-disclosure, hallucination-risk, trust]
audience: [researchers, instructors, faculty developers]
level: [higher ed]
page_kind: [synthesis]
connected_faqs: [making-simulated-students-behave-like-learners, how-can-ai-assist-with-educational-research, classroom-research-ai-sotl]
confidence: medium
connected_resources: [learning-design-wiki]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [research-methods-aied, ai-ed-evaluation, interpreting-and-applying-aied-research, limitations-in-aied-research, meta-analysis-systematic-review, qualitative-research, quantitative-research, mixed-methods-research, benchmark, educational-measurement, assessment-validity, learning-gains, simulating-students, simulation, student-modeling, knowledge-tracing, generative-ai, llm, human-in-the-loop-ai, ai-literacy, academic-integrity, ai-use-disclosure, hallucination-risk, trust, higher-ed, educational-development]
connected_articles: [ai-methodologies-science-education-research-2026, scaffolding-systematic-reviews-2026, dai-chan-responsible-genai-research-ai-literacy-2026, citation-errors-hallucinations-computing-education-2026, prisma-llm-ai-assisted-systematic-reviews-2026, genai-academic-search-workshop, persistent-ai-agents-academic-research, ai-assisted-writing-research-teams, educlaw-bench-pedagogical-llm-agents-2026, beagle-grounded-learner-emulation-2026, llm-student-simulation-misconception-faithfulness, llm-judged-helpfulness-pedagogy-signal, okon-ai-tools-research-productivity-nigeria-2026, ren-automated-coding-self-regulated-learning-2026, chandler-genai-literature-search-tools-scholarly-2026, zhao-ai-research-productivity-graduate-2026, crawford-death-literature-review-2026]
translation_of: "concepts/ai-assisted-educational-research"
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Sintesis:** Ang pananaliksik na pang-edukasyon na tinulungan ng AI ay ang paggamit ng AI bilang instrumento ng sariling gawaing iskolar ng larangan — paghahanap at pagkuha ng literatura, pagsala ng mga talaan para sa mga pagsusuri, pagkodigo ng kuwalitatibong datos, pagsusuri ng datos, pagbalangkas at pag-edit ng mga manuskrito, at ang pagninilay na nagtatanong kung ano ang ginagawa ng mga kasangkapang iyon sa kaalamang nalilikha. Kaiba ito sa pananaliksik *sa* [[ai-education|AI sa edukasyon]]: ang mga disenyong ginagamit upang pag-aralan kung nakakatulong ang AI sa mga mag-aaral ay kabilang sa [[research-methods-aied|mga pamamaraan ng pananaliksik]], ang pagtasa sa mga sistemang AI ay kabilang sa [[ai-ed-evaluation|ebalwasyon ng AI sa edukasyon]], at ang pagbasa sa isang pag-aaral sa AIED ay kabilang sa [[interpreting-and-applying-aied-research|pagbibigay-kahulugan at paglalapat ng pananaliksik sa AIEd]]. Ang paksa ay ang sariling workflow ng mananaliksik at ang pagsisiyasat ng praktisyoner-mananaliksik: ang scholarship of teaching and learning at pananaliksik sa silid-aralan, at ang mga epistemikong taya kapag pumasok ang automasyon sa alinman sa dalawa. Manipis at kamakailan ang ebidensya nito: isang panukalang balangkas, isang replektibong ulat ng isang pangkat ng pagsusuri, isang maliit na pag-aaral na focus group, dalawang bibliometrikong pag-aaral, isang ulat ng workshop, at mga case study ng isang mananaliksik. Inilalarawan nito ang direksyon ng paglalakbay kaysa napatunayang praktika, at ang hiblang pananaliksik ng praktisyoner ang pinakamanipis sa lahat.

## Mga Tanong na Dapat Isaalang-alang

- Sino ang mabibilang na mananaliksik dito: ang may pondong akademiko, ang graduate student, ang lektor na pinag-aaralan ang sariling silid-aralan? Alin sa kanila ang aktwal na inilalarawan ng ebidensya?
- May isang pag-aaral na hindi isinama ng isang AI screen sa iyong pagsusuri. Sino ang may pananagutan sa desisyong iyon — ang vendor, ang kasangkapan, ang protocol, o ikaw?
- Kapag nagbubuod ang isang modelo ng mga pinagmulang hindi mo pa nabasa, anong bahagi ng gawaing iskolar ang tinitigilan mong gawin?
- Kayang subukan ng isang simuladong mag-aaral ang isang tutor sa maraming profile. Ano ang sisiyasatin mo bago maniwala sa hatol nito tungkol sa totoong mga mag-aaral?
- Karaniwang lokal at maliit ang pagsisiyasat ng praktisyoner. Dapat bang umabot ang ebidensya nito sa bar ng isang may pondong trial, o iba ang pagtimbang dito dahil ang setting mismo ang punto?
- Kung tinulungan ng AI ang pagbalangkas ng isang papel, ano ang dapat sabihin sa mga mambabasa, at saan dapat nakalagay ang pagsisiwalat na iyon?

## Panimula

Ang pananaliksik na pang-edukasyon na tinulungan ng AI ay ang pagbaling ng larangan ng mga kasangkapan sa AI sa sarili nitong gawain. Ang pinag-aaralan ay hindi isang mag-aaral na gumagamit ng [[intelligent-tutoring|AI tutor]] kundi isang mananaliksik na gumagamit ng modelo upang maghanap, magsala, kumuha, magkodigo, mag-analisa, o magsulat. Ang nagbabago ay ang workflow ng mananaliksik at, nang mas tahimik, ang mga pamantayan kung saan ang output nito ay mabibilang na ebidensya.

Sadyang hindi pananaliksik *sa* AI sa edukasyon ang pokus. Ang mga tanong kung pinapabuti ng isang AI tutor ang pagkatuto ay sinasagot ng [[research-methods-aied|mga pamamaraan ng pananaliksik]], ang pagtasa sa mga sistemang AI ng [[ai-ed-evaluation|ebalwasyon ng AI sa edukasyon]], at ang maingat na pagbasa sa isang pag-aaral ng [[interpreting-and-applying-aied-research|pagbibigay-kahulugan at paglalapat ng pananaliksik sa AIEd]] at [[limitations-in-aied-research|mga limitasyon sa pananaliksik sa AIEd]]. Madalas pinagsasama ang dalawang literatura, at madalas hiramin ang mga pag-aangkin tungkol sa tooling ng ikalawa upang suportahan ang una.

Mula sa paghahanap ng literatura hanggang sa pagsala, pagkodigo, analisis, at pagsulat ang saklaw, at kabilang dito ang epistemolohikal na pagninilay na nagtatanong kung ano ang ginagawa ng automasyon sa kaalamang nililikha ng isang larangan. Kabilang din ang pananaliksik ng praktisyoner: ang scholarship of teaching and learning at pagsisiyasat sa silid-aralan, kung saan pinag-aaralan ng isang [[teacher-role|guro]] ang sariling praktika. Iyon ang pinakamahinang bahagi ng ebidensya, at tahasan itong sinasabi kaysa pinapantay.

## Paano pumapasok ang AI sa workflow ng pananaliksik

Mas pare-pareho ang mga ulat ng paggamit kaysa sa ebidensya para sa epekto. Kinapanayam nina [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai at Chan (2026)]] ang 28 postgraduate research student sa pitong focus group sa isang institusyon at natuklasang 27 sa 28 ang gumamit ng [[generative-ai|generative AI]] sa isang bahagi ng kanilang pananaliksik: pag-iisip ng ideya, [[meta-analysis-systematic-review|pagsusuri ng literatura]], pagpapaliwanag, pagproseso ng datos, programming, [[writing-education|akademikong pagsulat]], pag-edit, at pagsasalin.

Nakalibrate kaysa mapaniwala ang kanilang mga kalahok. Itinugma nila ang mga kasangkapan sa mga gawain ayon sa pinaghihinalaang taya at intelektwal na hinihingi, mas mabigat ang paggamit ng AI sa mababang-tayang prosesong gawain, at nanatiling maingat kung ang ambag na iskolar ang sentro. Pinanatili rin nila ang [[human-in-the-loop-ai|pangangasiwang pantao]] sa buong proseso, na tinatrato ang modelo bilang katulong na kayang maging "nakaliligaw" o "lubos na mali."

Ang natuklasan sa patakaran ang praktikal. Ang umiiral na gabay ng institusyon ay tumutukoy sa pagtuturo, pagkatuto, at pagtatasa, at naranasan ito ng mga kalahok bilang abstrakto at hindi tugma sa praktika ng pananaliksik. Iminumungkahi ng mga may-akda ang mga gabay na nakatuon sa mananaliksik, na binuo sa isang apat-na-dimensyong balangkas ng [[ai-literacy|AI literacy]], bilang isang developmental scaffold kaysa isang rulebook.

Sinasaklaw ng pag-aaral ang isang institusyon, isang self-selected na grupo ng 28, at mga [[self-report-measures|kuwentong self-report]]; maaaring hindi iniulat nang buo ng mga mag-aaral ang paggamit dahil sa integridad. Inilalarawan nito kung paano ginagamit ng isang may kakayahang grupo ang mga kasangkapang ito, hindi kung ano ang nililikha ng paggamit.

## Paghahanap at pagkuha ng literatura

Nagmamapa ang isang ulat ng workshop ng agenda kaysa sumusukat dito. Tinipon ng CHIIR 2026 Workshop on Generative AI and Academic Search ang mga mananaliksik sa human information interaction at retrieval, at inilalarawan ng ulat nito ang mga sistemang binuo para sa pagkuha ng dokumento na ngayon ay nagbubuod, nagrerekomenda, nagsisintesis, at nakikipag-usap — na nagtatanggal ng katiyakan sa palagay na hinahanap ng sistema ang mga pinagmulan samantalang nasa gumagamit pa rin ang pagbibigay-kahulugan.

Sinubukan ng isang lightning talk kung paano binubuo muli ng mga modelo ang mga iskolar. Laban sa ground truth ng OpenAlex at Google Scholar para sa 1,596 seed author sa 10 disiplina at 8 rehiyon sa mundo, halos doble ang rate ng muling pagbuo sa mga mataas ang siping mananaliksik kaysa sa mga kapantay na mas kaunti ang siping, na sinusubukan ang DeepSeek R1, Llama 4 Scout, at Mixtral 8×7B.

Nag-ulat ang isang [[librarians|librarian]] ng "trust gap": madalas lubos na nagtitiwala ang mga mag-aaral sa generative search samantalang hindi ito pinagkakatiwalaan ng mga fakultad, at hinatulan na hindi sapat ang isahang-sesyong workshop para sa tumatagal na literasiya. Ang hiblang disenyo na pinakamadalas balikan ng mga kalahok ay ang "friction" — ang panatilihing kasangkot ang mga gumagamit sa kritikal, kung minsan hindi komportableng gawain na pinagmumulan ng pagkatuto.

Sinasaklaw ng ulat ang isang self-selected na kaganapan at pangunahing nagtatala ng mga opinyon, alituntunin sa disenyo, at tanong sa pananaliksik. Ang mga bilang nito ay pag-aari ng mga indibidwal na talk kaysa ng workshop, at walang anuman dito ang nagpapakita na pinapabuti o sinasaktan ng AI academic search ang pagkatuto.

## Pagsala at automasyon ng sistematikong pagsusuri

Ang mga sistematikong pagsusuri ang pinakamalayo nang naabot ng automasyon, at dito lumilitaw ang mga limitasyon nito. Nagninilay sina [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]] sa pagsusuri ng isang interdisiplinaryong pangkat at nag-uulat na binawasan ng automasyon ang pasaning pang-proseso pangunahin sa pagsala ng abstract — mga kasangkapan tulad ng ASReview, SWIFT-Review, Covidence, AIScreenR, at MetaMate — samantalang nanatili sa mga taong tagasuri ang pagkuha ng datos, pagkakasundo, at sintesis. Nagsilbing metodolohikal na imprastruktura ang mentoring at talakayan ng kapwa, hindi bilang kurtesiya.

Ang konklusyon nila ay paghahati ng gawain kaysa pagpapaubaya: italaga ang automasyon sa pasaning pang-proseso, iberipika ang bawat output, at panatilihing pantao ang mga desisyong nagbibigay-kahulugan. Repleksyon ito ng isang pangkat na walang kondisyon ng paghahambing, kaya inilalarawan kaysa sinusubukan ang mga estratehiya nito.

Sinusukat nina [[prisma-llm-ai-assisted-systematic-reviews-2026|Zabaleta at Lin (2026)]] ang problema sa pag-uulat sa 888 papel sa automasyon ng pagsusuri na may 14,726 aytem ng anotasyon. Mula 2023 pataas, 38.0% ng gawaing software at produkto ang wala talagang ebalwasyon, laban sa 9.3% ng mga papel na [[llm|LLM]]. Sa pagsala at pagpili, nananatili ang padron: umaabot sa 3.2 substantibong aytem ng ebalwasyon ang mga papel na software na may 39.3% na walang iniulat, samantalang umaabot sa 7.3 aytem ang mga papel na LLM at 3.8% ang rate ng walang ebalwasyon.

Hindi ipinahiwatig ng paborableng pagtasa na karapat-dapat itong ipaubaya. Sa 118 papel na LLM na puro positibo ang ebalwasyon, 52% pa rin ang nag-ulat ng kahit isang alalahanin na hindi umabot ang workflow sa bar na hinihingi ng papel nito. Lubos na proprietary ang pag-access sa modelo: 84.1% ng paggamit ng LLM ay umasa sa proprietary o hosted na sistema, 11.0% ang halo, at 4.9% lamang ang open-weight.

Mula sa mga padrong ito hinango ng mga may-akda ang PRISMA-LLM, isang tatlong-patong na balangkas na ang limang antas ng implementasyon ay mga antas ng pagsisiwalat kaysa mga antas ng panganib. Panukala itong inaalok para subukan, hindi opisyal na ekstensyong iniendorso ng PRISMA Executive. Ang katahimikan sa antas ng papel, babala nila, ay hindi patunay na walang balidasyon — maaaring nasa isang ulat ng produkto, isang protocol, o isang repositoryo ito.

**Isang regulatoryong lente sa parehong automasyon.** Hindi tinatanong nina [[zhang-executor-partner-genai-systematic-review-2026|Zhang, Wang at Maeda (2026)]] kung ano ang ginagawa ng GenAI sa isang pagsusuri kundi kung sino ang nagreregula sa gawain. Sa pagtrato sa isang sistematikong pagsusuri bilang isang regulated na sistemang pangkatuto, inimapa nila ang mga gawain ng pagsusuri sa forethought, performance at reflection, at pagkatapos ay pinag-iiba ang tatlong papel: ang GenAI bilang delegadong tagapagpatupad sa loob ng mga istrukturang tinukoy ng tao, bilang kapwa-regulatoryong impluwensya sa mga desisyon ng tagasuri, at bilang katuwang sa panlipunang pinagsasaluhang regulasyon. Sa paglalapat ng balangkas sa 60 GenAI-assisted na sintesis ng ebidensya, natuklasan nilang lubos na nasa papel na tagapagpatupad ang iniulat na paggamit, may paminsan-minsang co-regulation at kakaunting ebidensya ng shared regulation. Tugma ito sa padron sa antas ng kasangkapan sa itaas, kung saan nagkokonsentra ang automasyon sa pagsala at pagkuha, at nagdadagdag ito ng diagnostic: kayang maging kapaki-pakinabang sa proseso ang isang hakbang habang hindi nagagalaw ang pagmamatyag, paghuhusga at pag-angkop ng tagasuri.

## Kuwalitatibong pagkodigo at analisis

Ang kuwalitatibong analisis ang yugtong ang interpretasyon mismo ang produkto, na nagpapahirap ipagtanggol ang pagpapaubaya. Tinipon ng [[qualitative-research|Kuwalitatibong Pananaliksik]] ang ebidensya sa AI-assisted na pagkodigo, kabilang ang mga pag-aaral na nagpapakita na hindi kapareho ng kalidad ng pagkodigo ang pagkakasundo ng tao at modelo at kayang tumulo ang mga pagkakamali sa temporal na analisis. Tinatrato ng literaturang iyon ang modelo bilang pantulong sa pagpapalaki na ang mga output ay nangangailangan ng beripikasyon laban sa paghuhusga ng tao.

Inilalarawan nina [[ai-methodologies-science-education-research-2026|Martin et al. (2026)]] nang tuwiran ang paglilipat ng papel. Habang inilalapat ang mga automated coding model, lumilipat ang mananaliksik mula sa pagkodigo ng datos ng mag-aaral tungo sa pagpapatunay sa mga output ng modelo; kapag pinagsasama-sama ng mga unsupervised na modelo ang pangangatwiran, ang algorithm ang gumagawa ng paunang exploratory analysis. Sa kanilang argumento, parami nang parami ang pangangailangan ng mga mananaliksik sa kasanayan sa data science kasama ng kuwalitatibo, [[quantitative-research|kuwantitatibo]], at teoretikal na kadalubhasaan.

Nagbibigay rin ang balangkas nila ng pagsusuring mahalaga dito: kayang ipakita ng [[explainable-ai|explainable AI]] kung sinusubaybayan ng automated coding ang semantikong pag-unawa o mga keyword lamang. Ang isang coding pipeline na sumasang-ayon sa mga label ng tao ay maaaring nagbabasa pa rin ng maling bagay.

Ang sinukat na ebidensya na kayang tumapat ng automasyon sa pagkodigo ng tao, kaysa tumulong lamang dito, ay nagmumula sa analisis ng usapan. Binanghay nina [[ravi-llm-conversation-threads-collaborative-learning-2026|Ravi et al. (2026)]] ang LLM threading ng mga transcript ng maliit na pangkat at pagkatapos ay sinubukan kung isinasapangalan ng tahasang thread label ang downstream coding gamit ang ABCDE relational scheme: ang pagdaragdag ng LLM-generated thread labels sa isang all-at-once prompt ay nagtaas ng Cohen's kappa para sa pagkodigo ng elicitation moves mula 0.0502 tungo sa 0.6325, at ang LLM threading ay gumastos ng wala pang \$1 bawat transcript laban sa halos \$25 para sa thread ng tao. Ang istruktura ng diskurso, hindi ang hilaw na kakayahan ng modelo, ang nagdala ng pagtatamo.

Naghahain sina [[hur-computational-analysis-teacher-group-interactions-2026|Hur et al. (2026)]] ng tipolohiya ng stage leadership na inuuri ang bawat isa sa tatlong yugto ng analisis — exploration, interpretation, at confirmation — bilang pangunahing pinamumunuan ng tao o ng kompyuter. Sa isang worked case study ng 15 video ng klase sa matematika sa high school, isang pose-based detector na nagpapatakbo ng computer-led exploration ang naglabas ng 317 kaganapan ng interaksyon ng guro at pangkat, na ang makabuluhang natuklasan ay nakasentro sa mga keypoint na pinapaboran mismo ng detection heuristic.
Pinakasang-ayon ng mga LLM transcript indicator sa mga tao sa mga obhetibong konstrukto (κ = .778 para sa tahasang tanong, .722 para sa pagtalakay ng math) at pinakakaunti sa mga subhetibo (κ = .562 para sa need help, .531 para sa might be confused). Binanggit ng mga may-akda sina Barany et al. (2024), na ang paghahambing ng apat na codebook workflow ay natuklasang pinakamataas ang kalidad ng codebook kapag halinhinan ang ahensya ng tao at AI, na nagbabalangkas sa stage leadership bilang isang mapapangalanang analitikong pagpili kaysa hindi sinuring default.

Pinagsasama nina [[ober-prompt-engineering-interview-transcripts-2026|Ober et al. (2026)]] ang grounded human coding, SentenceBERT embeddings, at Affinity Propagation clustering sa isang replicable, human-driven na pipeline para sa pagsusuri ng mga transcript ng panayam. Sa anim na focus group na may 13 guro sa middle at high school sa US, naglabas ang pipeline ng 78 first-level at 32 H-cluster para sa komunikasyon at 79 at 32 para sa digital literacy, kung saan pinanatili ng human review ang 14 at 16 na makabuluhang cluster.
Ang pag-prompt sa ChatGPT-4o at Copilot ay naglabas ng magkaparehong label para sa 33.3% (7 sa 21) ng mga cluster ng komunikasyon at 43.8% (7 sa 16) ng sa digital literacy, na may average na cosine similarity sa pagitan ng 0.835 at 0.880. Pagkatapos ay inimapa ang mga kodigong hinango sa datos sa isang pinino na Version 2 codebook, na nagdagdag ng kategoryang "teaching" at ginawang tahasan ang panlipunan at kontekstwal na dimensyon, at walang natuklasang malinaw na [[hallucination-risk|hallucination]] ang human review ng bawat label.

Ipinapakita nina [[potter-participatory-design-writing-analytics-2026|Potter et al. (2026)]] ang isang end-to-end hybrid inductive thematic analysis kung saan naglabas ang GPT-4o ng mga paunang kodigo at paunang tema sa loob ng isang secure na [[rag|retrieval-augmented]] na plataporma samantalang pinanatili ng mga mananaliksik ang huling awtoridad sa interpretasyon. Sa mga focus group na may siyam na guro sa pagsulat sa kolehiyo, independiyenteng muling kinodigo ng tatlong pangunahing mananaliksik ang mga transcript, sinuri ng dalawang panlabas na validator ang buong datos, at pinagsama ng pangkat ang apat na tema — pagpapabuti ng kalinawan ng metric at feedback, pagpapasadya at kakayahang umangkop ng instruktor, integrasyon sa mga umiiral na kasangkapan, at pagpapabuti ng interface — na bawat isa ay inimapa sa isang kongkretong rebisyon sa disenyo ng WAT-C. Paminsan-minsang hindi isinama o binago ng modelo ang salita ng mga sipi ngunit wala itong ginawa-gawa, at muling ipinamahagi kaysa inalis ng workflow ang paggawa ng mananaliksik: nagdagdag ng mga patong ng pagsusuri ang beripikasyon, pagbibigay ng konteksto, at triangulation kaysa nagtipid ng oras.

Inihambing nina [[zambrano-llm-human-ai-codebook-development-2026|Zambrano et al. (2026)]] ang apat na estratehiya sa theory injection para sa pagbuo ng codebook ng LLM — Atheoretical, Theory Named, Full References Given, at Papers Provided — sa 12 codebook na tinasa ng 5 rater sa 7 dimensyon. Nadaig ng pagpapangalan sa teorya nang hindi ibinibigay ang mga papel nito ang pagbibigay ng buong teksto sa pagiging kapaki-pakinabang (4.40 laban sa 3.20 para sa Full References Given) at sa kongkretong kalikasan (3.80 laban sa 2.40 para sa Papers Provided), samantalang ang buong papel ay nanalo lamang sa teoretikal na pagkakatugma (4.60 laban sa 3.60) at muling ginawa ang apat na yugto ng modelo sa kabila ng mga tagubiling iwasan ang mga ito. Nanatiling kailangan ang pagpino ng tao sa parehong pag-aaral: pinagsama ng dalawang coder ang magkakapatong na panukala ng GPT, at nagtapos ang mga huling codebook sa 11 at 15 konstrukto, kaya kolaborasyon ang workflow, hindi pagpapaubaya.

Naghahain sina [[zhou-gaiva-human-ai-video-analysis-2026|Zhou et al. (2026)]] ng unang ebidensya sa pagkodigo sa modality ng video, kung saan umabot sa kappa 0.91 ang pagkodigo ng GPT-4o sa mga transcript ng klase para sa Coordinated Collaboration laban sa kappa 0.83 ng tao sa tao. Maaasahang inilapat ng mga taong rater ang [[rubrics|rubrik]] sa transkripsyon, na may ICC 0.89–0.99 sa katumpakan, kabuuan, at pagiging tiyak sa isang double-coded na subset. Ang yugtong disenyo — MLLM transcription na sinusundan ng transcript-based LLM coding — ang nagdala ng resulta, dahil ang tuwirang pagkodigo ng video ay sumang-ayon sa mga tao sa kappa 0.20 sa pinakamabuti.

Iniulat nina [[marrone-genai-qualitative-coding-metacognitive-reflections-2026|Marrone et al. (2026)]] ang pinakamalaking multi-stakeholder na kaso ng pagkodigo sa ngayon, na nag-fine-tune sa GPT-4o-mini sa 14,100 pagninilay ng mag-aaral na nagbunga ng 18,883 labeled na sample sa isang paaralan, isang unibersidad, at isang departamento ng edukasyon ng estado. Nakadepende sa konstrukto ang katumpakan: umabot sa 91.28% ang Goal Setting, 67.44% ang Reflection on Learning, at 60.74% ang Effort Regulation, na may 81.94% sa kabuuan sa huling split. Ang siyam-na-yugtong co-design workflow ay gumastos ng halos 744 oras, na halos 500 dito ay paggawa ng espesyalistang algorithm-development.

Naghahain sina [[keith-llm-prompting-human-coding-theory-concepts-essays-2026|Keith et al. (2026)]] ng unang tuwirang paghihimay ng deductive coding ng LLM laban sa tao, na nag-prompt sa apat na modelo sa 240 design cell, 8,040 hilera ng datos, at 60,060 prompt sa mga sanaysay tungkol sa theory-concept. Nangibabaw ang pagkakakilanlan ng modelo sa variance: partial eta-squared 0.19 ng correlation variance at F = 578.36 sa bias model, samantalang hindi makabuluhan ang uri ng prompt. Humiwalay ang kalidad sa presyo — pinakamababa ang model error logit ng Claude Sonnet 4 (-1.90) laban sa -1.05 ng GPT-4.1 Mini, at gumastos ang Gemini 2.5 Pro ng \$178.13 ngunit mas mababa ang pagganap kaysa sa GPT-4.1 Full sa \$56.77.

Sistematikong inimapa nina [[ober-persistence-pedagogical-agent-dialogues-2026|Ober et al. (2026)]] ang pagkakasundo sa pagkodigo sa antas ng konstrukto, na nagpatakbo ng walong konpigurasyon ng ChatGPT-4o laban sa dalawang sinanay na taong coder sa limang konstrukto sa mga diyalogo ng mag-aaral sa isang [[pedagogical-agent|pedagogical agent]]. Umabot ang self-consistency kappa sa 0.865–0.890 sa mga konpigurasyon, samantalang 0.000–0.419 lamang ang saklaw ng human-LLM kappa, kaya ang pagkakapare-pareho na walang pagkakatugma sa tao ay isang diagnostic signal na tumutukoy sa operationalization ng konstrukto — ang instrumento, hindi ang modelo.

## Analisis ng datos at ang mga epistemikong taya

Sinisiyasat nina [[ai-methodologies-science-education-research-2026|Martin, Rost, Koenen at Graulich (2026)]] ang mismong produksyon ng kaalaman ng larangan, at ang artikulo nila ang gulugod ng argumento. Nakaugat sa salaysay ni Hasok Chang (2004) tungkol sa epistemic iteration — magkakasunod na yugto ng kaalaman na nagpapatung-patong tungo sa mga epistemikong layunin — gumuhit sila ng paralelo sa humigit-kumulang 150-taong pag-unlad ng thermometer at ipinapangatuwiran na maaaring nasa loob na ngayon ang larangan ng maihahambing na iteration.

Epistemiko kaysa teknikal ang kanilang sentral na alalahanin. Ipinapalagay ng nomic-measurement problem ni Chang na ang pagsukat ng isang dami ay nangangailangan ng batas na nag-uugnay rito sa isang bagay na namamasdan, ngunit hindi kayang subukan ang batas na iyon nang empirikal nang hindi alam na ang dami. Ang mga function ng pagsukat na hinango ng AI, na lumilitaw mula sa training data at optimisasyon kaysa mula sa mananaliksik, ay kayang magpalala kaysa lumutas nito, dahil kayang magmukhang tumpak at prediktibo ang mga ito habang nananatiling opaque.

May pitong yugto ang balangkas: pagbabalangkas ng problema; instrumentasyon at pagsukat; eksperimentasyon at hinuha batay sa ebidensya; paghahambing at replikasyon; pagbuo ng mga pamantayan at konsenso; implementasyon at ang mga kahihinatnan nito; at tuloy-tuloy na paglilinang. Inilalahad ng mga may-akda ang mga ito bilang analitikal na dimensyon na kayang maulit, magpatung-patong, o mawala, hindi bilang pinatunayang pagkakasunod-sunod.

Ang pagiging maihahambing ang yugtong may pinakamatalas na gilid sa [[equity-in-ai-education|katarungan]]. Hinihingi ng prinsipyo ni Regnault na magbigay ang isang instrumento ng parehong pagbasa sa ilalim ng parehong mga kondisyon at magkasundo ang mga instrumento ng isang uri — ngunit dapat umabot ang pagiging maihahambing sa mga populasyon ng mag-aaral, at kadalasang mas mahusay na kinokodigo ng [[machine-learning|machine learning]] ang mga kanonikal na ideya kaysa sa magkakaibang paraan ng pagpapahayag ng mga mag-aaral sa mas mahihinang ideya.

Pinapangalanan din nila ang isang problema sa pananagutan. Gumagamit ang mga mananaliksik ng mga pre-trained na modelo na maaaring hindi nila alam ang training data, [[llm-training-and-fine-tuning|fine-tuning]], at mga layunin, na nagdadagdag ng isang patong ng epistemikong pagdepende; dahil lumilitaw ang mga sistemang ito mula sa sosyo-teknikal na mga network, nagiging mahirap italaga ang responsibilidad — isang "many-hands problem."

Ang kailangang katapatan ay walang iniulat na datos ang artikulo at walang itinatag na epekto sa pagkatuto. Hindi nito ipinapakita na pinapabuti ng mga pamamaraang AI ang pananaliksik o nagbubunga ng mas balidong konklusyon; itinakda ang paghahambing na iyon bilang gawain sa hinaharap, at pinapayagan ng mga may-akda na ang hypothesis nila ay "maaaring mapatunayang mali."

## Pagsulat ng pananaliksik, pagsipi, at integridad

Ang pagsulat ang pinakakitang lugar ng tulong ng AI at kung saan pinakamabigat ang mga kabiguan nito, dahil ang isang reperensya ay isang pag-aangkin ng pananagutan. Inawdit nina [[citation-errors-hallucinations-computing-education-2026|Denny et al. (2026)]] ang buong ACM Digital Library — 723,930 publikasyon at 15,872,533 reperensya — at sinubaybayan ang 113,588 reperensya mula sa 5,225 papel sa computing education na nailathala mula 2021 pataas.

Manwal nilang iniberipika ang 828 kahina-hinalang talaan at natuklasan ang 30 reperensyang may nabeberipikang gawa-gawang bibliographikong impormasyon sa 14 na papel, lahat mula 2025 at 2026. Sa SIGCSE Technical Symposium tumaas ang bilang mula 3 sa 2025 proceedings tungo sa 17 sa 2026, na lumilitaw sa 2.3% ng mga papel sa 2026 proceedings. Labimpito sa 30 ay hybrid na pinagsasama ang totoong pamagat sa gawa-gawa o maling may-akda.

Sadyang mas mababang hangganan ang bilang nila, at inilalahad nila ang problema bilang pinagsasaluhan kaysa nalutas ng software. Dapat iberipika ng mga may-akda ang bawat siniping akda, lalo na kapag ginamit ang generative AI sa pagsulat; hindi kayang awditan ng mga tagasuri ang bawat reperensya, kaya nagpapatupad ang mga venue ng naka-target na pagsusuri; dapat pagbutihin ng mga publisher ang metadata. Namamana ng automated detection ang mga depekto ng metadata na tinatrato nitong ground truth.

Lumilitaw ang mga epekto sa sukat ng AI writing sa ikalawang bibliometrikong pag-aaral. Sinuri nina [[ai-assisted-writing-research-teams|Wang et al. (2026)]] ang 147,074 publikasyon mula sa PLoS at mga journal sa portfolio ng Nature mula 2020 at iniugnay ang AI-assisted writing sa mas maliit at mas batang mga pangkat. Sa sukdulang paglilipat mula walang tulong tungo sa buong tulong ng AI, 22.1% na mas maliit ang laki ng pangkat sa PLoS at 45.5% sa Nature (Poisson β = −0.250 at −0.607, kapwa p < 0.01).

Hindi halatang humina ang epekto. Humigit-kumulang 7.34% ng AI-assisted na papel sa PLoS at 7.40% ng sa Nature ang umabot sa nangungunang 5% ng FWCI, mas mataas sa dalawang grupong paghahambing na isinulat ng tao, at ipinakita ng mga tugmang paghahambing ang 3.0% at 2.7% na mas mataas na probabilidad ng top-5% FWCI (kapwa p < 0.01). Obserbasyonal ang datos, kaya tinatanggihan ng mga may-akda ang malakas na kausal na pag-aangkin.

## Mga persistenteng agent sa kapaligiran ng pananaliksik

Lampas sa isahang prompt, inilalagay na ang mga persistenteng agent sa mismong workspace ng pananaliksik. Iniulat ni [[persistent-ai-agents-academic-research|Alzahrani (2026)]] ang isang 115-araw, isang-mananaliksik na case study ng isang agent na may matibay na memorya, lokal na file, panlabas na kasangkapan, naka-iskedyul na routine, at mga delegadong papel, na tumatakbo sa workspace ng isang physician-scientist.

Malaki ang mga deskriptibong kinalabasan. May 75,671 de-duplicated na talaan ang mababawing telemetry ng pangunahing agent sa 96 aktibong araw, isang aktibong-araw na proporsyon na 0.835; may 502 file na may kaugnayan sa memorya, 17 naka-configure na direktoryo ng agent, at 57 skill file ang workspace. May 627 model-completed na kaganapan at 73,950,305 naitalang token ang isang mahigpit na 25-araw na subset ng Mayo, kung saan 82.9% ay cache read, na may humigit-kumulang US\$1,961 na naobserbahang gastos ng sistema.

Ang pangunahing ambag ng pag-aaral ay isang balangkas ng pagsukat — PARE-M — na binuo dahil hindi nakikita ng episodic na [[benchmark|benchmark]] ang mga kinalabasang dapat suportahan ng isang persistenteng agent, tulad ng pamamahala at gastos sa bawat artefakto. Ang sentral na negatibong natuklasan nito ay hindi ipinakita ng pinagsama-samang dami ng interaksyon ang pagbaba ng input ng tao: habang nadaragdagan ang memorya at mga pamamaraan, lumawak ang saklaw ng delegadong gawain, kaya ang pinakamalakas na padron ay paglawak ng kakayahan kaysa napatunayang paghalili sa paggawa.

Ang mga limitasyon ay ang inaanyayahan ng isang self-observed na kaso. Isang mananaliksik ang gumagamit, taga-disenyo, pinagmulan ng datos, analista, at benepisyaryo, na walang control group, walang baseline period, at walang independiyenteng coder para sa mga kaganapan sa pamamahala.

## Mga simuladong mag-aaral bilang instrumento ng pananaliksik at ebalwasyon

Sinasaklaw ng [[simulating-students|Simulasyon ng mga mag-aaral]] ang teknik at ang penomeno: kung paano bumuo ng isang sintetikong mag-aaral na sapat ang katapatan ng kalagayan ng kaalaman at mga pagkakamali upang humalili sa isang tao. Ang parehong kagamitan ay nagsisilbing instrumento ng pananaliksik at ebalwasyon: kung *para saan* ang isang sintetikong mag-aaral kapag kailangang subukan ang isang interbensyon, isang instrumento, isang benchmark, o isang tutor sa isang sukat o sa mga kondisyong hindi kayang ibigay ng totoong mga mag-aaral.

Ang pinakamalinaw na gamit ay ang pagtasa sa isang tutor sa paglipas ng panahon. Inilagay nina [[educlaw-bench-pedagogical-llm-agents-2026|Lee et al. (2026)]] ang isang agent tutor sa 30-araw na ugnayan sa isang simuladong mag-aaral na ang mastery, mula sa isang [[knowledge-tracing|knowledge tracing]] na modelong sinanay sa datos ng totoong mag-aaral, ang nagtutulak sa mga sagot nito. Sa pagtasa sa 10 agent adapter, nag-plateau ang bawat adapter sa loob ng 5–10 araw, malayo sa isang ideal-learning na reperensya, isang resultang hindi kayang maabot ng isahang-sesyong ebalwasyon. Sumasandal sa dayagonal ang isang pagsusuri sa kalibrasyon laban sa naobserbahang katumpakan ng probe (ECE 0.049, Brier 0.033 sa 1.19 milyong pagtatangka).

Ang katapatan ang paunang kondisyon, at nasusukat ito. Iniulat nina [[beagle-grounded-learner-emulation-2026|Wang et al. (2026)]] ang behavioral divergence mula sa totoong mag-aaral na DKL = 0.31 laban sa 0.53 ng pinakamahusay na baseline, at sa isang Turing test na may 71 rater, ang mga trace nito ay estadistikang hindi makikilala sa totoong datos ng mag-aaral (52.8% katumpakan, d′ = 0.15). Ang kabiguang dapat iwasan ay competency bias: masyadong mahusay lutasin ng mga na-prompt na modelo ang gawain upang humalili sa mga baguhan.

Ang kalagayan ng paniniwala ang bahaging madaling pekeng gawin. Ipinakita nina [[llm-student-simulation-misconception-faithfulness|Do, Sonkar at Sachan (2026)]] na sa pitong modelo mula 4B hanggang 120B parameter, iniwan ng mga simulator ang itinakdang [[misconceptions|maling kuru-kuro]] at muling nilutas mula sa panloob na kaalaman sa halos pare-parehong rate sa ilalim ng naka-target, hindi tugma, at henerikong feedback. Sinusukat nila ito sa isang Selective Flip Score at itinaas ang katapatan hanggang +0.56 sa pamamagitan ng pagsasanay, na siyang punto: ang [[prompt-engineering|pag-prompt]] ng isang persona ay hindi nagbubuo ng isang mag-aaral.

Nagsisilbi rin ang mga simuladong mag-aaral bilang kontroladong test bed para sa mga instrumento ng ebalwasyon mismo. Pinagtambal nina [[llm-judged-helpfulness-pedagogy-signal|Fan et al. (2026)]] ang bawat isa sa tatlong base ng tutor sa isang nakapirming mahinang simuladong mag-aaral sa ilalim ng pre-registered na protocol at natuklasang kakaunti ang [[pedagogy|pedagogikal]] na senyales ng mga general-purpose helpfulness rubric, na may pitong patakarang sumasaklaw sa 2.3 puntos ng tinasa na pedagogy sa loob ng 0.25-puntong banda ng tinasa na helpfulness. Sinundan ng mas kaunting independiyenteng gawain ng mag-aaral sa bawat base ang mga turn na nagsisiwalat ng sagot.

Sulit sabihin nang tuwiran ang pag-iingat: kasinghusay lamang ng simulator ang hatol ng isang [[simulation|simulator]], at tumatagilid ang saklaw nito tungo sa pinakamadaling mag-aaral.

## Pananaliksik ng praktisyoner: SoTL at pagsisiyasat sa silid-aralan

Ang pananaliksik ng praktisyoner ang hiblang pinakakaunti ang dokumentasyon sa ebidensya. Ang scholarship of teaching and learning at pananaliksik sa silid-aralan ay pagsisiyasat ng praktisyoner — isang guro na pinag-aaralan ang sariling kurso, madalas sa maliit na sukat, madalas bilang self-study — at hindi nagbibigay ang literatura ng sinuri na salaysay ng paggamit ng AI sa modong iyon.

Ang pinakamalapit na ebidensya ay katabi kaysa tuwiran. Nag-aaral maging mananaliksik ang mga postgraduate student sa [[dai-chan-responsible-genai-research-ai-literacy-2026|Dai at Chan (2026)]], hindi pinag-aaralan ang sariling pagtuturo. Nagsagawa ng pormal na interdisiplinaryong pagsusuri ang pangkat sa [[scaffolding-systematic-reviews-2026|Wang et al. (2026)]], hindi isang lokal na proyekto. Inilalarawan ng mga bibliometrikong pag-aaral ang mga disiplina at publisher, hindi ang mga silid-aralan.

Ang tapat na pahayag ay puwang kaysa natuklasan. Malamang laganap at halos hindi naidodokumento ang AI-assisted na pagsisiyasat ng praktisyoner; ang ilahad ang ebidensya sa automasyon ng pagsusuri at bibliometriko na para bang niresolba nito kung paano dapat gumamit ng AI ang isang lektor upang pag-aralan ang sariling pagtuturo ay labis.

Ang kayang dalhin sa kabila ay disposisyon kaysa resulta: pangalanan ang papel ng AI sa mga pamamaraan, panatilihing pantao ang mga desisyong nagbibigay-kahulugan, at iulat kung ano ang naiveripika at hindi.

## Ano ang hindi pa naitatag ng ebidensya

- **Walang tuwirang paghahambing.** Itinakda nina Martin et al. bilang gawain sa hinaharap ang paghahambing ng AI-assisted at tradisyonal na pamamaraan. Walang anchor article na nagpapakita na nagbubunga ng mas balidong konklusyon ang isang pamamaraang AI.
- **Manipis ang mga disenyo sa kabuuan.** Ang mga anchor ay isang panukalang balangkas, isang replektibong ulat ng isang pangkat, isang ulat ng workshop, isang pag-aaral na focus group, at obserbasyonal na bibliometriko. Wala ni isa sa mga ito ang [[rct|kontroladong pagsubok]] ng isang AI-assisted na pamamaraan.
- **Puwang sa pag-uulat, hindi awdit ng praktika.** Binabasa ng PRISMA-LLM ang katahimikan sa antas ng papel; ang isang workflow na walang ebalwasyon sa papel nito ay maaaring nabalidate pa sa ibang lugar.
- **Kulang ang representasyon ng pananaliksik ng praktisyoner.** Iilang pag-aaral lamang ang tumutukoy sa SoTL o pananaliksik sa silid-aralan, kaya hindi kayang pag-ugatan ng ebidensya ang mga pag-aangkin tungkol sa mga gurong nag-aaral ng sariling praktika.
- **Gumagalaw na target.** Mas mabilis bumuti ang mga kasangkapan kaysa sa publikasyon, kaya ang isang natuklasan tungkol sa workflow ng 2025 ay inilalarawan ang isang henerasyon ng mga sistema na maaaring wala nang ganoon ang anyo.

## Mga karaniwang maling kuru-kuro

- **"Pareho ang husay ng ebalwasyon sa mga papel na LLM at software."** Mula 2023, **38.0% ng mga papel na software at produkto ang walang iniulat na ebalwasyon, laban sa 9.3% ng mga papel na LLM**. Malaki ang puwang at sumasalungat ito sa palagay na hindi gaanong mahigpit na sinusubukan ang mas bagong tooling.
- **"Inaayos ng paghahati ayon sa gawain ang puwang."** **Nananatili ang puwang kahit hatiin**: sa pagsala at pagpili, umaabot sa **3.2 substantibong aytem ng ebalwasyon ang mga papel na software na may 39.3% na walang iniulat**, samantalang mas mataas ang average ng mga papel na LLM. Isang sistemang katangian ng klase ng papel ang pagkakaiba, hindi ng gawain.
- **"Nangangahulugan ang positibong ebalwasyon na naabot ng workflow ang bar na nilalayon nito."** Sa **118 papel na LLM na puro positibo ang ebalwasyon, 52% pa rin ang nag-ulat ng kahit isang alalahanin na hindi umabot ang workflow sa bar na hinihingi ng papel nito**. Kalahati ng mga positibong ebalwasyon ay naglalaman ng sariling pagtanggi.

## Sanggunian

Martin, P. P., Rost, M., Koenen, J., & Graulich, N. (2026). [Amid an Epistemic Iteration: How AI Methodologies May Transform the Nature of Science Education Research](https://doi.org/10.1007/s11191-026-00789-7). *Science & Education*.

Wang, X., Dadashipour, F., Basori, Maeda, Y., & Richardson, J. C. (2026). [Scaffolding systematic reviews in learning design and technology through mentoring and AI integration](https://doi.org/10.1007/s11423-026-10629-8). *Educational Technology Research and Development*.

Dai, W., & Chan, C. K. Y. (2026). [Shaping responsible GenAI use in research through AI literacy-oriented guidelines: Insights from postgraduate students](https://doi.org/10.1186/s41239-026-00609-6). *International Journal of Educational Technology in Higher Education, 23*, 33.

Denny, P., Barbre, G., Blake, M., Hua, Y. C., Leinonen, J., Luxton-Reilly, A., Prather, J., & Reeves, B. N. (2026). [Testing Our Foundations: Citation Trends, Errors, and Emerging Hallucinations in the Computing Education Literature](https://arxiv.org/abs/2609.16574). arXiv preprint.

Zabaleta, M., & Lin, B. (2026). [PRISMA-LLM: An Empirical Reporting Framework for AI-Assisted Systematic Reviews](https://arxiv.org/abs/2609.11559). arXiv preprint.

Liu, Y., Arguello, J., Hoeber, O., et al. (2026). [Report on CHIIR 2026 Workshop on Generative AI and Academic Search (GAI&AS)](https://arxiv.org/abs/2606.08936). *ACM SIGIR Forum*.

Alzahrani, A. H. (2026). [Persistent AI Agents in Academic Research: A Single-Investigator Implementation Case Study](https://arxiv.org/abs/2605.26870). arXiv preprint.

Wang, H., Zhang, M., Bu, Y., Zhao, S. X., & Liu, M. (2026). [Smaller, Younger, and More Impactful: How AI-Assisted Writing Transforms Research Teams](https://arxiv.org/abs/2605.27404). arXiv preprint.

Lee, U., Lee, S., Jeong, Y., Lee, E., Shin, M., & Kwon, H. (2026). [EduClaw-Bench: A Long-Horizon Benchmark for Pedagogical LLM Agents with Simulated Learners](https://arxiv.org/abs/2608.03206). arXiv preprint.

Wang, H. D., Cohn, C., Xu, Z., Guo, S., Biswas, G., & Ma, M. (2026). [BEAGLE: Behavior-Enforced Agent for Grounded Learner Emulation](https://arxiv.org/abs/2602.13280). arXiv preprint.

Do, H., Sonkar, S., & Sachan, M. (2026). [Simulating Students or Sycophantic Problem Solving? On Misconception Faithfulness of LLM Simulators](https://arxiv.org/abs/2605.12748). arXiv preprint.

Fan, S., Deng, B., Xu, M., Liu, J., & Zhang, H. (2026). [Rethinking LLM-Judged Helpfulness as a Pedagogy Signal: A Pre-Registered Audit Across Tutor Models](https://arxiv.org/abs/2607.28128). arXiv preprint.
