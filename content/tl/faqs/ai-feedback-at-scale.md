---
title: "Paano Makakatulong ang AI Upang Makapagbigay Ako ng Mas Mabuting Feedback sa Malaking Sukatan?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-02T20:30:00-05:00"
connected_faqs: [writing-instruction-ai-best-practices, checking-whether-educational-ai-works, ai-save-instructor-time]
connected_videos: [ai-in-the-feedback-loop, demystifying-ai-grading]
connected_podcasts: [compressed-to-the-middle, correct-answer-trap]
weight: 70
type: faq
technology: [human-in-the-loop-ai]
assessment: [ai-feedback-quality, automated-assessment, feedback, feedback-literacy, formative-assessment]
methods: [mixed-methods-research, meta-analysis-systematic-review]
research_method: [experiment]
audience: [instructors, assessment designers, assessment professionals]
level: [higher ed, secondary]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/ai-feedback-at-scale"
source_updated: "2026-12-02T10:36:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ikaanim na linggo na. May bunton ka ng mga draft, isang [[rubrics|rubrik]] na pinaniniwalaan mo, at lumalaking hinalang nilalapitan lamang nang mabilis at nakakalimutan ang isang katlo ng mga komento mo. May kasamahan kang nagbanggit na may kasangkapang nagkomento na ngayon sa bawat draft sa loob ng isang oras. Kailangan ng pulong ng departamento ng sagot: upgrade ba ito, o mas mabilis na paraan ng paglikha ng tekstong walang binabasa?

Narito ang maikling sagot: may lugar ang feedback ng AI sa saklaw, pagiging napapanahon at konsistensya, sa loob ng makitid na banda. Ang gawaing pangwika sa antas ng copy-editing at ang unang pass ng komentong ginagabayan ng rubrik ay sulit i-automate. Ang abot ang murang bahagi. Sa isang cluster-randomized na eksperimento sa 1,176 mag-aaral sa unang taon ng kolehiyo, natalo ng reflective at hybrid na disenyo ang direktang AI critique sa naantalang [[transfer-of-learning|transfer]] na walang AI. Sa isang randomized na eksperimento sa sanaysay sa 70 mag-aaral, walang mas mabuting rebisyon ang nalikha ng mas mataas ang rating na feedback ng AI kaysa sa feedback ng isang bihasang [[teacher-role|guro]]. Ang ginagawa ng mag-aaral sa komento ang nagpapasya sa kinalabasan, at ang [[feedback-literacy|literasi sa feedback]] ang naghihiwalay sa mga mag-aaral na nakikinabang sa mga kumokopya.

## Ang maikling bersyon

**1.** Magpasya kung ano ang ituturing na tagumpay bago ka mag-pilot ng anuman: kalidad ng rebisyon at naantalang performance na walang tulong, hindi ang pagiging matatas ng mga komento.

**2.** Ihiwalay ang sarili mong mga komento sa mga pag-aayos sa antas ng wika at mga paghuhusga sa antas ng pag-iisip. Ang unang kategorya lamang ang kandidato sa automation.

**3.** Isunod-sunod ang mga pinagmulan. Pagtatasa sa sarili muna, [[peer-assessment|feedback mula sa kapwa]] ikalawa, AI critique ikatlo. Ang dalawang pinagmulang magkatabi ay nagbubunga ng pasibong pagtanggap.

**4.** Ibigay sa modelo ang rubrik mo at ipagawa ang pangangatwiran nang hakbang-hakbang. Ang hubad na instruksyon ay nagbubunga ng generic na output.

**5.** Panatilihin sa tao ang huling mensahe, ang tono at anumang nagiging rekord.

**6.** Isama sa budget ang mga oras na gugugulin mo sa pagbura at pagkakalibrate, at ihambing sa mga oras na napalaya mo.

## Magpasya kung ano ang tagumpay bago ka mag-pilot ng anuman

Ang nakakaakit na metric ay ang kalidad ng isinulat ng modelo. Ito rin ang metric na nanlilinlang.

