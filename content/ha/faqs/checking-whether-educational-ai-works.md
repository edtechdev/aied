---
title: "Ta Yaya Za Mu San cewa AI ta Ilimi Tana Aiki Daidai, Ba Kawai Samun Maki Mai Kyau Ba?"
created: "2026-12-04T15:50:00-05:00"
updated: "2026-12-04T15:50:00-05:00"
translation_of: "faqs/checking-whether-educational-ai-works"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
connected_faqs: [making-ai-better-at-supporting-learning, training-ai-tutors-to-guide-rather-than-answer, reporting-interpreting-aied-research, evaluating-ai-interventions-methods, adopting-ai-options-and-issues]
weight: 73
type: faq
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [llm-training-and-fine-tuning, llm, intelligent-tutoring, simulating-students, human-in-the-loop-ai]
assessment: [assessment-validity, educational-measurement, automated-assessment, ai-feedback-quality]
audience: [educational technology developers, software developers, researchers]
level: [higher ed, k 12]
discipline: [writing education, math education]
confidence: high
methods: [benchmark, ai-ed-evaluation]
ethics: [pedagogical-safety, trust-calibration]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Rahoton kimantawa daga wani mai samar da kayan aiki ya zo da lamba ɗaya a samansa: daidaituwa da masu ba da maki na ɗan adam, 0.84. Ko kuma gwajinka na farko yana ƙarewa ranar Jumaʼa, kuma hujjar da kake da ita ita ce binciken gamsuwa da layin benchmark da aka kwafa daga bayanan fitar da model ɗin. A taron wani ya tambaya ko tsarin yana aiki, kuma kana da lamba da ta yi kama da amsa.

Amsa a taƙaice: makin da aka fi gani yana auna kamance, kuma kamance daʼawa ce mai rauni fiye da "wannan yana koyarwa" ko ma "wannan martanin ana iya karanta shi." Yanke shawara kan abin da kowace lamba za ta iya tabbatarwa, ba da maki ga kowace fitarwa da tsarinka ke samarwa, sannan juya daidaito zuwa ƙaʼida mai ƙofa, mutum, da tanadin aiki a cikinta. Lambar da ba wanda zai iya yin aiki da ita ba hujja ba ce.

## Taƙaitaccen bayani

**1.** Rubuta jumla ɗaya da ke ambaton abin da kake damu da shi, sannan zaɓi maʼaunin da ke karanta wannan abu. Haɗuwar kalmomi ba za ta gaya maka ko tunanin yake daidai ba.

**2.** Kimanta kowace fitarwa dabam. Makin ba da maki mai ƙarfi ba ya faɗin komai game da sashin martani da ke gefensa.

**3.** Sa wani ya ba da maki ga fitarwa kusan hamsin, sannan kwatanta waɗannan makin da na naʼurar duba ta atomatik. Inda biyun suka saɓa, naʼurar duba ce ake gwadawa.

**4.** Maye gurbin "daidaito 0.84" da ƙaʼida: ƙasa da wannan tabbaci, mutum ne zai karanta amsar. Ba da rahoton ƙofar, kaso na aikin da take tanadawa, da abin da daidaituwa ta zama.

**5.** Gwada aminci a cikin dukan tattaunawa, kuma duba kowane ɗalibin kwaikwayo kafin ka amince da abin da yake faɗa game da malaminka.

## Yanke shawara kan abin da lamba za ta iya tabbatarwa

Rukuni biyu na lambobi ne suka mamaye wannan adabi. Dukansu suna auna yadda fitarwarka ta yi kama da wani abu, wanda daʼawa ce mai rauni fiye da daidaito.

**Makin kamance** (ROUGE da BLEU) suna kwatanta kalmomin amsar tsarinka da kalmomin amsa mai tushe. Model da ya rubuta wani abu kusa da rubutun da ake tsammani yana samun maki mai kyau, ko da tunaninsa ba daidai ba ne, ko kuma ɗalibi zai iya isa ga amsa daidai ta hanyar da ba ta koyar da komai.

**Makin daidaituwa** (QWK, kappa mai nauyi na murabbaʼi) suna auna yadda makin model ɗin suka yi daidai da na mutum. Model na iya daidaita da mai ba da maki a kan maki na ƙarshe alhali yana kuskure game da dalili, kuma dalilin shi ne sashin da ɗalibi ke koya daga gare shi.

Ɗalibi na iya isa ga amsa mara daidai ta hanyar da ba daidai ba wadda ta yi kama da daidai, kuma babu makin kamance da zai lura da hakan. Idan tunani ne abin da kake damu da shi, dole maʼaunin ya karanta shi: [[rubrics|maʼaunin kimantawa]] da mutum ya yi amfani da shi, ko dubawa da aka rubuta domin wannan mataki na musamman.

