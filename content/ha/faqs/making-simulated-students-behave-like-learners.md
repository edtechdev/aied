---
title: "Ta Yaya Za Mu Sa Ɗalibin Kwaikwayo Ya Yi Kamar Mai Koyo na Gaske?"
created: "2026-12-04T15:50:00-05:00"
updated: "2026-12-04T15:50:00-05:00"
translation_of: "faqs/making-simulated-students-behave-like-learners"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
weight: 71
type: faq
connected_faqs: [checking-whether-educational-ai-works, addressing-common-misconceptions-ai-education, making-ai-better-at-supporting-learning]
foundations: [ai-education, agentic-ai, misconceptions]
pedagogy: [scaffolding]
technology: [simulating-students, student-modeling, knowledge-tracing, llm, generative-ai]
audience: [educational technology developers, software developers, researchers, instructors]
level: [higher ed, k 12]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Kana da demo ranar Alhamis. Ɗalibin kwaikwayo da ke cikinsa ya kasa amsa tambayar juzuʼi, ya sami alamar jagora ɗaya, sannan ya fitar da amsa daidai tare da bayanin da ya dace. Wani a cikin ɗakin ya tambaya me ya sa ɗalibin da ke fama zai yi haka, kuma ba ka da amsa.

Kafin demo na gaba, kana buƙatar wannan a sarari: ba da prompt ga model ya yi wasan ɗalibi yana samar da sautin mai koyo. Abin da ke samar da ɗabiʼa shi ne ƙuntatawa a kan abin da naʼurar kwaikwayo ta sani, tsari a cikin juyi-juyin tattaunawa, da tabbatarwa da rikodin ɗalibai na gaske. Kashi 3% ne kawai na binciken da ke kwaikwayon ɗalibai suke tabbatar da naʼurarsu bayan amfani, don haka ba wanda zai duba wannan a madinka.

## Taƙaitaccen bayani

**1.** Rubuta waɗanne ɗalibai ba ka kwaikwayon, sannan sanya wannan jumlar inda masu amfani da kai za su karanta ta.

**2.** Gwada yanayin imani, ba rubutun ba. Tambaya abin da naʼurar kwaikwayo ke faɗa bayan gyara.

**3.** Ƙuntata ilimi da gangan: bayyana yanayin sani, ko cire ilimin.

**4.** Rubuta hulɗar juyi-juyi. Ingantaccen prompt na halaye ba ya gyara karkata.

**5.** Ba da maki ga amincin ɗabiʼa da karɓar jagora dabam dabam, a kan rikodin ɗalibai na gaske.

## Yanke shawara kan tambayar da naʼurar kwaikwayo ke amsawa

Ayyuka uku ne ake haɗawa a ƙarƙashin "ɗalibin kwaikwayo," kuma kowannensu yana buƙatar kayan aiki daban. Yin atisaye da [[teacher-role|malami]] ko mai koyarwa yana buƙatar abokin aiki da ke yin hali mai maʼana a ƙarƙashin matsi. Bincikar yadda AI ke muʼamala da siffofin ɗalibai daban-daban yana buƙatar rufe siffofin da kake damu da su. Hasashen sakamako ga kwas yana buƙatar rarrabuwar ɗalibai maimakon mutum ɗaya mai gamsarwa. Naʼurar kwaikwayo da aka gina domin aikin farko za ta ba ka kunya a na uku, kuma shaidar da ke ƙasa tana ci gaba da raba su.

## Ambaci ɗaliban da ba ka rufewa

Mafi amfanin bincike ga duk wanda ke shirin amincewa da naʼurar kwaikwayo ya shafi rufewa. Malamai goma sha biyu da suka koyar da ɗaliban [[llm|LLM]] sun ba da rahoton harshe mai rikitarwa fiye da kima, rashin motsin rai, kulawa da ba ta dabiʼa, da tsallewar ilimi da ba a bayyana ba, kuma [[simulation|kwaikwayon]] ya wakilci ɗaya kawai daga cikin rukunan ɗabiʼar ɗalibai na gaske huɗu ([[llm-student-simulation-teacher-insights|Martynova et al., 2026]]). Rukunin da suka rufe shi ne mafi sauƙi a kwaikwaya.

Wannan yana da muhimmanci domin kusan babu wanda ke dubawa. Kashi 3% kawai na binciken da ke kwaikwayon ɗalibai suna tabbatar da naʼurarsu bayan amfani. Idan ka gina ɗaya ka tsallake tabbatarwa, kana cikin mafi yawan mutane, kuma kai ne dalilin da wannan kididdiga ke ci gaba da zancewa.