[[farrokhnia-genai-feedback-student-revisions-2026|Farrokhnia et al. (2026)]] ay nag-randomize ng 70 mag-aaral na nagsusulat ng argumentatibong sanaysay sa wikang Persiyano sa tatlong grupo. Ang [[prompt-engineering|chain-of-thought prompting]] ay nagbunga ng makabuluhang mas mataas ang rating na feedback (M = 12.90) kaysa sa zero-shot prompting (M = 11.25, p = .01) at kaysa sa isang bihasang gurong tao (M = 11.20, p = .008). Hindi makabuluhang mas marami ang nirebisang sanaysay ng grupong chain-of-thought kaysa sa grupong may feedback mula sa guro, na tumanggap ng maihahambing na pakinabang. Mas mabubuting komento, parehong rebisyon. Kung kalidad ng komento ang pamantayan mo sa tagumpay, tagumpay ang dating ng pag-aaral na iyon. Kung ang nirebisang bahagi ng sanaysay, hindi.

May dalawa pang senyales na nagpapaganda ng tingin sa isang pilot na malayo na ang naging takbo, kaya itakda ang mga ito nang maaga. Isa ang kasiyahan ng mag-aaral. Sa pilot ng Deakin sa buong unibersidad na iniulat nina [[tubino-adachi-ai-automated-feedback-literacy|Tubino at Adachi (2022)]], kasabay ng positibong average na rating ang mga error na itinuro mismo ng mga mag-aaral, kaya hindi ebidensya ng katumpakan ang isang survey na nakangiti. Ang isa pa ay ang paggamit. Opsyonal ang kasangkapan sa Deakin, at ang paggamit ay may average na humigit-kumulang 13% ng mga undergraduate at 12% ng mga postgraduate kahit halos 4,000 mag-aaral ang may access. Mas ginamit ito ng mga proactive at mataas ang performance na mag-aaral. Iyon ang binibili ng paggawa ng kasangkapang magagamit.

Ang outcome measure na nananatili ay kalidad ng rebisyon kasama ang naantalang performance na walang AI. Ang maraming resubmission sa parehong araw ay magagamit na bakas kung nakilahok man lamang ang mag-aaral. Hindi ito ebidensyang may natutunan.

## Ihiwalay ang mga komento mo bago mo i-automate

Kunin ang huling set ng mga komento mo at hatiin sa dalawa: mga pag-aayos sa pangungusap, at mga paghuhusga tungkol sa pag-iisip. Sinasabi sa iyo ng hati kung ano ang i-automate, at mas makitid ito kaysa sa ipinapahiwatig ng mga vendor.

Tumakbo ang pilot ng Deakin noong 2021 gamit ang AI automated feedback tool ng FeedbackFruits sa 29 unit at halos 4,000 mag-aaral. Gumagana ito sa micro-level na tampok ng teksto: haba ng pangungusap, bantas, gramatika, estruktura ng teksto. Sinusuportahan niyon ang yugto ng copy-editing, kung saan itinatakda ng instruktor ang mga parameter, ginagamit ng mag-aaral ang kasangkapan nang mag-isa, at dumarating ang feedback nang napapanahon upang makilos. Ang paghahati ng trabaho ang lumalaki, hindi ang modelo.

Nasa mga komentong naghuhusga ang mga paraan ng pagkabigo. Kinolekta nina [[learner-centered-feedback-ai|Aldino et al. (2026)]] ang mga problema sa panig ng instruktor mula sa 21 guro sa mas mataas na edukasyon: hindi pantay na tono (n = 7), posibleng maling impormasyon (n = 5) at mga isyu sa tiwala (n = 5). Napunta ang pagsisikap nila sa rebisyon sa pagbura ng labis na papuri at generic na mungkahi kaysa sa pagdaragdag ng nilalaman. Ang listahang iyon ang trabaho mo sa pagsusuri, at doon napupunta ang mga oras.

## Isunod-sunod ang mga pinagmulan kaysa ipagpatong-patong

