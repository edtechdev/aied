---
title: "Mga Teknolohiya (Technologies)"
created: "2026-12-14T14:18:18-05:00"
updated: "2026-12-14T14:18:18-05:00"
type: concept
foundations: [agentic-ai]
technology: [ai-technologies, educational-nlp, educational-robotics, generative-ai, knowledge-graph, llm, multimodal, prompt-engineering, rag, reinforcement-learning, simulation]
confidence: high
connected_concepts: [llm, generative-ai, multimodal, reinforcement-learning, educational-nlp, knowledge-graph, simulation, educational-robotics, agentic-ai, prompt-engineering, vibe-coding, rag, llm-training-and-fine-tuning, ai-ed-evaluation, benchmark, pedagogy, learning-theories, ai-literacy, adaptive-learning, personalized-learning]
connected_articles: [beyond-chatgpt-stem-ai-tool-mapping-2026, agentic-ai-education-scoping-review, genai-meta-analysis-programming-learning, cstutorbench-slm-tutors, educational-llm-alignment, eduguard-safe-rag-llm-tutor, hazra-safetutors-pedagogical-safety-2026, elbench-education-llm-benchmark-2026, teachy-mini-generative-social-robot-higher-ed-2026, benzion-ai-physics-simulations-virtual-lab, jaksic-engaging-high-school-teachers-ai-2025]
translation_of: "concepts/ai-technologies"
source_updated: "2026-12-11T21:48:23-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Mga Teknolohiya** — ang mga modelo, arkitektura, at pamamaraan na nagpapagana sa mga sistemang pang-edukasyon na AI, at ang payong konsepto para sa teknikal na sapin. Kung ang [[pedagogy|pedagohiya]] at [[learning-theories|mga teorya ng pagkatuto]] ay tungkol sa *paano nangyayari ang pagtuturo at pagkatuto*, at ang [[ai-ed-evaluation|ebalwasyon ng AI sa edukasyon]] ay tungkol sa *kung gumagana ba ang AI*, ang *teknikal* na hibla ay sumasaklaw sa mga sistemang AI ([[llm|malalaking modelo ng wika]], [[generative-ai|generative AI]], [[multimodal|multimodal na modelo]], [[educational-robotics|mga robot]]) at sa mga teknik na ginagamit upang buuin, kontrolin, at i-deploy ang mga ito ([[prompt-engineering|prompt engineering]], [[rag|retrieval-augmented generation]], [[reinforcement-learning|reinforcement learning]], [[educational-nlp|edukasyonal na NLP]], [[knowledge-graph|knowledge graph]], [[agentic-ai|agentic orchestration]]).

## Mga Tanong na Dapat Isaalang-alang

- Ang mahusay na pagtuturo ay hindi nangangailangan ng pagbuo ng isang LLM, ngunit ang mga pagpili sa modelo at retrieval sa ilalim ng isang kasangkapang AI ang nagtatakda pa rin kung ano ang kaya nitong gawin sa iyong silid-aralan. Ano ang isang paraan na maaaring tahimik na baguhin ng pinagbabatayang teknolohiya ng isang kasangkapang AI kung paano natututo ang iyong mga mag-aaral, kahit hindi mo kailanman nakita ang code?
- Karaniwang palagay na ang modelo ang buong kuwento — ngunit ang mga teknik tulad ng retrieval-augmented generation (RAG) at prompt engineering ay umiiral mismo upang kontrolin at i-ground ang output ng LLM. Bago magbasa pa, kapag hinihiling mo sa isang AI na 'maging mas tumpak' o 'gamitin ang pinagmulang ito', ano sa palagay mo ang tunay na nangyayari sa ilalim?
- Inilalarawan ang RAG bilang pangunahing teknik sa pagbabawas ng hallucination at pagpapabuti ng kaligtasan. Bakit sa palagay mo mas mahalaga para sa edukasyon kaysa, halimbawa, sa kaswal na chat ang pagkuha ng kaugnay na kaalaman upang 'i-ground' ang sagot ng AI — at ano ang maaaring masira kapag nabigo ang grounding na iyon?
- Ang mga teknikal na pagpili ay naglalaman ng mga palagay na pedagohikal: ang tutor na binuo sa Socratic prompting ay nangangatwiran kasama ng mga mag-aaral, samantalang ang modelong gumagawa ng sagot ay maaaring mag-abot lamang ng mga solusyon. May natatandaan ka bang kasangkapang AI na ginamit mo na tila 'nagpapalagay' ng isang partikular na pilosopiya sa pagtuturo — at tumugma ba iyon sa kung paano mo talaga gustong magturo o matuto?
- Higit pa sa hilaw na kawastuhan, dapat suriin ang mga sistemang AI sa pagiging maaasahan, pedagohiya, at katarungan. Anong headline metric ang pinaghihinalaan mong default ng karamihan (kabilang ang maraming edukador) kapag hinahatulan nila kung 'gumagana' ang isang kasangkapang AI, at bakit kaya mas nagtatago kaysa naglalantad ang metric na iyon?
- Inilalarawan ang agentic AI bilang paglipat ng AI 'mula sa kasangkapan na tumutugon sa prompt tungo sa aktibong katuwang.' Paano kaya mababago ng sistemang kusang nagsisimula at nag-oorganisa ng multi-step na workflow ang pananagutan mo, bilang instruktor o mag-aaral — at sino ang mananagot dito?

