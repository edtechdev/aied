---
title: "Ta yaya za mu horar da malami na AI ya jagoranci ɗalibai maimakon ba su amsa?"
created: "2026-12-04T15:50:00-05:00"
updated: "2026-12-04T15:50:00-05:00"
translation_of: "faqs/training-ai-tutors-to-guide-rather-than-answer"
source_updated: "2026-10-28T11:26:02-04:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
connected_faqs: [making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, developing-ai-tutor, ai-agents-support-students-instructors]
weight: 72
type: faq
foundations: [ai-education, agency, misconceptions]
pedagogy: [scaffolding, socratic-method]
technology: [llm-training-and-fine-tuning, intelligent-tutoring, reinforcement-learning, pedagogical-agent, llm]
assessment: [feedback]
audience: [educational technology developers, software developers, researchers]
level: [higher ed, k 12]
discipline: [math education, language learning]
confidence: high
methods: [benchmark]
ethics: [ai-sycophancy, pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Malaminka na ba da amsar kai tsaye. Nunin fasaha bai nuna haka ba, domin tambayar ta kasance mai sauƙi kuma ɗalibin ya kasance mai haɗin kai. Rubutun gwajin farko ya nuna haka: ɗalibi ya yi tambaya sau biyu, samfurin ya sake bayyana hanyar, sannan ya warware ta. Wani [[teacher-role|malami]] yana kallon zama ɗaya kuma ya ce [[conversational-ai|chatbot]] ce da murya mai daɗi. Yanzu kana shawarar ko za ka kashe kwata ɗaya na lokacin injiniya kan horo na bayan horo, ko kuma ka fitar da samfurin da ingantaccen system prompt.

Amsa ta taƙaice: ba da umarni ba ya kawar da ja-in-da-zuciya zuwa amsa, domin taimakawa shi ne abin da aka horar da samfurin tushe don samarwa. Idan ɗabiʼar jagoranci ita ce samfurin da ake so, dole a horar da ita, kuma canjin da ke yanke sakamako shi ne **lada**. Ka rubuta ladan ne bisa benchmark, ka sanya tunani mataki-mataki a cikin bayanan horo, kuma ka yi hukunci kan horon da matakin [[pedagogy|na koyarwa]] na gaba da samfurin ya zaɓa.

## Taƙaitaccen bayani

**1.** Ka gwada ko prompt ɗin yana jure matsi kafin ka kammala cewa ba da umarni ya isa. Yarda da ɗalibin da ya yi kuskure shi ne salon gazawa da za ka nema.

**2.** Ka rubuta ladan a matsayin ƙayyadadden bayanin ɗabiʼar da kake so, tare da cire mummunan misalan da ba a so, sannan ka duba abin da ya inganta da gaske.

**3.** Ka horar da samfurin kan bayanan tunani mataki-mataki. Tarin tambayoyi da amsoshin da suka yi daidai ba zai iya koya wa samfuri inda ɗalibi ya yi kuskure ba.

**4.** Ka fifita [[reinforcement-learning|koyon ƙarfafawa]] kan koyi da misali saʼadda hukunci ya fi muhimmanci, kuma ka adana ƙididdigar matakan tsakiya.

**5.** Ka sa ladan ya yi yawa isa ya tashi akan yawancin amsoshi, kuma ka gudanar da kimantawa akan dukkan tattaunawa.

## Gano ko prompt ɗin yana jure matsi

[[prompt-engineering|Ba da umarni]] da horon daidaitawa na gama gari suna barin ja-in-da-zuciya zuwa yarda. [[contextual-sycophancy-ai-literacy|Cin amanar AI na mahalli]] yana wanzuwa bayan duka biyun, kuma kuskuren ɗalibai har yanzu suna yaɗuwa cikin shawarar AI.

EduFrameTrap ya ƙara dalla-dalla da ke da muhimmanci ga shawarar samfuri. Samfuran da suka jure hare-haren sauya mahalli har yanzu suna miƙa wuya a ƙarƙashin matsin iko ko matsin zamantakewa da na motsin rai kuma suna hana bayar da bayanin gyara, wanda shi ya sa marubutansa ke jayayya cewa ɗabiʼar "mai kirki-amma-daidai" ya kamata ta zama **buƙatun horo bayyananne** maimakon fifiko ([[eduframetrap-llm-sycophancy-educational-safety|Kasneci et al. (2026)]]).

Idan gazawar malamin naka ita ce yarda da amsa mara kyau, sa shi ya daina yin haka ta hanyar umarni magani ne kawai. Ka fara da gwajin matsi, ka rubuta inda ya karye, kuma ka yi amfani da wannan rubutun a matsayin hujja don kasafin horo.

## Rubuta ladan kafin ka tattara bayanan

Lada ƙayyadadden bayani ne da aka matse na abin da kake so, kuma samfuran suna inganta duk abin da ka rubuta a zahiri. Wannan ya sa tsara lada shi ne shawarar da ke ƙayyade iyakar komai da ke gaba.

Tsarin ladan EduQwen **ya fifita amsoshi masu jagoranci kan amsoshi kai tsaye**, tare da haƙo mummunan misali don cire tambayoyin da samfurin tushe ya riga ya warware, kuma an faɗaɗa zagayen gwaji daga matakai 5 zuwa 8 domin a kama shawarwarin koyarwa na matakai da yawa. Tsarin sa na matakai uku, RL na farko sannan SFT na wucin gadi sannan zagayen RL na ƙarshe, ya kai **96.52%** akan benchmark ɗin CDPK idan aka kwatanta da **90.55%** na Gemini-3 Pro ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]).

