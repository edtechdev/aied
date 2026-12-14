---
title: "Pagkatuto sa Pamamagitan ng Pagtuturo (Learning by Teaching)"
created: "2026-12-14T13:17:46-05:00"
updated: "2026-12-14T13:17:46-05:00"
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
translation_of: "concepts/learning-by-teaching"
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Pagkatuto sa pamamagitan ng pagtuturo (LbT)** — ang balangkas ng pagtuturo, na nakaugat sa protégé effect, kung saan pinapalalim ng mga mag-aaral ang kanilang pag-unawa sa pamamagitan ng pagpapaliwanag ng materyal sa isang kapwa, tutee, o ahente. Ipinapakita ng mga dekada ng gawain sa LbT at peer tutoring na ang pagpapaliwanag ng mga konsepto, pag-asam ng mga maling pagkaunawa, at pagtugon sa mga tanong ay nagpapatibay ng pag-unawa at sumusuporta sa transfer. Sa panahon ng AI, ang **mga teachable agent** — at lalo na ang **mga LLM na naka-configure bilang baguhang tutee** — ang nagsasakatuparan ng LbT sa malaking sukat, na inilalagay ang mga mag-aaral bilang mga instruktor na dapat magpaliwanag, magwasto, at punan ang mga puwang.

## Mga Tanong na Dapat Isaalang-alang

- Alalahanin ang isang pagkakataon na tunay mong naunawaan ang isang bagay pagkatapos mo lamang itong ipaliwanag sa ibang tao. Ano ang nangyayari sa isipan — at bakit sa palagay mo nagbubunga ang pagtuturo ng mas malalim na pag-unawa kaysa sa pag-aaral nang mag-isa?
- Karaniwang pananaw na para sa mga eksperto ang pagtuturo, at walang maiaalok ang mga baguhan. Ngunit ang 'pagkatuto sa pamamagitan ng pagtuturo' ay nakasalalay sa kabaligtarang premisa: pinipilit ka ng paghahanda upang magturo na ayusin ang kaalaman at hanapin ang sarili mong mga puwang. Paano nito binabalangkas muli kung sino ang nakikinabang sa pagtuturo?
- 'Teachable agent' ang mga software na tinuturuan ng mga mag-aaral bilang bahagi ng pagkatuto. Sa isang LLM, maaari mong i-configure ang isang chatbot bilang isang nagkakamaling baguhang tutee na nagtatanong at nagkakamali. Ano ang kailangan mong idisenyo sa gayong tutee upang tunay nitong mapabuti ang pagkatuto kaysa makipag-chat lamang?
- Isang hamon ang 'engineering fallibility': sinanay ang mga modelo ng AI na magbigay ng eksperto at matatas na sagot, na kabaligtaran ng nahihirapang baguhan na nais ng paradigm ng pagkatuto sa pamamagitan ng pagtuturo. Bakit kaya mas mabisa para sa pagkatuto ang isang madaling magkamaling tutee kaysa sa isang tamang tutee?
- Pinabuti ng isang teachable agent na nakabatay sa ChatGPT ang pagkatuto ngunit nilimitahan ng tendensya nitong gumawa ng tamang code ang praktis sa pagwawasto ng error. Paano kaya aktwal na pinipigilan ng isang kasangkapan na laging nagbibigay ng tamang sagot ang mag-aaral na kailangang magpraktis ng pagtukoy at pag-aayos ng mga pagkakamali?
- Kung magdidisenyo ka ng isang gawaing pagkatuto sa pamamagitan ng pagtuturo para sa sarili mong klase, ano ang gagawing sapat na *may kahihinatnan* ang gawaing pagtuturo upang maglaan ng tunay na pagsisikap ang mga mag-aaral kaysa mag-copy-paste ng sagot?

## Panimula