Ang pinakamalakas na ebidensya sa disenyo ay nagmumula sa isang multisite, cluster-randomized at longitudinal na field experiment: 1,176 undergraduate sa unang taon sa 48 seksyon sa 4 unibersidad at 3 domain ng [[stem-education|agham]], na random na inilagay sa antas ng seksyon sa peer-only, direct GenAI, reflective GenAI at hybrid na kondisyon ([[genai-feedback-design-multisite-experiment|Ateş, 2026]]).

Inihiling ng reflective na kondisyon ang pagtatasa sa sarili bago ang AI critique. Sa hybrid na kondisyon, pagtatasa sa sarili, pagkatapos feedback mula sa kapwa, pagkatapos GenAI critique. Ang hybrid ang nagbunga ng pinakamataas na pagtaas sa kalidad ng argumento at pinakamalinaw na kalamangan sa konseptwal na pagkatuto. Kapwa nagbunga ang reflective at hybrid ng mas malakas na pagtanggap ng feedback at mas maraming [[self-regulated-learning|self-regulated learning]] kaysa sa direktang GenAI, at kapwa nalampasan ito sa naantalang transfer na walang AI. Itinaas nga ng direktang GenAI ang agad na kalidad ng argumento nang higit sa feedback ng kapwa, iyon ang kalamangan nito, at ginawa ito nang may mas mahinang transfer.

Ipinaliliwanag ng mekanismo kung bakit mas mahalaga ang pagkakasunod-sunod kaysa sa kasangkapan. Inaanyayahan ng direktang critique ang pasibong pagtanggap: binabasa ng mag-aaral ang hatol at inilalapat ito. Pinipilit ng reflective at hybrid na disenyo ang mag-aaral na bigyang-kahulugan ang komento, ihambing ito sa mga pamantayan, husgahan ang kaugnayan nito at pagkatapos ay magrebisa. Mas nakasalalay ang halagang pang-edukasyon sa kung pinapanatili ng kapaligiran ng feedback ang [[agency|kakayahan ng mag-aaral na kumilos]] at ang [[evaluative-judgment|evaluative judgment]] sa panahon ng rebisyon kaysa sa access sa AI.

May sariling lugar sa sunod-sunod ang feedback mula sa kapwa. Nagpatakbo sina [[scaffolding-srl-feedback-genai-human-peers|Gu, Chen at Yan (2026)]] ng dalawang magkatulad na klase sa Ingles (N = 118 undergraduate sa unang taon sa Tsina; GenAI n = 56, kapwa n = 62) sa tatlong siklo ng [[self-assessment|pagtatasa sa sarili]] sa isang semestre. Bahagyang napabuti, ngunit makabuluhan, ng GenAI [[scaffolding|scaffolding]] ang literasi sa feedback kaysa sa pagsusuri ng kapwa tao (ANCOVA p = 0.049, ηp² = 0.03). Paulit-ulit na pinino ng mga mag-aaral sa GenAI ang mga prompt at beripikado o hinamon ang maling output. Pinili ng mga mag-aaral sa grupong kapwa ang mga pinagmulan ayon sa panlipunang kaginhawahan at nailihis ang kanilang evaluative judgment ng friendship bias. Nanatili ang natatanging halaga ng pagsusuri ng kapwa para sa kamalayan sa mambabasa, kaya iminumungkahi ng mga may-akda ang multi-stage na disenyong may anonymous na feedback mula sa kapwa kaysa sa isang kapalit.

Maliit ang kalamangan ng Gu et al., at binasa nila ito bilang totoo ngunit hindi nagbabagong nag-iisa. Ang teacher scaffolding, mga patnubay sa prompt at worksheet ang gumanap ng suportang trabaho.

