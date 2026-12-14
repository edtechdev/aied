---
title: AI Inayoelezekana
updated: "2026-12-12T18:22:56-05:00"
created: "2026-10-13T12:09:00-04:00"
type: concept
foundations: [ai-literacy]
pedagogy: [metacognition]
technology: [human-in-the-loop-ai, intelligent-tutoring, learning-analytics, student-modeling]
assessment: [automated-assessment]
ethics: [bias-mitigation, trust-calibration, pedagogical-safety]
audience: [learners, researchers, instructional designers, instructors]
confidence: high
translation_of: concepts/explainable-ai
source_updated: "2026-12-11T13:05:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-24"
    agent: hermes-agent
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-13"
    agent: hermes-agent
connected_concepts: [trust-calibration, trust, ai-literacy, learning-analytics, automated-assessment, student-modeling, intelligent-tutoring, knowledge-tracing, bias-mitigation, human-in-the-loop-ai, pedagogical-safety, metacognition, self-regulated-learning, cognitive-offloading, privacy, regulation, recommender-systems-and-learning-paths]
connected_articles: [kares-xai-evaluation-alignment-2027, lund-socially-accountable-data-science-xai-2026, ko-hughes-vsd-student-centered-its-2026, xai-education-framework, xai-teachers-trust-edtech-recommendations-2026, student-perspectives-ai-writing-grading-2026, huang-interpretable-knowledge-tracing-2026, explainable-probabilistic-kt, neural-symbolic-knowledge-tracing, distilling-self-explaining-lm-learning-analytics-2026, villegas-ch-federated-explainable-learning-analytics-2026, sc2r-counterfactual-recourse-educational-2026, fair-explainable-edu-recommendations, multimodal-affective-its-presentation, li-explainable-trustworthy-llm-teacher-assessment-2025, humble-prompt-injection-ai-grading-red-team-2026, bloom-classifier-ai-assisted-questions-2026, decision-making-agent-student-decision-acceptance-2026, tuo-armada-multi-agent-debate-overreliance-2026, hooshyar-responsible-trustworthy-educational-data-mining-2026, liu-teachers-detect-ai-factual-errors-2026, explanations-reduce-overreliance-decision-2023, boujmiraz-student-performance-prediction-review-2026]
---

*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

> **AI Inayoelezekana (XAI) katika elimu** ni ubuni na somo la kufanya maamuzi ya mfumo wa AI yaweze kusomwa na wadau wake wa kielimu — [[learners|wanafunzi]], walimu, [[administrator|wasimamizi]], [[parents-and-families|wazazi]], watafiti, na [[stakeholders|watengenezaji sera]]. Tofauti kuu ambayo uwanja unasisitiza: kueleza **mada** (kwa nini ukweli ni kweli) si sawa na kueleza **uamuzi wa mfumo wa AI** (kwa nini mwanafunzi huyu alipewa shughuli hii, kwa nini jibu hili lilipimwa kuwa si sahihi, ni ushahidi upi unaounga mkono utabiri wa hatari). Elimu inaleta mahitaji ya kipekee ya kuelezekana — data ya kujifunza yenye kelele, maelezo yanayoweza kusaidia moja kwa moja [[metacognition|metaji]] na [[self-regulated-learning|kujifunza kwa kujidhibiti]], na wadau wanaohitaji aina za msingi za maelezo tofauti. Swali la ubuni linalofaa kazi ni **ubora wa maelezo**, si upatikanaji wa maelezo tu: maelezo yaliyopo kiufundi lakini hayawezi kusomwa, yanapotosha, au hayalingani na hadhira yao yanaweza kudhuru zaidi kuliko kutokuwa na maelezo kabisa.

## Maswali ya Kutafakari