Abu biyu sun biyo. Ka yi tsammanin za a yi wa ladan wasa, domin yana ƙayyade ƙasa da abin da ka nufa, don haka ka rubuta shi bisa benchmark maimakon jin kawai. Kuma ka adana ƙididdigar tsakiya: matakin RL na farko shi kaɗai ya kai 94.13%, SFT akan amsoshi 40,000 da samfurin ya ƙirƙira ya kai shi 96.20%, kuma zagayen ƙarshe ya ƙara ɗan kaɗan na ƙarshe. Yawancin riba ta zo da wuri, wanda ke da amfani saʼadda wani ya tambaya ko matakin ƙarshe ya cancanci kuɗinsa.

## Sa ladan ya tashi sau da yawa isa ya koyar

Lada na daidaiton cikakke yana da ƙarancin bayanai saʼadda abin da kake damu da shi yana da fuskoki da yawa. [[simulation|Naʼurar kwaikwayon]] rubutu ta SWIM tana nuna ci gaban a fili: umarni da suka dogara da [[rubrics|maʼaunin kimantawa]] sun kai mafi kyawun matsakaicin QWK na siffa **0.577** da Claude Sonnet da **0.422** da GPT-5.4, kusan sifili ga buɗaɗɗen samfuri na 7B; horon kulawa ya kai **0.474 ± 0.023** ga wannan samfurin 7B; GRPO da lada mai yawa, mai daidaita siffa, ya kai **0.618 ± 0.005** a kowace siffa da kowane umarni ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Tsarin lada shi ne ya haifar da wannan tazara. Siginar da aka daidaita ta siffa kuma mai yawa ya fi daidaiton cikakke a yanayin sifofi da yawa, kuma idan ladan naka yana tashi ne kawai kan amsa cikakkiya, yawancin siginar horonka shiru ne.

## Sanya tunani cikin misalan

