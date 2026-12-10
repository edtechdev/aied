---
title: "Maktaba ya Ilani za eLearning na ActionMap Prompt Studio"
created: "2026-11-23T09:12:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Mkusanyiko wa GitHub wa Sunil Iyer wenye hazina mbili za ubunifu wa mafunzo: maktaba ya ilani 22 za AI zinazoweza kunakiliwa na kubandikwa, kila moja ikiwa imewekwa alama ya nadharia ya kujifunza inayotumika, na ActionMap Prompt Studio, kijenzi cha kivinjari pekee kinachogeuza lengo la utendaji na SOP kuwa ilani ya JSON na kuonyesha jibu la modeli katika kiunzi kisichobadilika kinachofikika."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT"
last_verified: "2026-11-23"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
translation_of: resources/elearning-prompt-library
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
contributors: [editor]
ai_assist:
  - model: meituan/longcat-2.5:free
    role: translation
    date: "2026-11-28"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]

---


*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**Maktaba ya Ilani za eLearning** ni hazina ya GitHub ya Sunil Iyer inayokusanya [[prompt-engineering|ilani za AI]] zilizoandikwa kwa ajili ya wabunifu wa mafunzo, watengenezaji wa eLearning na mameneja wa miradi ya L&D. Faili 22 za ilani ziko katika folda 7 za kategoria — [[learning-design|ubunifu wa mafunzo]], ukuzaji wa maudhui, Articulate Storyline na Rise, tathmini, usimamizi wa miradi, QA na ukaguzi, na media za AI. Kila faili ni kizuizi cha kunakili na kubandika chenye nafasi zilizowekwa alama katika mabano, na kila moja hutaja [[learning-theories|nadharia ya kujifunza]] inayoitumia; hati ya marejeleo inayoandamana nayo inaorodhesha nadharia 60 katika familia 6. Mtazamo wa mwandishi ni kwamba ilani za jumla huzalisha maudhui yanayofanana na ya kielimu bila kuwa na msingi katika jinsi watu wanavyojifunza, na kwamba kuweka alama kwenye kila ilani kwa nadharia iliyotajwa ndiko kunakofanya mkusanyiko huu uweze kutumika.