## Panimula

Tumatakbo ang [[ai-education|AI sa edukasyon]] sa isang tiyak na teknikal na stack, at mahalaga ang pag-unawa rito para sa [[teacher-role|mga edukador]] at mananaliksik kahit hindi sila mismo bumubuo ng mga sistema — dahil hinuhubog ng mga teknikal na pagpili kung ano ang kaya at hindi kayang gawin ng AI sa silid-aralan, ang mga panganib na dala nito, at kung paano ito susuriin. Sinasaklaw ng teknikal na sapin ang mga sistemang AI, ang mga teknik na nag-aangkop at kumokontrol sa mga ito, at kung paano ito konektado sa pedagohiya, pagtatasa, at ebalwasyon.

**Ano ang sinasaklaw ng termino.** Ang artificial intelligence ay tumutukoy kapwa sa isang larangan at sa isang uri ng mga sistema: software na gumagawa ng mga gawaing nauugnay sa kognisyong pantao — nagkaklasipika, naghuhula, gumagawa, nagpapasya — sa pamamagitan ng pagkatuto ng estadistikang pattern mula sa datos kaysa sa pagsunod sa mga tuntuning isinulat para sa bawat kaso. Nagsasalikop ang mga salita, at ang pagsasalikop na iyon ang kailangan ng isang practitioner. Ang artificial intelligence ang payong termino; ang [[machine-learning|machine learning]] ang subset na bumubuti mula sa datos; ang deep learning ay machine learning na binuo sa maraming-sapin na neural network; ang [[generative-ai|generative AI]] ang subset na gumagawa ng teksto, larawan, audio o code; at ang [[llm|malalaking modelo ng wika]] ang mga kasapi ng subset na iyon na gumagawa ng teksto. Ang pahayag tungkol sa "AI" sa isang silid-aralan ay halos palaging tumutukoy sa kasangkapang may LLM sa likod, samantalang ang artificial general intelligence — mga sistemang tutumbas o lalampas sa pagganap ng tao sa mga domain — ay naglalarawan ng hypothetical na hindi sinusubukan ng kasalukuyang pananaliksik sa edukasyon.

## Mga sistemang AI sa edukasyon

- **Malalaking modelo ng wika (LLM).** Ang komputasyonal na gulugod ng karamihan sa modernong [[ai-education|AIED]] — ang [[llm|mga LLM]] ay gumagawa ng tekstong tulad ng sa tao para sa tutoring, pagtatasa, at pagbuo ng nilalaman, at sila ang pinakabinabanggit na teknolohiya sa larangan. Iniaangkop ng [[llm-training-and-fine-tuning|pagsasanay at fine-tuning]] ang mga pangkalahatang LLM para sa gamit pang-edukasyon.
- **Generative AI.** Ang mas malawak na kategorya ng mga sistemang gumagawa ng teksto, code, larawan, at iba pang nilalaman — ang [[generative-ai|generative AI]] (pangunahing hinihimok ng mga LLM) ang teknolohiya sa likod ng kasalukuyang alon ng pananaliksik sa [[ai-education|AIED]]. Tingnan din ang [[multimodal|multimodal na modelo]] (teksto, larawan, audio) at [[simulation|simulation]].
- **Mga robot at [[embodied-learning|embodied]] na sistema.** Ang [[educational-robotics|mga robot sa edukasyon]] ay nagdaragdag ng embodied at madalas na [[community-of-inquiry|panlipunang presensya]] — mga programmable kit para sa [[computational-thinking|computational thinking]] at humanoid/social na robot para sa tutoring, [[storytelling-in-education|pagkukuwento]], at role-play. Ang robotics ay isang natatanging teknikal na hibla na sumasapaw sa [[agentic-ai|agentic AI]] at sa disenyong [[human-in-the-loop-ai|human-in-the-loop]].
- **Mga simuladong kapaligiran at remote lab.** Ang [[simulation|simulation]] at [[virtual-and-augmented-reality|immersive na kapaligiran]] ay nagbibigay ng pagsasanay na kung hindi ay magastos, mapanganib o hindi available; ang [[virtual-labs|virtual at remote na lab]] ang kaso sa laboratoryo, kung saan kailangang muling gawin ng software kapwa ang aparato at ang pangangatwirang dapat ituro ng aparato.
- **Mga sistemang nakabatay sa kaalaman.** Ang [[knowledge-graph|knowledge graph]] at [[educational-nlp|edukasyonal na NLP]] ay kumakatawan at nagpoproseso ng kaalaman sa domain, na lalong pinagsasama sa mga LLM para sa grounded at naipapaliwanag na tutoring.