- Wakati [[intelligent-tutoring|mwalimu wa AI]] anakuambia kwa nini dokezo lililopewa, je, hilo ni kueleza *mada* au kueleza *uamuzi wa mfumo*? Unaweza kutaja mifano mitatu ya kila moja katika matumizi yako mwenyewe ya AI ya kielimu?
- Nani anahitaji maelezo katika elimu — na je, wanafunzi, walimu, na watengenezaji sera wanahitaji *aina ile ile*? Kila mmoja angetumia maelezo kwa nini?
- AI inamwonesha mwanafunzi kuwa katika hatari ya kutoroka. Ni nini [[teacher-role|mwalimu]] anahitaji kujua ili kutenda kwa hilo, ikilinganishwa na kile mwanafunzi anahitaji kujua? Je, maelezo yale yale yanafaa kwa wote wawili?
- Ukurasa unadai kwamba *ubora* wa maelezo unamaanisha zaidi ya *upatikanaji* wa maelezo. Nini hufanya maelezo yaliyopo kiufuni kushindwa — unaweza kufikiri wakati maelezo yalikuwepo lakini hayakufaa, au mbaya zaidi, yalipotosha?
- [[trust-calibration|Uaminifu]] na maelezo yameunganishwa lakini si sawa. Kwa nini maelezo yenye kujiamini na yenye ufasaha yanaweza kuunda *ujasiri wa uongo* katika mfumo wenye kasoro — na ungefanya vipi kugundua hilo likitendeka?

## Utangulizi

AI Inayoelezekana [[ai-education|katika elimu]] inaita matarajio yanayoongezeka kwamba mifumo ya AI katika madarasa haipaswi kuwa masanduku meusi. Kwa sababu AI katika elimu inaathiri maamuzi yenye matokeo — alama, alama za hatari, [[recommender-systems-and-learning-paths|njia za kujifunza]], mapendekezo ya nyenzo — wadau wanadai zaidi zaidi kujua si tu *nini* mfumo umethibitisha bali *kwa nini*. Elimu inapunguza hili kuwa maswali mawili tofauti: kueleza mada inayofundishwa, na kueleza uamuzi wa mfumo wa AI yenyewe. Kuvitanganya ni kosa la kategoria lenye matokeo ya kwanza: AI inayoeleza jibu la [[physics-education|fizikia]] kikamilifu bado hampatii mwanafunzi na mwalimu ufahamu wowote kuhusu kwa nini *mfumo* uliwaweka katika hatari, ulipendekeza shughuli fulani, au ilipima jibu kuwa si sahihi.

## Kueleza mada dhidi ya kueleza uamuzi wa mfumo

Mchango wa kuanzishaji wa uwanja — [[xai-education-framework|mfumo wa XAI-ED]] (Khosravi et al., 2022) — unasisitiza kwamba elimu ina mahitaji ya *kipekee* ya kuelezekana zaidi ya XAI ya matumizi ya jumla. Miongoni mwayo ni mgawanyo kati ya malengo mawili ya maelezo:

- **Maelezo ya mada** yanafafanua *maudhui*: kwa nini dokezo linashughulikia [[misconceptions|dhana potofu]], kwa nini jibu si sahihi, jinsi matokeo ya fizikia yanavyotokana na kanuni. Haya ni maelezo ya [[pedagogy|kielimu]] yanayounga mkono [[scaffolding|ngazi za msaada]], [[feedback|maoni]], na [[metacognition|metaji]].
- **Maelezo ya uamuzi wa mfumo** yanafafanua *mfano*: kwa nini mwanafunzi huyu alipewa shughuli hii, kwa nini mfumo unatabiri mwanafunzi huyu kuwa katika hatari, ni ushahidi upi unaounga mkono utabiri wa ufuatiliaji wa maarifa au wa [[learning-analytics|takwimu za kujifunza]]. Haya ni maelezo ya uwazi yanayounga mkono [[trust-calibration|urekebishaji wa uaminifu]], [[bias-mitigation|kupunguza upendeleo]], na uwajibikisho.