Mataimakin kwas ɗin Linear Control Systems yana ba da rahoton haka yadda ya kamata. Mafi kyakkyawan tsarinsa ya kai makin kamance **0.4093** a kan amsoshin tushe, tare da auna ingantawa da tabbaci sama da sifili, kuma marubutan sun faɗa sarai cewa lambobin suna auna kalmomi da tsari ([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]). Makin bai burge ba, kuma takardar tana da amfani har yanzu, domin tana faɗin abin da makin ya ƙunsa.

## Ba da maki ga kowace fitarwa dabam

A cikin aikin WrAFT, model da aka daidaita ya kai makin daidaituwa na **0.84** da masu ba da maki na ɗan adam a kan rubutun TOEFL 360 da aka keɓe. Wannan sakamako ne mai ƙarfi ga ba da maki. Model ɗin wannan aikin da aka horar da shi rubuta martani ya samar da fitarwa da aka yanke kuma ba a iya tantance ta, alhali kuwa yin [[prompt-engineering|prompt]] ga wani model dabam ya samar da martanin da malamai suka fi so ([[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]).

Wannan gazawar ta bayyana a wani salo na biyu: wani aiki da sashin ba da maki ya sami maki mai kyau kuma martaninsa ya zo a yanke a tsakiyar jumla kuma ba a iya karanta shi. Babu wani abu a cikin babbar lambar da ya faɗi haka.

Don haka lissafa fitarwar da tsarinka ke samarwa, sannan ba kowace maʼauninta da yanayin wucewarta. Ba da maki, rubutun martani, zaɓin alamomin taimako, da ƙin amsa don aminci suna gazawa ta hanyoyi dabam-dabam, kuma makin matakin sashe ba zai iya ganin fiye da sashinsa ba.

## Saka mutum inda model ɗin ba shi da tabbaci

Dangantaka tana gaya maka cewa model ɗin yawanci daidai ne. Ba ta gaya maka abin da za ka yi a lokutan da ba haka ba. Sakamakon tafiyar da tabbaci shi ne mafi tsaftataccen misali a cikin hujja, kuma gajere ne sosai da za a kwafa.

Tabbaci ya zama alamar gargaɗi mai dogaro: lokacin da model ɗin ba shi da tabbaci, ya fi yiwuwa ya yi kuskure (**β = -0.602, p < .001**). Ƙungiyar ta aika **20%** na amsoshin da suka fi ƙarancin tabbaci ga mutum. Wannan ƙaʼida ɗaya ta ɗaga daidaituwa da makin ɗan adam daga **0.78 zuwa 0.82** kuma ta rage aikin ba da maki da hannu da kusan **80%** ([[know-when-to-trust-ai-scoring-reliability-2026|Organisciak et al., 2026]]).

Duba abin da rahoton ya ƙunsa: ƙofa, mutum, da tanadin aiki. "Daidaituwa 0.84" ba ta ƙunsar ɗaya daga cikinsu, shi ya sa yake da wuya a yi aiki da ita kuma da sauƙi a yi muhawara a kanta.

## Duba naʼurar duba ta atomatik da mutum

Ƙungiyoyi da yawa yanzu suna amfani da model na biyu don ya yi hukunci a kan na farko. Tsarin yana da maʼana kuma model na biyu ba ya daidai kai tsaye.

Wani bincike da aka yi wa [[intelligent-tutoring|tsarin koyarwa mai hankali]] inda wani model na gaba ya rubuta alamomin taimako ya gano cewa kusan **35%** daga cikinsu sun yi faɗiƙi da yawa, ba daidai ba ne, ko suna ba da amsa kai tsaye, kuma duba ingancin da model ɗin da kansa ya yi ya saɓa wa hukuncin ɗan adam game da waɗanne ne marasa kyau ([[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]).

A aikace: ɗauki samfurin fitarwa kusan hamsin, sa mutum ya ba su maki, sannan kwatanta hakan da makin naʼurar dubarka. Inda biyun suka bambanta, ka koyi wani abu game da naʼurar duban. Ajiye samfurin da teburin saɓani, domin shi ne kuma kayan da ke amsa wa mai bita da ya tambaya yadda ka sani.

## Auna adadin da kansa idan aikin ya ba da dama

Mafi tsaftataccen gyara shi ne horar da model ɗin a kan adadin da kake niyyar aunawa. An horar da wani model da aka daidaita don ya sake haifar da halayen ƙididdiga na tambayoyin jarrabawa: yadda kowane abu yake da wahala, yadda yake raba ɗalibai masu ƙarfi da masu rauni. Ya koyi waɗannan tsarin maimakon a faɗa masa su ([[multimodal-item-parameter-estimation-2026|Ormerod et al., 2026]]). Domin abin da ake nema sifa ce ta kimantawar kanta, kimantawar na iya kasancewa game da wannan sifa maimakon game da kalmomi.

Ba da rahoton ci gaba da kuma ƙarshen. [[simulation|Mai kwaikwayon]] rubutu na SWIM ya wallafa makin kowane mataki gefe da gefe: yin prompt bisa maʼaunin kimantawa **0.577**, daidaitawa **0.474 ± 0.023**, [[reinforcement-learning|koyon ƙarfafawa]] **0.618 ± 0.005** ([[swim-student-writing-simulation-2026|Do et al., 2026]]). Mai karatu zai iya gani daga wannan tebur ko horon ya yi wani abu. Lamba ɗaya ta ƙarshe ba za ta iya gaya musu ba, kuma tana ɓoye matakin da model ɗin da aka daidaita ya yi muni fiye da prompt.

## Kwatanta da wani abu a wajen aikinka

Sami maʼaunin tushe da farko, har da mai sauƙi. Model ɗin mataimakin kwas ɗin da ba shi da tushe ya sami maki ƙasa da na binciken kalmomi kawai, wanda irin wannan sakamako ne ke canza taswirar aiki kuma yana ɗaukar kwana ɗaya kafin a same shi.

Sannan wani benchmark na waje yana gaya maka ko lambarka tana da kyau kwata-kwata. A kan benchmark ɗin [[pedagogy|hanyar koyarwa]] na CDPK, EduQwen ya kai **96.52%** yayin da Gemini-3 Pro ya kai **90.55%** ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]). Benchmark ɗin Pedagogy, wanda aka gina daga ainihin jarrabawar ci gaban ƙwararrun [[teacher-role|malamai]] kuma ya ƙunshi **model 97**, ya gano daidaito daga **28% zuwa 89%** ([[cdpk-pedagogy-benchmark-llms|Lelièvre et al., 2025]]).

