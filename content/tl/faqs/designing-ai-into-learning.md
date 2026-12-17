---
title: "Paano Dapat Idisenyo ang AI sa Karanasan sa Pagkatuto?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-03T01:45:00-05:00"
type: faq
connected_faqs: [designing-educational-ai-software, developing-ai-tutor]
connected_resources: [ai-ready-learning-pathways, teaching-ai, georgia-tech-academic-ai-playbook]
connected_podcasts: [friction-is-your-friend]
connected_videos: [ai-adapted-learning-designer]
weight: 72
audience: [instructional designers, instructors]
foundations: [learning-design, reducing-ai-misuse]
pedagogy: [active-learning, pedagogy, scaffolding]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: revision
    date: "2026-12-05"
    agent: hermes-agent
translation_of: "faqs/designing-ai-into-learning"
source_updated: "2026-12-16T11:29:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

May linyang nakasulat na "gawaing AI" sa balangkas ng module at walang makapagsabi kung ano ang pinapalitan nito. O kaya ay hiniling ng isang instruktor na magdagdag ng [[conversational-ai|chatbot]] sa isang kursong gumagana na, at ang trabaho mo ay ilagay ito nang hindi nasisira ang bahaging nagpapaandar sa kurso.

Magsimula sa layunin ng pagkatuto at sa gawaing gumagawa nito. Ang iisang modelo ay maaaring maging scaffold, katuwang sa [[socratic-method|Socratic]] na pagtatanong, mambabasa ng mga draft, [[simulation|simulasyon]], o makinang sumasagot, at kung alin sa mga ito ang makukuha mo ay nakadepende sa disenyo at hindi sa modelo. Pangalanan ang mode na itinatayo mo, ilagay ang pagtatangka ng mag-aaral bago lumitaw ang anumang tulong, at panatilihin ang hindi bababa sa isang ruta sa kurso na tumatakbo nang walang kasangkapan.

## Ang maikling bersyon

**1.** Isulat ang pangungusap tungkol sa kaya nang gawin ng mga mag-aaral pagkatapos nang wala ang kasangkapan, at suriin ang bawat tampok ng AI laban dito.

**2.** Isaayos ang pagkakasunod-sunod ng interaksyon: nagtatangka ang mag-aaral, sumusuporta ang AI, sinusuri o nirebisang mag-aaral, nagpapakita ng pag-unawa ang mag-aaral.

**3.** Pangalanan ang mode sa hagdan ng ICAP. Ang bypass at scaffold ay maaaring ang iisang kasangkapan sa magkaibang baitang.

**4.** Ilagay ang AI kung saan may inilaan nang tiyak na gawain ang pagkakasunod-sunod ng kurso, hindi sa dulo bilang pabuya.

**5.** Ipagkait ang kasangkapan habang binubuo ang isang kakayahan, pagkatapos ay ibalik ito sa checkpoint na hindi kayang dayain ng mag-aaral.

## Magpasya kung ano ang kaya ng mag-aaral nang wala ang kasangkapan

Ang konseptong [[pedagogy|Mga Pedagohiya at Estratehiya sa Pagtuturo]] ang nagbibigay ng pagsubok: pinapanatili ba ng konfigurasyon ang gawaing gumagawa ng inilaang pagkatuto? Sagutin iyon sa papel, bago pa pumili ng tampok ang kahit sino.

Isinasaad ng [[finkelstein-principled-ai-education-2025|The Principled AI Education Framework]] ang pangkalahatang tuntunin: dapat palakasin ng teknolohiya, at hindi alisin, ang mga kakayahang pantao na nilalayong buuin ng edukasyon. Kapag isinulat bilang pagsubok para sa isang module, nangangahulugan ito ng pagpapangalan sa kakayahan, pagpapangalan sa gawaing bubuo rito, at pagtatanong kung nasa loob ng gawaing iyon ang AI o sa tabi nito.

Gamitin ito sa bawat gawain at hindi isang beses sa bawat kasangkapan. Sa apat na kaso para sa mga guro, sabay na nangyari ang automasyon at ang pagpapalakas: nanatili ang pagpapalit sa loob ng may hangganang analitikong subtask, at lumitaw ang pagpapalakas sa ginawa ng guro sa output, kaya nagagawa ng iisang kasangkapan na i-automate ang isang hakbang at palakasin ang iba ([[horvers-hybrid-intelligence-automation-augmentation-2026|Horvers et al. (2026)]]).

## Ilagay ang pagtatangka bago ang tulong