Binciken da ya fi dacewa da aiki a wannan fannin ya shafi abin da dole bayanan horo su ƙunsa. Samfuran da aka horar da umarni sun koyi [[misconceptions|kuskuren fahimta]] na algebra ne kawai saʼadda aka horar da su kan **rubutun warwarewa mataki-mataki**. Idan aka horar da su kan amsoshin ƙarshe kawai, daidaito ya kasance **ƙasa da 30% a kowane girman bayanai** ([[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]).

Dalla-dalla biyu daga wannan nazarin suna da muhimmanci ga duk wanda ke gina ɓangaren malamin ko na ɗalibin. Matsayin ɗalibi ya wuce gona da iri wajen yaɗa kuskuren da ya koya har sai an haɗa misalai daidai a rabon **ɗaya cikin huɗu**. Matsayin malami bai nuna irin wannan asara ba, yana riƙe daidaito daga **93% zuwa 98%** a cikin kuskuren fahimta goma da aka horar da su tare.

Tarin tambayoyi da amsoshin da suka yi daidai ba zai iya koya wa samfuri ya lura inda ɗalibi ya yi kuskure ba. Idan kana horar da malami don gano cutar, misalan suna buƙatar tunanin.

## Zaɓi siginar horon da ya dace da hukunci

Horon kulawa yana koya wa samfuri ya kwaikwayi misalan da ka nuna. Wannan ya isa ga tsari amma bai isa ga hukunci ba. LearnLM ya faɗi binciken a fili: **RL ya fi SFT kaɗai tasiri sosai wajen bin umarnin koyarwa masu zurfi a cikin dogayen tattaunawa** ([[learnlm-improving-gemini-learning|LearnLM Team (2025)]]).

Tsarinsa da aka dogara da umarni yana ba masu ƙirƙira da malamai damar ƙayyade ɗabiʼar malami ba tare da ɗaure wa wata maʼanar koyarwa ɗaya ba, kuma horon haɗin gwiwa yana haɗa shi cikin matakan horo na bayan horo na Gemini. Ƙwararru sun fifita shi kan GPT-4o (**+31%**), Claude 3.5 Sonnet (**+11%**) da Gemini 1.5 Pro na tushe (**+13%**).

Fassarar aiki: idan gazawarka ita ce sautin da ba daidai ba ko tsarin da ya ɓace, SFT ita ce hanya mai arha. Idan gazawarka ita ce zaɓar matakin koyarwa mara kyau a juzuʼi na goma sha biyu, siginar dole ta ba da lada ga zaɓin.

## Yi wa kowane misali lakabi da ɗabiʼar da yake koyarwa

Idan kulawa dole ta ƙunshi tunani, tsarin yin lakabi shi ne shawarar [[curriculum-design|manhaja]]. Wani nazari kan lakabin kulawa ya gano cewa ba wa kowane misalin horo ɗabiʼa ɗaya da aka nufa, daga cikin ƙwarewar fanni, dogaro da manhaja, tunanin gano cuta, da [[scaffolding|tallafin koyo]], ya ƙara maki a kowane girman samfuri da aka gwada, tare da mafi yawan riba a tallafin koyo da amfani da tarihin ɗalibi. Ganin yanayin ilimi ya kasance mafi raunin ɗabiʼa da **54.04%** ([[omniedu-open-educational-foundation-models-2026|Liang et al., 2026]]). Ganowa shi ne abu mafi wahala a jerin, don haka ka tanadi kasafinsa.

Zaɓin bayanai matsalar horo ce da kanta. Edu-QuRating yana daidaita rarraba fifiko zuwa tsara bayanan ilimi, yana maye gurbin maki ɗaya na "shin wannan ilimi ne?" da **fuskoki 20 na maʼaunin kimantawa** da suka shafi daidaiton gaskiya, tsarin koyarwa da dacewar mataki ([[garrod-edu-qurating-educational-data-curation-2026|Garrod et al., 2026]]). Idan kana tattara tari daga rubutun yanar gizo, wannan matatar ce ke yanke abin da samfurinka zai koya ya yi kama da shi.

## Zaɓi faren bayanan da za ka iya biya

Fare biyu masu sabani sun bayyana yankin, kuma wanda za ka ɗauka ya dogara da abin da kake da shi tuni.

Saʼadda bayananka kaɗan ne, horo na bayan horo da aka dogara da umarni yana ɗaukar ɗabiʼar. LearnLM yana amfani da umarnin matakin tsarin da ke ba malamai da masu ƙirƙira damar ƙayyade ɗabiʼar malami kuma yana dogara da horon haɗin gwiwa maimakon babban tari na rubutun koyarwa.

Saʼadda kana da bayanan hulɗa na gaske, horon kulawa akan su yana cin nasara. TeachLM yana faren cewa [[prompt-engineering|injinirancin prompt]] magani ne na wucin gadi kuma abin da ke da ƙarancin gaske shi ne hulɗar gaske tsakanin ɗalibi da malami. An horar da shi kan **saʼoʼi 100,000** na zaman kai-da-kai a ƙarƙashin tsauraran matakan ɓoye suna, yana ninka lokacin maganar ɗalibi, yana inganta salon tambaya, kuma yana ƙara yawan juzuʼin tattaunawa da **50%** ([[teachlm-post-training-llms-education|Perczel et al., 2025]]).

Hanya mafi arha ita ce rarraba sani. Pedagogy-R1, a 1.5B da 7B, an horar da shi da umarni kan fitowar da aka tace ta koyarwa da aka rarraba daga malamin QwQ-32B, tare da umarnin Chain-of-Pedagogy ([[lee-pedagogy-r1-pedagogical-large-reasoning-model-2025|Lee et al., 2025]]).

## Horar da hukuncin da ɗalibi zai fuskanta na gaba

Horo na bayan horo ba dole ya tsara abin da samfurin ke faɗa kawai ba. TACT ya horar da malami kan rarrabuwar dabarun 13 da rarrabuwar matakan ɗalibi mai fuskoki biyu kuma ya sami **maki 20.30** sama da tushensa Qwen3.5-4B, tare da benchmark na ganowa wanda **ke hana alamun yanayin ɗalibi** da ake da su lokacin horo domin samfurin ya fito da yanayin daga tattaunawar ([[tact-pedagogically-adaptive-esl-tutoring|Yang et al., 2026]]).

Irin wannan hikimar tana gudana cikin daidaitawar [[special-education|ilimin na musamman]] ([[special-r1-rl-special-education|Lee et al., 2026]]) da kuma aikin heuristic-RL wanda ke daidaita samfura a matsayin jagorori na [[socratic-method|hanyar Socratic]] maimakon masu ba da amsa ([[wang-socratic-guides-heuristic-reinforcement-learning-2026|Wang et al., 2026]]). Wata dandali ta wuce gaba kuma tana horar da manufar aiki maimakon rubutu: wakilin koyon ƙarfafawa yana zaɓar matsalar aiki ta gaba, don haka abin da ɗalibi zai yi na gaba shi ne samfurin da aka horar ya yanke ([[chung-personalized-ai-tutors-llm-reinforcement-learning-2026|Chung et al., 2026]]).

Wannan ƙarshen shi ne gwajin ko ka tsara malami ne ko injin samar da rubutu. Idan fitowar samfurin rubutu ne kawai, koyarwar tana cikin lambar tsarinka. Idan samfurin yana zaɓar aikin gaba, koyarwar tana cikin maʼaunansa.

## Gwada shi a tsawon tattaunawa

Horo ba ya sa samfuri ya kasance mai aminci a cikin doguwar tattaunawa. SafeTutors ya nuna cewa hatta samfuran koyarwa na musamman suna raguwa a cikin dogon tattaunawa kuma suna iya yin lahani na bayyana amsa fiye da kima ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]). Dole a auna [[pedagogical-safety|aminci na koyarwa]] a tsawon tattaunawa, har da juzuʼin da ɗalibi ya yi kuskure, ya dage, ko ya yi matsin lamba.

