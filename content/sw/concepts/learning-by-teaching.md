---
title: Kujifunza kwa Kufundisha
created: "2026-10-13T05:41:00-04:00"
type: concept
pedagogy: [active-learning, learning-by-teaching, scaffolding, self-regulated-learning]
technology: [generative-ai, intelligent-tutoring]
assessment: [feedback]
discipline: [cs education]
confidence: high
translation_of: concepts/learning-by-teaching
updated: "2026-12-11T00:01:54-05:00"
source_updated: "2026-12-08T14:58:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
contributors: [editor]
ai_assist:
  - model: stepfun/step-5-preview:free
    role: translation
    date: "2026-10-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-29"
    agent: hermes-agent
connected_concepts: [pedagogical-patterns, generative-ai, active-learning, constructivist, scaffolding, self-regulated-learning, metacognition, desirable-difficulties, cognitive-offloading, cs-education, collaborative-learning, intelligent-tutoring, pedagogical-agent, pedagogy]
connected_articles: [chatgpt-teachable-agent-programming-lbt-2024, explique-teachable-agent-algorithms-546-students-2026, prompting-teachability-novice-personas-lbt-2026, socrates-students-instructors-llms-lbt-2025, teaching-ai-vocabulary-lbt-llms-2026, knowloop-confusion-to-consolidation-2026, simulating-novice-students-machine-unlearning-2026, simulating-students-java-programming-errors-llms, knowledge-building-tutor-learning-2026, jin-neurodivergent-teachers-llm-robot-2026]
---

*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

> **Kujifunza kwa Kufundisha (LbT)** — mfumo wa mafunishaji, unaotegemea athari ya protégé, ambao wanafunzi hukuza ufahamu wao kwa kuelezea maudhui kwa mwenzake, mwanafunzi mwingine, au wakala. Miaka mingi ya kazi katika LbT na ufundishaji kwa marika inaonyesha kuwa kuelezea dhana, kutabiri kutoelewana, na kujibu maswali zinaimarisha ufahamu na kusaidia uhamisho. Katika enzi ya AI, **mawakala wanaofundishwa** — na zinazidi **LLM zilizowekwa kama wanafunzi wapya** — zinatekeleza LbT kwa kiwango kikubwa, zikiweka wanafunzi kama walimu ambao lazima waeleze, warekebishe, na wajaze mapengo.

## Maswali ya Kutafakari

- Kumbuka wakati ulielewa kitu kweli tu baada ya kumuelezea mtu mwingine. Nini kilikuwa kikitokea akilini — na kwa nini unafikiri kufundisha huzalisha ufahamu wa kina zaidi kuliko kujifunza peke yako?
- Mtazamo wa kawaida ni kuwa kufundisha ni kwa wataalam, na wapya hawana cha kutoa. Lakini "kujifunza kwa kufundisha" hutegemea dhana kinyume: kuandaa kufundisha hukulazimu kupanga maarifa na kupata mapengo yako mwenyewe. Hiyo inabadilishaje mtazamo juu ya nani anayefaidika na kufundisha?
- Ukurasa unaelezea "mawakala wanaofundishwa" — programu ambazo wanafunzi huwafundisha kama sehemu ya kujifunza. Kwa LLM, unaweza kuweka chatbot kama mwanafunzi mwingine mwenye kukosea anaouliza maswali na kufanya makosa. Ungehitaji kubuni nini ndani ya mwanafunzi mwingine kama huyo ili kuboresha kujifunza kweli badala ya kuzungumza tu?
- Changamoto moja ni "ubunifu wa kukosea": mifano ya AI imefunzwa kutoa majibu ya kitaalam na yenye ufasaha, ambayo ni kinyume cha mwanafunzi mwenye mapambano ambaye mbinu ya kujifunza kwa kufundisha inamtaka. Kwa nini mwanafunzi mwingine mwenye kukosea anaweza kuwa na ufanisi zaidi kwa kujifunza kuliko mwanafunzi mwingine sahihi?
- Wakala anayefundishwa unaotegemea ChatGPT uliboresha kujifunza lakini mwelekeo wake wa kuzalisha kodi sahihi ulipunguza mazoezi ya kurekebisha makosa. Zana ambayo daima hutoa jibu sahihi inawezaje kumdhulumu mwanafunzi anayehitaji mazoezi ya kugundua na kurekebisha makosa?
- Kama ungebuni shughuli ya kujifunza kwa kufundisha kwa darasa lako mwenyewe, nini kingefanya kazi ya kufundisha iwe *yenye matokeo* kiasi kwamba wanafunzi waweke juhudi halisi badala ya kunakili na kubandika jibu?