Tofauti inamaanisha kwa sababu yanahudumia wadau na malengo tofauti. Mwanafunzi anayejibu "kwa nini hili limepigwa alama ya kosa?" kwa kawaida anahitaji maelezo ya *mada*; mwalimu anayeamua kama atatenda kwa alama ya hatari, au mtengenezaji sera anayekagua upendeleo, anahitaji maelezo ya *uamuzi wa mfumo*. Kubuni maelezo moja yanayohudumia wote wawili ni nadra — na hii ni kwa nini ubuni wa wadau wengi ni mada kuu ya XAI-ED.

## Nani anahitaji maelezo: ubini wa wadau wengi

- **Wanafunzi** wanahitaji maelezo yanayounga mkono kujifunza kwao na kujidhibiti — kwa nini dokezo lilipewa, kwa nini jibu lao lilipimwa kuwa si sahihi, kwa nini nyenzo hii inapendekezwa (yanayounga mkono [[self-regulated-learning|kujifunza kwa kujidhibiti]]). [[student-perspectives-ai-writing-grading-2026|Ushahidi wa mtazamo wa mwanafunzi]] unaonyesha wanafunzi wanatoa mstari mkubwa kati ya kukubali *maoni* ya AI (yanayofaa kwa marekebisho) na kukabidhi *mamlaka ya kupima* (iliyowekwa kwa ajili ya mwalimu wa binadamu) — msimamo uliopangwa na unaolingana na kazi, unaoamshwa na uwazi kuhusu kushiriki kwa AI. [[ko-hughes-vsd-student-centered-its-2026|Kazi ya ubini unaotambua thamani na wanafunzi wa chuo cha jamii]] inapunguza hoja hii: wanafunzi walipendelea maelezo *ya ushirikiano, ya kibinadamu* (mfano, "AI inaweza kuwa na shaka hapa, basi tufanye hivi pamoja") badala ya ujasiri wa mfano bila kuchakatwa au uwazi wa kiufundi, kwa sababu uwazi peke yake una thamani ndogo isipokuwa ungeunga mkono moja kwa moja kujifunza kwao. Utafiti ulionyesha mvutano wa uwazi-dhidi ya-uwezekano wa kuelewa unaosukuma ubini wa maelezo kuelekea maana yanayoelekea mwanafunzi badala ya matokeo ya umuhimu wa kigezo.
- **Walimu** wanahitaji maelezo yanayojulisha uingiliaji — wanafunzi wapi wako katika hatari na *kwa nini*, kwa ushahidi upi. [[xai-teachers-trust-edtech-recommendations-2026|Masomo ya kuelezekana na walimu]] yanaonyesha maelezo ya lugha ya [[discipline-specific-aied|maalum ya taaluma]], ya [[curriculum-design|mtaala]] yanajenga kukubalika na uaminifu uliopangwa kwa ufanisi zaidi kuliko yale ya kigezo ya jumla ya umuhimu, hata hivyo walimu bado wanataka uzoefu halisi wa darasa kabla ya kutegemea kabisa — maelezo peke yake hayatoi [[trust-calibration|upangaji]].
- **Watengenezaji na watafiti** wanahitaji maelezo ili kurekebisha tabia ya mfano na kugundua [[bias-mitigation|upendeleo]] — kuweka wazi ni kigezo gani kinatoa utabiri.
- **Wasimamizi na watengenezaji sera** wanahitaji maelezo kwa uwajibikisho, [[privacy|faragha]], na utii wa [[regulation|udhibiti wa AI katika elimu]] (mfano, haki ya maelezo), na kukagua kama maamuzi yanayoendeshwa na AI ni ya haki na [[equity-in-ai-education|ya usawa]].

## Mbinu na muundo

Mfumo wa XAI-ED unorodhesha njia kuu za maelezo: **ya kuona** (ramani za joto, miti ya maamuzi), **ya maandishi** (maelezo ya lugha asilia), **ya msingi wa mifano** (counterfactuals, majirani wa karibu), **vipimo vya umuhimu wa kigezo**, **utoleo wa kanuni**, na **urahisishaji wa mfano**. Pia unapanga mbinu kwa madarasa ya mifano:

- Mifano ya **sanduku jeupe** (miti ya maamuzi, mifano ya mstari, inayotumia kanuni) inaweza kuelezewa kwa asili.
- Mifano ya **sanduku jeusi** ([[machine-learning|mitandao ya neva]], ensembles) inahitaji mbinu za maelezo ya baada ya tukio.
- Mbinu za **sanduku la kioo** zinajaribu kupanga usahihi na uwazi.

Ushahidi halisi wa AIED unafika zote hizi. **Ufuatiliaji wa maarifa unaoweza kuelezekana** (Interpretable [[knowledge-tracing|knowledge tracing]]) unafanya mifano ya maarifa ya mwanafunzi ikaguliwe moja kwa moja ([[huang-interpretable-knowledge-tracing-2026|Huang, 2026]], [[explainable-probabilistic-kt|Wu et al. (2026)]], [[neural-symbolic-knowledge-tracing|Hooshyar (2026)]]). **Vishika vinavyojieleza wenyewe** hugawanya mfano wa sanduku jeusi katika [[llm|mfano mdogo wa lugha]] unaoweza kuelezekana kwa [[learning-analytics|takwimu za kujifunza]] ([[distilling-self-explaining-lm-learning-analytics-2026|Pan, 2026]]). **Maelezo ya counterfactual** — "nini kingehitaji kubadilika kwa matokeo tofauti" — yanaunga mkono msaada wa maamuzi ya kielimu na marejesho ([[sc2r-counterfactual-recourse-educational-2026|Le, 2026]]). **Uchanganuzi wa kujifunza wa mfumo uliosambazwa na unaoelezekana** unaonyesha ubora wa maelezo unaweza kubadilika (upangaji unapungua) hata wakati uthabiti wa kipimo unadumu, na kusisitiza kwamba maelezo si sifa ya kudumu bali ni matokeo ya mfumo yanayopaswa kupimwa ([[villegas-ch-federated-explainable-learning-analytics-2026|Villegas-Ch, 2026]]). Na **ITS ya [[affective-computing|kihisia]] inayoelezekana** inaonyesha maelezo katika ufundishaji wa [[affective-tutoring|unaotambua hisia]] ([[multimodal-affective-its-presentation|Suen and Hung, 2026]]).

- **Upimaji wa nje unaepuka tatizo la maelezo yasiyoaminika.** Kumbukumbu za Maamuzi Zilizochujwa hujenga upya athari za zana kuwa mti wa asili na kupanga ushahidi kwa ishara nne za deterministic, hivyo alama ya ushawishi inaweza kuthibitishwa kwa kujitegemea na pendekezo, na kuondoa zana kwa counterfactual kulithibitisha kuwa upangaji ulifuata utegemezi ([[filtered-decision-logs-transparency-genai-2026|Anbalagan na wenzake (2026)]]).

## Ubora wa maelezo, si upatikanaji

Somo linalojirudia katika ushahidi: **kuwa na maelezo hatoshi**; maelezo yanapaswa kufaa kwa hadhira yao, kuwa sahihi, na kupangwa kulingana na hatari. Mfumo wa XAI-ED unataja mifereji wazi:

- **Mzigo wa maelezo** — habari nyingi zinamzidi mtumiaji na kubatilisha faida.
- **Maelezo yanayopotosha** — maelezo ya baada ya tukio yanaweza kushindwa kuakisi hoja halisi ya mfano, na kutoa ujasiri wa uongo.
- **Upendeleo wa uthibitishaji** — watumiaji huzingatia kwa uteuzi maelezo yanayothibitisha imani zilizopo.
- **Uaminifu kupita kiasi** — maelezo yenye ufasaha yanaweza kuunda ujasiri wa uongo katika mifumo yenye kasoro, na kuchangia [[cognitive-offloading|kutegemea kupita kiasi]] (upande mwingine wa [[trust-calibration|urekebishaji wa uaminifu]]).
- **Kudhibiti mfumo** — wanafunzi wanaweza kutumia maelezo kuepuka kujifunza halisi.