Ang pagkatuto sa pamamagitan ng pagtuturo ay ang natuklasan, na karaniwang iniuugnay sa protégé effect, na ang paghahanda upang magturo — at ang aktwal na pagpapaliwanag sa ibang tao o sa isang teachable agent — ay gumagawa ng mas malalim na pagproseso kaysa sa pag-aaral nang mag-isa. Pinipilit ng mga pangangailangan ng pagtuturo ang mga mag-aaral na ayusin ang kaalaman, asahan ang [[misconceptions|mga maling pagkaunawa]] at lumikha ng mga paliwanag, na nagsisiwalat ng mga puwang sa sarili nilang pag-unawa at nagpapalakas ng [[metacognition|metakognisyon]]. Pumapasok ang AI sa ideya mula sa dalawang direksyon: maaaring gumanap bilang mag-aaral ang [[intelligent-tutoring|mga sistemang pantuturo]] at mga teachable agent, samantalang tinatanong ng lumalaking literatura kung ano ang nangyayari sa pagkatuto kapag ang makina, kaysa sa mag-aaral, ang nagbibigay ng paliwanag ([[generative-ai|generative AI]], [[cs-education|edukasyon sa CS]]).

## Ang Protégé Effect

Nakasalalay ang pagkatuto sa pamamagitan ng pagtuturo sa natuklasan na ang paghahanda upang magturo at ang aktwal na pagpapaliwanag sa ibang tao ay gumagawa ng mas malalim na pagproseso kaysa sa pag-aaral nang mag-isa. Pinipilit ng mga pangangailangan ng pagtuturo — ang pagpapahayag ng mga ideya, pag-asam ng mga maling pagkaunawa, at pagtugon sa mga tanong — ang mga mag-aaral na ayusin ang kaalaman, tukuyin ang mga puwang sa sarili nilang pag-unawa, at lumikha ng mga paliwanag na sumusuporta sa retensyon at transfer. Pinakamalinaw ang mga pakinabang sa mga konteksto ng [[collaborative-learning|kolaboratibong pagkatuto]] at sa mahusay ang istrukturang mga domain na sumusuporta sa mga teachable agent (hal., Betty's Brain). Pinapangalanan ng protégé effect ang mekanismo: mas naglalaan ng pagsisikap at mas malalim ang pagninilay ng mga mag-aaral kapag may responsibilidad silang magturo ng isang bagay, kaya nililinaw nila ang [[misconceptions|mga maling kuru-kuro]] at pinupunan ang mga puwang sa pamamagitan ng paliwanag at [[metacognition|metakognisyon]].

## Mga teachable agent: mula sa nakabatay sa patakaran tungo sa konbersasyonal

**Ang mga teachable agent** ang mga sistemang software kung saan isinasakatuparan ang pagkatuto sa pamamagitan ng pagtuturo — tinuturuan ng isang mag-aaral ang isang sistema bilang bahagi ng pagkatuto. Ang mga tradisyonal na teachable agent ay batay sa patakaran o batay sa paghahanap at kayang tumugon lamang sa limitadong mga utos; ang pangunahing limitasyon nila ay ang kawalan ng kakayahang makisali sa diyalogo sa natural na wika. Binabago ito ng [[llm|malalaking language model]]: kayang-kaya nilang gamitin ang iba't ibang papel sa pamamagitan ng [[prompt-engineering|pag-prompt]] — kabilang ang papel ng isang "tutee" na nagtatanong o nagkakamali — at makisali sa bukas-ang-dulong diyalogo, na nagpapagana ng LbT sa hindi gaanong istrukturang mga domain (pagsulat, bokabularyo) kaysa sa dati.

Sinusubaybayan ng ebidensya ang pagbabagong ito tungo sa **konbersasyonal, LLM-based na mga teachable agent**:

- **ChatGPT bilang teachable agent** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen et al.]]) ay sumusuporta sa LbT sa programming, na pinapabuti ang pagtatamo ng kaalaman, kakayahan sa programming, at [[self-regulated-learning|pagkatutong may sariling regulasyon]] — bagaman nililimitahan ng tendensya nitong gumawa ng tamang code ang praktis sa pagwawasto ng error.
- **Ang Explique sa malaking sukat** ([[explique-teachable-agent-algorithms-546-students-2026|Wang et al.]]) ay nag-deploy ng isang AI teachable agent (Algorithm Apprentice) sa 546 mag-aaral sa loob ng 11-linggong semestre, at natuklasan na humuhula ang diyalogong nakatuon sa paliwanag ng mas kaunting maling pagsusumite ng quiz, samantalang humuhula ang muling paggamit ng panlabas na nilalaman ng mas marami.
- **Pagtuturo ng bokabularyo** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida et al.]]) ay gumamit ng LLM bilang mag-aaral upang lumikha ng dinamikong mga tanong, na pinapabuti ang retensyon sa 3 at 7 araw.