## Utangulizi

Kujifunza kwa kufundisha ni ugunduzi, kwa kawaida unafuatiliwa kwa athari ya protégé, kwamba kuandaa kufundisha — na kuelezea kweli kwa mtu mwingine au kwa wakala anayefundishwa — huzalisha uchakataji wa kina zaidi kuliko kujifunza peke yake. Mahitaji ya kufundisha huwalazimu wanafunzi kupanga maarifa, kutabiri [[misconceptions|kutoelewana]] na kuzalisha maelezo, ambayo hufichua mapengo katika ufahamu wao wenyewe na kuimarisha [[metacognition|metaji]]. AI inaingia katika wazo hili kutoka pande zote mbili: [[intelligent-tutoring|mifumo ya ufundishaji]] na mawakala wanaofundishwa wanaweza kucheza mwanafunzi, huku fasihi inayokua ikiuliza nini kinatokea kwa kujifunza wakati mashine, badala ya mwanafunzi, hutoa maelezo ([[generative-ai|akili bandia ya kizazi]], [[cs-education|elimu ya sayansi ya kompyuta]]).

## Athari ya Protégé

Kujifunza kwa kufundisha hutegemea ugunduzi kwamba kuandaa kufundisha na kuelezea kweli kwa mtu mwingine huzalisha uchakataji wa kina zaidi kuliko kujifunza peke yake. Mahitaji ya kufundisha — kutamka mawazo, kutabiri kutoelewana, na kujibu maswali — huwalazimu wanafunzi kupanga maarifa, kutambua mapengo katika ufahamu wao wenyewe, na kuzalisha maelezo yanayosaidia kukumbuka na kuhamisha. Faida zinaonekana zaidi katika miktadha ya [[collaborative-learning|kujifunza kwa ushirikiano]] na katika nyanja zilizopangwa vizuri zinazounga mkono mawakala wanaofundishwa (mfano, Betty's Brain). Athari ya protégé inataja mbinu: wanafunzi hutoa juhudi zaidi na kufikiri kwa kina zaidi wanapojisikia na uwajibikisho wa kufundisha kitu, hivyo wanabainisha [[misconceptions|dhana potofu kuhusu AI]] na kujaza mapengo kupitia maelezo na [[metacognition|metaji]].

## Mawakala Wanaofundishwa: Kutoka Kanuni hadi Mazungumzo

**Mawakala wanaofundishwa** ni mifumo ya programu ambayo kujifunza kwa kufundisha hutekelezwa kupitia — mwanafunzi hufundisha mfumo kama sehemu ya kujifunza. Mawakala wa kawaida wanaofundishwa walikuwa wa kanuni au wa urejeshaji na wangeweza kujibu amri za kikomo tu; kikomo chao kikuu kilikuwa kutokuwa na uwezo wa kushiriki katika mazungumzo ya lugha ya asili. [[llm|Mifano mikubwa ya lugha]] hubadilisha hili: inaweza kuchukua wajibu kwa kubadilika kupitia [[prompt-engineering|ilani]] — ikijumuisha wajibu wa "mwanafunzi" anaouliza maswali au kufanya makosa — na kushiriki katika mazungumzo ya wazi, ikiruhusu LbT katika nyanja zisizo na muundo mkubwa (uandishi, msamiati) kuliko ilivyowezekana awali.

Msingi wa ushahidi wa hifadhi ya maarifa unafuatilia mabadiliko haya hadi **mawakala wanaofundishwa wa mazungumzo, wa msingi wa LLM**:

- **ChatGPT kama wakala anayefundishwa** ([[chatgpt-teachable-agent-programming-lbt-2024|Chen et al.]]) unaunga mkono LbT katika upangaji programu, ikiboresha faida za maarifa, uwezo wa upangaji programu, na [[self-regulated-learning|kujidhibiti kwa kujifunza]] — ingawa mwelekeo wake wa kuzalisha kodi sahihi unapunguza mazoezi ya kurekebisha makosa.
- **Explique kwa kiwango kikubwa** ([[explique-teachable-agent-algorithms-546-students-2026|Wang et al.]]) walitekeleza wakala wa AI anayefundishwa (Algorithm Apprentice) kwa wanafunzi 546 katika muhula wa wiki 11, wakigundua kuwa mazungumzo yanayoelekea maelezo yanatabiri uwasilishaji mdogo wa majaribio yasiyo sahihi, huku matumizi tena ya maudhui ya nje yakitabiri zaidi.
- **Ufundishaji wa msamiati** ([[teaching-ai-vocabulary-lbt-llms-2026|Uchida et al.]]) walitumia LLM kama mwanafunzi ili kuzalisha maswali ya mabadiliko, ikiboresha kukumbuka katika siku 3 na 7.

## Ubunifu wa Kukosea: LLM kama Wanafunzi Wapya

Changamoto kuu ya kubuni kwa mawakala wanaofundishwa wa msingi wa LLM ni kwamba LLM zimefunzwa kutoa majibu ya kitaalam na yenye ufasaha kwa chaguo-msingi — kinyume cha mwanafunzi mwenye mapambano ambaye mbinu ya LbT inamtaka. Kufanya LLM kuwa mwanafunzi mzuri kunahitaji **ubunifu wa kukosea**:

- **Makosa yaliyozalishwa yanaweza kupita kama halisi.** Katika utafiti wa kuchora uliofichwa, wataalam walichanganya vibaya mabandiko 164 kati ya 196 (83.7%) ya Java yaliyozalishwa na LLM kama yaliyoandikwa na binadamu, hivyo mwanafunzi anaweza kutoa mende halisi za kurekebisha badala ya kodi sahihi tu ([[simulating-students-java-programming-errors-llms|Keramati et al. (2026)]]).

- **[[prompting-teachability-novice-personas-lbt-2026|Kuomba uwezekano wa kufundishwa]]** (Miller & Bosch) waligundua kuwa ilani za vikomo zinazolazimu kwa uwazi uzalishaji wa makosa (mfano, "jibu vibaya" au "pata 2–3 ni makosa") huzua tabia ya mwanafunzi mzuri kwa uaminifu mkubwa zaidi kuliko ilani za hadhi, za dhana potofu, au za kutokuwa na uhakika.
- **[[socrates-students-instructors-llms-lbt-2025|Mapengo ya maarifa yaliyobuniwa]]** (Yang et al.) hubuni matatizo ambayo LLM haiwezi kutatua bila maarifa ambayo mwanafunzi tu anayo, ikifanya kufundisha kuwa lazima na kupinga kutegemea kupita kiasi bila kujua wa matumizi ya LLM-kama-mwalimu.
- **Vikomo vya mwanafunzi wa Explique** (Wang et al.) vinamwambia mwanafunzi (a) kubaki mwanafunzi, (b) kuendelea kuomba ufafanuzi hadi maelezo ya mwanafunzi ni sahihi, na (c) kamwe kufichua maelezo lengwa — na *kupinga* wanafunzi wanaojaribu kubadilisha wajibu na kumwomba mwanafunzi kuelezea nyuma.
- **Kusikufunza kama njia ya kiwango cha uzito kwenda kukosea.** Kusikufunza kwa mashine kunadhibiti vipengele 16 vya maarifa vilivyolengwa katika Mistral-7B, kikishusha usahihi kutoka takribani 0.75 kwa uwiano wa kusahau wa 10% hadi chini ya 0.5 kwa 40% huku mfano wa msingi ukishikilia karibu 0.85. Maarifa yaliyodhibitiwa yalirudi kupitia kujifunza tena kwa usimamizi na mazungumzo ya uongozi, hivyo kiwango cha maarifa cha mwanafunzi ni kigawi badala ya madai ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]).