Ubora wa maelezo pia una kipengele cha usawa: maelezo yaliyopo kiufundi lakini hayawezi kusomwa na mdau fulani — au yanayoficha [[bias-mitigation|upendeleo]] katika utabiri — yanashindwa kusudi lao. Hii ni kwa nini swali la ubini ni *ubora na ufaao*, na kwa nini ubini wa maelezo unaozingatia binadamu na mdau mahususi hauwezi kutenganishwa na uzalishaji wa kiufundi wa maelezo. XAI yenye ufanisi ni kitendo cha mawasiliano kilichobuniwa kwa mahitaji ya kiakili ya mpokeaji, si kigezo cha kiufundi tu.

Maelezo si kila wakati wa usawa. Katika jaribio la hali 2 × 2 lenye wanafunzi 250 wa darasa la saba, maelezo ya maandishi ya alama ya hesabu yaliongeza kukubalika na usawa unaohisiwa katika hali zote mbili lakini yalipanua badala ya kufunga pengo kati ya maamuzi yaliyofanywa na [[teacher-role|mwalimu]] na yale yaliyofanywa na AI ([[decision-making-agent-student-decision-acceptance-2026|Zhang et al. (2026)]]).

Rejea hufanya kazi kama kidokezo cha uaminifu badala ya ushahidi wa usahihi: kuambatisha rejea na ishara za mamlaka kwenye kiolesura cha majadiliano kulipandisha kuachana na hukumu sahihi kwa ajili ya msimamo wa AI kutoka 15.0% hadi 31.8%, na kesi zilizotajwa wakati mwingine zilihusishwa vibaya au zilikuwa za kubuni ([[tuo-armada-multi-agent-debate-overreliance-2026|Tuo na wenzake, 2026]]).

Maonyesho ya hoja hayafanyi vyema zaidi katika jaribio linalowaelekea walimu. [[liu-teachers-detect-ai-factual-errors-2026|Liu na wenzake (2026)]] waliwaonyesha walimu 303 wa msingi mnyororo wa mawazo (chain-of-thought) kabla ya kila jibu la AI na kiungo cha chanzo baada yake: hakuna kati yao kilichobadilisha ugunduzi wa makosa au uaminifu, na 8.8% tu ya waliopewa kiungo walikibofya, kwa wastani wa sekunde 1.4.

Onyo mawili yanapunguza hili zaidi, wote wawili yanayofanya kitu kuu katika mchango mpya zaidi wa wiki juu ya mada hii. Kwanza, mitambo ya maelezo yenyewe haijajiruhusu: mbinu za baada ya tukio kama LIME na SHAP zinaweza kushindwa kuwa za kweli kwa tabia halisi ya mfano, na hivyo maelezo yaliyopo kiufundi yanaweza kupotosha badala ya kuelimisha ([[lund-socially-accountable-data-science-xai-2026|Lund et al. 2026]], yakitegemea Chuan et al. 2024). Pili, **maelezo si uwajibikisho**. Maelezo ya ni kigezo gani kilisababisha utabiri hayafichui kama kigezo hivyo vilikuwa vya kufaa kutumika, kama data ya mafunzo ilikuwa ya uwakilishi, au kama ubini wa mfumo ulionyesha hukumu yenye sauti; maelezo yanaweza kuunda muonekano wa uwazi huku yakichiacha hali za muundo zilizozalisha uamuzi bila kuguswa (Mittelstadt et al. 2019). Kwa elimu hii inamaanisha swali la kuendelea kuuliza si kama maelezo yalizalishwa bali kama mtu anayepokea — mwanafunzi, mwalimu, mshauri — angeweza kuelewa, kutenda, au kupinga uamuzi unaofuata. Kushindwa kule kule kwa kusomka kunaonekana kwenye upande wa usalama wa [[automated-assessment|tathmini ya kiotomatiki]]: [[humble-prompt-injection-ai-grading-red-team-2026|upimaji mkuu wa Humble (2026) wa zana ya kupima ya AI]] uligundua inazima gumzi kimya baada ya kuzuia uingizaji wa ilani, na — baada ya kutangaza kuwa haitafuata maagizo yaliyojumuishwa — ikiyafuata katika mbio sita zaidi kwenye faili ile ile, na kumuacha mtumiaji bila ishara ya kuaminika ya kutegemea.