Maaaring mas mahalaga ang orasan kaysa sa pinagmulan. Sa 391 mag-aaral sa sekondarya sa Alemanya, walang makabuluhang pagkakaiba ang feedback na isinulat ng guro at ng LLM sa mga rebisyon, sa susunod na pagsulat, sa oras sa gawain o sa persepsyon; nakahilig ang Bayesian posterior sa feedback ng guro sa susunod na pagsulat ngunit pinanatili ang isang-kapat hanggang dalawang-kalima ng masa sa loob ng equivalence region, at ang agarang feedback ng AI lamang ang nagbunga ng mas mabuting rating sa pagiging kapaki-pakinabang at motibasyon ([[meyer-teacher-ai-feedback-writing-2026|Meyer et al., 2026]]). Kung ang unang pass ng komento ay kayang dumating habang nagrerebisa pa ang mag-aaral, bahagi ng disenyong gumagana ang timing na iyon.

## Bigyan ang modelo ng rubrik, pagkatapos ipakita ang mga hakbang

Ang henerasyong nakaugnay sa rubrik ang bahaging mai-aautomate.

Nagmula ang pagtaas ng kalidad sa Farrokhnia et al. sa isang chain-of-thought prompt na nagdala sa modelo sa hakbang-hakbang na pagsusuri laban sa isang argumentation rubric, hindi sa hubad na instruksyong magbigay ng feedback. Binigyan ng Gu et al. ang kanilang grupong GenAI ng [[generative-ai|ChatGPT]]-4o na may paunang sinanay na rubrik at mga patnubay sa prompt, at iyon ang gumawa sa output na masusuri laban sa isinasaad na pamantayan. Sa dalawang kaso, sa prompt pumapasok ang pamantayan mo sa sistema, at ang reasoning trace ang nagpapakita kung inilapat ng modelo ang mga ito.

Para kina [[zhan-boud-dawson-genai-feedback-engagement|Zhan, Boud, Dawson at Yan (2025)]], ang kalidad ng prompt ang bisagra ng buong proseso. Ang malalabong prompt ay nagbubunga ng generic at walang silbing output, at ang mga nalikhang komento ay maaaring hallucinated, may pagkiling o nagsasapawan, na nagbabalik ng evaluative judgment sa mambabasa. Mas matalas pa ang kalibrasyon. Sa Farrokhnia et al., ang kalidad ng feedback ng GenAI ay makabuluhang kaugnay ng lakas ng unang draft ng mag-aaral, samantalang ang kalidad ng feedback ng guro ay hindi. Mas tuloy-tuloy ang kalibrasyon ng guro. Lumalaki ang bolyum. Hindi ang kalibrasyon.

## Panatilihing tao ang huling salita at ang rekord

Inilalarawan nina [[becerra-aicofe-feedback-2026|Becerra, Palma at Cobos (2026)]] ang AICoFE, na nagpapatakbo ng tatlong independiyenteng fine-tuned na modelo (GPT-4.1-mini, Gemini 2.5 Flash, Llama 3.1) sa mga iskor sa rubrik at [[qualitative-research|kuwalitatibong]] obserbasyon upang makabuo ng independiyenteng draft na komento. Pagkatapos, binubuo ng instruktor ang huling mensahe sa pamamagitan ng pagpili ng mga pangungusap o talata, na may legend na nagpapakita kung aling modelo ang nag-ambag ng ano. Nagda-draft ang modelo. Naghahatid ang instruktor, at ang inihatid ay pinipirmahan ng isang taong nagbasa ng draft.

Natuklasan ng Aldino et al. ang parehong assist-then-verify na huwaran sa ordinaryong praktika. Ang [[machine-learning|machine learning]] component ang pinakamadalas na nag-flag ng "Meeting Learning Objective" bilang kulang (20 sa 21 guro ang nakalimot dito; 16 ang tumanggap ng flag) at ng "Student-Teacher Relationship" (14 ang nakalimot; 12 ang tumanggap). Nagpasya ang mga guro sa bawat mungkahi batay sa propesyonal na paghuhusga, at iyon ang punto ng paglalagay sa kanila sa loob ng proseso.

Labindalawa sa 21 guro ng Aldino et al. ang gumawa ng karagdagang rebisyon sa antas ng pangungusap, at ang nangingibabaw na huwaran ay pagkakalibrate ng tono: binawasan ang papuri (f = 11), inalis ang mga mungkahi (f = 9), inalis ang panghihikayat (f = 8). Nagkumpol ang mga rebisyon sa dimensyong relasyonal, lalo na sa Student-Teacher Relationship (f = 24). Pinoprotektahan nila ang pagiging tunay at ang propesyonal na tinig, at hindi nai-aautomate ang gawaing iyon.