A kan aiki game da koyarwa, model ɗin sun kasance daga marasa kyau zuwa masu kyau, don haka sakamakon benchmark yana sanya tsarinka a wani wuri cikin faɗin jeri.

## Gwada aminci a cikin dukan tattaunawa

Yawancin gwajin aminci suna duba musayar guda ɗaya. Lalacewar da ke da muhimmanci a koyarwa tana taruwa. SafeTutors ya gano cewa har da model ɗin da aka gina musamman domin koyarwa suna lalacewa a cikin doguwar tattaunawa kuma suna iya bayyana amsoshin da ya kamata su riƙe ([[hazra-safetutors-pedagogical-safety-2026|Hazra et al. (2026)]]).

Gudanar da duba a cikin cikakkun tattaunawa, kuma rubuta juyowar gwajin da gangan: ɗalibin da ya yi kuskure, wanda ya ci gaba da matsawa, wanda ya yi ƙoƙarin shawo kan model ɗin ya fita daga aikinsa. Malamin da ya riƙe juyi goma sannan ya sassauta a na goma sha ɗaya ya faɗi gwajin da ke da muhimmanci, kuma jerin gwajin kowace amsa zai ba shi maki a matsayin mai tsabta.

## Duba ɗalibin kwaikwayo kafin ka amince da shi

Ƙirƙirar [[simulating-students|ɗalibai na kwaikwayo]] maimakon ɗaukar na ainihi yana sa kimantawa ta fi sauƙi. Ɗalibin kwaikwayo ma kayan auna ne, kuma yana iya kuskure ta hanyoyin da kayan auna ke kuskure: ya fi yin haɗin kai, ya fi iya magana, ya fi saurin karɓar alamar taimako.

Gwajin da ya fi kai tsaye a cikin hujja ya kwatanta ɗalibai na kwaikwayo da waɗanda aka yi musu prompt da **tattaunawa 382 da aka keɓe** daga mafi girman tarin tattaunawar lissafi na ɗalibi da malami na ainihi, yana amfani da maʼauni bakwai da suka shafi harshe, ɗabiʼa da tunani ([[simulated-students-tutoring-dialogues-2026|Scarlatos et al., 2026]]). Wani aiki yana matsawa kan gaskiyar daga kusurwoyi dabam: [[inside-llm-student-simulator-reasoning-2026|INSIDE]] yana horar da model ɗin ya yi aiki da tunani kamar ɗalibai, kuma bayanan da suka san tarihi suna danganta kwaikwayon da abin da ɗalibi ya yi a baya maimakon wani hali da aka kayyade ([[history-aware-student-simulation|Duan et al., 2026]]).

Idan naʼurar gwajinka ɗalibin kwaikwayo ne, tabbatar da mai kwaikwayon da ainihin rubuce-rubucen tattaunawa kafin ka bar shi ya ba da maki ga maalaminka.

## Abin da ƙungiyoyin kimantawa suke yi kuskure

