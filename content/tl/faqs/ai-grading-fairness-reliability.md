---
title: "Maaari Bang Gamitin ang AI Upang Markahan ang Gawa ng Mag-aaral nang Patas at Maaasahan?"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-02T20:30:00-05:00"
type: faq
connected_faqs: [redesign-assessment-ai-era, ai-feedback-at-scale, should-we-use-ai-detectors, checking-whether-educational-ai-works, ai-bias-fairness-education]
connected_videos: [demystifying-ai-grading]
connected_podcasts: [compressed-to-the-middle]
weight: 84
technology: [generative-ai, llm, human-in-the-loop-ai]
assessment: [automated-assessment, assessment-validity, ai-feedback-quality, summative-assessment, feedback]
methods: [quantitative-research, mixed-methods-research]
research_method: [experiment, case study]
audience: [instructors, assessment designers, assessment professionals, administrators]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
translation_of: "faqs/ai-grading-fairness-reliability"
source_updated: "2026-12-02T10:05:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

May [[rubrics|rubrik]] kang pinaniniwalaan, mas maraming isinumite kaysa oras, at isang kasangkapang nagbabalik ng iskor at ilang kumpiyansang talata sa panahong kailangan mong basahin ang isang sanaysay. Sinubukan mo ito sa gawang namarka mo na. Mukhang tama ang kalahati ng mga iskor. May isang kakatwang mapagbigay, may isang kakatwang mahigpit, at hindi mo pa matukoy kung ang kasangkapan o ang sanaysay ang dahilan.

Narito ang maikling sagot: may lugar ang pagmamarka ng AI bilang pinangangasiwaang katulong o ikalawang mambabasa, sa mga gawaing nasuri mo na laban sa gawang namarka mo na. Hindi nalilipat ang kasunduan sa iba't ibang uri ng pagtatasa. Sa isang pagsusulit sa parmasya na kinuhanan ng labing-anim na mag-aaral, natuklasan nina [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat et al. (2026)]] ang halos perpektong kasunduan sa mga objective na uri ng aytem at hindi maaasahang kasunduan sa mga bukas na tugon. Sa tatlong unibersidad sa Inglatera, natuklasan ng [[opraise-automated-marking-ai-assessment-2026|proyektong OpRaise]] na nagkakasundo ang AI at ang mga taong assessor sa degree band sa pagitan ng 35% at 65% ng panahon depende sa institusyon, na ang mga marka ay pinipiga patungo sa gitna. Hindi ebidensya ng paglalapat ng pamantayan mo ang isang matatas na katwiran. Lokal na tanong na kailangan mong sagutin mismo kung [[assessment-validity|balido ang resulta para sa desisyon mo]], at [[human-in-the-loop-ai|nananatiling may pananagutan ang isang tao]] sa anumang nagiging naitalang marka.

## Ang maikling bersyon

**1.** Pangalanan ang papel bago ka magpatakbo ng anuman: katulong sa feedback, ikalawang mambabasa, o pangunahing tagapagmarka. Magkaiba ang dami ng ebidensyang kailangan nila.

**2.** Magsimula sa pinakamaliit ang kahihinatnan na papel na tumutugon sa tunay na problema mo. Kung makakayanan ng isang deterministic key ang gawain, nagdaragdag ng panganib kaysa halaga ang isang LLM.

**3.** Magkalibrate sa gawang namarka mo na, kasama ang malakas, mahina, nasa hangganan at kakatwang estruktura ng isinumite. Walang pinatutunayan ang mga madaling halimbawa.

**4.** Panatilihing hiwalay ang calibration set at test set, kung hindi, sinusukat mo kung gaano kahusay mo iniangkop ang kasangkapan sa mga pamilyar na sanaysay.

**5.** Iulat ang eksaktong kasunduan, pagkakaiba sa iskor at direksyon ng pagkiling, hindi ang korrelasyon. Partikular na suriin ang mga hangganan ng pasado at bagsak.

**6.** Sabihin sa mga mag-aaral kung anong papel ang ginagampanan ng kasangkapan, sino ang nagpapasya sa marka, at paano humingi ng pagsusuri.

## Magpasya kung ano ang pinapayagan sa AI

Tatlong kaayusan ang tinatawag na "pagmamarka ng AI" at magkaiba ang mga obligasyong dala nila.

Ang **katulong sa feedback** ay nagda-draft ng mga komento o nag-flag ng posibleng kulang para tanggapin, isulat muli o itapon mo. Nakakulong ang panganib sa kalidad ng komento, at binabasa mo ang lahat bago ito umabot sa mag-aaral. Ang **ikalawang mambabasa** ay nagmumungkahi ng iskor ayon sa pamantayan o nag-flag ng hindi pagkakasundo upang balangkasin ang sarili mong pagmamarka. Kailangang kapaki-pakinabang ang mga error nito kaysa mali lamang: sulit ang isang flag na nagpapabalik sa iyo sa isinumiteng babalewalaing namarka mo sana. Ang **pangunahing tagapagmarka** ay gumagawa ng mga iskor na nagiging naitalang marka. Iyon ang kaayusang hindi sinusuportahan ng ebidensya sa labas ng makitid at lokal na beripikadong mga kaso.