- **Usimamizi kama kazi ya mwanafunzi anayefundishwa.** Katika kesi ya ubunifu ya kozi mbili, wanafunzi huajiri, huanzisha na hufundisha msaidizi wa matumizi ya jumla, kisha huandika kile alichokosea; waelimishaji wanaripoti kwamba kuelezea kanuni kwa zana kuliwafafanulia wanafunzi kanuni hizo ([[rodak-braddock-hire-ai-personal-assistants-2025|Rodak na Braddock, 2025]]).
## Kuuliza, Kujidhibiti, na Kujifunza kwa Njia ya Amilifu

Vipaumbele viwili zaidi vinajirudia katika hifadhi ya maarifa:

- **Maswali yanabainisha mapengo ya maarifa.** Mifumo ya LbT hutumia maswali yaliyozalishwa na mwanafunzi kufichua mapengo na kuimarisha ufahamu, na [[teaching-ai-vocabulary-lbt-llms-2026|maswali yaliyozalishwa na LLM]] yanabadilisha vizalishaji thabiti vya kiolezo.
- **Kufundisha-nyuma hufichua kile ambacho ufafanuzi haufichi.** Katika mfumo wa mapitio ya baada ya hotuba wenye washiriki 22, mwakala wa Mwanafunzi-mwenzake wa tafakari kwa kuwapa wanafunzi kufundisha-nyuma alifichua mapengo kati ya kile wanafunzi waliamini wanakielewa na kile wangeweza kutamka, ambayo ufafanuzi uliotegemea hotuba peke yake haukuwa umefichua ([[knowloop-confusion-to-consolidation-2026|Fang & Reidsma (2026)]]).
- **LbT [[scaffolding|inaweka ngazi za msaada]] kwa kujidhibiti-[[regulation|udhibiti wa AI katika elimu]].** Kufundisha [[conversational-ai|wakala wa mazungumzo]] hukuza [[self-efficacy|uwezo binafsi]] na utekelezaji wa mikakati ya kujidhibiti kwa kujifunza, na kuunganisha LbT na [[desirable-difficulties|changamoto zinazotamanika]] — kitendo chenye juhudi cha kuelezea na kurekebisha ni mapambano yenye tija yenyewe ambayo kuondoa msuguano wa AI ungefuta.
- **Kile kinachotabiri kujifunza kwa mwalimu ni kujenga maarifa, si [[prior-knowledge|maarifa ya awali]]**. Katika walimu 23 wa shule ya kati, sehemu ya majibu ambayo yalijenga maarifa badala ya kuyarudia ilitabiri alama za jaribio la baada ya dhana (β = .138, p < 0.05) huku alama za awali za jaribio hazikutabiri nani alizizalisha, na walimu wenye maarifa ya awali ya chini waliojenga maarifa walimaliza sawa na wenzao wenye maarifa ya awali ya juu ([[knowledge-building-tutor-learning-2026|Ameen et al., 2026]]).