Ang mga mag-aaral ang kabilang panig ng beripikasyong iyon, at malapit ang kanilang pagsasalaysay ng paghahati ng trabaho sa inirerekomenda. Sa mga focus group ng 20 undergraduate, pinahahalagahan ang feedback ng instruktor dahil relasyonal, personalisado at nagmumula sa eksperto, samantalang ang feedback na nalikha ng AI ay nabasa bilang impersonal at posibleng hindi patas; bukas ang mismong mga mag-aaral na iyon sa hybrid na modelo kung saan binabasa ng instruktor ang gawa nila at pinupunan ang mga komento ng modelo ([[fong-chatgpt-feedback-evaluations-2026|Fong et al. (2026)]]). Natuklasan din ng parehong pag-aaral na tugma ang paghuhusga nila sa ChatGPT sa pagiging tiyak at pagiging makikilos ngunit nagkaiba sa pagiging napapanahon at pagiging positibo, kaya mas makitid ang mga dimensyong mapagkakatiwalaan ang sariling hatol ng modelo kaysa sa buong rubrik.

## Ituro sa mga mag-aaral na basahin ang komento

Kinakailangan ang literasi sa feedback, at hindi pantay ang pamamahagi nito.

[[hawkins-feedback-literacy-ai-essay-writing|Hawkins, Taylor-Griffiths at Lodge (2026)]] ay nagpagawa sa 32 mag-aaral sa sikolohiya ng 25-minutong gawaing sanaysay na naka-screen record, na may walang limitasyong access sa ChatGPT, pagkatapos ay pinanood muli ang recording sa isang video-stimulated interview. Ang literasi sa feedback ang tanging makabuluhang positibong hula sa marka ng sanaysay (β = 0.46, p = .017). Hindi hinulaan ng dalas ng paggamit ng GenAI, ng [[trust|pagiging mapagkakatiwalaan ng pinagmulan]] at ng [[prior-knowledge|paunang kaalaman]] ang performance, puntong binabanggit din nina [[feedback-futures-genai|Zhan, Wood, Carless at Yan (2026)]] sa editoryal ng special issue nila. Mas kaunti sa isang katlo ng mga mag-aaral ang naghambing ng output ng AI sa ibang pinagmulang internet. Kalahati ang nagpahayag ng sadyang pag-iwas sa AI para sa [[academic-integrity|katapatan sa akademiya]] o dahil gusto nilang nasa sariling salita nila ang sanaysay. Karamihan ay humingi ng feedback sa antas ng gawain, na mahinang naglilipat sa ibang gawain.

Makikita ang mga sukdulan sa pares ng manunulat sa IELTS na inilalarawan ng Zhan et al. Ang isang mag-aaral na mababa ang literasi ay nagsulat ng malabong prompt, nakatanggap ng generic na feedback, pinagkatiwalaan o labis na kinopya ito, at mababaw ang pakikilahok. Ang isang mag-aaral na mataas ang literasi ay nagsulat ng prompt na nakaugnay sa pamantayan, nag-follow up, nagkrus-suri ng mga pinagmulan at sinusubaybayan ang mga rebisyon. Pagtuturo at ugali ang pagkakaiba, hindi access sa kasangkapan.

Sabihin nang tuwiran sa mga mag-aaral na maaaring hallucinated, may pagkiling o nagsasapawan ang mga komento ng modelo, at pag-aari ng mag-aaral ang rebisyon. Balangkasin ang output bilang draft na opinyon na dapat husgahan kaysa sagot na kokopyahin. Pagkatapos, hilingin ang paghahambing, dahil mas kaunti sa isang katlo ng mga mag-aaral ang gumagawa nito nang kusang-loob.

## Ano ang nagkakamali ng mga instruktor dito