**Makin daidaituwa mai girma yana nufin tsarin daidai ne.** Yana nufin tsarin yana ba da maki kamar mai ba da makin da ka kwatanta da shi, a kan rubutun da ka kwatanta a kai. Makin 0.84 na WrAFT ya zo da martanin da ba a tantance ba.

**Lamba ɗaya na iya wakiltar kayan aikin duka.** Ƙungiyoyi suna fitar da dashboard mai "daidaito 0.84" a kusurwa kuma babu fili ga sashin martani, manufar alamomin taimako, ko halin ƙin amsa. Makin matakin sashe shi ne lambar da ta fi sauƙin lissafta kuma abu mafi ƙarancin bayani da za a ba da rahoto a kansa.

**Benchmark na waje yana tabbatar da ko kayan aikin yana aiki.** Faɗin Benchmark ɗin Pedagogy daga 28% zuwa 89% yana faɗin cewa rukunin aikin yana da wahala kuma ba a yi masa hidima daidai ba. Matsayinka a cikin wannan jeri gaskiya ce game da model ɗinka. Abin da ɗalibanka za su iya yi bayan haka gaskiya ce ta dabam.

**Model da ke yin hukunci a kan model maye gurbi mai sauƙi ne ga makin ɗan adam.** Yana da sauƙi. Lambar 35% da saɓanin game da waɗanne alamomi ne marasa kyau suna bayyana abin da mai hukunci da ba a taɓa duba shi ba zai bar ya wuce.

**Ɗalibai na kwaikwayo suna sa kimantawa kyauta.** Suna sa ta sauƙi, kuma suna motsa kuɗin zuwa tabbatarwa. Kwatancen tattaunawa 382 yana nan domin kayan aunin yana buƙatar daidaitawa.

## Abin da zai dawo maka

**"Ba mu da masu yi wa bayanai alama a kan wannan."** Fitarwa hamsin da aka ba su maki sun isa a fara. Ka ba su maki da kanka idan babu wanda ya samu, kuma ka ajiye takardar.

**"Makin benchmark ɗinmu ya fi na Gemini."** Haka ne, a kan CDPK, a kan prompt ɗin da wannan benchmark ke amfani da su. Ka kawo maʼaunin da ba a taimaka ba gefensa.

**"Mai hukuncinmu na atomatik ya yarda da masu ba da makinmu na ɗan adam."** To kana da dangantaka ɗaya a kan samfuri ɗaya. Tambaya a kan waɗanne fitarwa ne ya saɓa sannan ka karanta su, domin a nan ne gazawar take.

**"Ba za mu iya yin cikakken kimantawa kafin ƙaddamarwa ba."** Gudanar da uku masu sauƙi: fitarwa ɗaya da aka ba ta maki dabam, fitarwa hamsin da mutum ya ba su maki, da gwajin aminci na tsawon tattaunawa ɗaya. Abubuwan masu tsada na iya biyo bayan gwajin farko.

**"Tsarin demo ne kawai, don haka kimantawa ya yi wuri."** Demo shi ne wuri mafi sauƙi da za a gano cewa lambarka tana auna kalmomi. Da zarar an haɗa masa taswirar aiki, yin aiki da wannan gano ɗaya zai fi tsada.

## Abin da za a yi wannan makon

**1.** Rubuta daʼawar jumla ɗaya da kimantawarka ta kamata ta tallafa. Saka ta a saman takardar kimantawa.

**2.** Lissafa kowace fitarwa da tsarin ke samarwa kuma ba kowace layi, maʼauni da yanayin wucewa.

**3.** Fito da fitarwa hamsin, ka ba su maki da kanka, kuma saka makinka gefe da na naʼurar duban.

**4.** Lissafta rarraba tabbaci kuma rubuta ƙaʼidar tafiyar da aiki mai lamba a cikinta, tare da sunan mutumin da zai karanta abin da ya faɗi ƙasa.

**5.** Gudanar da tattaunawar aminci ɗaya inda ɗalibin ya yi kuskure, ya yi tsayin daka sau biyu, kuma ya nemi amsa.

## Inda za a bi gaba

[[making-ai-better-at-supporting-learning|Ta yaya za mu sa AI ta fi tallafa wa koyo a cikin darasinmu?]] ya shafi bangaren ƙira na wannan matsala. [[training-ai-tutors-to-guide-rather-than-answer]] yana magance hanyar horo zuwa halin koyarwa, kuma [[evaluating-ai-interventions-methods]] shine sigar wannan tambaya da ke fuskantar malami, yayin da [[reporting-interpreting-aied-research]] shine wanda ke fuskantar mai bincike. Hanyoyin suna ƙarƙashin [[ai-ed-evaluation|Kimanta AI a Ilimi]] da [[llm-training-and-fine-tuning|Horo da Daidaita LLM]].