## Kwa Nini Inamuhimu katika Elimu ya AI

Kujifunza kwa kufundisha ni mwelekeo wa kina, [[active-learning|kujifunza kwa shughuli]] unaopingana na mifumo inayotawala ya LLM-kama-mwalimu. Pale mwalimu anapotoa majibu (na kuhatarisha [[cognitive-offloading|Kutegemea Kupita Kiasi]]), mpango wa LbT unafanya mwanafunzi kuwa mwalimu, ikilazimu maelezo, kugundua mapengo, na uundaji wa maarifa. Hii inaweka LbT kama mkakati muhimu wa kubadilisha [[generative-ai|AI ya kizalishaji]] kutoka tegemezi hadi zana ya kujifunza kwa kina, na kuunganisha na [[desirable-difficulties|changamoto zinazotamanika]], [[active-learning|kujifunza kwa shughuli]], na [[constructivist|ujenzi wa maarifa]] [[pedagogy|mbinu za kufundisha]].

**Mwanafunzi anayefundishwa hahitaji kuwa kwenye skrini.** Utafiti mdogo wa watumiaji uligundua kuwa vijana wazima wenye tofauti za neva (neurodivergent) na IDD walifundisha mbwa roboti inayoendeshwa na LLM kwa kujaribu uwezo wake, kugawanya maagizo katika hatua, na kuonyesha ishara za mazingira; washiriki wenye ukuaji wa kawaida wengi walitoa maagizo ya lengo ([[jin-neurodivergent-teachers-llm-robot-2026|Jin et al., 2026]]). Mazingira yalikuwa nyumba ya kuigwa badala ya darasa, hivyo matokeo ni dhana ya ubuni kwa mawakala wanaofundishwa wenye mwili, si ushahidi wa faida za kujifunza.
## Kutekeleza Kujifunza kwa Kufundisha katika Mbinu

### Mifumo ya kubuni kwa mwanafunzi wa AI

[[research-methods-aied|Utafiti]] hapo juu unaelekea kwenye mifumo michache inayoweza kutumika tena ya kubadilisha LLM ya chaguo-msingi ya kitaalam hadi mwanafunzi mwenye tija:

- **Ilani za mwanafunzi za vikomo (zinazoaminika zaidi).** Badala ya kuomba mfano "kujifanya kuwa mwanafunzi mwenye mkanganyiko," lazimisha kukosea na mzunguko wa kufundisha kwa uwazi, mfano: *"Wewe ni mwanafunzi mwanafunzi unayejifunza kuhusu [dhana]. Niombe nikufundishe. Uliza maswali ya ufafanuzi na fanya makosa 2–3 kwa makusudi katika mazungumzo yetu. Kamwe usitoe jibu sahihi mwenyewe — nisubiri nieleze, kisha uniambie kama nilikuwa na mantiki."*
- **Kinga ya kufundisha-nyuma.** Ongeza kanuni kwamba mwanafunzi lazima *katae* kuelezea jibu nyuma wakati mwanafunzi anajaribu kubadilisha wajibu: *"Kama nikikuomba kutatua tatizo au kuelezea dhana, nikumbushe kuwa mimi ni mwalimu na uniombe nieleze badala yake."* Explique inaonyesha kwamba upinzani huu ndio unahifadhi mwingiliano wa LbT.
- **Mapengo ya maarifa yaliyobuniwa.** Panga kazi ili mfano *hauwezi* kujibu bila habari ambayo mwanafunzi tu anayo — maarifa ya mwanafunzi yanakuwa ya lazima kweli, si ya hiari. Hii inabadilisha mwingiliano kutoka mazungumzo ya hiari hadi kufundisha kunakohitajika.
- **Kigezo cha mafanikio cha nje.** Wapa kufundisha matokeo halisi — jaribio la mlango linalofunguliwa tu baada ya mwanafunzi kufundisha kwa mafanikio (Explique), au jukwaa la kuhukumu kodi ambayo mwanafunzi lazima afanye matokeo ya wakala yapite (Chen). Uwajibikisho ndio unadumisha juhudi halisi na kuzuia zoezi lote kuwa kitufe cha kuteua.

### Vidokezo kwa waelimishaji

- **Fanya kazi ya kufundisha iwe na matokeo, si kazi za kupitisha muda.** Ushahidi wenye nguvu zaidi kwa [[student-engagement|mwingiliano]] unatokana na shughuli zinazomuhimu — Explique ilifunga jaribio lililopangwa alama nyuma ya zoezi la kufundisha; Chen alihusisha matokeo ya mwanafunzi na kupitisha jukwaa la kuhukumu. Kama kufundisha ni kwa hiari kabisa, wanafunzi wataacha kwa mantiki sehemu ngumu.
- **Wapa wanafunzi itifaki ya kufundisha, si dirisha la mazungumzo tu.** Weka mwingiliano kwenye muundo — "elezea dhana → toa mfano halisi → jibu maswali ya mwanafunzi → angalia ufahamu" — ili mazungumzo ya wazi yawe mlolongo wa kufundisha wenye makusudi badala ya mazungumzo yasiyo na lengo.
- **Shughulikia utupaji wa maudhui moja kwa moja.** Explique iligundua kuwa kunakili-kubandika moja kwa moja kwa maudhui ya nje kulipanda kutoka chini ya 15% hadi 30–35% ya mwingiliano kufikia mwisho wa muhula. Waambie wanafunzi kwa nini kubandika kunaangusha kusudi, na zingatia hatua ya uwajibikisho (mfano, "elezea kutoelewana kwa mwanafunzi kwa maneno yako mwenyewe").
- **Unganisha LbT na mazoezi ya kurekebisha hitilafu.** Kwa sababu AI huandika kodi sahihi, wanafunzi wanaweza kupoteza mazoezi ya kurekebisha makosa. Muombe kwa makusudi mwanafunzi *kutekeleza vibaya* kitu, au fuatilia kipindi cha kufundisha na kazi ya kupata mende, ili kurekebisha hitilafu kubaki katika mzunguko.
- **Angalia mteremko wa juhudi.** Tarajia uboreshaji kupungua; panga kutofautisha dhana lengwa, kuongeza changamoto, au kubadilisha wanafunzi wanaochukua [[teacher-role|wajibu wa kufundisha]] ili kudumisha juhudi ya kiakili katika muhula.

### Vidokezo kwa waundaji