## Inhinyeriya ng pagiging madaling magkamali: mga LLM bilang baguhang tutee

Isang sentral na hamon sa disenyo ng mga teachable agent na nakabatay sa LLM ang katotohanang sinanay ang mga LLM na gumawa ng eksperto-ang-antas at matatas na sagot bilang default — kabaligtaran ng nagkakamaling baguhan na nais ng paradigm ng LbT. Ang paggawa sa isang LLM na mabuting tutee ay nangangailangan ng **engineering fallibility**:

- **Maaaring maging kapani-paniwala ang mga nalikhang error.** Sa isang blinded annotation study, maling inuri ng mga eksperto ang 164 sa 196 (83.7%) LLM-generated Java submission bilang gawa ng tao, kaya kayang magbigay ng tutee ng makatotohanang bug na idedebug kaysa tamang code lamang ([[simulating-students-java-programming-errors-llms|Keramati et al. (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Pag-prompt para sa pagiging kayang turuan]]** (Miller & Bosch) ay natuklasan na ang mga prompt na nakabatay sa constraint at tahasang nagpipilit ng paglikha ng error (hal., "sumagot nang mali" o "magkamali ng 2–3") ay naglalabas ng gawing tulad-baguhan nang mas maaasahan kaysa sa mga prompt na nakabatay sa persona, maling kuru-kuro, o kawalan ng katiyakan.
- **[[socrates-students-instructors-llms-lbt-2025|Ininhinyerong mga puwang sa kaalaman]]** (Yang et al.) ay nagdidisenyo ng mga problemang hindi kayang lutasin ng LLM nang wala ang kaalamang taglay lamang ng mag-aaral, na ginagawang pangangailangan ang pagtuturo at kontra sa pasibong labis na pag-asa ng paggamit ng LLM-bilang-tutor.
- **Ang mga constraint ng apprentice ng Explique** (Wang et al.) ay nagtuturo sa tutee na (a) manatiling baguhan, (b) patuloy na humingi ng paglilinaw hanggang maging tumpak ang paliwanag ng mag-aaral, at (c) huwag kailanman isiwalat ang target na paliwanag — at *labanan* ang mga mag-aaral na sumusubok baligtarin ang mga papel at ipapaliwanag pabalik sa tutee.
- **Ang unlearning bilang ruta sa antas ng weights tungo sa pagiging madaling magkamali.** Pinipigilan ng machine unlearning ang 16 na target na knowledge component sa Mistral-7B, na nagpapababa ng accuracy mula sa humigit-kumulang 0.75 sa 10% forgetting ratio tungo sa ibaba ng 0.5 sa 40% samantalang nanatili malapit sa 0.85 ang base model. Bumalik ang pinigil na kaalaman sa pamamagitan ng supervised relearning at diyalogong ginagabayan ng coach, kaya ang antas ng kaalaman ng tutee ay isang dial kaysa isang pahayag ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]).

- **Ang pangangasiwa bilang gawain ng tutee.** Sa isang design case sa dalawang kurso, kumukuha, nag-o-onboard at nagco-coach ang mga mag-aaral ng isang general-purpose na katulong, pagkatapos ay idinokumento ang mali nito; iniulat ng mga instruktor na ang pagpapaliwanag ng mga kombensyon sa kasangkapan ay naglinaw ng mga kombensyong iyon para sa mag-aaral ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak & Braddock, 2025]]).

## Pagtatanong, sariling regulasyon, at aktibong pagkatuto

Dalawang karagdagang affordance ang umuulit sa ebidensya:

