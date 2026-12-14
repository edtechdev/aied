---
title: "Mga Worked Example (Worked Examples)"
created: "2026-12-14T14:39:04-05:00"
updated: "2026-12-14T14:39:04-05:00"
type: concept
foundations: [learning-design]
pedagogy: [scaffolding, desirable-difficulties]
technology: [generative-ai, intelligent-tutoring]
audience: [instructors, instructional designers, learners]
level: [higher ed, secondary]
confidence: high
connected_concepts: [scaffolding, desirable-difficulties, prior-knowledge, cognitive-psychology, problem-solving, productive-failure, intelligent-tutoring, feedback, learning-design, transfer-of-learning]
connected_articles: [hahn-ai-worked-examples-physics-undergraduate-2026, rachatasumrit-example-problem-ratio-2026, yusuf-genai-expertise-reversal-cognitive-load-2026, adaptive-scaffolding-cognitive-engagement-its, llm-adaptive-programming-error-explanations-2026, naim-bypass-offload-scaffold-llm-learning-2026, ai-particle-physics-education-redesign-2026, helpcoach-ai-help-seeking-scaffolding-2026, zhang-perceptual-scaffolding-desirable-difficulties-math-2026, oatutor-open-source-adaptive-tutor-2023]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
translation_of: "concepts/worked-examples"
source_updated: "2026-11-28T16:10:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Mga worked example** — mga problemang ganap o bahagyang nalutas na pinag-aaralan ng isang mag-aaral bago subukan ang mga katulad nito nang walang tulong. Sinasabi ng pag-aangkin sa pagtuturo na ginugugol ng mga baguhan ang working memory sa pagsasalin ng pahayag ng problema tungo sa landas ng solusyon, at ipinapakita ng isang halimbawa ang landas na iyon upang mapunta ang pagsisikap sa pag-unawa dito kaysa sa paghahanap dito. Nananatili ang pag-aangkin para sa mga mag-aaral na walang kaugnay na [[prior-knowledge|paunang kaalaman]] at pangunahin para sa mga kasanayan kaysa sa mga fact, kaya mas mabisa ang mga worked example bilang naka-iskedyul na iskapolda kaysa default na bahagi ng pagtuturo.

## Mga Tanong na Dapat Isaalang-alang

- Kapag nagpapakita ka ng solusyon sa pisara, ano ang dapat na ginagawa ng mga mag-aaral habang ipinapakita mo ito? Kung hindi mo mapangalanan ang aktibidad, ano ang natututuhan nila?
- Nakakatulong ang mga worked example sa mga baguhan at maaaring makasama sa mga mag-aaral na mayroon nang paunang kaalaman. Paano mo malalaman kung aling grupo nabibilang ang isang mag-aaral bago ka pumili?
- Inaalis ng isang worked example ang paghahanap na nagpapahirap sa [[problem-solving]]. Kailan nakakatulong ang pag-alis na iyon, at kailan nito inaalis ang pagkatuto?
- Kadalasang mas gusto ng mga mag-aaral ang static na halimbawa kaysa sa interaktibong bersyon. Ano ang sinasabi ng kagustuhang iyon tungkol sa kung para saan nila ito ginagamit?
- Kung kayang gumawa ng [[intelligent-tutoring|AI tutor]] ng halimbawa kapag hiniling, ano ang pumipigil dito upang maging default na sagot sa bawat pakikibaka?

## Panimula

Nasa hangganan ng tulong at pagtuturo ang mga worked example. Sa klasikal na salaysay, hinahati ang solusyon sa mga hakbang at pinag-aaralan ng mag-aaral ang mga hakbang, na ang layunin ay mahinuha ang tuntuning nag-uugnay sa mga ito. Ang alternatibo ay walang-gabay na praktika, kung saan hinahanap ng mag-aaral ang pamamaraan — produktibo para sa ilang gawain at nakakabigo para sa iba.