Piliin ang pinakamababang baitang na tumutugon sa aktuwal na hadlang mo. Kung nagmumula sa pagsusuri ng takdang sagot ang kargada mo sa pagmamarka, mas malinaw at mas audit-able ang ordinaryong deterministic scoring kaysa sa isang [[llm|language model]], at iminumungkahi ng pag-aaral sa parmasya na bahagyang artifact ng pagbibigay ng tamang sagot noong nagmamarka ang kalamangan ng LLM sa mga objective na aytem. Itabi ang modelo para sa gawaing nangangailangan ng interpretasyon, pagkatapos suriin ang interpretasyong iyon.

Sinasaklaw ng [[automated-assessment|awtomatikong pagtatasa]] ang mas malawak na makinarya ng pagmamarka, moderation at paglikha ng feedback. Ang tanong sa paghuhusga sa ilalim nito ay kung ang alinman sa makinaryang iyon ay sapat na patas at maaasahan upang magtala ng marka.

## Ano ang aktuwal na ipinapakita ng ebidensya

Nakadepende sa uri ng aytem ang kasunduan. Namarka nina [[falahat-chatgpt-grading-pharmacy-exams-2026|Falahat et al. (2026)]] ang isang pagsusulit sa parmasya na may halo-halong format na tinapos ng 16 mag-aaral at iniulat ang concordance sa pagmamarka ng guro sa pagitan ng 0.935 at 1.000 para sa multiple-choice, select-all-that-apply at fill-in-the-blank na aytem. Hindi maaasahan ang kasunduan sa subjectibong bukas na mga tugon. May dalawang detalye na mas mahalaga kaysa sa headline. Ibinigay ang mga tamang sagot noong nagmamarka, na nagpapaganda sa resulta sa objective na aytem, at hindi tuloy-tuloy na napabuti ng pagdaragdag ng rubrik ang kasunduan, na nagpapahina sa karaniwang palagay na ginagawang tuloy-tuloy na tagapagmarka ng isang mabuting rubrik ang isang LLM. Hindi kayang suportahan ng labing-anim na mag-aaral ang isang pag-aangkin tungkol sa kurso mo. Ang pagkakaiba sa loob ng isang pagsusulit ang naililipat na natuklasan: ang sistemang humahawak sa seksyon mong multiple-choice ay walang masasabi tungkol sa mga sanaysay mo.

Katamtaman at hindi pantay ang kasunduan sa band. Sinuri ng [[opraise-automated-marking-ai-assessment-2026|ulat ng OpRaise]] ang tunay na undergraduate na sanaysay sa sikolohiya at natuklasan ang kasunduan ng AI at ng taong assessor sa UK degree band na 63% sa Cambridge, 53% sa Nottingham at 35% sa Manchester Metropolitan. Piniga patungo sa gitna ang mga marka, at ang mga buntot ang pinakamali ang marka: isang sanaysay na minarkahan ng tao na 75 ay binigyan ng mas mababang ilang puntos ng bawat AI system, at isang minarkahan ng 50 ay mas mataas ng ilang puntos. Ang pagpigang iyon ang dapat bantayan, dahil sinasaktan nito nang eksakto ang mga mag-aaral sa tuktok at ilalim ng distribusyon mo habang mukhang maayos ang gitna. Ulat ito ng proyekto kaysa peer-reviewed na trial, at ito ang pinakakapaki-pakinabang na babala sa base ng ebidensya.

Ang bilang ng band na ginagamit mo ang nagtatakda ng kisame bago pa ang anumang prompt. Iniulat ni [[kainth-classification-vs-generative-ai-grading-2026|Kainth (2026)]] ang eksaktong kasunduang 89% sa dalawang-band na rubrik, na bumababa sa 46% sa limang-band na rubrik at bumabalik sa 83% kung kumpiyansa ang modelo, sa 39,500 sanaysay at 144 rubrik. Nagsimula nang magbigkis ang regulasyon: ang posisyon ng Ofqual noong 2024 ay hindi sumusunod sa kanilang regulasyon ang paggamit ng AI bilang nag-iisang tagapagmarka ng gawa ng mag-aaral, at inuuri ng EU AI Act bilang high-risk ang mga sistemang nagsusuri ng learning outcome.