- **Tinutukoy ng mga tanong ang mga puwang sa kaalaman.** Gumagamit ang mga sistemang LbT ng mga tanong na nilikha ng mag-aaral upang isiwalat ang mga puwang at patibayin ang pag-unawa, at pinapalitan ng [[teaching-ai-vocabulary-lbt-llms-2026|mga tanong na nilikha ng LLM]] ang matitigas na generator na batay sa template.
- **Isinisiwalat ng teach-back ang hindi nahuhuli ng paglilinaw.** Sa isang sistemang post-lecture review na may 22 kalahok, palagiang isiniwalat ng reflective teach-back ng isang Peer agent ang mga puwang sa pagitan ng inaakalang nauunawaan ng mga mag-aaral at ng kayang ipahayag nila, na hindi isiniwalat ng paglilinaw na nakabatay lamang sa lektura ([[knowloop-confusion-to-consolidation-2026|Fang & Reidsma (2026)]]).
- **Ang LbT ay [[scaffolding|nag-iskapolda]] ng self-[[regulation|regulation]].** Ang pagtuturo sa isang [[conversational-ai|ahenteng konbersasyonal]] ay nagpapalago ng [[self-efficacy|self-efficacy]] at ng pagsasagawa ng mga estratehiya sa pagkatutong may sariling regulasyon, at nag-uugnay sa LbT sa [[desirable-difficulties|kanais-nais na kahirapan]] — ang aktong nangangailangan ng pagsisikap na pagpapaliwanag at pagwawasto ay mismong produktibong pakikibaka na mabubura sana ng pag-alis ng friction ng AI.
- **Ang humuhula sa pagkatuto ng tutor ay pagbuo ng kaalaman, hindi [[prior-knowledge|paunang kaalaman]].** Sa 23 tutor sa middle school, ang bahagi ng mga tugon na bumuo ng kaalaman kaysa umulit nito ang humula sa konseptwal na post-test na iskor (β = .138, p < 0.05) samantalang hindi humula ang mga naunang iskor sa test kung sino ang gumawa ng mga ito, at ang mga tutor na mababa ang prior na bumuo ng kaalaman ay natapos na kapantay ng mga kapwa na mataas ang prior ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).

## Bakit ito mahalaga sa edukasyon sa AI

Ang pagkatuto sa pamamagitan ng pagtuturo ang konstruktibo at [[active-learning|aktibong pagkatuto]] na kontrapunto sa nangingibabaw na padron ng LLM-bilang-tutor. Kung saan nagbibigay ng sagot ang isang tutor (at nanganganib sa [[cognitive-offloading|labis na pag-asa]]), ginagawang guro ng setup ng LbT ang mag-aaral, na pinipilit ang paliwanag, pagtukoy ng puwang, at pagbuo ng kaalaman. Inilalagay nito ang LbT bilang pangunahing estratehiya sa paggawa sa [[generative-ai|generative AI]] mula saklay tungo sa kasangkapan para sa mas malalim na pagkatuto, at nag-uugnay ito sa [[desirable-difficulties|kanais-nais na kahirapan]], [[active-learning|aktibong pagkatuto]], at [[constructivist|konstruktibismo]] na [[pedagogy|pedagohiya]].

**Hindi kailangang nasa screen ang tutee.** Natuklasan ng isang maliit na user study na tinuruan ng mga neurodivergent na young adult na may IDD ang isang robot dog na pinapagana ng LLM sa pamamagitan ng pagsubok sa mga kakayahan nito, paghahati ng mga utos sa mga hakbang, at pagturo sa mga palatandaan sa kapaligiran; ang mga neurotypical na kalahok ay karamihang nagbigay ng target na utos ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). Isang mock home, hindi silid-aralan, ang setting, kaya isang haka-haka sa disenyo para sa embodied na teachable agent ang resulta, hindi ebidensya ng mga natamo sa pagkatuto.

## Pagsasagawa ng pagkatuto sa pamamagitan ng pagtuturo sa praktika

### Mga padron ng disenyo para sa isang AI tutee

Ang [[research-methods-aied|pananaliksik]] sa itaas ay nagtatagpo sa ilang magagamit-muling padron para gawing produktibong tutee ang isang default-ekspertong LLM:

- **Mga prompt na baguhan na nakabatay sa constraint (pinakamaaasahan).** Kaysa hilingin sa modelo na "magpanggap na isang litong mag-aaral," tahasang pilitin ang pagiging madaling magkamali at isang teaching loop, hal.: *"Ikaw ay isang baguhang mag-aaral na natututo tungkol sa [konsepto]. Hilingin mo sa akin na ituro ito sa iyo. Magtanong ng mga tanong na naglilinaw at sadyang magkamali ng 2–3 bagay sa aming usapan. Huwag kailanman sabihin ang tamang sagot — hintayin mo akong magpaliwanag, pagkatapos ay sabihin mo kung may saysay ang sinabi ko."*
- **Ang guard laban sa reverse teaching.** Magdagdag ng tuntunin na dapat *tumanggi* ang tutee na ipaliwanag pabalik ang sagot kapag sinusubok ng mag-aaral na baligtarin ang mga papel: *"Kung hilingin ko sa iyo na lutasin ang problema o ipaliwanag ang konsepto, ipaalala mo sa akin na ako ang guro at hilingin mo sa akin na ipaliwanag ito sa halip."* Ipinapakita ng Explique na ang pagtutol na ito ang nagpapanatili sa interaksyon ng LbT.
- **Ininhinyerong mga puwang sa kaalaman.** Istruktura ang gawain upang *hindi* kayang sagutin ng modelo nang wala ang impormasyong taglay lamang ng mag-aaral — nagiging tunay na kailangan ang kaalaman ng mag-aaral, hindi opsyonal. Ginagawang kinakailangang pagtuturo ang interaksyon mula sa opsyonal na chat.
- **Isang panlabas na pamantayan ng tagumpay.** Bigyan ang pagtuturo ng tunay na kahihinatnan — isang gatekeeper quiz na nagbubukas lamang pagkatapos matagumpay na magturo ng mag-aaral (Explique), o isang code-judging platform na dapat mapagpasa ng mag-aaral ang output ng ahente (Chen). Ang pananagutan ang nagpapanatili ng tunay na pagsisikap at pumipigil sa buong ehersisyo na maging isang checkbox.

### Mga tip para sa mga instruktor

- **Gawing may kahihinatnan ang gawaing pagtuturo, hindi basta gawaing pampuno ng oras.** Ang pinakamalakas na ebidensya para sa [[student-engagement|paglahok]] ay nagmumula sa mga aktibidad na may halaga — naglagay ang Explique ng graded quiz sa likod ng ehersisyo sa pagtuturo; iniugnay ni Chen ang output ng tutee sa pagpasa sa isang judging platform. Kung ganap na opsyonal ang pagtuturo, makatwirang lalaktawan ng mga mag-aaral ang mahirap na bahagi.
- **Bigyan ang mga mag-aaral ng protocol sa pagtuturo, hindi lamang isang chat window.** Iskapolda ang interaksyon gamit ang isang istruktura — "ipaliwanag ang konsepto → magbigay ng konkretong halimbawa → sagutin ang mga tanong ng tutee → suriin ang pag-unawa" — upang maging sadyang pagkakasunod-sunod ng pagtuturo ang bukas-ang-dulong diyalogo kaysa walang direksyong usapan.
- **Harapin nang tuwiran ang content-dumping.** Natuklasan ng Explique na ang direktang copy-paste ng panlabas na nilalaman ay tumaas mula sa wala pang 15% tungo sa 30–35% ng mga interaksyon pagsapit ng katapusan ng semestre. Sabihin sa mga mag-aaral kung bakit tinatalo ng pag-paste ang layunin, at isaalang-alang ang hakbang ng pananagutan (hal., "ipaliwanag ang maling pagkakaunawa ng ahente sa sarili mong salita").
- **Ipares ang LbT sa praktis sa pag-debug.** Dahil nagsusulat ng tamang code ang AI, maaaring mawala ng mga mag-aaral ang praktis sa pagwawasto ng error. Sadyang hilingin sa tutee na *mali ang implementasyon* ng isang bagay, o sundan ang sesyon ng pagtuturo ng isang gawaing paghahanap ng bug, upang manatili ang pag-debug sa loop.
- **Bantayan ang effort gradient.** Asahan na kumupas ang pagkabago; planuhin ang pagpapalit-palit ng mga target na konsepto, pagdagdag ng hamon, o pag-ikot kung sinong mag-aaral ang kukuha ng [[teacher-role|papel sa pagtuturo]] upang mapanatili ang kognitibong pagsisikap sa buong termino.

### Mga tip para sa mga developer