Ang default na pattern na nananatili kahit makipagtagpo sa totoong klase: **nagtatangka ang mag-aaral, sumusuporta ang AI, sinusuri o nirebisang mag-aaral, nagpapakita ng pag-unawa ang mag-aaral.**

Sa pagsasagawa, nangangahulugan itong humingi ng paunang prediksiyon o solusyon bago lumitaw ang anumang tulong, at mas piliin ang mga tanong, hint, halimbawa, kontra-argumento at [[feedback|feedback]] kaysa agarang pagbibigay ng sagot. Panatilihin ang [[productive-failure|produktibong pagkabigo]] kung saan nakakatulong ito sa pagkatuto. Kailanganin ang beripikasyon ng mahahalagang pahayag, isama ang paliwanag at [[learning-by-teaching|teach-back]], at dahan-dahang alisin ang suporta habang lumalaki ang kakayahan. Magtira ng ilang gawaing walang AI upang matimbang ng mga mag-aaral kung ano ang kaya nilang gawin nang mag-isa.

Inirerekomenda ng sintesis na [[reducing-ai-misuse|Pagbabawas ng Maling Paggamit ng AI]] ang parehong hugis: mag-isip muna, AI ang sumunod, at pagkatapos ay magnilay, kasama ang sadyang mga checkpoint ng pagsusuri.

## Idisenyo para sa tanong na itinatanong ng mag-aaral

Ang tutor na sumasagot ay hindi pa tutor na tinatanong. Sa 112 kusang tanong mula sa 18 undergraduate na nagtatrabaho kasama ang isang LLM tutor sa thermodynamics, ang mga tanong na sumama sa pinakamalalim na diyalogo ay mga monitoring move, mga pagsusuri sa sariling pag-unawa sa gitna ng solusyon, at sila ang bumubuo ng 11 sa 13 tugon sa pinakamataas na antas ng uptake, samantalang bihira ang mga retrospektibong tanong sa ebalwasyon (7 sa 112) at hindi kailanman umabot doon ([[kim-student-questioning-physics-tutoring-2026|Kim at Jho, 2026]]). May dalawang aral sa disenyo na sumusunod. Ang pinakakaraniwang tanong ay tungkol sa mga kondisyon ng problema kaysa sa pagpapatupad nito (32.1%), kaya ang gawaing nagpipilit sa mga mag-aaral na magpasyahan ang mga palagay ay nagbibigay ng lugar para mangyari ang monitoring. At dahil 318 sa 648 na naitalang interaksyon ay walang anumang tanong ng mag-aaral, at tatlong mag-aaral ang gumawa ng 58% ng mga tanong na may kaugnayan sa problema, ang basta pagpapahintulot ng pagtatanong ay umaabot lamang sa minoryang nakikibahagi na: kailangang anyayahan ito ng tutor, sa isang punto ng desisyon bago ang landas ng solusyon o pagkatapos ng maling pagtatangka.

## Pangalanan ang mode na idinidesenyo mo

Binabago ng [[thermomix-genai-education-analogy-2026|analohiya ng kitchen machine nina Rummel, Nachtigall at Panadero]] ang tanong mula sa kung gumagamit ba ang mga mag-aaral ng [[generative-ai|generative AI]] tungo sa kung paano hinuhubog ng paggamit na iyon ang nagiging sila. Kapag inilapat sa [[icap-framework|ICAP]] at [[samr-model|SAMR]], nagbibigay ito ng isang hagdan. Ang lubos na pag-outsource ng isang takdang-aralin na walang rebisyon o [[critical-thinking|kritikal na pakikipag-ugnayan]] ay Passive substitution, at nanganganib itong magdulot ng [[cognitive-offloading|pagkawala ng kasanayan at labis na pag-asa sa kasangkapan]]. Ang [[prompt-engineering|pagpapino ng mga prompt]] at pagtatsek ng mga output ay nangangailangan ng [[prior-knowledge|paunang kaalaman]] at [[self-regulated-learning|self-regulation]], kaya Active ito o Augmentation. Ang paggamit ng AI upang mag-brainstorm, magbalangkas at sumuri ng orihinal na gawa ay Constructive o Modification. Ang AI bilang tunay na katuwang sa diyalogo para sa co-construction at adaptive na feedback ay Interactive o Redefinition.

Direkta ang implikasyon. Ang iisang kasangkapan ay bypass sa isang baitang at [[scaffolding|scaffold]] sa susunod, kaya dapat pangalanan ng dokumento ng disenyo ang inilaang mode.