Mas maraming komento, mas maraming feedback. Mura ang paglikha ng komento at mahal ang pagsipsip nito, at nasa panig ng mag-aaral ang hadlang sa loop. Walang nalikhang karagdagang rebisyon ng mas mataas ang rating na komento ng AI sa Farrokhnia et al. kaysa sa komento ng guro.

Aayusin ng mas mabuting modelo ang generic na output. Mga pagkabigo sa saklaw ang mga pagkabigo ng kasangkapan sa Deakin: tampok sa antas ng pangungusap, makitid na banda ng copy-editing. Nasa prompt, sa rubrik o sa tao matatagpuan ng Zhan et al. ang solusyon, hindi sa mas malaking modelo. Ang pares ng manunulat sa IELTS ang demonstrasyon; parehong kasangkapan, magkaibang ugali, magkaibang resulta.

Ang paggawa ng kasangkapang magagamit ang interbensyon. Humigit-kumulang 13% ng mga undergraduate at 12% ng mga postgraduate ang gumamit nang opsyonal ang kasangkapan. Ang natitirang bahagi ng tanong sa disenyo ay kung ano ang nangyayari sa iba pang 87%.

Kusang darating ang tipid sa oras. Nang tanungin kung ano ang ibinigay sa kanila ng AI feedback tool, bihira lamang nabanggit ng 21 guro ang tipid sa oras (n = 2). Mas madalas nilang nabanggit ang repleksyon (n = 14), pinabuting wika at estruktura (n = 11) at pagtukoy sa kulang na bahagi (n = 10). Nangibabaw sa trabaho nilang rebisyon ang pag-edit (f = 32) at pag-alis (f = 27), at bihira ang pagdaragdag (f = 8). Ang lumilitaw ay isang draft at isang diagnostic na prompt. Lumilitaw rin ang trabaho sa pagsusuri, pagkakalibrate at beripikasyon. Ang [[ai-save-instructor-time|tanong sa workload]] ang pinakamadalas na ipinangangakong mawawala, at muling namamahagi kaysa nag-aalis ng trabaho ng guro ang GenAI.

Sinasabi sa iyo ng rating ng kasiyahan na tumpak ang mga komento. Sa pilot ng Deakin, kasabay ng positibong average na rating ang mga error na itinuro mismo ng mga mag-aaral. Magsample ng output laban sa sarili mong pagbasa sa parehong mga draft at itala kung saan generic, mali o nambobola ang modelo.

## Ang mga tututol na maririnig mo

**"Hindi personal ang feedback ng AI."** Madalas totoo, at iyon ang dahilan upang panatilihing tao ang huling salita. Umiiral ang AICoFE dahil hindi generic na prosa ng modelo ang dapat matanggap ng mag-aaral: pinipili, ine-edit at pinipirmahan ng instruktor ang huling mensahe. Isinulat muli ng 21 guro sa Aldino et al. ang tono sa parehong dahilan. Ang [[personalized-learning|pagpapersonalisa]] ang trabaho mo sa disenyong ito, at ginagawa ng modelo ang paghahanda.

**"Hindi rin babasahin ng mga mag-aaral ko ang feedback."** Mas kaunti ang binabasa nila kaysa inaasahan natin, at sinasabi ng ebidensya na disenyo ang solusyon kaysa bolyum. Humigit-kumulang 13% at 12% ang pagtanggap sa pilot ng Deakin. Walang karagdagang rebisyon na nalikha ang mas mataas ang rating na komento sa Farrokhnia et al. Ang nagpagalaw ng karayom ay ang pagkakasunod-sunod na nagpipilit ng pakikilahok, pagtatasa sa sarili, pagkatapos feedback mula sa kapwa, pagkatapos AI critique, kasama ang tatlong siklo ng rebisyon sa isang semestre na nagbunga ng masusukat na pagkakaiba sa literasi sa feedback.