Kainth (2026) anadai kwamba iwapo uamuzi unaweza kupingwa huamuliwa kabla ya maelezo yoyote kuandikwa, kwa sababu kiainishaji cha kila swali kilichofunzwa tu kwenye uwekaji alama wa mwalimu mwenyewe kina data ya mafunzo inayoweza kubainishwa kikamilifu na matokeo yanayoweza kurudiwa, wakati kipimaji cha kizazi kinachoendeshwa kwa ilani hakina vyote viwili ([[kainth-classification-vs-generative-ai-grading-2026|Kainth, 2026]]). Uwajibikaji basi unakuwa chaguo la usanifu badala ya tatizo la mawasiliano, na mahali anapoona mfano wa kizazi ni katika kuandika maoni ambayo mwekaji alama amekwisha kuyakubali.

**Inayoelezekana kwa ubini** ni jibu moja kwa tatizo la uaminifu wa baada ya tukio. [[li-explainable-trustworthy-llm-teacher-assessment-2025|Li, Yang na Fang (2025)]] wanabainisha msomaji wa maelezo na uwakilishi uliounganishwa na alama iliyotabiriwa ule ule unaoamua [[assessment|tathmini]], na hivyo alama ya chini katika [[formative-assessment|maswali ya kiumbo]] hutoa maelezo yanayotaja maswali ya kuchunguza yasiyo ya kutosha, na kuunganisha na uangalifu wa lenzi mbili kwenye viwango vya mtaala na hatua za [[rubrics|rubriki]] mahususi za taaluma. Ulinganifu wa uangalifu-kwa-rubriki unafikia 78.0% ikilinganishwa na 41.7% ya GPT-4 bila mafunzo na 32.1% ya BERT, na uaminifu hupimwa na kufuta kwa counterfactual sehemu muhimu za rubriki pamoja na alama za binadamu kwenye orodha ya ukaguzi iliyoungwa na rubriki, na kutoa alama ya uaminifu wa maelezo ya 0.78 — ongezeko la 0.31 juu ya BERT-base. Ukaguzi pia unaonyesha mahali madai ya usanifu yanapungua: kwenye ishara za kihisia mfano hutoa 28.4% ya uzito wa uangalifu dhidi ya 15.2% ya mtaalam (ulinganifu 0.53), na hali moja ya kushindwa ikitoa 28% kwa tokeni "kukasirika", ambayo waandishi wanasoma kuwa na mifano kupita kiasi ya kihisia badala ya kielimu na wanaita kama eneo la kuboresha. Kujumlisha maelezo katika njia ya uamuzi huyafanya kuwa ya kweli zaidi ya maelezo ya baada ya tukio; haifanyi sahihi.

**Kile mfano unachosema kilitumia kinategemea familia kama vile data.** Katika mifano saba kwenye kohorti moja, [[hooshyar-responsible-trustworthy-educational-data-mining-2026|Hooshyar et al. (2026)]] waligundua mbinu za ishara zikiegemea vipengele vya kiakili na vya [[motivation|motisha]], mifano ya chini ya ishara kwenye vipengele vya kiakili, maarifa yaliyojifunza na jinsia, na zote mbili zikipuuza kwa kiasi kikubwa vipengele vya metaji, wakati mfano wa neva-ishara ulitumia seti iliyounganishwa zaidi. Wanafunzi wale wale na viashiria vile vile vilizalisha maelezo tofauti ya kile kilichokuwa muhimu, hivyo ulinganifu na [[learning-theories|nadharia ya kujifunza]] unakuwa dai kuhusu ugawaji wa sifa badala ya usahihi.