## Ƙuntata abin da naʼurar kwaikwayo ta sani

Model mai ƙarfi ba zai iya yin kamar mai sani kaɗan cikin sauƙi ba. Bincike yana kiran wannan **paradox na ƙwarewa**: manyan model masu ƙarfi da aka ce su kwaikwayi ɗalibai masu ilimi kaɗan suna samar da tsarin kuskure da yanayin koyo da ba su da gaske.

Karkatar tana da alkibla, kuma tana nufin ɗaliban da suka fi buƙatar kwaikwaya. A kan raʼayoyin ɗalibai da aka ɗauka daga darussan kimiyya 49 masu daidaito da NGSS, model shida sun riƙe yawancin raʼayoyin cikin iyakar ilimin da ake tsammani kuma kusan kashi biyu bisa uku a matakin karatu da ake so ko ƙasa da shi, sannan suka wuce gona da iri daidai inda ɗalibin ya fi ƙarami. Raʼayoyin firamare da na tsakiyar sakandare sun fi wuce iyakar ilimi da matakin karatu na aji da ake so, kuma raʼayoyin da aka samar sun karkata ga tunani mai faɗi, ƙarin kalmomin fasaha, da ƙarancin alamun rashin tabbas ("maybe", "it seems") fiye da raʼayoyin darasin na gaske ([[llm-simulating-student-scientific-thinking-2026|Nguyen and Cao, 2026]]).

Bayani biyu daga wannan binciken. Zaɓin model ba abu ɗaya ba ne kawai, domin tsarin da ya yi daidai da raʼayoyin darasi har yanzu yana iya ɗaga su sama da aji. Kuma gyaran sau da yawa na koyarwa ne: sake ba da prompt na matakin aji a fili ya ɗaga yawancin model zuwa cikin iyaka.

## Bayyana yanayin, ko cire ilimin

Idan model ya san fiye da kima, za ka iya ambaton yanayin da ya kamata ya kasance a ciki ko cire ilimin da bai kamata ya kasance da shi ba.

**Dogara da yanayin sani.** Wani tsari mara horo yana gina samfurin tunanin kowane ɗalibi daga [[knowledge-graph|taswirar ilimi]] kuma yana ba da maki ga ƴan takarar beam-search a kansa, yana bayar da rahoton ingantawa 100% a daidaiton kwaikwayo ([[simulating-students-diverse-cognitive-levels-2025|Wu et al., 2025]]). Ingancinsa yana ƙaruwa da matakin tunanin ɗalibin, don haka ɗalibai masu rauni sun kasance mafi wahala, abin baƙin ciki ganin cewa su ne yawanci manufar. Yin kwaikwayon yanayin tunani maimakon halayen da ba su canzawa yana tafiya gaba: sabunta yanayin CogEvolution bisa [[icap-framework|ICAP]] ya kai R²LC = 0.92 inda wakilai masu tsayuwa suka kai 0.45, kuma ya faɗi zuwa 0.58 ba tare da sashen ICAP ɗinsa ba ([[cogevolution-student-cognitive-evolution-agent-2026|Zhang et al., 2026]]).

**Cire ilimin.** Dakatar da sassan ilimi 16 da aka yi niyya a Mistral-7B ya sa daidaito ta faɗi daga kusan 0.75 a rabon mantawa na 10% zuwa ƙasa da 0.5 a 40%, yayin da model na tushe ya tsaya kusa da 0.85. An tabbatar da ilimin da aka dakatar ana iya dawo da shi ta hanyar sake koyo cikin kulawa da tattaunawa mai jagora ([[simulating-novice-students-machine-unlearning-2026|Song, Guo & Lin, 2026]]). Wannan shi ne abin da ya fi kusa da ƙirƙirar mai koyo sabo kai tsaye, kuma dawowar ta zama faʼida idan kana son naʼurar kwaikwayo ta koya a lokacin zama.

## Rubuta juyin tattaunawa, ba halayen mutum ba

Kwanciyar hankalin halayen mutum ya zama matsalar ƙirar hulɗa maimakon zaɓin model. Haɗa LLM biyar da ƙirar prompt uku da halayen [[neurodiversity|ADHD]] na ƙarfi huɗu, hulɗar da aka rubuta bisa ga aiki ta kawar da karkatar ɗabiʼa da masu duba suka gani, har zuwa 97% a kan tattaunawar da ba a rubuta ba. Ba tare da umarnin halayen mutum a fili ba, wakilcin ɗalibi na tushe ya karkata ga alamun ADHD masu ƙarfi ([[llm-educational-simulation-adhd|Gonnermann-Müller, Haase & Leins, 2026]]).