Imperpekto ang sarili mong marka bilang reperensya. Nagkakaiba ang mga instruktor sa isa't isa, at ang dating iskor mo sa katulad na sanaysay ay paghuhusga, hindi ground truth. Ang kasunduan sa isang tagapagmarka ay nagpapatunay ng konsistensya sa tagapagmarkang iyon, na hindi katumbas ng pagiging patas. Kung kaya ng taya, gumamit ng ikalawang kwalipikadong mambabasa upang humatol sa mahihirap na kaso, at ituring ang hindi pagkakasundo ng AI at ng taong tagapagmarka bilang hudyat na muling basahin ang gawa kaysa hatol kung aling panig ang tama.

Nagkakaiba ang konsistensya at ang matinong paghuhusga. Maaaring magbalik ang modelo ng halos magkatulad na iskor sa muling pagtakbo habang mali ang paglalapat ng pamantayan mo, dahil sinusukat ng repeatability ang katatagan, hindi ang validity. Ipinapakita ng mga buntot ng OpRaise ang huwaran: matatag at mali ang sistema sa mga sanaysay na pinakamahalaga.

## Beripikahin ang pamamaraan bago ito humawak ng marka

Daanan ito sa mga dating nasuring isinumiteng may angkop na proteksyon at sumasaklaw sa mga tugon na aktuwal na natatanggap mo: malakas, mahina, nasa hangganan, kulang, kakatwang estruktura, at tamang sagot na ipinahayag sa hindi pamilyar na paraan.

**1. Tukuyin ang pamantayan at hilingin ang ebidensya.** Ibigay ang takdang gawain, rubrik, mga tuntunin sa pagmamarka at mga halimbawa kung paano nakakakuha ng kredito ang mga lehitimong alternatibong sagot. Hilingin ang maigsi na katwiran sa antas ng pamantayan na nakaugnay sa matutukoy na mga sipi. Pagkatapos, suriin mismo ang mga katwirang iyon laban sa isinumite.

**2. Ihiwalay ang kalibrasyon sa ebalwasyon.** Magtimpla sa isang set, sumubok sa iba. Kung walang paghahating iyon, hindi mo matukoy kung beripikadong pamamaraan ang nasa harap mo o isang mahusay na itinugmang pamamaraan.

**3. Sukatin ang mga desisyong mahalaga.** Itala ang eksaktong kasunduan, ang laki at direksyon ng pagkakaiba sa iskor, at kung sistematikong nagbibigay ang modelo ng mas mataas o mas mababang marka. Suriin nang hiwalay ang pasado/bagsak at iba pang mahalagang hangganan. Maaaring nakapatong sa sistematikong paglilipat ang isang mataas na korrelasyon.

**4. Subukan ang repeatability at pag-uugali sa subgroup.** Muling patakbuhin ang isang subset sa magkatulad na setting. Hanapin ang mga error sa antas ng pamantayan at ang wika, pag-format o lehitimong estilo na napagkamalang mahinang pag-unawa. Ang maliliit na bilang sa subgroup ay sumusuporta sa pag-iingat, hindi sa pag-aangkin ng pagiging patas.

**5. Isulat ang tuntunin sa escalation.** Magpasya kung aling mga kaso ang laging minamarka ng tao at paano nilulutas ang hindi pagkakasundo. Huwag hayaang ang isinasaad na kumpiyansa ng modelo ang magpasya; kailangang beripikahin ang kumpiyansa laban sa naobserbahang error bago ito magdala ng bigat.

**6. Protektahan ang workflow.** Gumamit ng aprubadong kapaligiran, bawasan ang nakakakilalang impormasyon, at panatilihing hiwalay ang rubrik at instruksyon sa isinumiteng nilalaman. Pinapahirapan ng paghihiwalay na iyon ang pagtatago ng manipulasyon. Hindi nito ginagawang imposible.

**7. Itala ang maaaring magpawalang-bisa sa pagsusuri.** Itabi ang modelo at bersyon, prompt, rubrik at mga setting. Dahilan ang pag-update ng modelo o rebisyon ng rubrik upang ulitin ang mga representatibong pagsusuri kaysa ipalagay ang tuloy-tuloy.

## Gawing nakikita ng mga mag-aaral ang kaayusan

Karapatan ng mga mag-aaral na malaman kung anong papel ang ginagampanan ng kasangkapan, sino ang nagpapasya, at paano tutulan ang resulta. Nagbubunga ng hinala ang malabong pagsisiwalat; nagbubunga ng magagamit na ugnayan ang mga tiyak na detalye. Parang ganito: "Maaaring mag-draft ng komento sa rubrik ang isang aprubadong kasangkapang AI sa draft mo. Sinusuri ko ang bawat komento at ako ang nagpapasya sa marka mo. Makipag-ugnayan sa akin kung may komentong mali ang pagkakatawan sa gawa mo." Pagkatapos, gawing totoo iyon.