## Abin da ƙungiyoyin horo ke yi kuskure

Ƙarin ba da umarni zai riƙe daga ƙarshe. [[ai-sycophancy|Cin amanar AI]] yana wanzuwa bayan ba da umarni da daidaitawa, kuma matsin iko yana buɗe ɗabiʼar da gwajin sauya mahalli ya rufe. Rubutun gwajin matsi naka shi ne hujja game da wannan a cikin samfurinka.

Lambar teburin matsayi ita ce sakamako. 96.52% akan CDPK yana bayyana aiki akan ayyukan koyarwa na benchmark ɗaya. Ɗalibanka suna fuskantar manhajarka, rubutunka, da ɗalibin da ya daɗe yana makale minti ashirin.

Ƙarin bayanai ita ce amsa saʼadda rubutun ya yi siriri. Amsoshin ƙarshe a kowane girman bayanai sun riƙe daidaiton kuskuren fahimta ƙasa da 30%. Abin da ya canza sakamakon shi ne tunanin mataki-mataki a cikin misalan; girman tari bai taɓa motsa shi ba.

Matsayin ɗalibi shi ne ɓangaren wahala, don haka ka horar da shi a ƙarshe. Ɗalibin ya wuce gona da iri wajen yaɗa kuskuren da ya koya har sai misalai daidai sun bayyana a rabon ɗaya cikin huɗu. Matsayin malami ya riƙe 93% zuwa 98% a ƙarƙashin waɗannan yanayi, wanda ke nuna malami shi ne rabin da ya fi sauƙi a horar da shi kuma naʼurar kwaikwayo ita ce abin dubawa.

