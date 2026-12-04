---
title: "Ta Yaya Za Mu Sa AI Ta Fi Taimakawa wajen Tallafa wa Koyo a Faninmu?"
created: "2026-12-04T15:50:00-05:00"
updated: "2026-12-04T15:50:00-05:00"
translation_of: "faqs/making-ai-better-at-supporting-learning"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, checking-whether-educational-ai-works, developing-ai-tutor, designing-educational-ai-software]
weight: 74
type: faq
foundations: [ai-education]
pedagogy: [scaffolding]
technology: [llm-training-and-fine-tuning, llm, rag, prompt-engineering, open-source, machine-learning]
assessment: [automated-assessment]
audience: [educational technology developers, software developers, instructional designers]
level: [higher ed, k 12]
discipline: [writing education]
confidence: high
methods: [benchmark]
ethics: [pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Takardar buƙatar ta ce "saita samfurin a kan kayan kwas ɗinmu." An amince da kasafin kuɗi, an ajiye GPU don wata mai zuwa, kuma an nemi wani ɗalibin digiri ya tattara saitin bayanai. Babu wanda ya tambaya a cikin taron ko nawa ne prompt na fili yake samu, ko nawa ne binciken kalmomi ke samu, a kan tambayoyi ɗaya.

Tambayi waɗannan tambayoyi biyu da farko. Bambanci tsakanin samfurin gama gari da wanda ya ƙware a kwas galibi matsala ce ta tushe da prompt, kuma shaidar wannan tsari tana da kaitsaye: wani binciken mataimakin kwas ya gano cewa dawo da bayanai, ba samfurin ba, shi ne yanke shawara ta farko, kuma samfurin gama gari marar tushe ya samu *ƙasa da* maʼaunin TF-IDF na fili.

Horarwa abu ne na gaske kuma wani lokacin wajibi ne. Ita ce abu na uku ko na huɗu da za a gwada, kuma aikin da ke ƙasa an jera shi ne don ka gano wane mataki kake buƙata da gaske kafin ka kashe kuɗin sarrafa kwamfuta na kwata.

## Taƙaitaccen bayani

**1.** Rubuta abin da prompt na fili ke samu, da abin da wata hanya mai sauƙi ta kalmomi ke samu, kafin ka canza kome. Wannan lamba ta biyu ce ke riƙe ka da gaskiya.

**2.** Saka dawo da bayanai daga kayan ka a gaban samfurin. Shi ne mafi girman riba guda ɗaya da aka ruwaito a nan idan aka kwatanta da kuɗin, kuma ana iya juyawa daga gare shi.

**3.** Injiniyan prompt a kan [[rubrics|maʼaunin kimantawa]] naka, ka kuma sake gwadawa har ingantuwa ta tsaya. Tsayawar ita ce alamar cewa horarwa na iya ƙara wani abu.

**4.** Daidaita nauyin samfurin da [[llm-training-and-fine-tuning|LoRA]] lokacin da manufa ta tsaya tsayin kuma ta ƙunci: tsari, maʼauni, matakin karatu, ko ƙamus na fanni.

**5.** Yi horo na gaba lokacin da matsalar ɗabiʼa ce ba abun ciki ba, kuma rubuta ladan a kan benchmark da kake tsammanin za a yi masa wayo.

**6.** Gina saitin horo a matakin mataki. Bayanan da amsa kawai ke ciki ba sa koyar da kuskuren fahimta.

## Samu maʼaunin tushe da za ka iya doke shi

Kafin ka canza kome, rubuta abin da prompt na fili ke dawo da shi. Sannan rubuta abin da wata hanya marar muhimmanci ke dawo da shi.

Binciken [[shen-sustainable-ai-knowledge-base-cs-education-2026|mataimakin tushen ilimi na kwas]] ya cancanci karantawa don wannan kaɗai. [[llm|LLM]] na gida marar dawo da bayanai ya kai daidaiton **52.3%**. Maʼaunin TF-IDF, hanyar ƙamus da ta wuce shekaru da yawa, ya kai **55.4%**. Samfurin ya fi hanyar gargajiya muni.

Idan ka tsallake wannan matakin ba za ka iya faɗin ko daidaitawa naka ya taimaka ba. Mafi muni, za ka iya tura tsarin da binciken kalmomi ya doke shi, sannan ka gano hakan ne kawai lokacin da wani mataimakin koyarwa ya ambace shi. Lambobi biyu a kan takardar lissafi, da aka ɗauka cikin yini ɗaya, suna kare sauran kasafin.

## Saka samfurin a kan tushen kayan ka

Ƙara [[rag|ƙirƙira da aka ƙarfafa da dawo da bayanai]] a kan kayan kwas, ba tare da wani daidaitawa ba, ya ɗaga wannan tsarin daga 52.3% zuwa **66.6%**. Wannan riba ta fito daga index, kuma tana zuwa da wani abu da horon samfurin ba shi da shi: idan takardunka suka canza, sai ka sake yin index.

Sakamako biyu kuma suna nuna haka. Binciken [[meta-analysis-systematic-review|PRISMA]] na nazarce-nazarce 23 na dabarun gwaji kan daidaita AI don [[writing-education|koyar da rubutu]] ya gano **[[prompt-engineering|injiniyan prompt]] ya fi yawa (N = 13), gabanin daidaita samfurin (N = 7)** ([[customizing-ai-writing-pedagogy-systematic-review-2026|Luo, 2026]]). Inda kayan tushe dole su kasance sabbin, dawo da bayanai ce kaɗai lever ɗin da ke kasancewa sabuwa ba tare da sake gudanar da aikin horo ba.

Dawo da bayanai kuma tana da siffa ta [[pedagogy|koyarwa]]. Saka samfurin a kan misalan aiki da maʼaunan kimantawa naka shi ne yadda yake kasancewa cikin [[scaffolding|tallafin koyo]] da ka tsara, yana amsawa a matakin da ka sa, maimakon ya karkata zuwa shawara marar rai. Wannan karkacewar ita ce korafi da aka fi yi kan malamai na shirye, kuma matsalar dawo da bayanai ce fiye da matsalar nauyi.

## Rubuta prompt a kan maʼaunin kimantawa naka, ka kuma lura da tsayawar

Aikin prompt ba shiri ne da kake yi yayin jiran GPU ba. Sakamako biyu suna nuna abin da yake cimma shi kaɗai:

- **Prompt mai bin maʼauni, wanda aka sake inganta shi tare a hankali, ya ɗaga daidaito tsakanin LLM da mutum kan aikin ƙira na ɗalibi daga 54.75% zuwa 81.25%** (Cronbachʼs Alpha 0.393 zuwa 0.798), ba tare da wani daidaitawa ba ([[yasar-llms-iterative-pedagogical-design-2026|Yaşar et al., 2026]]).
- Prompt na musamman da ya dogara da wallafe-wallafe ya fitar da [[misconceptions|kuskuren fahimta]] na lissafi da ake nufi a **0.98** kasancewa, yayin da **0.40** ga prompt mai faɗi ([[zhuang-zhang-chatgpt-math-teacher-education-2026|Zhuang et al., 2025]]).

Alamar aiki ita ce **tsayawa**. A cikin binciken ƙirƙirar abu, inganta prompt a hankali ya daina ingantuwa, sannan daidaita GPT-4.1 *a kan prompt ɗin da aka inganta* ya ƙara sauran ribar ([[gpt-item-generation-l2-listening-2026|Aryadoust et al., 2026]]). Tsayawa bayan aikin prompt na gaske hujja ce cewa horarwa na da ɗaki ta ƙara wani abu. Kai ga horarwa kafin ka isa tsayawa hasashe ne, kuma hasashe yana cin wata ɗaya.

Ka lura da abin da sakamakon ƙirƙirar abu ke nufi game da tsari. An gina daidaitawar a kan prompt ɗin da aka inganta, don haka aikin prompt bai ɓarna ba lokacin da ƙungiyar ta horar a ƙarshe. Matakin mai arha shi ne kuma ƙayyadaddiyar kaʼida ga matakin mai tsada.

## Daidaita nauyi lokacin da manufa ta tsaya tsayin kuma ta ƙunci

Daidaitawa tana da amfani lokacin da kake buƙatar samfurin ya riƙe wata siffa da tabbaci: matakin karatu, tsarin fitarwa, ko wani fanni da ba shi da shi. Sakamakon da ya maimaita shi ne cewa **manufa ta fi girma**.

- Samfura uku na **8B** da aka daidaita a kan [[curriculum-design|manhaja]] karatun yara da ƙwararre ya tsara sun fi GPT-4o da Llama 3.3 70B na zero-shot a maʼaunan da suka shafi wahala, tare da ƙarancin matsalar aminci. Marubutan sun bayyana wannan a matsayin **ikon sarrafawa bisa girman** ([[llm-children-reading-story-generation|Shen et al. (2026)]]).
- Saitin umarni mai misalai **24,795** wanda ya dogara da Tsarin Ilimi na Indiya ya samar da daidaitawar **7B** da ta samu **6.39** a kan kwamitin alkalai biyar na waje, cikin **0.15** na wani ƙaƙƙarfan samfurin misali na gama gari a ɓangaren kuɗin turawa. Wannan samfurin tushe ɗaya ya samu **kusan sifili a maʼaunan da suka shafi fannin** ba tare da daidaitawar ba ([[iks-instruct-dataset-indian-knowledge|Singaravelu et al., 2026]]). Wannan giɓin tsakanin ƙwarewa gaba ɗaya da ƙwarewa a nan shi ne dukan hujjar daidaitawa ga fanni.
- Wani adafta guda ɗaya na [[llm-training-and-fine-tuning|LoRA]] da aka horar a kan misalai masu maki kusan **3,900** da aka tattara ya kawo ƙananan [[open-source|samfura buɗaɗɗen tushe]] biyar (4B zuwa 30B) daidai da mai ba da maki na ɗan adam ko fiye da shi a jarrabawar kimiyyar kwamfuta biyu ([[llm-graders-computer-science-exams-2026|Habibullah et al., 2026]]). Adafta ɗaya, saitin bayanai ɗaya, samfura tushe da yawa: wannan shi ne siffar turawa da ƙaramin ƙungiya zai iya gudanarwa.

Kalmar *tsaya tsayin* a cikin taken ita ce ke ɗauke da nauyi. Tsari, maʼauni, matakin karatu da ƙamus na fanni manufofi ne masu tsayawa. Rubutun da ke cike da hukunci ba shi da irin wannan manufa, kuma a nan ne daidaitawa ke kasa, kamar yadda sassan biyu masu zuwa suka nuna.

## Canza ɗabiʼa lokacin da amsoshi su ne matsalar

Daidaitawa tana koya wa samfurin *abin da zai samar*. Horon gaba yana koya masa *yadda zai yi ɗabiʼa*. Ga koyarwa wannan bambanci shi ne dukan matsalar: samfuran gama gari an yi musu horon gaba a kan fifikon ɗan adam ga taimakawa, wanda ke nufin amsawa da sauri, yayin da koyarwa tana buƙatar riƙe amsa.

Mafi ƙarfin sakamakon ilimi ya fito daga wannan matakin. Samfurin lada na EduQwen ya fifita **amsoshi masu jagora bisa amsoshi kai tsaye**, kuma bututunsa mai matakai uku ya kai **96.52%** a maʼaunin CDPK yayin da Gemini-3 Pro ya samu **90.55%** ([[singh-eduqwen-pedagogical-rl-2026|Singh et al., 2026]]). [[simulation|Naʼurar kwaikwayo]] ta rubutu ta SWIM ta motsa daga prompt mai bin maʼauni (mafi kyau QWK **0.577**) zuwa daidaitawa mai kulawa (**0.474 ± 0.023**) zuwa [[reinforcement-learning|koyo na ƙarfafawa]] (**0.618 ± 0.005**) a kowane hali da kowane prompt ([[swim-student-writing-simulation-2026|Do et al., 2026]]).

Karanta lambobin SWIM a hankali, domin matakin tsakiya ya koma baya. Daidaitawa mai kulawa a kan misalai ya sa naʼurar kwaikwayo ta fi prompt ɗin da ta fara da shi muni, kuma alamar lada ce kaɗai ta dawo da asarar sannan ta doke maʼaunin tushe. Idan shirinka ya tsaya a daidaitawa mai kulawa, shirin na iya zama hanya mai juyawa.

## Kula a matakin mataki

Wata ganowa a nan mai sauƙin tsallakewa ce kuma mai tsadar rashin kula da ita: **ingancin kulawa ya fi yawancin kulawa**. Samfuran da aka horar da umarni sun koyi kuskuren fahimta na algebra ne kawai lokacin da aka horar da su a kan **alamun warwarewa na mataki-mataki**. Da aka horar da su a kan amsoshin ƙarshe kaɗai, daidaito ya kasance **ƙasa da 30% a kowane girman bayanai** ([[misconception-acquisition-dynamics-llms-2026|Liu et al., 2026]]).

Idan misalan horonka tambaya da amsa daidai ne, kana horar da abin da bai dace ba, kuma ƙara misalai ba zai gyara shi ba. Abin da kake buƙata shi ne aikin tsakiya: karkacewar da aka yi, matakin da ɗalibin ya ɓace, gyaran. Tattara wannan matsalar injiniyan bayanai ce mai ƙaʼida ta koyarwa, kuma galibi yana nufin rikodin zaman maimakon kwafin maɓallan amsa.

## Inda daidaitawa ke kasa a shiru

Wannan shi ne ɓangaren da shaʼawa ke tsallakewa.

**Rubutu mai cike da hukunci.** A WrAFT, wannan aikin da ya yi nasarar daidaitawa don *ba da maki* ga maƙaloli (QWK 0.84) ya samar da fitarwa da aka yanke da ba za a iya tantancewa ba lokacin da ya daidaita don *bayar da martani*, yayin da kai tsaye yin prompt ga Claude 3.7 ya samar da martanin da malamai suka ce shi ne mafi kyau ([[wraft-automated-writing-evaluation-argumentative-2026|Labib et al., 2026]]). Daidaitawa ya koya wa samfurin ya kai maki, kuma ba da maki ne kaɗai abin da ya koya.

**Miƙawa tsakanin samfura.** Girma ba tabbataccen hasashe ba ne na aikin da ke biyo baya a ƙarƙashin daidaitawar LoRA, kuma **hyperparameters iri ɗaya sun samar da ɗabiʼa daban a tsarin gine-gine daban** ([[aiawe-automated-writing-evaluation|Gayed, 2026]]). Girke-girken da ya yi aiki a kan samfurin ɗaya ba girke-girke ba ne.

**Gine-gine bisa adadin siga.** Daidaita samfuran buɗaɗɗen rubutu-zuwa-hoto uku a kan hotuna 1,000 na injiniyan nukiliya masu bayani ya inganta Stable Diffusion XL sosai, ya ba da ƙarancin riba ga SD-v3.5-Medium, kuma **bai samar da wata auna mai aunawa ga Flux.1 ko kaɗan ba** ([[nuclear-diffusion-text-to-image-learning-2026|Radaideh et al., 2026]]).

**Matsalar tabbatarwa ce.** GPT-4 na gaba marar horo ya samar da kusan **35%** na shawarwari masu faɗi da yawa, kuskure, ko masu bayyana amsa lokacin da yake rubuta martanin koyarwa, kuma dubansa na inganci na atomatik bai yarda da hukuncin ɗan adam ba ([[reddig-maclellan-personalized-feedback-llm-2026|Reddig et al., 2025]]). Wannan matsalar tacewa ce, kuma LoRA ba zai warware ta ba.

Alamar da ke ratsa dukan huɗun: daidaitawa tana motsa samfurin zuwa ga manufar da za ka iya ƙayyadewa da ba da maki. Ba ta ƙara hukunci, kuma bututun da ba shi da dubawa zai ci gaba da tura fitarwa mara kyau.

## Tsara kasafin daidaitawa da gaskiya

Ga matakin daidaitawa maʼaunin ya yi ƙasa da yadda yawancin ƙungiyoyi suke tsammani: **misalai ɗari kaɗan zuwa dubu kaɗan da GPU guda**. LoRA yana horar da ƙaramin adadin sigogi da aka ƙara kuma yana barin nauyin tushe a daskare, don haka ana iya ba da samfura da yawa daga adafta ɗaya.

Matsayi zaɓi ne na musanyawa ba wani bugun kirji da za a ƙara girmansa ba. Riba ga kowane miliyan sigogi na adafta ta ragu a kai a kai yayin da matsayi ya tashi, kuma daidaita matakin kwas yanke shawara ce ta girma da matsayi ba haɓaka kyauta ba ([[lora-finetuned-control-systems-course-qa-2026|Lu et al., 2026]]).

Wane irin layers za ka daidaita shi ma zaɓi ne na gaske. Sabunta **layers huɗu na ƙarshe na Transformer kawai** na mai nazarin magana na BERT ya fi duka daidaita layer na sama kawai da cikakken daidaitawa ([[bert-discourse-english-teaching-2026|Wang et al., 2026]]). Tsare-tsare uku, sakamako uku daban, kuma mafi arha shi ne ya yi nasara.

Kuɗin da ke da sauƙin raina shi ne kimantawa, wanda ya fi lissafin sarrafa kwamfuta girma. Duba [[checking-whether-educational-ai-works|Ta Yaya Za Mu San cewa AI ta Ilimi Tana Aiki Daidai, Ba Kawai Samun Maki Mai Kyau Ba?]]

## Daidaita abin da kake tsammani

Zaɓin samfuri da prompt tare suna daidaita kusan **15%** kawai na rashin daidaituwar da ke tsakanin LLMs da [[learning-gains|ribar koyo]] na ɗalibai, kuma a cikin wannan binciken haɗa maʼaunin benchmark da zaɓen baki ɗaya sun sa daidaituwa ta *fi muni* ([[educational-llm-alignment|Hardy et al. (2026)]]). Bayanan horon farko shi ne babban lever kan yadda samfurin ke yi, kuma shi ne lever ɗaya da ba za ka iya ja ba.

Babu ɗaya daga cikin waɗannan da ke jayayya da aikin da ke sama. Yana jayayya da tsammanin cewa daidaitawa za ta gyara matsalar ƙira. Idan matsalar ita ce malamin ka yana amsawa da sauri, horo na iya magance ta. Idan matsalar ita ce ɗalibanka ba sa shiga da shi, horo ba zai yi ba, kuma lambar 15% tana faɗin kuɗin ya fi amfani a wani wuri.

## Abin da ƙungiyoyi suke yi kuskure

Daidaitawa ita ce yadda za ka koya wa samfurin kwas naka. Dawo da bayanai a kan kayan ka ya ɗauki wannan tsarin daga 52.3% zuwa 66.6% ba tare da wani horo ba, kuma prompt da aka inganta a kan maʼauni ya motsa daidaito daga 54.75% zuwa 81.25%. Horo yana koyar da ɗabiʼa da tsari da tabbaci fiye da yadda yake koyar da abun ciki.

Babban samfurin tushe yana kawar da buƙatar dukan waɗannan. Samfurin 8B da aka daidaita a kan manhajar karatun yara ya doke GPT-4o na zero-shot da Llama 3.3 70B a maʼaunan wahala, kuma daidaitawar 7B ta iso cikin 0.15 na wani ƙaƙƙarfan misali na gama gari a ɓangaren kuɗin turawa. Girma da dacewa gatura ne daban, kuma ɗaya ne kaɗai ake sayarwa da token.

Ƙarin bayanai zai gyara saitin horo da aka gina ba daidai ba. Kulawar amsa kaɗai ta bar daidaito ƙasa da 30% a kowane girman bayanai a binciken kuskuren fahimta. Girma ba ya gyara manufar da ta rasa bayanin da samfurin yake buƙata.

Girke-girken da ya yi aiki a kan samfurin ɗaya zai yi aiki a kan na gaba. Hyperparameters iri ɗaya sun samar da ɗabiʼa daban a tsarin gine-gine daban, kuma hanyar daidaitawa ɗaya ta inganta samfurin hoto ɗaya sosai kuma ba ta yi wani abin aunawa ga wani ba. Sake gudanar da girke-girken a kan samfurin tushenka in ba haka ba hasashe kake yi.

Daidaitawa mai kulawa ita ce mataki tsakiya mai aminci kafin koyo na ƙarfafawa. A SWIM matakin kulawa ya samu 0.474 gaban 0.577 daga prompt ɗin da ya maye gurbinsa, kuma alamar lada ce kaɗai ta dawo da shi. Matakin tsakiya na iya cin wata ɗaya da koma baya.

## Abin da zai dawo maka

**"An amince da kasafin don daidaitawa, don haka mu yi daidaitawa."** Ka yi mako ɗaya a kan maʼaunin tushe da index da farko. Idan dawo da bayanai ya motsa lambar, daidaitawa yanke shawara ce ta gaba da za a yi da ingantaccen bayani, kuma za ka sami ƙarin hujja a kanta ko kuma kyakkyawan dalilin mayar da GPU.

**"Matsalarmu ita ce ɗalibai ba sa amfani da shi."** Horo yana canza abin da samfurin ke samarwa. Lambar 15% tana bayanin nawa zaɓin samfuri da prompt suka shafi rashin daidaituwa da ribar koyo, kuma shiga yana waje da ita. Auna inda ɗalibai ke fita kafin ka sayi sarrafa kwamfuta.

**"Ba za mu iya aika aikin ɗalibi zuwa API na mai sayarwa ba."** Mafi ƙarfin sakamakon LoRA a nan ya fito daga samfura buɗaɗɗen tushe a tsakanin 4B zuwa 30B, kuma adafta guda ɗaya ya yi hidima ga da yawa daga cikinsu. Wannan siffar turawa tana samuwa ga ƙungiyar da ke da GPU ɗaya ba tare da yarjejeniyar sarrafa bayanai ba.

**"Prompt dabara ce; aiki na gaske yana nufin horo."** Binciken nazarce-nazarce 23 kan koyar da rubutu ya gano prompt ita ce hanyar da ta fi yawa kuma daidaitawa tana bayanta, kuma mafi girman ribar da aka ruwaito ta fito daga index. Duka binciken da binciken mataimakin kwas sun jera waɗannan matakai bisa ribar da aka auna.

**"Mun gwada prompt kuma ya tsaya, don haka muna buƙatar horo."** Wannan shi ne karatu daidai, kuma shi ne yanayi ɗaya da hawan ya cancanta. Ɗauki prompt ɗin da aka inganta cikin daidaitawar kamar yadda ƙungiyar ƙirƙirar abu ta yi, ka kuma yi tsammanin ribar ta fi aikin prompt ƙanƙanta.

**"Kayan kwas ɗinmu ba su da daidaito, don haka dawo da bayanai zai dawo da shara."** Zai yi haka, kuma dawo da bayanai yana gado ingancin kayan tushe. Tsaftace su ya fi arha fiye da horar da samfurin ya zagaya da shi, kuma ribar daga 52.3% zuwa 66.6% an auna ta a kan kayan kwas na yau da kullum ba saitin da aka zaɓa ba.

## Abin da za a yi wannan makon

**1.** Yi maʼaunin tushe na prompt kawai da na kalmomi a kan tambayoyi 50 na gaske daga kwas ɗinka, sannan rubuta lambobin biyu.

**2.** Nuna dawo da bayanai ga kayan da kake da su, ka sake gudanar da tambayoyi 50 ɗin, don a auna ribar a kan maʼaunin tushenka.

**3.** Saka maʼaunin kimantawa cikin prompt ɗin tsarin, ka sake gwadawa mako ɗaya. Tsaya lokacin da zagaye biyu ba su ƙara kome ba.

**4.** Duba saitin horonka don alamun mataki-mataki. Idan tambaya da amsa ne kawai, saitin bayanan bai shirya ba.

**5.** Rubuta siffa guda ɗaya da kake buƙatar a riƙe da tabbaci, ka yanke shawara ko ɗabiʼa ce ko abun ciki. Wannan shawarar ce ke zaɓar matakin.

## Inda za a bi gaba

[[training-ai-tutors-to-guide-rather-than-answer|Ta yaya za mu horar da malamin AI ya jagoranci ɗalibai maimakon amsa musu?]] yana bayanin rabin horon gaba dalla-dalla. [[checking-whether-educational-ai-works|Ta yaya za mu san cewa AI ta ilimi tana aiki daidai?]] yana bayanin yadda za a gane ko ɗaya daga cikin waɗannan ya yi aiki. [[developing-ai-tutor|Waɗanne ne kyawawan ayyuka don ƙirƙirar ingantaccen malamin AI?]] shi ne ɓangaren ƙirar hulɗa na wannan manufa, kuma [[designing-educational-ai-software|Waɗanne Ne Kyawawan Ayyuka da Shawarwari Don Ƙirƙirar Ingantaccen Software na AI ta Ilimi?]] yana bayanin tsarin da ke kewaye. Cikakken shafin raʼayi shi ne [[llm-training-and-fine-tuning|horar da LLM da daidaita shi]].