Mas mahalaga ang pagkakaibang ito sa pagtuturong sinusuportahan ng AI kaysa noong nasa mga aklat-aralin, dahil kayang gumawa ng tutor ng halimbawa para sa anumang problema sa anumang sandali. Ginagawang pangkapaligiran na iskapolda ng pagiging madaling makarating na iyon ang isang disenyadong iskapolda, at sa pagkakaiba ng dalawa napagpapasyahan ang mga kinalabasan ng pagkatuto.

## Bakit gumagana ang mga ito, at para kanino

Tungkol sa atensyon ang mekanismo. Kapag walang kaugnay na paunang kaalaman ang mag-aaral, nauubos ng pahayag ng problema at blangkong pahina ang atensyon sa pagpili ng pamamaraan, at kakaunti ang natitira para sa pag-unawa sa istruktura. Nagbibigay ang isang halimbawa ng istruktura, kaya kayang mapunta ang parehong atensyon sa kung bakit sumusunod ang bawat hakbang.

Malinaw na ipinapakita ng [[yusuf-genai-expertise-reversal-cognitive-load-2026|mga eksperimento ni Yusuf sa suportang GenAI]] ang hangganan. Ang suporta ay nagbaba ng extraneous load at nagtaas ng walang-tulong pagganap nang pinakamalaki para sa mga mag-aaral na mababa ang kadalubhasaan, at nakatulong sa kanila ang detalyadong gabay. Sa mga mag-aaral na mataas ang kadalubhasaan, ang parehong mataas na gabay ay nagtaas ng extraneous load at nagbaba ng mga iskor, dahil naging materyal na ipoproseso ang gabay kaysa istrukturang hihiramin. Iyon ang expertise reversal effect, at ito ang pinakamahalagang caveat para sa sinumang nagnanais na gawing pamantayan ang mga halimbawa sa buong cohort.

Inilalagay ng [[naim-bypass-offload-scaffold-llm-learning-2026|isang pag-aaral ng bypass, offload at scaffold na mga daanan sa LLM]] ang parehong moderasyon sa paunang kaalaman: ang parehong suportang [[scaffolding|nagiiskapolda]] sa isang mag-aaral ay bumibypass sa isa pa. Ginagawang tahasan ng [[llm-adaptive-programming-error-explanations-2026|gawain sa adaptibong paliwanag ng error sa programming]] ang kahihinatnan sa disenyo sa pagtrato sa expertise reversal bilang dahilan upang iangkop ang dami ng gabay kaysa pumili ng antas nang maaga.

## Ang mga caveat na nagpapasya kung nakakatulong ang isang halimbawa

**Ang uri ng kaalaman ang nagtatakda ng ratio.** Natuklasan ng [[rachatasumrit-example-problem-ratio-2026|isang eksperimentong nagmanipula sa halo ng mga halimbawa at problema]] na nakasalalay sa nilalaman ang pinakamainam: sinuportahan ng pag-aaral ng mga halimbawa ang pagkatutong generalisable na kasanayan, samantalang sinuportahan ng pagsasanay sa pag-alala ang verbatim na pagkatutong fact, na walang iisang ratio ng halimbawa-sa-problema na umangkop sa dalawa. Ang kursong nagpasyang gumamit ng isang iskedyul ay nag-o-optimize para sa isang uri ng kaalaman at pinababayaan ang isa.

**Ang anyo ng paghahatid ay bumibili ng [[usability-research|usability]], hindi pagkatuto.** Natuklasan ng [[hahn-ai-worked-examples-physics-undergraduate-2026|isang paghahambing ng static na worked example, AI-scripted na worked example, at conversational intelligent example]] na bawat kondisyon ay bumubuti, na walang mapagkakatiwalaang pagkakaiba sa pagkatuto sa pagitan nila. Sa apat-na-linggong follow-up, mas mahusay ang static na kondisyon kaysa sa script na kondisyon, at ang mga mag-aaral na binigyan ng malayang pagpipili ay halos lahat ay gumamit ng static na materyal. Mas mataas ang iskor ng conversational na bersyon sa usability. Kaya kailangang bigyang-katwiran ng isang AI wrapper ang sarili nito sa pakikibahagi o availability, hindi sa pagkatuto.