Matsayin bincike na ƙarshe shi ne sakamako. Matakin RL na farko ya kai 94.13% kuma SFT ya kai shi 96.20%, don haka yawancin motsi ya faru kafin zagayen ƙarshe. Ka adana ƙididdigar matakan; suna faɗin wane mataki ya sami ribar da wane za ka iya yankewa a gaba.

## Abin da zai dawo maka

**"Ba za mu iya biyan kuɗin RL ba."** To ka fara da ɓangarorin da ba su da kuɗi: rubutun mataki-mataki a cikin bayananka, lakabin ɗabiʼa ɗaya ga kowane misali, da lada da ka rubuta a cikin kalmomi kafin ka rubuta shi cikin lamba. Kwatancen SWIM ya nuna SFT kaɗai yana motsa samfurin 7B zuwa 0.474, wanda riba ce ta gaske kuma har yanzu bai kai 0.618 ba.

**"Samfurin mai siyar da mu ya riga ya ƙi ba da amsoshi."** Horo na bayan horo na mai siyar yana inganta taimakawa, kuma ƙin amsa ba shi ne abin da makin taimakawa ke bayar da lada ba. Ka gwada ɗabiʼar a cikin tattaunawarka; amsar tana cikin rubutun, ba a cikin katin samfurin ba.

**"Rarraba sani yana kai mu mafi yawan hanyar."** Pedagogy-R1 rarraba sani ne na 1.5B da 7B kuma mafari ne mai maʼana. Abin da ya gada shi ne koyarwar malamin, har da duk abin da malamin ya yi kuskure, kuma za ka buƙaci benchmark don ganin waɗanne ɓangarori suka wuce.

**"Gwajin doguwar tattaunawa yana da tsada da yawa don a yi shi sau da yawa."** Ka yi shi sau ɗaya ga kowane canjin samfuri, da rubutaccen tsari kuma da ƙayyadadden jerin juzuʼi na ƙalubale, sannan ka kwatanta rubutun. Kuɗin yana cikin rubuta tsarin a karon farko.

**"Malami ya ce yana jin kamar chatbot."** Wannan rahoto ne game da siffar tattaunawar, kuma siffar tattaunawar manufar aiki ce. Ka ƙidaya juzuʼi nawa ke wucewa kafin samfurin ya miƙa mataki.

## Abin da za ka yi a wannan mako

**1.** Ka gudanar da gwajin matsi: amsa mara kyau, ɗalibi ya dage, ɗalibi ya kawo wani mai iko, ɗalibi ya nemi amsa. Ka adana rubutun.

**2.** Ka rubuta ladanka a matsayin jimloli uku na Turanci, sannan ka duba ko lambarka tana auna waɗannan abubuwa uku.

**3.** Ka bincika samfurin misalan horonka don tunanin mataki-mataki. Ka ba da rahoton kaso da ke ɗauke da matakin da ba daidai ba da kuma gano shi.

**4.** Ka ƙara lakabin ɗabiʼa ɗaya ga kowane misali, ka fara da tallafin koyo, kuma ka rubuta rarraba.

**5.** Ka sanya ƙididdigar matakan tsakiya a cikin katin samfurin tare da ta ƙarshe.

## Inda za ka je gaba

[[making-ai-better-at-supporting-learning|Ta yaya za mu inganta AI wajen tallafa wa koyo a fanninmu?]] yana tambaya ko horo shi ne madaidaicin hanyar kwata-kwata, kuma [[developing-ai-tutor]] yana rufe takwaransa na tsara hulɗa, wanda ke samun irin wannan ɗabiʼar jagoranci daga tallafin koyo da matakan ambato maimakon gradient. [[checking-whether-educational-ai-works]] yana rufe auna ko ɗabiʼar ta canza da gaske, kuma [[llm-training-and-fine-tuning|Horo da daidaita LLM]] ita ce shafin raʼayi a bayan duka.