## Ilagay ito kung saan may inilaang gawain ang pagkakasunod-sunod

Sinuri nina [[learning-paths-patterns-learning-design-2026|Divjak, Svetec at Horvat]] ang planadong pagkakasunod-sunod ng 29,064 na gawaing pagtuturo at pagkatuto sa 554 na kurso at nakakita ng nakikitang gramatika ng disenyo. Ang mga gawaing uri ng Acquisition ang pinakakaraniwang pasukan at pinakamalaking iisang uri, mahigit 20%. Sinusundan ng uri ng pagkatuto ang inilaang antas sa Bloom, kung saan bumababa ang Acquisition mula sa humigit-kumulang 50% sa antas 1 tungo sa humigit-kumulang 20% sa antas 6, at tumataas ang Production nang mahigit 20% sa antas 5 at 6. Ang pinakamalakas na transisyon sa datos ay Assessment tungo sa Discussion, sa 0.332.

Dalawang aral ang sumusunod para sa disenyo ng AI. Ilagay ang kasangkapan kung saan may inilaang uri ng gawain ang pagkakasunod-sunod. At dahil nagkumpol ang feedback kasama ang [[collaborative-learning|kolaborasyon]], [[group-work|gawaing pangkat]] at presensya ng [[teacher-role|guro]], sa mga istrukturang peer at sabayang (synchronous) dapat ikabit ang suporta ng AI, at hindi kung saan dapat itong pumalit.

## Idisenyo ang orasan, hindi lamang ang pagkakasunod-sunod

Itinuturing ni [[englmeier-ai-scaffolding-self-paced-learning-2025|Englmeier (2025)]] ang oras bilang disenyong scaffold at hindi katangian ng mag-aaral: may lingguhang allotment na humigit-kumulang 100 minuto ang isang kursong self-paced, na may target na malapit sa 20 minuto kada araw, mga paalalang may kamalayan sa oras, dashboard ng progreso, at maikling pagsusuring may 3 hanggang 12 tanong sa dulo ng bawat subkabanata. Malinaw ang baseline na sinasagot ng disenyong iyon: halos 25 porsiyento ng mahigit 600 mag-aaral ay nagsisimula lamang sa huling linggo, at 95 porsiyento sa grupong iyon ay bumabagsak.

Basahin ito bilang udyok sa disenyo at hindi bilang napatunayang epekto. Inihahambing ng papel ang isang huling kurso sa naunang kurso sa halip na magsagawa ng [[rct|kontroladong pagsubok]], kaya hindi maihihiwalay ang pagbuti sa pagbabago ng kohorte at paksa, at ang mga paalalang sapat kalakas upang ilipat ang oras ng pag-aaral ay tanong din sa [[privacy|privacy]] na kailangan mong sagutin sa syllabus.

## Magpasya kung ano ang ipagkakait, at kung kailan ibabalik

Inililipat ng [[refrain-amplify-genai-curriculum-2026|balangkas na "magtimpi, pagkatapos ay palakasin" nina Torres-Sahli at mga kasama]] ito sa antas ng programa. Ipagkait ang isang generative tool habang binubuo ang isang kakayahan, pagkatapos ay ibalik ito kapag kayang pangasiwaan ito ng mag-aaral, hatulan ang ibinabalik nito at panagutan ito, na may checkpoint na mahirap dayain sa bawat pagliko.

Pinamamahalaan ang mga device ng pamantayang pagbuo laban sa [[cognitive-offloading|offloading]]: pinapayagan kung saan sinusuportahan ang nakatuong gawain, ibinubukod kung saan nilalagas ang atensyon. Ginagawa nitong tanong sa [[curriculum-design|kurikulum]] at [[governance|pamamahala]] ang mga desisyon sa offloading, isang tanong na dumarating bago ang disenyo sa antas ng kurso at hindi pagkatapos.

## Tiyakin na totoo ang pagkakaayon

Nagbabala ang [[mcinnes-salvaging-constructive-alignment-genai-2026|pagsusuri ng diskurso nina McInnes at mga kasama]] sa 14 na piraso ng patnubay sa mas mataas na edukasyon na ang payong nakabalangkas sa kahusayan, tulad ng paggamit ng generative AI upang magbalangkas ng mga outcome, [[rubrics|rubric]] at outline ng kurso, ay gumagawa ng [[assessment|pagkakaayon]] na mukhang naaayon habang pinababayaan ang konstruktibong kalahati. Nagagawa ang mga outcome, gawain at pagtatasa bilang hiwa-hiwalay na aytem at hindi bilang magkakaugnay.