Idan naʼurar kwaikwayo ta karkata, duba abin da kake ce ta yi juyi-juyi kafin ka canza model ko sake rubuta bayanin ɗalibin.

## Ba da maki ga abu biyu, ba ɗaya ba

StudentSim yana buƙatar abubuwa biyu su riƙe tare: **amincin ɗabiʼa**, yadda naʼurar kwaikwayo ta yi daidai da martanin ɗalibin kansa, da **karɓar jagora**, yadda take sabuntawa cikin dogaro zuwa inda jagorar mai koyarwa take kaiwa. Benchmark ɗinsa yana juya bayanan ɗalibai na jamaʼa (chess, rubutun Turanci na harshe na biyu, lissafi) zuwa kaʼidar kowane ɗalibi wadda kowace naʼurar kwaikwayo za a daidaita ta kuma a ba ta maki a kan rikodin da aka keɓe. Bin diddigin yanayi na musamman ya zama mai rauni a kan karɓar jagora, kuma wasan kwaikwayon LLM da prompt kaɗai ya zama mai rauni a kan aminci ([[studentsim-llm-student-simulators|Yang et al., 2026]]). Naʼurar kwaikwayo na iya cin jarrabawa ɗaya ta kasa ɗayan, don haka bayar da rahoton duka biyu.

A matsayin tabbacin raʼayi, StudentSim da aka daskare da aka yi amfani da shi a matsayin lada a cikin tsarin [[reinforcement-learning|koyon ƙarfafawa]] na mai koyar da chess ya samar da malamai waɗanda masana suka kimanta a matsayin mafi daidai, mafi jagora, kuma mafi na musamman fiye da waɗanda aka horar da ladan naʼurar kwaikwayo na LLM mai ci gaba ko ba tare da RL kwata-kwata ba. Naʼurar kwaikwayo mai kyau na iya zama siginar horo da maʼaunin auna.

Amincin matakin aiki yana da iyakarsa. Naʼurorin kwaikwayon ɗalibai suna maimaita ayyukan da ake iya gani ba tare da tunanin ɓoye da ke bayansu ba, kuma [[inside-llm-student-simulator-reasoning-2026|INSIDE]] yana daidaita model don samar da tattaunawa ta ciki kafin kowane aiki, yana kaiwa mafi girman daidaito tsakanin tunanin da aka samar da gyare-gyaren lambar na gaske a 51.8% a kan matsalolin da aka sani da 57.9% a kan waɗanda ba a gani ba, ba tare da rasa amincin aiki ba (Niousha et al., 2026). Idan kana damu da me ya sa ɗalibin kwaikwayo ya yi wani abu, daidaita aikin bai isa ba.

## Tabbatar da gaske da ɗalibai na gaske kuma bayar da maʼaunin tushe

Kwatancen biyu suna nuna abin da tabbatarwa ke ci.