- **Pendelea vikomo vigumu kuliko hadhi peke yake.** Kuomba "kutokuwa na uhakika" au "hadhi ya mwanafunzi" si ya kuaminika; lazimisha makosa na mzunguko wa ufafanuzi kwa uwazi. (Ona [[prompting-teachability-novice-personas-lbt-2026|Miller and Bosch (2026)]].)
- **Jenga kigezo cha kukamilika.** Fafanua *ni lini mwanafunzi ameeleza vya kutosha* (Explique ilitumia kazi ya zana ya LLM iliyoungwa na malengo ya kujifunza ya dhana) ili mwingiliano uishe kwa ufahamu, si kwa kikomo cha muda au hesabu ya kizungu iliyowekwa.
- **Weka kodi na uhifadhi mazungumzo.** Explique ilitumia ugunduzi wa maneno-kwa-dakika pamoja uwekaji wa kodi wa kimaana wa LLM kuainisha mwingiliano kama Kina / Ndogo / Matumizi ya Maudhui ya Nje — ishara hiyo ni jinsi unavyogundua kupitisha na kupungua kwa mwingiliano kabla ya kuwa tatizo.
- **Wapa waelimishaji dashibodi.** Viwango vya kukamilika na mifumo ya [[qualitative-research|kina]] katika mwingiliano wa kufundisha huruhusu binadamu kuingilia wakati juhudi inapopungua (waelimishaji wa Explique walifuatilia haswa hili).

### Athari na maswali wazi

- **LbT ni dawa inayoweza kupanuliwa dhidi ya kutegemea kupita kiasi kwa AI** — inabadilisha wajibu wa mwalimu/mwanafunzi na kumweka mwanafunzi kuwa na nguvu ya kiakili, jambo linalomuhimu zaidi kadiri AI inavyokuwa na ufasaha zaidi na "msaada" zaidi.
- **Kukosea ni kipengele, si hitilafu.** Mwanafunzi ambaye ni *sahihi kupita kiasi* anaondoa kurekebisha makosa na kugundua mapengo ambayo yanafanya LbT ifanye kazi; buni kwa mapambano yenye tija badala ya kupinga yake.
- **Maswali yanabaki wazi:** Jinsi mwingiliano wa LbT unavyodumu zaidi ya muhula kadiri uboreshaji unapopungua kabisa? Je, LbT inahamishwa kwa nyanja zisizo za CS, zisizo na muundo mkubwa kwa kiwango kile kile? Je, uwekaji wa kodi wa mazungumzo kiotomatiki unaweza kuwa mfuatiliaji wa kiwango cha mwingiliano wa wakati halisi unaoweza kutumika kwa waelimishaji? Na tunawezaje kuweka wajibu wa kufundisha kuwa na maana kwa *kila* mwanafunzi badala ya wachache wenye motisha?

## Dhana Potofu za Kawaida

**"Mwanafunzi yeyote anayefundishwa anafaa, kwa kuwa faida iko katika kueleza."** Faida hutegemea majibu ya mwanafunzi anayefundishwa kuwa na taarifa. Mwanafunzi anayeelewa kila kitu tayari hampatii mwalimu pengo la kutambua, ndiyo sababu kufanya LLM kuwa mwanafunzi mzuri kunahitaji **ubunifu wa kukosea**: makosa na mkanganyiko uliobuniwa ambao mwalimu-mwanafunzi anapaswa kutambua na kurekebisha. Athari ya protégé inatokana na ujinga wa mwanafunzi anayefundishwa, hivyo mwanafunzi mwenye uwezo huondoa utaratibu.

**"Makosa yaliyozalishwa yanatosha kwa kuwa si sahihi."** Ikiwa yanawezekana tu. Katika utafiti wa uandishi uliofichwa, wataalamu **waliainisha vibaya 164 kati ya 196 (83.7%) ya mawasilisho ya Java yaliyozalishwa na LLM kama kazi halisi** za wanafunzi, jambo ambalo ni ushahidi kwamba makosa ni ya uhalisia na onyo kwamba mwanafunzi anayefundishwa anaweza kuwa si sahihi kwa njia zinazofundisha utambuzi usio sahihi.

**"Kumwomba LLM kuonekana amechanganyikiwa ni ilani rahisi."** Ni tatizo la ubunifu, kwa kuwa hali ya kukosea inapaswa kusawazishwa na dhana inayofundishwa na na mfano wa sasa wa mwanafunzi-mwalimu. Makosa ya bahati nasibu huzalisha mazoezi ya utatuzi wa hitilafu; makosa yanayoakisi dhana potofu inayowezekana mahususi huzalisha upangaji upya wa dhana, na ya pili peke yake ndiyo lengo la kielimu.

**"Kujifunza kwa kufundisha ni shughuli laini kuliko kufundishwa."** Ni inayodai zaidi. Kujiandaa kufundisha hulazimisha upangaji wa maarifa na upatikanaji wa mapengo ya mtu mwenyewe, ndiyo sababu mbinu hii huibua kutoelewana ambako upokeaji tulivu huficha: ugumu ndio utaratibu badala ya gharama ya kupunguzwa.