Mas malayo ang nararating ng function-based na taxonomy sa [[educational-development|propesyonal na pagpapaunlad]] ng guro kaysa sa listahan ng arkitektura ng modelo. Inayos nina [[jaksic-engaging-high-school-teachers-ai-2025|Jaksic, Ansaf at Massey (2025)]] ang isang araw na workshop para sa siyam na guro sa high school sa paligid ng anim na pamilya ng aplikasyon ng AI — klasipikasyon, rekognisyon, memorya, paggawa ng desisyon, optimisasyon at prediksyon — bawat isa ay may katambal na aplikasyong ginagamit na ng mga guro, mula sa spam filtering hanggang credit scoring. Dumating ang mga guro na hati sa kung banta ba ang AI, na may 40% na nagsabing oo at 40% na hindi sigurado, at bawat kalahok ay nag-ulat na may natutuhan silang bago. Ang yunit ng organisasyon ay kung ano ang ginagawa ng sistema, na kayang makilala ng guro sa isang kasangkapan sa silid-aralan nang hindi alam kung paano ito sinanay.

## Mga teknik at pamamaraan

- **Prompt engineering.** Ang [[prompt-engineering|prompt engineering]] ay kung paano hinuhubog ng mga edukador at developer ang mga output ng LLM — ang pangunahing mekanismo kung saan isinasagawa ang offloading at kontrol sa mga interaksyon sa LLM.
- **Retrieval-augmented generation (RAG).** Iniuugat ng [[rag|RAG]] ang mga output ng LLM sa nakuhang kaalaman, na binabawasan ang hallucination at pinapabuti ang kawastuhan — pangunahing teknik para sa [[pedagogical-safety|ligtas]] na deployment pang-edukasyon.
- **Reinforcement learning.** Sinasanay ng [[reinforcement-learning|reinforcement learning]] ang mga agent na i-optimize ang asal sa paglipas ng panahon, ginagamit sa [[adaptive-learning|adaptive na sistema]] at [[game-based-learning|pagkatutong nakabatay sa laro]].
- **Agentic orchestration.** Ang mga sistemang [[agentic-ai|agentic AI]] ay nagpaplano at nagsasagawa ng multi-step na workflow — madalas na nag-oorganisa ng maraming espesyalisadong agent (tingnan ang [[agentic-ai|multi-agent system]]) — at binabago nito ang AI mula sa kasangkapan na tumutugon sa prompt tungo sa aktibong katuwang.
- **Nahuhuli ang educational agent stack sa frontier.** Nagmapa sina [[agentic-ai-education-scoping-review|Wang et al. (2026)]] ng 474 na pag-aaral at nakitang nangingibabaw ang GPT-series na modelo at LangChain samantalang halos wala ang governed tool orchestration, persistent memory, at long-horizon planning — at 138 lamang sa 474 (29%) ang kumuha mula sa teoryang pang-edukasyon.
- **Pagsasanay at pag-aangkop ng modelo.** Ang [[llm-training-and-fine-tuning|pagsasanay at fine-tuning ng LLM]], [[educational-llm-alignment|edukasyonal na alignment]], at [[cstutorbench-slm-tutors|pag-aangkop ng small language model]] ay ginagawang pang-edukasyon ang mga pangkalahatang modelo — ngunit inilalagay ng ebidensya ang [[rag|retrieval]] at [[prompt-engineering|prompting]] bago ang pagsasanay sa pagkakasunod-sunod ng desisyon, dahil mas mura ang isang mahusay na naka-ground na prompt kaysa sa isang inangkop na modelo.

## Paano konektado ang teknikal na sapin sa larangan

Hindi maihihiwalay ang teknikal na hibla sa iba pang tema ng larangan:

- **Pedagohiya:** ang mga teknikal na pagpili ay naglalaman ng mga palagay na pedagohikal — ang [[intelligent-tutoring|tutor]] na binuo sa [[socratic-method|Socratic prompting]] ay nangangatwiran kasama ng mga mag-aaral, samantalang ang modelong gumagawa ng sagot ay maaaring mag-default sa direktang pagbibigay (tingnan ang [[pedagogy|mga pedagohiya at estratehiya sa pagtuturo]]).
- **Pagtatasa at ebalwasyon:** tinutukoy ng [[ai-ed-evaluation|ebalwasyon ng AI sa edukasyon]] at [[benchmark|mga benchmark]] kung talagang gumagana ang mga sistemang AI; ang [[assessment|pagtatasa]] at [[automated-assessment|awtomatikong pagtatasa]] ay gumagamit ng teknikal na stack upang magmarka at gumawa.
- **Responsableng paggamit:** sentral ang mga teknikal na pamamaraan sa [[reducing-ai-misuse|pagbabawas ng maling paggamit ng AI]] — ang [[rag|RAG]] grounding, [[guardrails|guardrails]], [[prompt-engineering|prompt engineering]] na [[scaffolding|iskapolda]], at [[human-in-the-loop-ai|pangangasiwa ng tao]] ang humuhubog kung sinusuportahan o pinapahina ng AI ang pagkatuto ([[cognitive-offloading|cognitive offloading]], [[hallucination-risk|panganib ng hallucination]]).

**Nakatuon ang pansin ng pananaliksik sa makitid na hiwa ng ecosystem ng kasangkapan.** Sa pagmamapa ng 85 kasangkapang AI laban sa literatura ng STEM at inhinyeriya, nakita nina [[beyond-chatgpt-stem-ai-tool-mapping-2026|Terkowsky et al. (2026)]] na 36 lamang ang nakikita sa pananaliksik sa kabuuan at ang [[conversational-ai|conversational AI]]/LLM ang bumubuo ng 73.7% ng 927 koneksyong papel–kasangkapan, na may 23 publikasyon sa isang matatag na konteksto ng laboratoryo.

## Mga implikasyon para sa AI sa edukasyon

- **Sinusuportahan ng teknikal na literasi ang kritikal na paggamit:** nakakatulong ang pag-unawa sa pinagbabatayang mga modelo at teknik upang magamit nang mahusay at masuri nang kritikal ng mga edukador at mag-aaral ang AI (tingnan ang [[ai-literacy|AI literacy]]).
- **Piliin ang teknolohiya ayon sa intensyong pedagohikal:** dapat sumunod ang sistema at teknik ng AI sa [[pedagogy|estratehiya sa pagtuturo]], hindi ang kabaligtaran.
- **Suriin ang teknikal na sapin:** tinatasa ng [[ai-ed-evaluation|ebalwasyon ng AI sa edukasyon]] at ng pananaliksik sa [[benchmark|benchmark]] ang mga sistemang AI sa pagiging maaasahan, pedagohiya, at [[equity-in-ai-education|katarungan]], hindi lamang sa headline accuracy.
- **Bahagi ng stack ang mga robot at agent:** pinalalawak ng [[educational-robotics|embodied]] at [[agentic-ai|agentic]] na sistema ang teknikal na repertwar lampas sa teksto — at may sarili silang pagsasaalang-alang sa disenyo at kaligtasan.

## Mga karaniwang maling kuru-kuro

**"Ang modelo ang buong kuwento."** Ang mga teknik tulad ng retrieval-augmented generation at prompt engineering ay umiiral mismo upang kontrolin at i-ground ang output ng isang LLM, at madalas na ang arkitektura sa paligid ng modelo ang nagtatakda kung magagamit ito sa isang silid-aralan. Kayang magkaiba nang lubos sa pagiging maaasahan ang dalawang sistemang nakabatay sa parehong modelo dahil sa nakapaligid dito.

**"Naitatag na ang teknikal na maturity ng larangan."** Manipis ang mapa kung saan mahalaga ito: sa **474 na pag-aaral**, nangingibabaw ang GPT-series na modelo at LangChain samantalang **halos wala ang governed tool orchestration, persistent memory, at long-horizon planning**, at **138 lamang sa 474 (29%)** ang kumuha mula sa teoryang pang-edukasyon. Mas makitid nang malaki ang stack na ginagamit kaysa sa stack na kailangan ng larangan.

**"Ang mga teknikal na pagpili ay negosyo ng teknologo, hindi ng edukador."** Kayang maging mahusay na edukador nang hindi marunong bumuo ng LLM at hinuhubog pa rin ng iyong mga teknikal na pagpili kung ano ang kaya at hindi kayang gawin ng AI sa iyong silid-aralan. Kung iniuugat ng isang sistema ang mga sagot nito sa materyal ng kurso ay isang desisyong may mga bunga sa pedagohiya na kailangang gawin ng isang tao.

**"Ang mas may kakayahang modelo ang tutugon sa mga puwang ng larangan."** Ang orchestration, memorya at long-horizon planning ay mga problemang arkitektural kaysa kakayahan — ang dokumentadong kawalan ay ng mga sistemang namamahala sa sarili nilang paggamit ng kasangkapan sa paglipas ng panahon, na hindi kayang ibigay ng mas mahusay na modelo nang mag-isa.