Yin benchmark na hanyoyin kwaikwayo tara a kan maʼaunin auna bakwai na tushe a kan tattaunawa 382 da aka keɓe daga babbar tarin tattaunawar lissafi ta ɗalibi da malami ta gaske, ba da prompt ya yi baya da [[llm-training-and-fine-tuning|daidaita model]] a kan ayyukan tattaunawa (0.4998 a kan 0.6840), ROUGE-L (0.1648 a kan 0.3212), da kamancin cosine (0.5460 a kan 0.7390). Mafi kyawun hanyar da aka gwada, inganta fifiko a kan model 8B, ta fi daidaita model cikin kulawa kaɗan kawai kuma ta yi muni a kan kurakurai, kuma kimantawar mutum na malamai uku ta sake samar da wannan jeri ([[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]). Saman wannan tsani yana kusa da tsakiya, don haka maʼaunin tushen da ka bayar shi ne ke yanke shawarar yadda lambarka ka za ta yi kyau.

SWIM shi ne mafi bayyananniyar kwatance tsakanin ba da prompt, daidaita model, da koyon ƙarfafawa, domin yana ba da maki ga kowace muƙala da aka samar a kan sifar halayen da aka yi niyya maimakon yin hukunci bisa ga raʼayi. Ba da prompt da aka kafa a kan [[rubrics|maʼaunin kimantawa]] ya ba da iyakantaccen iko ko da ga manyan model na mallaka, tare da mafi kyawun matsakaicin QWK na halaye 0.577 (Claude Sonnet) da 0.422 (GPT-5.4), da kusan sifili ga model 7B na buɗe. Daidaita model cikin kulawa a kan nauʼi-nauʼin maki da muƙala na gaske ya kai 0.474 ± 0.023 ga wannan model 7B. GRPO tare da lada da aka ɗauka daga [[automated-essay-scoring|ba da maki na muƙala ta atomatik]] ya kai 0.618 ± 0.005, tare da ribar da ta tsaya a kan masu ba da maki biyu masu zaman kansu da manufar ba ta horar da su ba ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Ba da prompt ya kuma samar da yawan mutane da aka tsara fiye da na gaske: matsakaicin makin gaba ɗaya da aka daidaita 0.74 a kan 0.58 na ɗalibai na gaske, da matsakaicin tsawon kalmomi 304 a kan 167. Model ɗin da aka horar sun dawo da rarrabuwar maki da tsawon mutane ba tare da kulawa kan tsawon ba. Abu ɗaya ya kasance mai wahala: sifar ƙarancin ƙwarewa ta gaske. Model ɗin da aka horar sun dawo da tsarin jimla amma sun rubuta kurakuran rubutu da nahawu kaɗan, yayin da ba da prompt ya kwaikwayi rauni ta hanyar ɓarna na sama, kurakuran rubutu da aka fesa a kan rubutu mai kyau.

Gaskiyar sama ƙwaƙƙwaran gwaji ne mai rauni a dukkan ɓangarori biyu. A wani bincike na makanta, masu sharhi ƙwararru sun kuskure suka sanya 164 daga cikin 196 (83.7%) na ayyukan Java da LLM ta samar a matsayin na mutum, domin kurakuran ba su da bambanci a aiki da na gaske, sannan daidaito da kurakuran gaske ya faɗi yayin da wahalar matsala ta ƙaru ([[simulating-students-java-programming-errors-llms|Keramati et al., 2026]]). A cikin model bakwai daga siga 4B zuwa 120B, naʼurorin kwaikwayo sun juya zuwa amsa daidai a kusan daidaitattun rabo duk martanin da suka samu, don haka kamancin fitarwa ba ya faɗin komai game da yanayin imanin da ke bayansa. Horarwa a kan **Selective Flip Score** ya ɗaga aminci har zuwa +0.56 ([[llm-student-simulation-misconception-faithfulness|Do, Sonkar & Sachan, 2026]]).

## Duba ko bayani zai isa

Kafin ka gina ƙungiyar ɗalibai, duba zaɓin da ya fi arha. Domin kimanta ƙwarewar [[online-teaching-and-learning|koyo ta kan layi]] kafin ɗalibai su shiga, hasashen barin karatu da kammalawa da bayar da raʼayin ƙira, wakilin yanar gizo guda ɗaya na "bayyanawa" da ke bin darasin kuma ya samar da cikakken bayani game da ƙwarewar ya fi kwaikwayon yawan ɗalibai kai tsaye.

Ɗaliban kwaikwayo a wannan kwatancen sun nuna ƙarancin ɗabiʼa fiye da ɗalibai na gaske: a cikin wakilai 100 a kan darussa biyar na gwaji sun sake samar da kusan 4% na hanyoyin da ɗalibai na gaske suka bi, yayin da suka ci ƙarin kuɗin lissafi sosai. Tsarin bayyanawa-sannan-hasashe ya sami mafi kyawun hasashen rarrabuwar barin karatu a kan babban kwas CS1 na duniya, tare da matsakaicin JSD na 0.060 ([[ai-web-agents-lesson-design-2025|Wang, Mitchell & Piech, 2025]]).

Iyakar da yake zana tana da amfani. Kwaikwayon rarrabuwar ɗalibai na iya zama ba dole ba, ko kuma mara amfani, idan manufar ita ce hasashen sakamako ko sukar ƙira. Kwaikwayo yana samun kuɗinsa idan rufe bambancin ɗalibai na gaske yana da muhimmanci, kamar bincikar yadda AI ke muʼamala da siffofi daban-daban ko ba wa malami abin da zai atisaye da shi.

## Abin da masu gini ke kuskure game da wannan

Gaskiyar sama ita ce manufa. Rabon kuskuren 83.7% na lambar da naʼura ta rubuta da kusan daidaitaccen juya amsa a cikin model bakwai duk suna faɗin cewa alkali na mutum da ke karanta fitarwa ba zai iya ganin sifar da kake ikirarin ba. Gwada martani ga gyara a maimakon haka.

Ingantaccen prompt na halaye yana gyara karkata. Juyin da aka rubuta bisa ga aiki ya yanke karkatar da masu duba suka gani har zuwa 97% a cikin model biyar da ƙirar prompt uku. Ƙirar juyin ne ya yi aikin.

Model na tushe mai ƙarfi yana rufe gibin ƙwarewa. Babban model na mallaka ya ci 0.422 a QWK na halaye a ƙarƙashin prompt yayin da 7B da aka daidaita ya kai 0.474, kuma wannan kwatancen model shida ya wuce gona da iri a mafi ƙarancin matakan aji. Zaɓin model yana musanya ɗaya daga cikin ginshiƙan aminci da wani.

Tabbatarwa yana nufin abokin aiki ya karanta rubutun ya ji ya yi daidai. Sakamakon Java yana nuna yadda wannan hukuncin ke tafiya. Tabbatarwa yana nufin rikodin da aka keɓe daga ɗalibai na gaske da maʼaunin tushe da za ka iya ambatawa.

Kwaikwayon yawan mutane shi ne zaɓin cikakke. A cikin wakilai 100 kwaikwayon ya rufe kusan 4% na hanyoyin da ɗalibai na gaske suka bi, da ƙarin lissafi sosai fiye da wakilin bayyanawa.

## Abin da zai dawo maka

**"Malamai ba su iya bambance naʼurar kwaikwayonmu da ɗalibi ba."** A binciken Java na makanta, masu sharhi ƙwararru sun kuskure suka sanya 83.7% na ayyukan naʼura a matsayin na mutum. Wannan yana auna masu sharhin, kuma yana barin yanayin imani ba a duba ba.

**"Daidaita model ya fita daga iyakar ƙungiyarmu."** To, iyakance ikirarin ga abin da prompt ke tallafawa, kuma faɗi haka. Prompt ya sanya iyaka na 0.577 ga mafi ƙarfin model da aka gwada da kusan sifili ga 7B na buɗe, kuma ya samar da rarrabuwar maki da aka tsara.

**"Ba mu da damar samun bayanan ɗalibai na gaske."** Kaʼidar StudentSim an gina ta daga bayanan ɗalibai na jamaʼa a chess, rubutun harshe na biyu, da lissafi. Bayanan jamaʼa suna iyakance abin da za ka iya ikirari game da yawan mutanenka, kuma suna ba ka maʼaunin tushe, wanda shi ne abin da yawancin rahotanni ke tsallakewa.

**"GRPO ya fi daidaita model cikin kulawa, don haka ya kamata mu horar da RL."** Ya yi, a 0.618 a kan 0.474. Sifar ƙarancin ƙwarewa ta kasance mai wahala a dukkan lokuta biyu, tare da kurakuran rubutu da nahawu kaɗan, kuma a wani benchmark daban inganta fifiko ta fi daidaita model kaɗan kawai kuma ta sha kashi a kan kurakurai. Duba wace sifa ce aikinka ya dogara da ita.

**"Ɗalibai mafi rauni ƙaramin yanki ne na masu amfani da mu."** Su ne mafi wahalar shariʼa ga kowace hanyar da aka gwada, kuma binciken rufewa ya ce kwaikwayon yana taruwa a rukunin mafi sauƙi. Idan za a yi amfani da naʼurar kwaikwayonka don yanke shawara game da ɗalibai masu fama, wannan gibi ya kamata ya kasance cikin rubutun.

## Abin da za a yi a wannan makon

**1.** Rubuta jumlar rufewa: waɗanne ɗalibai wannan naʼurar kwaikwayo ba ta wakilta. Sanya ta a cikin README da bayanan demo.

**2.** Ƙara bincike ɗaya a cikin gwajinka wanda ke gyara naʼurar kwaikwayo kuma ya duba ko ta kasance cikin kuskure.

**3.** Maye gurbin tattaunawar halayen mutum mai walwala a cikin tsari ɗaya da juyin da aka kafa a kan aiki, sannan kwatanta karkata.

**4.** Ba da maki ga naʼurar kwaikwayo ɗaya da ke akwai a kan rikodin gaske da aka keɓe a kan aminci da karɓar jagora, kuma bayar da rahoton lambobin biyu dabam.

**5.** Gudanar da gwajin wakilin bayyanawa a kan tambayar da kake buƙatar amsa a zahiri kafin ka ba da kuɗi ga ƙungiya.

## Inda za ka je gaba

[[simulating-students|Kwaikwayon ɗalibai]] shi ne cikakken shafin raʼayi. [[checking-whether-educational-ai-works]] ya rufe kimanta tsarin da kake gwadawa da naʼurar kwaikwayo, kuma [[making-ai-better-at-supporting-learning]] ya rufe hanyoyin horo da ke bayan sakamakon daidaita model a nan. [[addressing-common-misconceptions-ai-education]] ya tattauna ko ɗaliban kwaikwayo za su iya maye gurbin ɗalibai na gaske a bincike.