May dalawang direksyon ng pagkabigo na kailangan ng hiwalay na atensyon. Ang labis na bawas ang iniuulat ng mga mag-aaral, at nangingibabaw ito sa mga apela. Ang kredito na hindi pinaghirapan ang hindi nababanggit at tahimik na sinisira ang rekord. Magsample para sa dalawa, at isama ang mga oras ng beripikasyon mo kapag hinuhusgahan mo kung may natipid ka sa workflow.

## Ang mga tututol na maririnig mo

**"May pagkiling din ang tao."** Meron, kaya kailangan ng paghahambing ng tahasang pamantayan kaysa iskor ng isang tagapagmarka bilang pamantayan. Ang pagkalat ng OpRaise sa mga institusyon ang argumento dito: kung ganito kalaki ang pagkakaiba ng band agreement na nalikha ng mga taong tagapagmarka sa tatlong unibersidad sa parehong mga sistema, bahagi ng dapat tukuyin ang reperensyang tao, hindi ito takdang panukat.

**"Ginagawang objective ng rubrik."** Ginagawang tahasan ng rubrik ang inaasahan. Interpretasyon pa rin ang paglalapat nito, at natuklasan ng pag-aaral sa parmasya na hindi tuloy-tuloy na napabuti ng pagbibigay ng rubrik ang kasunduan. Ang binibili sa iyo ng rubrik ay masusuring pamantayan para sa mga katwiran, hindi garantiya ng mga iskor.

**"Kailangan kong suriin lahat, kaya wala na ring saysay."** Para sa ilang gawain, iyon ang tamang konklusyon, at ang sagot ay paliitin ang trabaho. Ang pagda-draft ng komento mula sa sarili mong tala sa pagmamarka ay nag-iiwan ng paghuhusga sa iyo at nag-aalis ng pag-type. Ang mga flag ng ikalawang mambabasa sa mga isinumiteng nasa hangganan ay nagkokonsentra ng atensyon mo kung saan nagbabago ang kinalabasan.

**"Sinubukan ito ng kasamahan ko at maganda ang resulta."** Itanong kung ano ang sinukat niya. Karaniwang kasabay ng positibong rating ang mga error sa literaturang ito, at ang kasamahang nagbasa ng ilang matinong output ay nagpatakbo ng demonstrasyon, hindi beripikasyon. Ang tanong ay kung ano ang gagawin ng pamamaraan niya sa mga sanaysay na huling mapapansin mo.

## Ano ang gawin ngayong linggo

**1.** Pumili ng isang pagtatasa at isulat ang nag-iisang papel na gagampanan ng AI. Isulat kung anong ebidensya ang magpapahintulot sa iyong itaas ito nang isang baitang.

**2.** Patakbuhin ito sa limang isinumiteng namarka mo na, na piniling kasama ang isang malakas, isang mahina, isang nasa hangganan at isang may kakatwa ngunit lehitimong estruktura.

**3.** Itala ang bawat hindi pagkakasundo kasama ang gawa at ang pamantayan, at pangalanan ang mga error na ituturing mong hindi katanggap-tanggap kaysa mali lamang.

**4.** Subukan kung tuloy-tuloy ang direksyon ng pagkakaiba sa iskor, at suriin nang hiwalay ang hangganan ng pasado/bagsak mo.

**5.** I-draft ang talatang pagsisiwalat para sa mga mag-aaral at ang ruta sa pagsusuri, at ihambing ang oras ng beripikasyon mo sa oras ng pagmamarkang nailagan mo.

## Saan pumunta sa susunod

Ang [[assessment-validity|assessment validity]] ang konseptong nagpapasya sa mga tanong na ito: kung sinusuportahan ng ebidensya ang hinuha na gusto mong gawin. Sinasaklaw ng [[automated-assessment|awtomatikong pagtatasa]] ang teknolohiya at ang sinusukat na performance nito sa iba't ibang format, at sinasaklaw ng [[ai-feedback-at-scale]] ang katabing problema ng mga nalikhang komento at kung kumikilos ang mga mag-aaral ayon sa mga ito.

Para sa dapat katawanin ng marka kapag gumagamit na ng AI ang mga mag-aaral, kabilang ang construct substitution at authenticated process evidence, tingnan ang [[redesign-assessment-ai-era|muling pagdidisenyo ng pagtatasa sa panahon ng AI]]. Para sa kung makapagpapalit ba ang detection sa isang maipagtatanggol na disenyo ng gawain, tingnan ang [[should-we-use-ai-detectors|kung gagamitin ba ang mga AI detector]]. Para sa tanong sa ebalwasyon sa ilalim ng lahat ng ito, tingnan ang [[checking-whether-educational-ai-works|pagsusuri kung gumagana ang isang AI na pang-edukasyon]].