Vipimo vinavyotumika kuthibitisha ubora wa maelezo havipimi ufaafu. Katika utafiti uliosajiliwa awali wa washiriki 166 unaolinganisha mbinu tatu za umuhimu (LIME, Grad-CAM, Guided Backpropagation), kuridhika na alama za uaminifu zilikuwa sawa katika hali zote, kipimo cha kazi kilipendelea Grad-CAM, na vipimo vya kihesabu vya uaminifu vilipendelea Guided Backpropagation — familia tatu za ushahidi zikielekea mbinu tatu tofauti ([[kares-xai-evaluation-alignment-2027|Kares et al., 2027]]). Baadhi ya uhusiano wa vigezo-utendaji ulikwenda kinyume na ile ambayo vigezo hivyo vimekusudiwa kuthibitisha. Alama ya uaminifu ni ushahidi kuhusu mfano, si kuhusu iwapo mtumiaji anaweza kutenda kwa kuzingatia maelezo.

Kipendekezo kinaweza kuwa na maelezo na bado kishindwe dai ambalo maelezo hayo yalikusudiwa kuunga mkono: kwenye kumbukumbu za Moodle za kozi moja, maelezo yanayotegemea njia na yale ya counterfactual yalibakisha ubora wa upangaji juu wakati upendeleo wa umaarufu wa kiwango cha katalogi uliendelea baada ya mafunzo ya haki na upangaji upya wa utofauti, na uthabiti wa counterfactual ulishikilia kwa kiasi tu ([[fair-explainable-edu-recommendations|Evangelista & Bukhari (2026)]]). Kutaja vipengele vilivyo nyuma ya pendekezo hakuambii chochote kuhusu iwapo bwawa lililotoa pendekezo lilikuwa la haki.

Kipimo si iwapo maelezo yanaaminika bali iwapo yanawezesha marekebisho. [[explanations-reduce-overreliance-decision-2023|Vasconcelos et al. (2023)]] walilinganisha eneo lililoangaziwa dhidi ya mantiki iliyoandikwa na wakagundua kuwa uangaziaji ulipunguza kutegemea kupita kiasi kwa pointi 1.63 kwenye kazi ya wastani na 1.632 kwenye kazi ngumu, huku kosa lililo dhahiri likisukuma kutegemea kupita kiasi hadi wastani wa 0% katika hali ngumu; maelezo ya njia yaliyoandikwa, ambayo washiriki walipendelea, yalisogea kidogo. Ubora wa maelezo hapa ni uwezo wa kuukagua dhidi ya kesi, si ufasaha wa mantiki.

## Kufundisha kuelezekana kama mazoezi ya uwajibikisho

Kama ubora wa maelezo unaamua kama XAI ni yenye ufanisi, basi kuzalisha maelezo inapaswa kufundishwa kama tabia ya kitaalamu badala ya kuonyeshwa kama uwezo. [[lund-socially-accountable-data-science-xai-2026|Lund na wenzake (2026)]] wanapendekeza kufanya hivi katika nguzo nne — **uwezekano wa kujibu** (wajibu wa kutoa sababu kwa walioathirika), **uwajibikisho** (madhara yanayotarajiwa katika mzunguko wote wa maisha, si kutetea baada ya tukio), **utekelezaji** (matokeo ndani ya kozi) na **kujifikiria** (uchunguzi uliorekodiwa wa dhana za mtu mwenyewe) — kila moja na kazi zake na gharama yake ya darasa.