**Kayang sakupin ng mga halimbawa ang pagsisikap na gumagawa ng pag-unawa.** Nabibilang ang mga worked example sa parehong pamilya ng [[desirable-difficulties|kanais-nais na kahirapan]], ngunit papunta sila sa kabilang direksyon: sadyang inaalis nila ang isang kahirapan. Ipinapakita ng [[zhang-perceptual-scaffolding-desirable-difficulties-math-2026|gawain sa perceptual na iskapolda sa matematika]] ang tensyon sa praktika, kung saan ang suportang nagpapadaling basahin ang isang problema ay maaari ring gawing masyadong madali itong pag-isipan. Ang tanong ay hindi kung mag-iskapolda, kundi aling pagpoproseso ang iniiwan ng iskapolda sa mag-aaral.

**Nalalamangan ng adaptibong pag-iskedyul ang fixed na diyeta.** Natuklasan ng [[adaptive-scaffolding-cognitive-engagement-its|isang pag-aaral sa intelligent tutoring na naghahambing ng adaptibong mga patakaran]] na nalampasan ng dalawang adaptibong patakaran ang hindi [[adaptive-learning|adaptibong pagtuturo]], at pinili ng patakarang [[reinforcement-learning]] ang ginagabayang halimbawa para sa karamihan ng mga assignment nito habang nalalampasan pa rin ang fixed na pagkakasunod-sunod. Naabot ng [[helpcoach-ai-help-seeking-scaffolding-2026|HelpCoach]] ang parehong konklusyon mula sa panig ng [[help-seeking]]: ang adaptibong timing na umaandar lamang sa malabong mga tanong ay umiiwas na maging problema ng expertise reversal. Ipinapakita ng [[oatutor-open-source-adaptive-tutor-2023|OATutor]] ang parehong prinsipyo sa isang [[open-source]] na tutor, kung saan ang paggabay-sa-halimbawang praktika ay naka-iskedyul kaysa iniaalok sa lahat ng dako.

**Ang worked example ay hindi kapalit ng feedback sa sariling pagtatangka ng mag-aaral.** Tungkol sa paunang pagtatamo ang literatura sa mga halimbawa. Kapag gumagawa na ng gawa ang isang mag-aaral, lumilipat ang tanong sa kung ano ang sinasabi ng [[feedback|feedback]] tungkol sa kanyang pagtatangka, at ang halimbawa ng tamang solusyon ay sumasagot sa ibang tanong.

## Paggamit ng mga halimbawa sa AI, nang walang labis na iskapolda

Ang praktikal na panganib sa isang kursong sinusuportahan ng AI ay ang pagiging unang tugon ng halimbawa sa anumang kahirapan. Isinama ng [[ai-particle-physics-education-redesign-2026|isang muling disenyo ng kursong particle physics]] ang mga halimbawa sa isang pagkakasunod-sunod ng paghahanda ng prerequisite, mga worked example, feedback at konsolidasyon, na siyang padron na sinusuportahan ng ebidensya: inilalagay ang mga halimbawa bago ang praktika, binabawi habang lumalaki ang kompetensya.

Dalawang tuntunin sa disenyo ang sumusunod mula sa mga pag-aaral sa itaas. Una, iugnay ang halimbawa sa kaalamang pinag-aaralan — mga halimbawa para sa kasanayan, praktika at pag-alala para sa mga fact. Ikalawa, gawing nakikitang tuntunin ang pagbawi kaysa sa isang desisyon sa hula, upang ang mag-aaral na hindi na kailangan ang halimbawa ay hindi patuloy na makatanggap nito.