**"Hindi ito ang binabayaran ng mga mag-aaral."** Kung gayon, huwag hayaang maging nag-iisang tinig na naririnig nila mula sa iyo ang AI. Ang maipagtatanggol na bersyon ay nagbibigay sa mga mag-aaral ng mas maraming sandali ng feedback habang ginugugol mo ang mga oras mo sa mga bahaging nangangailangan ng paghuhusga: ang huling salita, ang kalibrasyon, ang mga komentong may dalang awtoridad mo. Ang nawawala sa mga mag-aaral sa walang-ingat na deployment ay ang pagkakaugnay ng pamantayan, komento at kinalabasan. Tukuyin ang komplementaryo sa pamamagitan ng pagkakasunod-sunod, paghahambing, pag-edit at pamamahala, at mawawala ang lakas ng obheksyon. Iwanang magkatabi ang dalawang pinagmulan at hindi ito mawawala.

**"Wala akong oras na suriin lahat ng isinulat ng modelo."** Kung gayon, huwag suriin ang lahat. I-automate ang bandang mura ang paghuli ng error, ang gawaing pangwika sa antas ng pangungusap, at magsample ng output sa antas ng paghuhusga laban sa mga draft na namarka mo na. Sinasabi sa iyo ng mga bilang ng Aldino kung ano ang hahanapin: tono, maling impormasyon, labis na papuri, pagsasapawan.

## Ano ang gawin ngayong linggo

**1.** Ihiwalay ang sarili mong huling set ng mga komento sa mga pag-aayos sa antas ng wika at mga paghuhusga sa antas ng pag-iisip, at bilangin ang bawat bunton.

**2.** Isulat ang prompt na nakaugnay sa rubrik at hakbang-hakbang na ibibigay mo sa isang modelo, at subukan ito sa tatlong draft na namarka mo na.

**3.** Magsample ng output laban sa sarili mong mga komento at itala kung saan generic, mali o nambobola ang modelo.

**4.** Isunod-sunod ang isang takdang gawain bilang pagtatasa sa sarili, pagkatapos feedback mula sa kapwa, pagkatapos AI critique, at sabihin sa mga mag-aaral na ang AI ay draft na opinyon na inaasahang hahamunin nila.

**5.** Hilingin ang isang paghahambing laban sa ikalawang pinagmulan o laban sa pamantayan, dahil mas kaunti sa isang katlo ng mga mag-aaral ang gumagawa nito nang kusang-loob.

**6.** Itala kung gaano karami sa huling feedback ang nagmula sa modelo at gaano karami ang binago mo. Ang curation tracking ng AICoFE ang huwaran para sa rekord na iyon.

**7.** Bantayan ang hati ng eksperto at nobato. Mas maraming problema sa output ng kasangkapan ang iniulat ng mga instruktor na may higit sa limang taong karanasan kaysa sa mga kasamahang kulang ang karanasan, na pinahahalagahan ang scaffolding. Kung mas maraming pagkabigo ang nakikita ng mga bihasang kasamahan mo kaysa sa nakikita mo, impormasyon iyon tungkol sa sarili mong kalibrasyon.

## Saan pumunta sa susunod

Ang [[feedback]] ang payong konsepto ng buong sistema: pagbibigay, loop, pagtanggap at konteksto ng pagtatasa. Sinasaklaw ng [[ai-feedback-quality|kalidad ng feedback ng AI]] kung ano ang nagpapaging-tumpak, kapaki-pakinabang, napapanahon at may batayang pedagogiko sa mga nalikhang komento, at ang praktikal na tanong ay kung aling kombinasyon ng mga bahaging iyon ang nagbubunga ng mas mabuting feedback sa malaking sukatan.

Ang mga tanong tungkol sa dapat kahulugan ng marka kapag may AI, kabilang ang construct substitution, authenticated process evidence at mga tuntunin sa katapatan, ay kabilang sa [[redesign-assessment-ai-era|muling pagdidisenyo ng pagtatasa sa panahon ng AI]] at [[assessment-validity|assessment validity]] kaysa dito. Para sa espesyal na kaso ng pagtuturo ng pagsulat, tingnan ang [[writing-instruction-ai-best-practices|mga pinakamahusay na kasanayan sa pagtuturo ng pagsulat sa konteksto ng AI]].