Ang lunas nila ay muling pagsasaayos ng pagkakasunod-sunod. Dapat unawain ng mga tagapagturo ang constructive alignment nang sapat upang pangasiwaan, usisain at tanggihan ang output ng AI bago ipaubaya ang anumang bahagi nito, dahil ang pagtanggap sa mukhang kapani-paniwala ay ang mismong pagkabigo sa pagsusuri na ipinagbababala ng mga instruktor sa mga mag-aaral. Kung saan ginagamit ang AI, itinataguyod nila ang mga sistemang may hangganan sa institusyon at [[rag|retrieval-augmented]] na naka-configure sa lokal na patakaran at pamantayan ng kalidad, at hindi sa generic na default na sinanay sa internet.

## Ano ang nagkakamali sa mga tagadisenyo ng instruksyon

Ang pagdaragdag ng AI ang itinuturing na interbensyon. Ang nagbabago sa pagkatuto ay ang gawaing ginagawa ng mag-aaral, at bahagi lamang ng tagpuan nito ang AI. Ang hint na tama ang pagkakalagay at ang sagot na tama ang pagkakalagay ay maaaring tumakbo sa iisang modelo at magbigay ng magkasalungat na pagkatuto.

Ang pagsulat ng pahintulot ang gawaing disenyo. Itinatakda ng pahintulot kung ano ang pinapayagan. Hindi nito itinatakda ang pagkakasunod-sunod, ang mode, o ang checkpoint, at ang tatlong iyon ang nagpapasya kung mabubuhay ang gawain.

Ang kahusayan ang layunin ng muling disenyo. Mabilis ang pagbalangkas ng mga outcome at rubric gamit ang modelo, at natuklasan ng pagsusuri sa 14 na dokumento na maaaring magmukhang naaayon ang resulta habang humihinto ang mga bahagi sa pagsuporta sa isa't isa.

## Ano ang mga sasabihin pabalik sa iyo

**"Gagamitin pa rin ito ng mga mag-aaral, kaya walang saysay ang magdisenyo sa paligid nito."** Gagamitin nga nila, at iyon ang argumento para tukuyin ang mode at ituro ito. Ang module na nagpapangalan sa mode ay nagbibigay sa mag-aaral ng bagay na maaaring sundin.

**"Wala kaming oras na muling isaayos ang isang buong kurso."** Kung gayon, muling isaayos ang isang module at isang pagtatasa. Ang pagliko ng magtimpi-pagkatapos-palakasin ay isang checkpoint, at ang mag-isip-muna na pagkakasunod-sunod ay tatlong tagubilin sa isang handout.

**"May [[guardrails|guardrails]] na ang tampok naming AI."** Kinukontrol ng guardrails ang sinasabi ng modelo. Hindi nila pinapasya kung nauna ang pagtatangka ng mag-aaral, kung nawawala ang suporta, o kung may rutang walang AI. Mga desisyon iyon sa disenyo ng iyong kurso, at hindi mga setting sa produkto.

## Ano ang gawin ngayong linggo

**1.** Isulat ang pangungusap tungkol sa pagganap nang walang tulong para sa module at ilagay ito sa ibabaw ng listahan ng gawain.

**2.** Markahan ang inilaang mode sa ICAP sa tabi ng bawat gawaing AI sa outline.

**3.** Ilipat ang isang gawaing AI upang mauna ang pagtatangka ng mag-aaral sa problema.

**4.** Pumili ng isang rutang walang AI sa module at lagyan ito ng label para sa mga mag-aaral.

**5.** Pangalanan ang isang pagliko kung saan ipinagkakait ang kasangkapan, at ang checkpoint na nagbabalik nito.

## Saan pumunta susunod

Dinadala ng [[learning-design|Instructional Design]], [[active-learning|Active Learning]] at [[scaffolding|scaffolding]] ang bokabularyo ng disenyo. Para sa mga default sa antas ng interaksyon na nagpapasya kung pinapanatili ng dinisenyong gawain ang pagkatuto, tingnan ang [[reduce-ai-cheating]] at [[redesign-assessment-ai-era]]. Sinasaklaw ng [[designing-educational-ai-software]] kung paano pinipigilan ng parehong mga prinsipyo ang software mismo, at isinasalin ng [[developing-ai-tutor]] ang mga ito sa arkitektura ng isang tutor.