**ActionMap Prompt Studio** ni mwenza wa mwandishi huyo huyo unaotumika kwenye kivinjari pekee, katika [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Inachukua lengo la utendaji na utaratibu wa chanzo, huchagua nadharia ya msingi na ya pili kutoka seti ile ile ya nadharia 60, na kuunganisha ilani kuu ambayo matokeo yake yamezuiwa kuwa JSON pekee. Ilani hiyo inanakiliwa kwa mkono ndani ya Gemini, Claude au [[generative-ai|ChatGPT]]; jibu linabandikwa nyuma; na kiunzi maalum cha kozi hukionyesha katika faili moja la `.html` linalojitegemea. Hakuna kinachofanya kazi kwenye seva, na hakuna ufunguo wa API unaohusika.

## Unaweza kufanya nini nayo

Maktaba imepangwa kwa kazi ya uzalishaji badala ya kwa zana. Ilani zake za ubunifu wa mafunzo zinashughulikia uchambuzi wa pengo dhidi ya [[bloom-taxonomy|taksonomia ya Bloom]], ukaguzi wa mzigo wa kiakili, kugeuza maelezo ya wataalam wa mada kuwa mpango wa somo, kuchagua nadharia, kupanga moduli ya matukio tisa ya Gagné, kuchora hatua na ukaguzi wa upatikanaji wa UDL. Ilani za maudhui hujenga mifuniko ya storyboard, hati za usimulizi na ukaguzi wa motisha wa ARCS. Ilani za Storyline na Rise zinashughulikia mantiki ya vichocheo, mpangilio wa vizuizi vya Rise na vipimo vya mwingiliano wa HTML5; ilani za tathmini zinashughulikia senari za matawi, benki za maswali na upangaji wa tathmini ya Kirkpatrick; na ilani 2 za usimamizi wa miradi na ilani 2 za QA zinakamilisha seti.

Ilani hazitegemei zana — README inasema zinafanya kazi katika Claude, ChatGPT au Gemini — na mwongozo wa michango unamwomba kila mwandishi "Vidokezo" 3 hadi 5 vifupi vyenye vidokezo vya marudio.

Studio hugeuza seti ile ile ya nadharia kuwa njia ya uzalishaji yenye hatua 3. Unaingiza lengo na SOP; injini ya maamuzi huchagua nadharia na kuingiza kanuni za vitenzi vya Bloom Iliyorekebishwa na kikomo cha usomaji wa gredi 8 ndani ya ilani; unanakili ilani hiyo ndani ya modeli na kubandika JSON nyuma. Kisha kiunzi hutoa mpangilio, hivyo modeli inayoandika markup mbovu haiwezi kuvunja ukurasa.

Hazina yake inajumuisha matoleo 2 yaliyotengenezwa kutoka hati moja ya chanzo, SOP ya kujibu barua pepe za utapeli: ukurasa tulivu wa kujifunza wenye kadi za kugeuza na upangaji wa Sahihi/Si Sahihi, na simulation iliyochorwa kwa hatua inayoanza na barua pepe ya mtendaji mkuu iliyoghushiwa na kuripoti matokeo kwa mfuatano wa wakati. Jozi hiyo ni onyesho lililo wazi zaidi la madai ya mwandishi, na ni ulinganisho wa mwandishi mwenyewe badala ya jaribio huru.

Matokeo ni faili moja ya HTML, ambayo README inasema inafaa upangishaji wa wavuti, uingizaji wa Rise 360 au ufungaji wa SCORM.

## Ni kwa nani

Wabunifu wa mafunzo na watengenezaji wa teknolojia za elimu wanaotaka mahali pa kuanzia palipowekwa alama ya nadharia badala ya kisanduku tupu cha ilani, na timu za L&D zinazojenga kozi za Articulate Rise au Storyline. Inafaa mtu ambaye tayari anajua nadharia ipi inafaa mradi na anataka kiunzi cha ilani. Ni seti ya uzalishaji wa kitaaluma inayolenga kujifunza kwa watu wazima na [[professional-training|mahali pa kazi]], si zana ya darasani kwa wanafunzi.

Studio inamfaa mtu huyo huyo katika hatua ya baadaye, wakati matokeo yanayotarajiwa ni senari badala ya hati. Inaomba utaratibu wa chanzo, hivyo ni zana ya mahali pa kazi au ya uzingatiaji wa kanuni kabla ya kuwa zana ya kufundisha.

## Vidokezo na tahadhari

- **Hesabu hazilingani.** Beji ya README ya maktaba na jedwali lake la kategoria zote mbili zinasema ilani 23; hazina ina faili 22 za ilani za Markdown, na jedwali lake la faharasa linaishia kwenye 22.
- **Kuweka alama za nadharia ni uwekaji wa mwandishi mwenyewe.** Hakuna kinachothibitisha kwamba ilani inatumia nadharia inayoita. "Inayotegemea ushahidi" na "tayari kwa uzalishaji" ni madai ya mwandishi, na kila pato bado linahitaji ukaguzi wa mtaalam wa mada kabla ya kuingia kwenye kozi. Maktaba ya nadharia 60 ya studio ni uwekaji ule ule usiothibitishwa.
- **Upatikanaji ni madai, si ukaguzi.** Kiunzi cha studio kinaelezwa kuwa kimefungwa na kinatii WCAG 2.1 AA, na hakuna ukaguzi wa mtu wa tatu unaoripotiwa. Kichukulie kama mahali pa kuanzia bora kuliko ukurasa ulioandikwa na modeli, si kama rekodi ya uzingatiaji.
- **Ulinganisho wa onyesho ni wa mwandishi.** Matoleo 2 kutoka SOP moja yanaonyesha ukurasa tulivu kando ya simulation iliyochorwa kwa hatua; iwapo ya pili inafundisha zaidi haipimwi.
- **Leseni zinatofautiana kati ya hizi mbili.** Maktaba ya ilani ina leseni ya MIT, huru kunakiliwa na kubadilishwa kwa kutaja chanzo. Hazina ya studio haitaji leseni yoyote, hivyo msimbo wake unasomeka lakini haujaidhinishwa kwa matumizi tena.
- **Ni mchanga sana na haujakaguliwa.** Maktaba ina mchangiaji mmoja na nyota 2 na iliundwa tarehe 15 Novemba 2026; studio iliundwa tarehe 26 Novemba 2026 ikiwa na commits 8 na nyota 2. Hakuna matoleo yaliyochapishwa kwa yote mawili. Hesabu za matumizi ni kama zilivyosomwa tarehe 28 Novemba 2026.
- **Inategemea modeli.** Ubora wa matokeo ya studio unategemea JSON ambayo modeli inarudisha; jibu lenye hitilafu na uchaguzi wa nadharia usiofaa vyote vinaingia kwenye kiunzi bila kubadilishwa.
