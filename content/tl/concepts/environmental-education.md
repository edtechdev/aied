---
title: "Edukasyon sa Kapaligiran (Environmental Education)"
created: "2026-12-14T14:06:06-05:00"
updated: "2026-12-14T14:06:06-05:00"
type: concept
foundations: [ai-education]
pedagogy: [inquiry-based-learning, situated-learning, critical-pedagogy]
technology: [generative-ai, llm, open-source]
ethics: [sustainability, ethics, global-south]
institutions: [educational-policy-ai, governance]
discipline: [environmental education]
confidence: medium
connected_concepts: [sustainability, global-south, critical-pedagogy, inquiry-based-learning, science-education, engineering-education, teacher-education, curriculum-design, ethics, governance]
connected_articles: [daniel-ai-sustainability-scoping-review-2026, ai-assisted-inquiry-ssi-climate, aied-carbon-footprint-reporting, llm-environmental-impact-student-usage-2026, shen-sustainable-ai-knowledge-base-cs-education-2026, liu-ai-sustainable-engineering-education-2026, riandi-teacher-ai-green-energy-education-2026, talebzadeh-ai-green-education-2026, alsuhaymi-sustainable-education-ai-digitalization-2026, zhu-e3-hot-embodied-intelligence-sustainable-learning, beghi-teaching-environmental-science-communication-multimodal-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
translation_of: "concepts/environmental-education"
source_updated: "2026-12-04T10:35:49-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

> **Edukasyon sa kapaligiran** — ang pagtuturo tungkol sa klima, pagtatagal, at likas na daigdig, na sa [[ai-education|AI sa edukasyon]] ay naging dalawang bagay nang sabay: isang paksang kayang suportahan ng AI sa pamamagitan ng [[inquiry-based-learning|pagsisiyasat]] at [[situated-learning|situwadong pagkatuto]], at isang gastos na ipinapataw ng AI, dahil ang mga [[llm|modelo ng wika]] na matakaw sa enerhiya na tumatakbo sa bawat laptop ng mag-aaral ay may sariling bakas sa kapaligiran. Tinatrato ang dalawang hati nang magkasama, dahil ang pagtuturo ng [[sustainability|pagtatagal]] na inihahatid ng isang kasangkapang matakaw sa carbon ay nagbabangon ng tanong na walang iisang balangkas ang kayang sagutin nang mag-isa.

## Mga Tanong na Dapat Isaalang-alang

- Ang "AI at edukasyon sa kapaligiran" ay kayang mangahulugan ng dalawang magkaibang bagay: gamitin ang AI upang magturo *tungkol* sa klima at pagtatagal, at bawasan ang gastos sa kapaligiran ng *paggamit ng AI* sa mga silid-aralan. Alin ang naririnig mo sa iyong institusyon — at alin ang may nakakabit na linya ng badyet?
- Kung nagtuturo ang isang unibersidad ng agham ng klima gamit ang [[llm|malaking modelo ng wika]] na matakaw sa enerhiya sa bawat laptop ng mag-aaral, pinaunlad ba nito ang edukasyon sa kapaligiran o pinahina ito? Ano ang kailangang totoo para ang sagot ay "pareho"?
- [[ai-assisted-inquiry-ssi-climate|Isang eksperimento]] ang nakakita na ang pagsisiyasat na tinulungan ng AI ay nagpabuti ng paggawa ng desisyon sa klima kaysa sa pagsisiyasat lamang, na ang mga pakinabang ay nakakumpol sa pinakamahihina na hakbang. Magtitiwala ka ba sa isang yunit ng klima na sinusuportahan ng AI sa iyong silid-aralan, at ano ang kailangan mong makita muna?
- Halos walang papel sa [[ai-education|AIED]] ang nag-uulat ng kanilang compute o bakas ng carbon. Ang hindi naiuulat na epekto sa [[sustainability|pagtatagal]] ay problema sa pananaliksik, problema sa procurement, problema sa pagtuturo, o wala sa mga ito?

## Panimula

**Ang edukasyon sa kapaligiran** ay nagpapaunlad ng pag-unawa ng mga mag-aaral sa mga ekolohikal na sistema, klima, at pagtutulungan ng tao at kapaligiran, kasama ang mga disposisyon at kompetensyang kumilos dito. Madalas itong balangkasin ng institusyon bilang Edukasyon para sa Napapanatiling Pag-unlad (ESD) o "berdeng edukasyon." Sa konteksto ng AI sa edukasyon, may dala ang termino na tensyon na dumadaloy sa larangan nang hindi laging pinangalanan. Itinatakda ng tensyon ang **AI bilang kasangkapan para sa edukasyon sa kapaligiran** (pagtuturo ng nilalamang pang-klima at pagtatagal gamit ang mga generative na kasangkapan) laban sa **bakas sa kapaligiran ng AI mismo** (ang gastos sa carbon, tubig, at enerhiya ng mga modelong ini-deploy ng mga institusyon). Magkaibang tanong ang mga ito na may magkaibang ebidensya, aktor, at lunas; ang pagsasama-sama sa mga ito — gaya ng ginagawa ng ilang papel at ng karamihan ng dokumento sa estratehiya — ay nagpapaimposible na sabihin kung sino ang may pananagutan sa ano.([[daniel-ai-sustainability-scoping-review-2026|Daniel et al., 2026]])([[aied-carbon-footprint-reporting|Eimler et al., 2026]])

## Dalawang bagay na tinatawag na "edukasyon sa kapaligiran gamit ang AI"

- **AI para sa edukasyon sa kapaligiran** — paggamit ng AI upang magturo ng nilalamang pangkapaligiran, bumuo ng kamalayan sa pagtatagal, o suportahan ang mga kasanayang berde. May mga balangkas, isang pag-aaral ng sarbey sa [[teacher-role|guro]], at isang eksperimento sa silid-aralan ang hating ito.
- **Ang bakas ng AI sa edukasyon** — mga emisyon at paggamit ng mapagkukunan ng mga modelo at imprastrukturang ginagamit sa pagtuturo, anuman ang asignatura. May isang review ng praktika sa pag-uulat, isang [[benchmark|benchmark]] sa inhinyeriya, at isang maliit na pag-aaral sa interface ang hating ito — at wala tungkol sa bakas ng AI na ginagamit para sa edukasyon sa kapaligiran mismo.

Tinatrato ng isang ikatlo, mas mahinang hibla ang "napapanatiling pagkatuto" bilang katangiang [[pedagogy|pedagogikal]] kaysa pangkapaligiran: pagkatutong nagtatagal at lumilipat kaysa naikli ng [[cognitive-offloading|cognitive offloading]]. Pinagsasaluhan nito ang bokabularyo ng pagtatagal ngunit hindi ito pag-aangkin na pangkapaligiran.([[zhu-e3-hot-embodied-intelligence-sustainable-learning|Zhu et al., 2026]])

## Pagtuturo ng mga paksang pangkapaligiran at pangklima gamit ang AI

Ang pinakamalakas na ebidensya ay isang quasi-eksperimentong may tatlong grupo na gumamit ng pagbabago ng klima bilang sosyo-siyentipikong isyu. Ang mga mag-aaral na nagtrabaho kasama ang katuwang na AI sa loob ng isang istrukturadong gawaing [[inquiry-based-learning|pagsisiyasat]] ay nalampasan ang mga kapwa na pagsisiyasat lamang (d = 0.69) at ang tradisyonal na pagtuturo (d = 1.88) sa isang [[rubrics|rubrik]] sa paggawa ng desisyon, na ang pinakamalaking pakinabang sa mga hakbang kung saan pinakamahina ang pagpasok ng mga mag-aaral — monitoring at adaptive management, at pagbuo ng mga alternatibo. Ang kondisyon ng AI ay *karagdagan sa* pagsisiyasat kaysa kapalit nito, at ang pagkolekta at pagsusuri ng datos ay hindi naghiwalay sa mga grupo kahit kaunti, na nagmumungkahi na sinuportahan ng AI ang pangangatwiran tungkol sa mga trade-off kaysa sa pangongolekta ng ebidensya.([[ai-assisted-inquiry-ssi-climate|Gousopoulos, 2026]])

Sa antas ng [[curriculum-design|kurikulum]], isinasama ng balangkas na AI-SEE ang AI sa isang [[engineering-education|kurikulum sa inhinyeriya]] sa apat na haligi (intelligence-driven, green-empowered, responsibility-leading, practice-integrated) kaysa bilang nakabolt na module ng pagtatagal; isang pilot na may 144 na mag-aaral ang nag-ulat ng mga pakinabang sa kamalayan sa pagtatagal at [[student-engagement|pakikibahagi]] sa pag-uugali sa personal, akademiko, propesyonal, at panlipunang antas. Nagbabala ang mga may-akda na ito ay ebidensyang interbyu mula sa isang institusyon lamang, self-reported, at isang punto ng panahon, mula sa isang programang transportasyon sa Tsina.([[liu-ai-sustainable-engineering-education-2026|Liu et al., 2026]])

Dalawang mas maliit na pag-aaral ang sumasaklaw sa panig ng disenyo. Ang [[learning-design|disenyo ng pagtuturo]] na tinulungan ng AI sa ilalim ng mga hadlang ng Sustainable Development Pedagogy ay nagpabuti sa mga lesson plan ng mga pre-service na guro na may hindi kapani-paniwalang malaking epekto (d = 2.80, 28 team, walang control group). Hiwalay, natuklasan ng isang pag-aaral na structural-equation sa 122 in-service na guro na hinulaan ng *praktikal* na paggamit ng AI sa mga gawaing agham at berdeng enerhiya kasama ang paglahok sa pagbuo ng mga materyales na nakaayon sa ESD ang kakayahan sa integrasyon ng AI, samantalang hindi ito hinulaan ng abstract na kaalaman at saloobin sa AI — bagaman ang isang dichotomous na [[self-report-measures|questionnaire]] at mahinang konstrukto ng kaalaman ay naglilimita sa abot nito.([[talebzadeh-ai-green-education-2026|Talebzadeh (2026)]])([[riandi-teacher-ai-green-energy-education-2026|Riandi et al., 2026]])

Ang panlabas at batay-sa-larangan na mga setting ay sariling hibla, at pinakamanipis. Nakilala ng isang preliminary review ang 60 record, sinuri ang 24 full text at isinama ang 12 pag-aaral ng AI sa panlabas na edukasyon; nagkumpol ang mga aplikasyon sa tinulungang klasipikasyon, kalidad ng datos, dokumentasyon at pagbuo ng hypothesis, halos lahat sa sekondarya o pananaliksik na setting, at wala silang nakitang matibay na ebidensya ng pinabuting kinalabasan sa pagkatuto. Inilalagay ng kanilang anim-na-yugtong siklus ang [[inquiry-based-learning|pagsisiyasat]] sa una: lumilitaw ang AI lamang sa ikaapat na yugto, pagkatapos magpasyang mag-isa ang mga mag-aaral sa mga hypothesis nang wala ito, at bawat output ay sinusuri laban sa obserbasyon, field guide at ang edukador ([[peluso-cassese-outdoor-education-ai-framework-2026|Peluso Cassese et al., 2026]]).

## Ang bakas sa kapaligiran ng AI sa edukasyon

Dito pinakamanipis ang ebidensya. Natuklasan ng isang review ng lahat ng 396 papel sa AIED 2025 proceedings ang "LLM adoption without disclosure": karamihan ng proyekto ay gumagamit ng [[llm|mga LLM]], 85 papel ang nag-ulat ng anumang computational cost, at 57 lamang ang nagbanggit ng epekto sa kapaligiran — gamit ang mga hindi magkatugmang metriko, kaya hindi kayang pagsamahin ng larangan ang sarili nitong ebidensya. Ipinapangatuwiran ng mga may-akda na ang kabiguang iulat ang gastos sa kapaligiran ay mismong [[ethics|etikal]] na alalahanin, at nagmumungkahi sila ng [[open-source|open source]] na paraan (CodeCarbon kasama ang two-parameter na FLOPs estimate para sa mga proprietary na modelo).([[aied-carbon-footprint-reporting|Eimler et al., 2026]])

Sa panig ng mag-aaral, isang eco-feedback interface na nagsisiwalat ng trade-off ng latency–carbon habang live ang paggamit ng LLM ang pinag-aralan sa 89 na [[undergraduate-education|undergraduate]] sa computer science sa isang kursong computing ethics: pinili ng mga mag-aaral ang mas mababang carbon na mode sa humigit-kumulang 45% ng mga interaksyong mababa ang latency ngunit wala pang 5% sa mataas na latency, at makabuluhang itinaas ng kamalayan sa pagtatagal ang pagpiling iyon. Maliit at hindi pangkaraniwang teknikal ang sample, ngunit ito ang tanging direktang ebidensya na ang impormasyon sa bakas ay nakakagalaw sa mga mag-aaral kahit kaunti — at iminumungkahi nito na ang hadlang na nagbibigkis ay pasensya, hindi halaga.([[llm-environmental-impact-student-usage-2026|Kim et al., 2026]])

Ang ebidensya sa pagpapagaan ay nagmumula sa isang on-premise na katulong sa knowledge base ng [[cs-education|CS]] na tumatakbo sa isang consumer GPU (12 GB VRAM) na may bukas na lisensyadong nilalaman: 1.8 mWh kada query sa pinakamainam — mga 0.54 Wh para sa isang klaseng may 30 mag-aaral na nagsumite ng sampung query bawat isa — na ang quantization-aware na [[llm-training-and-fine-tuning|fine-tuning]] ang nagpigil kapwa sa pagbaba ng accuracy at sa pagtaas ng [[hallucination-risk|hallucination]] na dulot ng compression lamang. Isa itong benchmark sa inhinyeriya, hindi isang pag-aaral ng pagkatuto, ngunit ipinapakita nito na may mga leber sa disenyo (grounding, quantization, lokasyon ng deployment) ang tanong ng bakas, hindi lamang mga leber sa disiplina ng paggamit.([[shen-sustainable-ai-knowledge-base-cs-education-2026|Shen et al. (2026)]])

## Mga kasanayang berde, kamalayan sa pagtatagal, at kakayahan ng guro

Pinagsama-sama, inilalarawan ng mga pag-aaral na ito ang isang agenda ng mga kasanayang berde na hindi pantay ang paghahatid: kamalayan sa pagtatagal bilang kinalabasan ng kurikulum, pagbuo ng materyales na nakaayon sa ESD bilang mekanismo ng kakayahan ng guro, at paggawa ng desisyon sa klima bilang nasusukat na kasanayan sa pangangatwiran. Ang hiblang kritikal sa halaga ang nagbibigay ng babala: ipinapangatuwiran ng isang konseptwal na analisis na ang ambag ng AI sa napapanatiling edukasyon ay **kondisyonal at pinapamagitan ng pamamahala**, na sinusuportahan lamang ang pagtatagal kapag ang pag-ampon ay isinailalim sa malinaw na mga halagang pang-edukasyon at layuning nakasentro sa tao — na naglalagay sa [[governance|pamamahala]] at [[critical-pedagogy|kritikal na pedagohiya]] sa loob ng edukasyon sa kapaligiran kaysa sa tabi nito.([[alsuhaymi-sustainable-education-ai-digitalization-2026|Alsuhami et al., 2026]])

Ang [[meta-analysis-systematic-review|scoping review]] na nag-oorganisa sa literaturang ito ay nagbibigay ng sariling hatol ng larangan tungkol sa sukat: nagkukumpol ang mga aplikasyon sa pamamahala ng enerhiya, pagsubaybay sa klima, at mga programang berdeng kampus, ngunit limitado ang sukat, madalas na walang etikal o pangkapaligirang gabay, at marami sa pananaliksik ay nananatiling konseptwal o maliit na pilot. Nakatagilid ang saklaw patungong Hilagang Amerika at Europa, at halos wala mula sa [[global-south|Global South]] lampas sa ilang pag-aaral sa Timog Aprika.([[daniel-ai-sustainability-scoping-review-2026|Daniel et al., 2026]])

## Ano ang hindi pa naitatatag ng ebidensya

- **Walang ebidensya sa bakas para sa edukasyon sa kapaligiran partikular.** Ang mga bilang ng carbon at enerhiya ay nagmumula sa mga pangkalahatang pag-aaral ng LLM at isang benchmark sa kontekstong CS; walang sumusukat sa gastos sa kapaligiran ng isang kurikulum ng klima o ESD na sinusuportahan ng AI.
- **Walang ebidensya sa pakinabang sa pagkatuto para sa mga interbensyon sa bakas.** Binago ng eco-feedback ang mga pagpili sa isang pag-aaral na parang lab; walang nagpapakita na binabago nito ang mga gawi, kinalabasan sa pagtatasa, o procurement.
- **Walang kausal na ebidensya para sa mga balangkas ng kurikulum.** Ang AI-SEE ay isang kaso ng self-report sa isang lugar at ang E3-HOT ay isang blueprint ng disenyo na walang naipatupad na pag-aaral; ang resulta ng disenyo ng aralin sa SDP ay walang control group.
- **Walang malakihan o cross-context na ebidensya.** Bawat empirikal na resulta rito ay nasa isang lugar lamang, at ang mga pag-aaral ng guro ay nakasandal sa maliliit na purposive na sample na may mahihinang instrumento.
- **Bihirang pag-aralan ang dalawang hati nang sabay**, kahit na parehong may kinalaman sa iisang silid-aralan.

## Mga implikasyon para sa AI sa edukasyon

1. **Pangalanan kung aling tanong ang sinasagot mo.** Itinatago ng mga estratehiyang gumagamit ng "pagtatagal" para sa AI-para-sa-pagtuturo-ng-klima at sa bakas ng AI mismo ang puwang sa pananagutan na tinutukoy ng [[daniel-ai-sustainability-scoping-review-2026|Daniel et al. (2026)]]; panatilihing hiwalay ang mga agenda, na may hiwalay na may-ari.
2. **Ituring ang pagsisiwalat ng bakas bilang imprastruktura ng larangan.** Ang pag-uulat ng compute at carbon sa tabi ng accuracy — na may pahayag sa pagtatagal kahit imperfect ang pagsukat — ang tanging ruta palabas ng problema sa hindi magkatugmang metriko.
3. **Idisenyo para sa walang-pasensyang mag-aaral.** Kung may pinaghihinalaang latency na gastos ang mas mababang carbon na opsyon, karamihan ng mag-aaral ay hindi ito pipiliin: panatilihing mababa ang latency, ilantad ang mga kontrol, at ilarawan ang epekto sa konkretong kinalabasan, hindi sa abstract na yunit ng carbon.
4. **Mas gustuhin ang mas magaan na deployment kung pinapayagan ng pedagohiya.** Ang pag-ground ng modelo sa isang lisensyadong lokal na data set at pag-quantize kasama ang fine-tuning ay nagbigay ng magagamit na accuracy sa maliit na bahagi ng enerhiya — gamitin muli ang pattern na iyon bago palakihin ang cloud inference.
5. **Buuin ang kakayahan ng guro sa pamamagitan ng pagbuo ng materyales, hindi ng mga kampanya ng kamalayan,** at punan ang puwang sa [[global-south|Global South]] kaysa mag-import ng ebidensya mula sa mga konteksto ng Hilagang Amerika at Europa.

## Mga karaniwang maling kuru-kuro

- **"Ang AI sa edukasyon sa kapaligiran ay pangunahing nagbibigay ng impormasyon."** Ang mga nasukat na pakinabang ay sa **paggawa ng desisyon**: ang mga mag-aaral na nagtrabaho kasama ang katuwang na AI sa loob ng istrukturadong gawaing [[inquiry-based-learning|pagsisiyasat]] ay nalampasan ang mga kapwa na pagsisiyasat lamang (**d = 0.69**) at ang tradisyonal na pagtuturo (**d = 1.88**) sa isang sukat ng paggawa ng desisyon, na ang mga pakinabang ay **nakakumpol sa pinakamahihina na hakbang**. Nasa kalidad ng pangangatwiran ang epekto, sa mga puntong pinakamahina ang mga mag-aaral.
- **"Ang pagsisiyasat lamang ang aktibong sangkap."** **Pinabuti ng pagsisiyasat na tinulungan ng AI ang paggawa ng desisyon sa klima kaysa sa pagsisiyasat lamang**, kaya ang ambag ng AI ay karagdagan sa estrukturang pedagogikal kaysa mapapalitan nito.
- **"Malaki pa rin ang malalaking epekto mula sa maliliit na sample."** Ang [[learning-design|disenyo ng pagtuturo]] na tinulungan ng AI sa ilalim ng Sustainable Development Pedagogy ay **nagpabuti sa mga lesson plan ng mga pre-service na guro na may d = 2.80 mula sa 28** kalahok — ang sariling salita ng mga reviewer ay *hindi kapani-paniwalang malaki*, at ang epekto na ganoong kalaki mula sa sample na iyon ay dapat ituring na senyales kaysa taya.