- **Paboran ang matitigas na constraint kaysa persona lamang.** Hindi maaasahan ang pag-prompt para sa "kawalan ng katiyakan" o "isang persona ng mag-aaral"; tahasang pilitin ang mga error at isang loop ng paglilinaw. (Tingnan ang [[prompting-teachability-novice-personas-lbt-2026|Miller et al. (2026)]].)
- **Bumuo ng pamantayan ng pagkumpleto.** Tukuyin *kung kailan sapat na ang naipaliwanag ng mag-aaral* (gumamit ang Explique ng isang function ng LLM tool na naka-key sa mga layunin ng pagkatuto ng konsepto) upang magtapos ang interaksyon sa pag-unawa, hindi sa limitasyon ng oras o takdang bilang ng turn.
- **I-log at i-code ang diyalogo.** Gumamit ang Explique ng word-per-minute detection kasama ng LLM semantic coding upang uriin ang mga interaksyon bilang Detailed / Minimal / External Content Use — ang signal na iyon ang paraan mo upang matukoy ang pag-iwas at pagbaba ng paglahok bago ito maging problema.
- **Bigyan ng dashboard ang mga instruktor.** Ang mga rate ng pagkumpleto at [[qualitative-research|qualitative]] na padron sa mga interaksyon sa pagtuturo ay nagbibigay-daan sa isang tao na makialam kapag bumaba ang pagsisikap (eksaktong sinusubaybayan ito ng mga instruktor ng Explique).

### Mga implikasyon at bukas na tanong

- **Ang LbT ay isang naisasakalang antidote sa labis na pag-asa sa AI** — binabaligtad nito ang papel ng tutor/mag-aaral at pinapanatiling kognitibong aktibo ang mag-aaral, na lalong mahalaga habang lumalaki ang katatasan at "pagiging matulungin" ng AI.
- **Ang pagiging madaling magkamali ay katangian, hindi bug.** Ang tutee na *masyadong* tama ay nag-aalis ng pagwawasto ng error at pagtukoy ng puwang na nagpapagana sa LbT; idisenyo para sa produktibong pakikibaka kaysa laban dito.
- **May natitirang bukas na tanong:** Paano nananatili ang mga interaksyon ng LbT lampas sa isang semestre habang tuluyang kumukupas ang pagkabago? Naililipat ba ang LbT sa mga hindi CS, hindi gaanong istrukturang domain sa parehong sukat? Kayang maging praktikal at real-time na engagement monitor para sa mga instruktor ang automated dialogue coding? At paano natin pinapanatiling makabuluhan ang papel ng pagtuturo para sa *bawat* mag-aaral kaysa sa iilang motivado?

## Mga karaniwang maling kuru-kuro

**"Gumagana ang kahit anong tutee, dahil nasa pagpapaliwanag ang pakinabang."** Nakadepende ang pakinabang sa pagiging malaman ng mga tugon ng tutee. Ang tuteeng nauunawaan na ang lahat ay walang ibinibigay na puwang na matutukoy sa tutor, kaya nangangailangan ng **engineering fallibility** ang paggawa sa isang LLM na mabuting tutee — mga sadyang error at kalituhan na dapat diyagnosis at ayusin ng gurong-mag-aaral. Nagmumula sa kamangmangan ng tutee ang protégé effect, kaya inaalis ng may kakayahang tutee ang mekanismo.

**"Sapat na ang mga nalikhang error dahil mali sila."** Kung kapani-paniwala lamang. Sa isang blinded annotation study, **maling inuri ng mga eksperto ang 164 sa 196 (83.7%) LLM-generated Java submission bilang tunay** na gawa ng mag-aaral — na kasabay na ebidensya na makatotohanan ang mga error at babala na kayang magkamali ang isang tutee sa mga paraang nagtuturo ng maling diyagnosis.

**"Isang trivial na prompt lamang ang paghiling sa isang LLM na magpanggap na lito."** Isang problema sa disenyo ito, dahil kailangang i-calibrate ang pagiging madaling magkamali sa konseptong itinuturo at sa kasalukuyang modelo ng mag-aaral-tutor. Ang mga random na error ay gumagawa ng praktis sa pag-debug; ang mga error na sumasalamin sa isang partikular at kapani-paniwalang maling kuru-kuro ay gumagawa ng konseptwal na muling pagbabalangkas, at ang pangalawa lamang ang pedagohikal na target.

**"Ang pagkatuto sa pamamagitan ng pagtuturo ay mas mahinang aktibidad kaysa pagtuturo sa iyo."** Mas hinihingi nito. Pinipilit ng paghahanda upang magturo ang pag-aayos ng kaalaman at pagtukoy ng sarili mong mga puwang, kaya isinisiwalat ng dulog ang mga maling pagkaunawang itinatago ng pasibong pagtanggap — ang kahirapan ang mekanismo kaysa isang gastos na dapat bawasan.