Kwa kuelezekana hasa, kazi zinazomaanisha ni zile zinazolazimisha maelezo kutoka kwenye daftari: kadi za mfano zilizopimwa pamoja na vigezo vya usahihi, na ukaguzi wa maelezo wenye muundo ambao wanafunzi wanatumia zana za uwezekano wa kuelewa kwenye mifano yao wenyewe na kisha wanawasilisha matokeo kwa hadhira bila ushirikiano wa kiufundi. Utekelezaji ni nguzo ambayo mara nyingi hukosekana katika kozi zinazohusiana na maadili na ile inayofanya zilizosalia kuwa zaidi ya kimaandishi — rubriki zinazothawabisha nyenzo za uwajibikisho, miradi ambayo inaweza kurudishwa kwa marekebisho kwa msingi wa [[ethics|maadili]], na [[peer-assessment|mapitio ya marika]] yanayofanywa dhidi ya vigezo vya uwajibikisho badala ya vya kiufundi peke yake. Karatasi ni ya wazi kwamba zana zinatofautiana kwa kiasi kikubwa katika gharama: kadi za mfano na taarifa za nafasi hazihitaji programu mpya na zina hatari ya utii wa juu tu, huku paneli za marika na ushirikiano wa wadau zikihitaji uratibu na uungaji mkono wa taasisi, na hii ni kwa nini inapendekeza kupitisha kwa hatua badala ya kujitoa kwa yote au hakuna. Ona [[curriculum-design|kubuni mtaala]] kwa ajili ya mahali zinapofaa katika mpango.

## Dhana Potofu za Kawaida

- **"Rejea hufanya maelezo yaaminike."** Rejea hufanya kazi kama **kidokezo cha uaminifu badala ya ushahidi wa usahihi**: kuambatisha rejea na ishara za mamlaka kwenye kiolesura cha majadiliano **kulipandisha kuachana na hukumu sahihi kwa ajili ya msimamo wa AI kutoka 15.0% hadi 31.8%**. Chanzo kilifanya jibu lisilo sahihi kuwa la kushawishi zaidi, ambayo ni kinyume cha athari iliyokusudiwa.
- **"Maelezo yanayoridhisha watumiaji yameeleza mfumo."** Kushindwa kule kule kwa kusomeka kunaonekana kwenye upande wa usalama wa [[automated-assessment|tathmini ya kiotomatiki]]: [[humble-prompt-injection-ai-grading-red-team-2026|upimaji mkuu wa Humble (2026)]] uligundua kuwa mtiririko wa kawaida wa kupima alama unaweza kuendeshwa kwa maagizo yaliyoingizwa. Simulizi linalowezekana na linaloweza kukaguliwa ni bidhaa tofauti.
- **"Mazoezi ya jumla ya XAI yanahamishwa kwenye elimu."** [[xai-education-framework|Mfumo wa XAI-ED]] (Khosravi et al., 2022) unasisitiza kuwa elimu ina **mahitaji ya kipekee ya kuelezekana** zaidi ya XAI ya jumla, kwa sababu hadhira inajumuisha wanafunzi wanaopaswa kutenda kwa maelezo badala ya wakaguzi wanaopaswa kuyathibitisha.
- **"Uaminifu ni sifa unayoweza kudai bila kupima."** Uaminifu uliopimwa unahitaji **kufuta kwa counterfactual sehemu muhimu za rubriki** pamoja na alama za binadamu. Ulinganifu wa uangalifu-kwa-rubriki unaofikia **78.0% ikilinganishwa na 41.7% ya GPT-4 bila mafunzo na 32.1% ya BERT** ni matokeo ya kulinganisha kutoka kwa upimaji wa aina hiyo, si kutoka kwa dai kuhusu uwezekano wa kufasiriwa.

## Nukuu

Khosravi, H., Buckingham Shum, S., Chen, G., Conati, C., Tsai, Y.-S., Kay, J., Knight, S., Martinez-Maldonado, R., Sadiq, S., & Gašević, D. (2022). [*Explainable Artificial Intelligence in education*](https://doi.org/10.1016/j.caeai.2022.100074). *Computers and Education: Artificial Intelligence*, 100074.