Ang mas mahirap na tuntunin ay tungkol sa timing. Hindi alam ng mag-aaral na hindi pa nagtatangka kung ano ang hahanapin sa isang halimbawa, at ang nagpumilit nang produktibo ay handa nang makita ang istruktura. Ang paglalagay ng halimbawa pagkatapos ng pagtatangka — kahit walang tagumpay — ay nagpapanatili sa [[productive-failure|produktibong pakikibaka]] na dapat sana nitong bigyang-kaalaman.

Ibang problema sa disenyo ang access sa isang generative solver kaysa sa paglalahad ng static na halimbawa. Iminumungkahi nina [[chiappe-productive-cognitive-latency-2026|Chiappe, Ortega González at Dans Álvarez de Sotomayor (2026)]] ang *productive cognitive latency*: ang kinokontrol na pagitan kung saan kailangan pang isagawa ng mag-aaral ang isang operasyong mahalaga sa formative na paraan bago ito resolbahin ng sistema. Ang paradox na pinapangalanan nila ay ang parehong asimetriyang namamahala sa paggamit ng halimbawa: mas kayang tasahin ng mga mag-aaral na may mas maraming kaalaman ang tulong, kaya pinapalawak ng walang-regulasyong access ang agwat na dapat sana nitong isara. Ang tuntunin nila ay dinisenyo ang pagitan kaysa iniiwan sa fixed na pagkaantala.

## Praktikal na gabay

- **Ilagay ang mga halimbawa bago ang praktika, hindi kapalit nito.** Pag-aralan ang isang nalutas na kaso, pagkatapos ay subukan ang katulad nito nang walang tulong, pagkatapos ay ihambing. Sa paghahambing nakokonsolida ang pagkatuto.
- **Itugma ang halimbawa sa paunang kaalaman.** Mas kaunti ang natatamo ng mga mag-aaral na may kaugnay na background at maaaring bumaba pa; hayaang magtangka muna sila at gamitin ang halimbawa bilang sanggunian.
- **Gumamit ng mga halimbawa para sa mga pamamaraan, praktika para sa mga fact.** Ang iisang ratio ng halimbawa-sa-problema sa buong kurso ay mali para sa kalahati ng nilalaman nito.
- **Huwag asahan na mas marami ang ituturo ng halimbawang inihatid ng AI.** Maaaring mas madaling gamitin at mas madaling makarating ito; hindi ipinapakita ng ebidensya sa pagkatuto na nalalampasan nito ang isang mahusay na gawang static na halimbawa.
- **Panatilihin ang pakikibaka bago ang demonstrasyon.** Ang halimbawang iniaalok bago ang anumang pagtatangka ay nag-aalis ng paghahanap na nagbibigay-kahulugan sa sumusunod na paliwanag.

## Mga karaniwang maling kuru-kuro

- **"Mas maraming worked example ay mas maraming suporta."** Lampas sa puntong mayroon nang istruktura ang mag-aaral, nagdaragdag ang halimbawa ng materyal na ipoproseso kaysa istrukturang hihiramin, at mas malala ang kalagayan ng mga mag-aaral na mataas ang kadalubhasaan dito.
- **"Ang conversational na halimbawa ay dapat na mas maraming ituro kaysa sa nakalimbag."** Gumalaw ang usability at kagustuhan sa paghahambing; hindi gumalaw ang pagkatuto, at pinili ng mga mag-aaral ang static na bersyon nang bigyan sila ng pagpipili.
- **"Ang mga worked example at produktibong pakikibaka ay magkasalungat, kaya pumili ng isa."** Nakaayos sila nang sunud-sunod: ginagawang madaling basahin ng pakikibaka ang halimbawa, at ginagawang produktibo ng halimbawa ang susunod na pakikibaka.
- **"Ligtas na default ang mga halimbawa dahil hindi sila makakasama sa sinuman."** Makakasama sila, para sa mga mag-aaral na mayroon nang kaalaman, at tahimik nilang kayang palitan ang [[retrieval-spacing-interleaving|pagsasanay sa pag-alala]] na kailangan ng mga fact.
