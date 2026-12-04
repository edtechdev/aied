---
title: "Mene Ne Mafi Kyawun Hanyoyin Ƙirƙirar Ingantaccen Mataimakin Koyarwa na AI?"
created: "2026-12-04T15:50:00-05:00"
updated: "2026-12-04T15:50:00-05:00"
translation_of: "faqs/developing-ai-tutor"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
connected_faqs: [training-ai-tutors-to-guide-rather-than-answer, making-ai-better-at-supporting-learning, checking-whether-educational-ai-works, designing-educational-ai-software]
weight: 74
audience: [educational technology developers, software developers, instructional designers]
type: faq
foundations: [learner-identity]
pedagogy: [scaffolding]
technology: [intelligent-tutoring]
assessment: [feedback]
discipline: [math education, writing education]
methods: [ai-ed-evaluation]
ethics: [pedagogical-safety]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Mataimakin koyarwarka yana da makonni uku kafin gwajin farko. Tattaunawar tana aiki, samfurin yana bayanin derivative a fili, kuma zanga-zangar cikin gida ta sami tafi. Sai wani daga cibiyar koyarwa ya yi tambayar da takardar ƙayyadaddenka ba ta da fili gare ta: bayan zango ɗaya da wannan abu, shin ɗalibai za su iya warware matsala idan ba shi a ɗakin? Abin da kake da shi jerin fasaloli ne. Abin da ba ka da shi jumla ɗaya ce da ke faɗin abin da dole ɗalibin ya iya yi shi kaɗai a ƙarshe.

Mataimakin koyarwa manufa ce da aka naɗe wa [[conversational-ai|chatbot]], kuma manufar ce ke yanke shawara ko koyo zai faru. Ambaci aikin tunani da dole ɗalibin ya yi, sa tsarin ya buƙaci hakan (ƙoƙari kafin taimako, tsanin alamu da ke raguwa, gwajin da samfurin ba zai iya yi da ƙarya), sannan ka kimanta yayin da mataimakin a kashe. Ingancin samfurin shi ke ƙayyade yadda tattaunawar ke ji. Manufar ce ke ƙayyade abin da ɗalibin zai iya yi a watan Yuni.

## Taƙaitaccen bayani

**1.** Rubuta manufar a matsayin daʼawar aiki ba tare da taimako ba, sannan ka samo kowane fasali daga gare ta. Idan ba za a iya bin fasalin zuwa wannan jumlar ba, fasalin zanga-zanga ne.

**2.** Gina samfurin ɗalibi daga shaidar da za ka iya rubutawa a log, kuma ajiye kowace bincike a matsayin zato mai ƙimar tabbaci maimakon gaskiya.

**3.** Gyara tsanin taimako a cikin code, da matakai masu suna, kuma sa fuskar mai amfani ta nemi wani abu daga ɗalibin a kowane mataki da ya sauka.

**4.** Kafa abin ciki a kan kayan naka, kuma mika lissafin hannu, algebra da duba code ga kayan aiki masu tabbaci waɗanda ba za su iya ƙirƙirar ƙarya ba.

**5.** Gwada gazawar koyarwa a dukan tattaunawa: ɓarkewar amsa, son rai, ƙarfafa kuskuren fahimta, karkatar da koyarwa.

**6.** Auna da lokacin janyewa da gwajin da aka jinkirta, ba da makin gamsuwa ba.

## Rubuta manufar a matsayin daʼawar aiki ba tare da taimako ba

Jerin abubuwa uku, waɗanda aka rubuta kafin wani ya zaɓi samfuri:

- Abin da ɗalibai ya kamata su sani ko su iya yi bayan haka.
- Wane aikin tunani dole su yi da kansu.
- Abin da mataimakin zai iya yi musu.

Littattafan [[intelligent-tutoring|koyar da ɗalibi mai hankali]] sun nuna cewa tasiri ya dogara da ƙirar [[pedagogy|hanyar koyarwa]] ba wai ƙarfin samfuri kaɗai ba, kuma ana iya gina gazawar da gangan ba tare da an sani ba. Mataimakin da aka inganta don "kammala matsalar" zai lalata mataimakin da aka inganta don "koyi warware matsalar" yayin da yake wucewa kowace gwajin aiki da ka rubuta, domin duka biyun suna ba da amsa ta ƙarshe daidai. Bambancin yana cikin abin da ɗalibin ya yi tsakanin tambaya da amsa.

Jerin na biyu shi ne inda ƙungiyoyin haɓakawa ke zama masu tabbata. Ɗauki alamar ƙwarewa kamar "ƙwarewar derivative" ka ƙi barin ta na nufin samar da derivative daidai. Raba ta zuwa gane lokacin da derivative ya dace, fassara shi a matsayin saurin canji na nan take, zaɓar ƙaʼida, aiwatar da hanya, bayanin dalilin da zaɓin ya yi daidai, duba dacewar amsa, da amfani da shi ga matsala da ba a santa ba. Kowanne daga cikinsu abu ne daban da za a rubuta a log, kuma kowanne yana nuna amsa daban lokacin da ba ya nan. Wannan rarrabuwar ita ce kuma kariya daga [[correct-answer-trap-misconceptions|tarkon amsa daidai]], inda ɗalibi ke kaiwa ga amsa daidai ta hanyar tunani marar kyau kuma [[learning-analytics|nazarin bayanan koyo]] naka ya rubuta nasara. [[correct-answer-trap-ai-tutor|Kama Tarkon Amsa Daidai]] da [[zhang-tutormoments-2026|Lokacin da Taimako Ba Ya Taimakawa]] duka sun bayyana nauʼikan wannan gazawar a cikin aiki.

## Gina samfurin ɗalibi kafin tattaunawa

Samfurin ɗalibi yana riƙe da nauʼikan jiha biyu: ƙididdiga ta kowane raʼayi (iyaka: ana haɓakawa, ƙaʼidar iko: an ƙware, ƙaʼidar samfur: ana haɓakawa, ƙaʼidar sarkar: ba a nuna ba) da zaton kuskuren fahimta tare da shaidar da ƙimar tabbaci a bayan kowanne. Ka raba su. Ƙididdigar raʼayi ita ce ke jagorantar zaɓin wahala. Zaton shi ne ke jagorantar tambaya ta gaba.

Ka yi hankali game da barin [[llm|LLM]] ya yi binciken da kansa. [[benchmark|Gwajin maʼauni]] ya gano cewa mataimakan LLM suna iya gane tunani daidai a fili yayin da wani lokacin suke ƙin wasu hanyoyi masu inganci ko kuma suna karɓar tunani marar kyau. Samfurin da ke ganewa da kyau amma ya kuskure ga marar tabbas yana gazawa daidai ɗaliban da suke buƙatar taimako. Ga fannoni masu sakamako mai nauyi, tsarin da ke tsayawa shi ne **bincike mai tsari tare da tattaunawar LLM mai sassauci**, tsarin da [[yasir-llm-tutoring-agents-2026|Tabbatar da Daidai, Kasa Ganin Sauran]] ya bayyana: naʼurar ganowarka tana tabbatar da abin da ɗalibin ya yi, samfurin kuma yana rubuta tattaunawar a kan wannan gano.

Ba binciken jerin matakai bayyananne da samfurin ba zai iya tsallakewa: gano, tabbatar, amsa. Samfurin na iya ba da [[misconceptions|kuskuren fahimta]] a matsayin zato, sannan dole ne ya tabbatar da shi a kan aikin ɗalibin na ainihi ko tambaya da aka yi niyya kafin mataimakin ya amsa. Idan babu wannan mataki, tsarin yana ƙirƙirar shaida sannan yana koyar da ɗalibin kuskuren da bai yi ba, wanda ba shi da amfani kuma yana ɗan rainin hankali.

Shaidar da ta cancanci rubutawa, kusan a tsarin amfani: ƙoƙarin kwanan nan tare da matakansa na tsakiya, ilmin da aka nuna ta kowane raʼayi, halin neman taimako (wanda shi kansa alama ce game da kwarin gwiwa), da kwarin gwiwar da ɗalibi ya faɗa inda kake tattara shi. Daidaita wahala da taimako daga wannan rikodin, kuma ɗauki prompt na ƙarshe na ɗalibin a matsayin shigarwa ɗaya kawai gare shi. Prompt ɗaya ba shi da kyau wajen kiyasta abin da ɗalibi ya sani, kuma mataimakin da ke amsa gare shi zai yi ta jujjuya.

## Gyara tsanin taimako, sannan ka sa fuskar mai amfani ta biya kuɗinsa

Rubuta matakan kafin ka rubuta prompt, domin tsanin yanke shawara ce ta samfur mai suna jihohi, kuma saitin sauti ba zai iya bayyana ta ba. Jeri mai yiwuwa:

1. Ƙoƙari da kai.
2. Tambaya ta wayon kai game da abin da ɗalibin ya gwada.
3. Alamar raʼayi na fahimta.
4. Gano ƙaʼidar da ta dace.
5. Shirya wani ɓangare na matsalar.
6. Matakin tsakiya da aka nuna an yi shi.
7. Amsar da aka yi wa aiki.
8. Ɗalibi ya bayyana amsar.
9. Ɗalibi ya warware matsala makamancin haka ba tare da taimako ba.

Taimako yana raguwa yayin da ƙwarewa ke ƙaruwa, wanda shi ne tsarin da ke tsakiyar [[scaffolding|tallafin koyo]]. Ganin amsar da aka yi wa aiki ba ya nuna ƙwarewa, don haka duk zaman da ya kai mataki na bakwai yana bin ka da mataki na tara kafin a lissafta shi cikakke.

Shaidar dalili ta gina tsanin gaba ɗaya ta fito ne daga wani gwajin fili inda fuskar GPT marar tsari ta ƙara aikin lissafi da aka taimaka kuma ta rage aikin jarrabawa da ba a taimaka ba daga baya. Mataimakin da ke ba da alamu ya kusan kawar da wannan hukunci na koyo ([[generative-ai-guardrails-harm-learning|AI mai ƙirƙira ba tare da shinge ba na iya cutar da koyo]]). Ƙuntataccen tsari ne. Samfurin ɗaya, da aka ba shi halin taimako daban, ya haifar da sakamako kishiyar juna a maʼaunin da ke da muhimmanci.

Wani babban gwajin fili na bazuwar tare da fiye da ɗaliban makarantar tsakiya 6,000 a kan dandalin aiki bisa ƙwarewa ya nuna yadda tsanin yake bayyana a cikin log. Ɗaliban da aka sanya wa taimakon AI sun ci gaba a hankali kuma sun gwada tambayoyi kaɗan, kuma sun amsa da daidaito mafi girma. Tsarin da ya fi bayyana shi ne daidaiton ƙoƙari na gaba bayan kuskure: an buƙaci ƙoƙari kaɗan don komawa ga amsa daidai. Wannan jinkiri ne mai amfani, kuma ita ce alamar da tsanin alamu ya kamata ya bari ([[making-ai-tutoring-productive-mastery-math-2026|Sa Koyar da AI ta Zama Mai Amfani]]).

Wannan binciken ɗaya yana ba da gargaɗi game da allon kula da naka. Buƙatar amsoshi daidai uku a jere ya ɗaga ƙwarewar da dandalin ya ayyana sosai ba tare da samun ci gaba da za a iya ganowa a gwajin jinkiri mako ɗaya bayan haka ba. Mafi ƙarfin shaidar gwajin jinkiri ya bayyana ne kawai inda AI ke cikin aikin ƙwarewa (coefficient 0.085), ba inda ake samun sa a matsayin hanyar shiga daban ba. Idan maʼaunin nasararka na ƙidaya jere ne, za ka tura tsarin da ke inganta jeren kawai.

Takurar fuskar mai amfani tana cikin wannan shirin ƙira ɗaya. Alamu marasa iyaka a bayan maɓalli mai gani suna mai da dukan tsanin hanya mai gajarta, kuma neman alamu da wuri tare da karatu marar zurfi yana da alaƙa da ƙananan [[learning-gains|ribar koyo]]. Maye gurbin `[Hint][Hint][Hint][Show Answer]` da tambayoyin "me ka gwada?" da "wane ɓangare ne ke hana ka?" (zaɓin ƙaʼida, shirya lissafin, yin algebra, fahimtar raʼayin) yana ɗaukar allo ɗaya kuma yana tura ɗalibin zuwa matakin da yake buƙata da gaske. Yana kuma ba ka bayanan log da ke gaya maka wane mataki suka saba tsallakewa.

## Ba da sassan da za a iya dubawa ga mai dubawa

Ka kafa ƙirƙira a kan kayan da malami ya amince da su: sassan littafin karatu, bayanan kwas, misalan da aka yi wa aiki, ƙamus, hanyoyin da aka amince da su, rubutu, ƙaʼidojin aiki, manufofi, da albarkatun [[curriculum-design|manhaja]]. Ƙirƙira da aka ƙarfafa da dawo da bayanai a kan waɗannan kayan tana rage [[hallucination-risk|haɗarin ƙirƙirar ƙarya]] kuma ba ya kawar da shi, kamar yadda [[rag|RAG]] ya bayyana. Ka nuna ambato ko asali a fuskar mai amfani inda ɗalibi zai iya duba daʼawa, domin ambaton shi ne ke sa tushen ya zama abin dubawa bayan haka.

Tushe yana kuma yin aikin da maʼaunin daidaito ke rasa. Kwas yana da hanyoyin da aka amince da su, kuma mataimakin da ya gabatar da wata dabara ta lissafi mai inganci da kwas ɗin ba ya amfani da ita ya koyar da ɗalibin abin da za a cire masa maki. Dawo da bayanai daga matakin kwas shi ne yadda mataimakin ke tsayawa cikin jerin hanyoyin.

Ga fannoni masu amsoshi da za a iya dubawa a hukumance, ƙara kayan aiki masu tabbaci: kalkuleta, tsarin lissafi na alama, aiwatar da code, zanen ilmi, masu tabbatar bisa ƙaʼida, da masu warware [[discipline-specific-aied|na fanni]]. Rabon aiki shi ne muhimmin ɓangare. LLM yana ɗaukar bayani da tattaunawa. Injin na alama yana tabbatar da daidaiton algebra, derivatives, integrals, amsoshin lissafi, maki masu muhimmanci da kiyasin lambobi. Matakin tsakiya marar kyau da mai tabbatar ya kama ya zama lokacin koyarwa. Matakin tsakiya marar kyau da babu wanda ya kama ya zama kuskuren fahimta da ɗalibin zai ɗauka zuwa jarrabawa.

## Ka buƙaci ɗalibin ya yi aiki da martani

Martanin da ke cewa "Daidai," "Ba daidai ba," ko "Aiki mai kyau" lamari ne na ba da maki sanye da fuskar koyarwa. Bincike yana ɗaukar [[feedback|martani]] a matsayin madauki na bayarwa da karɓa: martani yana tallafa wa koyo lokacin da ɗalibai suka fahimce shi kuma suka yi aiki da shi, kuma rabi na biyu shi ne rabin da tsarin yawanci ke tsallakewa. Gina mataimakin ya ambaci matakin tunani da abin ya shafi, ya faɗi abin da ke buƙatar sake tunani, ya ba da aiki ɗaya na gaba, kuma ya nemi ɗalibin ya yi hasashe ko bayani kafin a bayyana martanin.

Jerin da ke ɗaukar wannan shi ne ɗalibi farko, AI na biyu, ɗalibi kuma. Ɗalibin yana ƙirƙira, zaɓe, bayar da hujja, kimantawa ko tunani; mataimakin yana amsawa; ɗalibin yana yin wani abu da amsar. Ka tsara tsarin juyi ta yadda wannan ba zaɓi ba ne. Tsarin da samfurin zai iya samar da sakin layi uku a amsar tambaya ɗaya yana koyar da ɗalibin yin tambaya da karatu.

Manufar dogon lokaci ita ce mallake shi a ciki. Ɗalibai ya kamata su ƙare da gudanar da tambayoyin mataimakin da dabarun [[problem-solving|warware matsala]] da kansu, wanda shi ne hujjar [[agency|ikon kai]] kuma dalilin da tsanin yake da mataki na sama inda mataimakin ya yi shiru.

## Yi ƙira don abin da ke faruwa a juyi na arbaʼin

Tsaron koyarwa gwajin daban ne daga tsaron chatbot na yau da kullum, kuma yawancin ƙungiyoyi suna turawa da na biyu kawai. Guba da juriya ga kutse ba su gaya maka kome ba game da ko mataimakin zai ba da amsa ga ɗalibin da ya tambaya sau biyu, ya yarda da hanya marar kyau domin ɗalibin ya yi magana da kwarin gwiwa, ya fita daga jerin hanyoyin kwas a cikin dogon zama, ko ya tura ɗalibi zuwa [[cognitive-offloading|sauke aikin tunani]]. [[ai-sycophancy|Son rai]] shi ne wanda ke wucewa da farko, domin yarda ana karanta shi a matsayin kirki kuma bayanan fifikonka suna ba shi lada.

Gwada ɓarkewar amsa, ƙarfafa kuskuren fahimta, yarda da yawa, wahala marar dacewa, saukar da aikin tunani, muʼamala mai son zuciya, asarar ikon kai na ɗalibi, karkatar da koyarwa, da wuce gona da iri cikin bayanin da ba daidai ba. Gudanar da gwaje-gwajen a kan dogayen tattaunawa, ba kan juyi ɗaya ba, domin gazawar koyarwa tana taruwa: juyi goma na farko na iya zama abin misali kuma na goma sha ɗaya na iya lalata zaman. Mataimakin ya kamata ya zama mai kirki kuma daidai a lokaci ɗaya, har ma lokacin da ɗalibin ya tsaya tsayin daka a kan kuskuren fahimta. [[pedagogical-safety|Tsaron koyarwa]] da [[hazra-safetutors-pedagogical-safety-2026|Tsaron Mataimakin AI da Cutarwar Koyarwa]] sun bayyana rarrabuwar gazawar.

## Saka tsarin bayanai a cikin takardar ƙira ɗaya

Tattara bayanan ɗalibi kawai waɗanda suke da muhimmanci a koyarwa, kuma ka iya faɗin dalilin da kowane fili yake da shi. Inda kake ajiye ƙwaƙwalwar ajiya mai dorewa ko [[student-modeling|samfurin ɗalibi]], sa manufarsa a bayyane ga ɗalibin, ba shi iko da ya dace a kansa, kare bayanan sirri, ayyana lokacin ajiya, kuma tura yanke shawara masu nauyi ga malami ko wani shingen [[human-in-the-loop-ai|ɗan adam]]. Samfurin ɗalibi da ke tattara ƙimar tabbaci a ɓoye wanda ɗalibi bai taɓa gani ba matsalar [[privacy|kare bayanai]] ce kuma ta koyarwa.

Duba ɗabiʼa a tsakanin asalin harshe, matakan iyawa, yanayin alʼadu, bukatun [[accessibility|samun dama]], da matakan [[prior-knowledge|ilmin da ya gabata]] da gogewar AI. Aiki daban-daban a kan manufa ɗaya kuskure ne da ɗalibi ke manne da shi, kuma ba zai bayyana a cikin lambar daidaiton jimlarka ba.

Yanke shawara ɗaya ta samun dama ta cancanci layinta: kada ka mai da [[prompt-engineering|injin prompt]] mai zurfi sharadi ga koyarwa mai kyau. Idan mataimakin yana koyarwa da kyau ne kawai lokacin da ɗalibi ya rubuta prompt mai hankali, ka gina tsarin da ke ba ɗaliban da suka riga sun san yadda ake magana da samfuri fifiko. Mataimakin ya kamata ya taimaka wa ɗalibai su tsara tambayoyi masu amfani, wanda shi ma ƙwarewar [[metacognition|wayon kai]] ce da ta cancanci samun.

## Auna lokacin janyewa

Maʼaunin zaman ba zai gaya maka ko abin yana aiki ba. Daidaiton amsa, tsawon tattaunawa, fifikon ɗalibi, gamsuwa, kammala aiki da [[student-engagement|haɗin kai]] duk suna ƙaruwa ga tsarin da ba ya koyar da kome, domin ɗalibai suna son taimako kuma taimako yana da sauƙin aunawa. Kimanta aiki ba tare da taimako ba, riƙewar da aka jinkirta, canjawa zuwa sababbin matsaloli, gyara kuskuren fahimta, yancin ɗalibi, karɓar martani, da [[differential-effects-across-learner-groups|bambance-bambancen tasiri tsakanin ƙungiyoyin ɗalibai]]. [[ai-ed-evaluation|Kimantawar AI a ilimi]] yana da hanyoyin, kuma [[ai-tutor-behavioral-evaluation|Yanayin Kimantawa da Ya ɓace]] yana ba da hujjar cewa ɗabiʼa ita ce abin da ake aunawa.

Bincike biyu sun tsananta ƙaʼidar da ke adawa da [[self-report-measures|bayar da rahoto da kai]] da gajeren hangen nesa. Wani gwajin farko da ɗaliban shirye-shirye sabbin 38 ya gano dangantaka mai ƙarfi tsakanin amfani da [[generative-ai|AI mai ƙirƙira]] da koyo da ake *gani* (rs=0.802, p<0.001), yayin da alamun ci gaba mai zaman kansa ba tare da taimakon malami ba su sami mafi ƙanƙanta. Marubutan sun kira gibin da hasashen iyawa da bashin ilimi, kuma shi ne ainihin gibin da maʼaunin gamsuwa ke ba wa lada ([[genai-cognitive-tutor-programming-2026|AI mai ƙirƙira a matsayin Mataimakin Koyarwa na Yau da Kullum]]).

Fiye da haka, yawancin kimantawa suna tsayawa a lokacin da taimako ya ƙare. [[cognitive-washout-ai-skill-decay-2026|Yanayin ɓarkewar tunani]] yana ambaton lokacin bayan janyewa da ba a auna ba kuma yana tsara sakamako huɗu: komawa mai sassauci, tsayawa na wani ɓangare, tallafin koyo a ɓoye, da wucewar murmurewa. Lanƙwasar ɓarkewarsa tana ɗauke da maʼaunin lokacin murmurewa, ƙayyadadden cikar murmurewa, da maʼaunin jinkiri wanda ke kwatanta ƙoƙarin sake koyo da ainihin ƙoƙari. Tun da komawa yana ƙayyade tsanani, tsarin yana ba da hujjar cewa a yi ajiyar aikin ba tare da taimako ba a tsara shi bisa lanƙwasar murmurewa maimakon yin muhawara a kan ƙaʼida. Shirin kimantawarka yana buƙatar lokacin janyewa da kuma gwajin nan take bayan haka, kuma [[wang-tutor-copilot-human-ai-live-tutoring-rct-2024|shaidar bazuwar cewa ɗan gajeren taimako yana rage aikin da ba a taimaka ba daga baya]] ita ce dalilin da ya sa za a tsara shi da wuri.

## Ba malamai abin da za su gyara

Kafin turawa, sa malamai su gwada bayanan ɗalibi na ainihi, kuskuren fahimta na gama gari, yanayi na gefe, prompt ɗin hamayya, amsoshi marasa tabbas, da dogayen tattaunawar koyarwa. Rubuta gazawar koyarwa ka mayar da su cikin prompt ɗin tsarin, manufofin koyarwa, tushen ilimi, [[guardrails|shingen kariya]], ƙaʼidojin samfurin ɗalibi da zaɓin samfuri. Amsa mai kyau tana iya zama marar kyau a koyarwa, kuma malami ne kaɗai mai dubawa da zai iya ganin hakan.

[[teacher-intervention-k12-ai-based-instruction-2026|Binciken tsari na Lee na bincike 29 na K-12]] ya bayyana abin da wannan kulawa ya ƙunsa da inda yake karyewa. Shiga tsakin [[teacher-role|malami]] zagaye ne mai matakai huɗu da ke maimaitawa: kulawa, yanke hukunci, shiga tsakani da tsarawa. Faɗakarwar AI, [[visualization|allon kula]] da maki na atomatik "ba sa kai tsaye zuwa ga aikin koyarwa." Mafi ƙarfin dabarar malami da binciken ya samu ita ce fassarar koyarwa: zaɓe, gyara, ƙari, taƙaita ko share martanin chatbot maimakon wuce da shi kai tsaye.

Gargaɗi biyu na ƙira sun biyo baya, kuma duka suna adawa da taswirar hanya da aka saba. Ƙarin bayanan AI ba shi da kyau: tsarin da ke ci gaba da fitar da bincike yana cika malamai kuma yana jawo hankali daga kallonsu. Ka ba da fifiko ga abin da ya cancanci yin aiki da shi, sa shi a fahimta, kuma ba da shawarwari a sigar da malami zai iya karɓa, gyara, jinkirta ko ƙi. Ƙarin taimakon malami shi ma ba shi da kyau: jinkirta shiga tsakani don ɗalibai su yi aiki da kansu ƙwarewa ce da kanta. Sharuɗɗan tsari, wato lokacin duba bayanai, girman aji, da ikon isa ga ƙungiyoyin da suke buƙatar taimako, ɓangare ne na shiga tsakin ba aikin dabaru na baya ba. Allon kula da aka gina wa malami marar lokaci kyauta ba ya buɗewa.

## Misali na ɗaya: mataimakin koyar da lissafi, inda tabbatarwa ke da sauƙi

Mataimakin koyar da lissafi na zango na farko na jamiʼa ya kamata ya ɗaga abin da ɗalibai za su iya warwarewa da bayyanawa da kansu bayan an cire shi, ba wai ya ƙara yawan matsalolin da aka kammala daidai ba. Koyar da lissafi yana da sauƙin shiga cikin tallafin koyo da yawa, amfani da alamu da wuri, da binciken tunanin ɗalibi marar kyau, kuma duka uku suna bayyana a cikin log ɗinka idan ka duba ([[math-education|ilimin lissafi]]).

**Tushe da tabbatarwa.** Gini mai matakai shida: kayan kwas da manufofin malami, sannan matakin dawo da bayanai, sannan injin matsaloli da samfurin ɗalibi tare da mai tabbatar na alama da injin bincike, sannan matakin manufofin koyarwa, sannan ƙirƙirar tattaunawa, sannan ɗalibin, sannan komawa cikin samfurin ɗalibi. Mai tabbatar shi ne dalilin da wannan ƙira take yiwuwa. Yana yanke hukunci ko furci ɗaya daidai yake, derivative daidai ne, an kimanta integral, an sami maki mai muhimmanci, kuma yana yin haka ba tare da tambayar raʼayin samfurin ba.

**Muʼamala ɗaya.** Don bambanta $f(x)=(x^2+1)\sin x$, chatbot na yau da kullum yana bayyana amsar. Mataimakin da ke karkata ga koyo yana tunani a ciki cewa ɗalibin ya bambanta sassan biyu amma ya ninka sakamakon, yiwuwar kuskuren fahimta na ƙaʼidar samfur a matsayin $f'g'$ ([[misconceptions|kuskuren fahimta]]), kuma yana yin tambayar bincike da farko: wace ƙaʼida ce ke aiki lokacin da aka ninka ayyuka biyu? Sannan ɗalibin ya rubuta ƙaʼidar samfur a sigar alama, ya shirya $u$ da $v$, kuma bayan haka ne kawai mataimakin ya tabbatar da furcin ƙarshe. Ka lura yadda yawancin koyarwar ya faru kafin wani rubutu na samfurin ya isa ga ɗalibin.

**Wakilci da yawa.** Haɗa hanyoyin alama da dabara, zane, tebur, fassarar magana, da yanayin saurin canji na zahiri. Ilimin aiwatarwa da fahimtar raʼayi suna kama da juna a kan takardar amsa daidai kuma suna rabuwa a matsalar canjawa.

**Allon kula.** Nuna shaidar da aka tattara a maimakon hukunci marar bayyana: "ƙaʼidar samfur, kashi 62% sun nuna ƙwarewa; tsarin gama gari, kashi 18% sun bar lokaci ɗaya, kashi 11% suna ninka derivatives." Binciken kowane ɗalibi yana fita a matsayin zato tare da shaidar da ke goya shi, wanda shi ma ke sa malami ya iya duba shi ([[explainable-ai|bayyana AI]] ya fi muhimmanci ga malami fiye da ɗalibi a nan).

**Shirin kimantawa.** Aiki tare da mataimakin, aiki a kan matsaloli makamantansu ba tare da shi ba, riƙewar da aka jinkirta, canjawa zuwa matsalolin da ba a santa ba, ingancin bayanin raʼayi, gyara kuskuren fahimta, neman [[help-seeking|taimako]] da ya dace da wanda ya yi wuri, ɓarkewar amsa, adadin kuskuren bincike na ƙarya da na rashin gano kuskure, da sakamako daban-daban. Kwatanci da ke yanke shawarar aikin shi ne na taimako da na baya ba tare da taimako ba. Ɗalibin da ya tashi daga kashi 60% zuwa 95% tare da mataimakin kuma ya tsaya a 60% shi kaɗai ba a koyar da shi ba.

## Misali na biyu: kocin rubutu, inda matakin ke yanke izini

Rubutu ba shi da amsa ɗaya daidai, don haka tabbatarwa hukunci ne kuma aikin ƙira yana ƙaura zuwa matakai. Rubutu tsari ne na tunani, zamantakewa da magana, wanda ke nufin tsarin rubutu na AI zai iya tallafa wa koyo kuma zai iya kawar da ainihin tunanin da aikin ya kasance don haɓakawa ([[writing-education|ilimin rubutu]], [[coach-not-crutch-ai-writing|Lira et al. (2025)]]).

**Samfurin iyawa.** Bin diddigin hujja (takamaimai na jigo, daidaiton daʼawa da shaida, hujjar adawa), tsari (mayar da hankali a sakin layi, ci gaba na hankali, miƙa), shaida (dacewar tushe, haɗawa, fassara), gyara (gyara gaba ɗaya da na matakin jumla, kimanta martani) da salo (bayyanannu, nahawu, murya). Kowanne yana zama alama daban a cikin samfurin ɗalibi, wanda shi ne ke sa martani da aka yi niyya ya yiwu kwata-kwata.

**Kafa kocin a cikin aikin.** Dawo da umarnin, [[rubrics|maʼaunin kimantawa]] na malami, karatun kwas, buƙatun ambato, ƙaʼidojin nauʼi, misalan malami, da manufar amfani da AI, don martani ya iya cewa "maʼaunin kimantawa na malaminka yana buƙatar ka haɗa kowace babbar daʼawa da shaida daga aƙalla karatun kwas biyu" maimakon ƙirƙirar tsammanin gama gari. Shawara ta gama gari ita ce gazawar da aka saba na kayan aikin rubutu marar tushe, kuma ɗalibai suna iya ganewa cikin zaman biyu.

**Saita izini ga kowane mataki.** Shigar AI a matakai daban-daban yana shafar mallaka da ake gani daban. Taimakon tsarawa yana rage mallaka ƙasa da taimakon rubuta daftari, kuma rubutun da AI ya ƙirƙira yana haifar da mafi girman raguwa ([[ai-writing-support-stage-ownership-2026|Daga Tsarawa zuwa Gyara]]). Wannan binciken yana juyawa kai tsaye zuwa teburin izini. A tsarawa, kocin yana yin tambayoyi, yana kwatanta matsayi, yana ƙalubalantar zato kuma yana sukar zanen tsari, kuma ba ya ƙirƙirar hujja. A rubuta daftari, ɗalibin ya fara samar da rubutu sannan kocin ya haɓaka maimakon ya karɓe. A gyara, kocin yana bincikawa kuma ya tsaya a nan: daʼawar da ba ta bayyana ba, shaidar da ta ɓace, shaidar da ba ta goyi bayan daʼawar ba, matsalolin tsari, daftarin a kan maʼaunin. A gyaran ƙarshe, bayan gyara, yana kula da nahawu, alamar rubutu, taƙaitawa da tsarin ambato.

**Muʼamala da aka yi wa aiki.** Ga wata maƙala kan buƙatar [[online-teaching-and-learning|kwas na kan layi]], tsarin gama gari yana sake rubuta sakin layin ɗalibin zuwa rubutu mai kyau kuma yana yin aikin tunani. Koci yana faɗin abin da ke aiki, yana ambaton babbar matsala (sakin layin yana ba da dalilai amma ba ya bayyana dalilin da suke tabbatar da umarni na dukan jamiʼa), yana yin tambayar gyara, kuma yana neman ɗalibin ya kammala jumla da kalmominsa. Hujjar tana tsayawa inda ta dace.

**Martani da aka ba da fifiko.** Ƙarfi ɗaya da za a kiyaye, matsala ɗaya mai tasiri, tambaya ɗaya da ke buƙatar hukuncin marubuci, manufa ɗaya ta gyara. Ba tsokaci arbaʼin ba. Ɗalibin da ya karɓi tsokaci arbaʼin yana rarrabe su bisa tsawon, kuma rarrabe ba shi da alaƙa da abin da ke da muhimmanci.

**Sa ɗalibin ya yi hukunci a kan martanin.** [[feedback-literacy|Ilimin martani]] manufa ce ta koyo da kanta. Tambaya lokaci-lokaci ko ɗalibin ya yarda da shawara kuma me ya sa, kuma ka bar shi ya ƙi ta. Fitowa ita ce [[evaluative-judgment|hukunci na kimantawa]] maimakon biyayya, kuma ita ce kawai kariya daga kocin da ke kuskure da kwarin gwiwa.

**Kiyaye murya.** Ka bambanta kuskure, matsalar bayyanannu, zaɓin magana da fifikon salo, kuma ka bar na ƙarshe biyun. Kocin da ke "gyara" zaɓin magana yana mai da rubutu ɗaya zuwa duk salo da samfurin ya fi so, kuma yana cutar da marubutan [[multilingual-learning|masu harsuna da yawa]] da alʼadun magana marasa misali mafi tsanani ([[ai-feedback-quality|ingancin martanin AI]] shi ne sigar gama gari na wannan matsala).

**Koyi daga gyare-gyaren.** Ajiye tarihin gyara maimakon maƙalolin ƙarshe kawai. Tsarin "an kawo shaida amma ba a fassara ta ba" da ke maimaitawa kuma yana inganta a cikin maƙaloli uku shi ne mafi amfani alama da tsarin rubutu zai iya samu, kuma kyauta ne.

**Kimantawa.** Ingancin rubutun da AI ya taimaka da na baya ba tare da taimako ba, ikon samun rauni a rubutun da ba a santa ba, ingancin gyara, karɓar martani, ikon bayyana gyare-gyare, mallaka, dogaro ga rubutun AI, kiyaye murya, son zuciya tsakanin yaruka da marubutan harsuna da yawa, daidaito da hukuncin malami, da canjawa da aka jinkirta. Ƙirar da ke amsa ta tana da ƙungiyoyi uku: rubutu da kai, AI yana ƙirƙirar rubutun, da koci. Dukan ƙungiyoyin uku sannan suna rubuta sabon maƙala ba tare da AI ba. Idan ƙungiyar da AI ya ƙirƙira ta yi nasara a aiki kuma ta yi rashin nasara ba tare da shi ba, tsarin ya inganta aiki maimakon koyo. Tsarin matakin aji daga allon kula (kashi 41% suna buƙatar taimako a haɗin daʼawa da shaida) alama ce ta [[formative-assessment|kimantawa mai gina]] ga malami.

## Kwatanta gine-ginen biyu

| Tambayar ƙira | Mataimakin koyar da lissafi | Kocin rubutu |
|---|---|---|
| Abin koyo na farko | Raʼayoyin lissafi da warware matsala | Hujja da tsarin rubutu |
| Tabbatarwa | Galibi ana iya dubawa a zahiri | Galibi yana buƙatar hukunci na mahallin |
| Kayan aiki masu tabbaci | Injin lissafi na alama, kalkuleta | Duba nahawu, ambato, maʼauni |
| Babban aikin AI | Bincikawa da tallafa wa tunani | Bincikawa da tallafa wa gyara |
| Babban haɗari | Ba da amsar | Rubuta rubutun wa ɗalibin |
| Aikin ɗalibi mai muhimmanci | Warware da bayyanawa | Rubuta daftari, kimantawa, da gyara |
| Samfurin ɗalibi | Raʼayoyi, hanyoyi, kuskuren fahimta | Hujja, shaida, tsari, gyara |
| Babban shingen kariya | Ƙoƙari kafin amsa | Rubutun ɗalibi kafin AI ya sake rubutawa |
| Gwajin canjawa | Sabbin matsalolin lissafi marasa AI | Sabon aikin rubutu marar AI |
| Maʼaunin nasara | Tunani na lissafi mai zaman kansa | Rubutu mai zaman kansa da hukuncin kimantawa |

Dukan tsarin biyu suna amfani da jerin [[ai-technologies|fasahohin AI]] ɗaya kuma suna bayyana manufofin koyarwa daban, domin fannoni suna buƙatar nauʼikan tunani daban. Ƙaʼidar da ke gama gari ita ce gano aikin tunani da ke haifar da koyo sannan ka tsara AI don tallafa wa wannan aiki ba tare da yin shi ba. Wannan ƙaʼidar ta fi kowane samfuri, prompt, tsarin wakili ko fuskar mai amfani.

## Abin da ƙungiyoyin haɓakawa ke yi kuskure

Koyarwa tana cikin prompt ɗin tsarin, don haka prompt mai hankali ƙirar koyarwa ce. Prompt mataki ɗaya ne na manufa wadda ta haɗa da wace shaida kake tattarawa, wane mataki fuskar mai amfani ke bayarwa, me mai tabbatar yake dubawa, da me allon kula yake nunawa. Prompt da aka rubuta da kyau a kan samfurin ɗalibi da ba ya ajiye kome zai samar da mataimaki mai kyau marar ƙwaƙwalwar ɗalibin, kuma tsanin zai sake farawa kowane zama.

Samfuri mafi kyau zai gyara binciken. Sakamakon gwajin da ke sama ya gano mataimakan LLM suna gane tunani daidai yayin da suke ƙin hanyoyi masu inganci da karɓar marasa kyau, wanda tsarin kuskure ne da girma ba ya gyara a fili. Bincike mai tsari ya kasance domin hukuncin samfurin shi ne ɓangaren da ba za ka iya dubawa ba.

Gamsuwa da kammala suna tabbatar da ƙirar tana aiki. Suna tabbatar da ɗalibai sun sami taimako. Gwajin farko da ɗaliban shirye-shirye 38 ya gano koyo da ake gani da ke da alaƙa mai ƙarfi da amfani yayin da ci gaban zaman kansa ya sami mafi ƙanƙanta, kuma binciken ƙwarewa ya gano buƙatar jere tana ɗaga ƙwarewar dandali ba tare da riba a gwajin jinkiri ba. Gina maʼaunin janyewa cikin gwajin farko ko ba haka ba za ka koyi darasin da ba daidai ba cikin inganci.

Dawo da bayanai yana sa amsoshi abin dogaro. Yana rage [[hallucination-risk|haɗarin ƙirƙirar ƙarya]] kuma yana barin sauran fuskar gazawar: sashe da aka dawo da shi ana iya karanta shi ba daidai ba, dabara mai inganci tana iya zama ba daidai ba ga kwas, kuma samfurin na iya zama da kuskure da kwarin gwiwa game da matakin da ya samo da kansa. Dawo da bayanai bene ne.

Wucewa gwajin tsaro yana nufin ya yi amfani ga ɗalibai. Gwajin tsaro na yau da kullum yana rufe guba da kutse. Gazawar koyarwa masu muhimmanci a nan, ɓarkewar amsa da son rai da karkata, ba a ganin su, kuma suna taruwa cikin tattaunawa maimakon bayyana a juyi ɗaya.

Haɗin kai shi ne manufa. Tsawon tattaunawa da adadin zama sune mafi sauƙin maʼauni, wanda shi ne dalilin da ake ɗaukaka su zuwa manufa. Hujjar [[scaffolding|tallafin koyo]] tana cewa mafi kyawun zama yana yin guntu yayin da ɗalibin ke inganta, don haka ƙaruwar haɗin kai tana iya zama alama.

## Abin da zai dawo maka

**"Muna turawa cikin makonni shida kuma wannan aiki kwata ne."** Yawancin tsarin arha ne. Ƙofar ƙoƙari, tsani da aka saita, dawo da bayanai daga bayanan da kake da su, da tsarin log mai filin janyewa kwanaki ne na aiki. Abubuwan masu tsada (samfurin ɗalibi, mai tabbatar, allon kula) na iya farawa a bayan tutar fasali ga kwas ɗaya, kuma gwajin farko ya fi ba da bayani idan an yi sassan arha.

**"Ɗalibai suna son shi kuma kammala ya ƙaru."** Gaskiyar biyu sun dace da tsarin da ke amsa tambayoyi da kyau kuma ba ya koyar da kome. Binciken ɗalibai 6,000 ya gano ci gaba a hankali da ƙananan tambayoyin da aka gwada tare da ingantaccen daidaito, don haka raguwar kammala ba ta zama labari marar kyau kai tsaye ba. Ba da rahoton aiki ba tare da taimako ba tare da lambobin haɗin kai kuma ka bar su biyu su saba a fili.

**"Ba za mu iya gudanar da [[rct|gwajin bazuwar]] ba."** Za ka iya gudanar da kwatancen cikin ɗalibi ɗaya ba tare da shi ba: manufa ɗaya, an taimaka a cikin sashe, an gwada ba tare da taimako ba makonni biyu bayan haka, tare da makin taimako a gefe. Wannan ƙira tana amsa tambayar samfur kuma ba ta buƙatar reshen kulawa. Abin da ba zai iya gaya maka shi ne abin da zai faru ga ɗaliban da ba su taɓa amfani da mataimakin ba.

**"Samfurin API ne na mai sayarwa, don haka halin taimako yana hannun wani."** Matakan suna cikin matakin tsarawa naka, kuma sakamakon gwajin shingen kariya ya fito ne daga canza abin da aka ba mataimakin izinin faɗa, ba daga musanya samfuri ba. Ka yi tsammanin [[llm-training-and-fine-tuning|horon bayan]] na mai sayarwa zai ja zuwa amsa da sauri, domin taimakawa shi ne abin da aka horar da shi a kai, kuma ka saka kamun kai a cikin code ɗinka.

**"Malamai ba za su yi amfani da wani allon kula ba."** Ba za su yi amfani da wanda ke fitar da bincike mai ci gaba ba, wanda binciken [[k-12]] ya gano yana jawo hankali daga kallonsu. Ba su da ƙananan sigina masu iya fassarawa, hanyar karɓa ko ƙin kowace shawara, da lokaci a cikin mako don duba su.

**"Ba mu da ƙwararrun fanni a cikin maʼaikata."** To mataimakin zai koyar da hanya gama gari kuma rubutun kwas zai karkata cikin zango ɗaya. Ƙwararre na fanni na kwana biyu a lokacin ƙira, wanda zai rubuta jerin kuskuren fahimta da jerin hanyoyin da aka amince da su, shi ne mafi arha abu a aikin kuma shi ne ƙungiyoyi ke yankewa da farko.

## Abin da za a yi a wannan mako

**1.** Rubuta jumlar aiki ba tare da taimako ba don gwajin farko kuma saka ta cikin takardar ƙayyadadde, a saman jerin fasaloli.

**2.** Ƙara ƙofar ƙoƙari ka rubuta ta a log. Rubuta ko ɗalibin ya yi ƙoƙari kafin alamar farko, da wane mataki ya kai.

**3.** Maye gurbin maɓallin alama da tambayar matakin da ke hana, kuma rubuta amsar a matsayin rukuni.

**4.** Tsara gwajin ba tare da taimako ba guda ɗaya makonni biyu bayan sashe kuma saka shi a kalanda tare da wanda zai yi.

**5.** Yi tanadin kwana biyu da malamin fanni don rubuta jerin kuskuren fahimta da jerin hanyoyin da aka amince da su.

## Inda za a je gaba

[[designing-educational-ai-software]] yana rufe ƙaʼidojin matakin software da mataimakin ya kamata ya cika, kuma [[designing-ai-into-learning]] yana rufe inda mataimakin yake a cikin jerin kwas. [[evaluating-ai-interventions-methods]] da [[checking-whether-educational-ai-works]] suna kula da ko abin yana aiki. Idan matsalarka ita ce samfurin yana amsa da sauri, [[making-ai-better-at-supporting-learning]] da [[training-ai-tutors-to-guide-rather-than-answer]] suna aiki a kan ɓangaren horo na wannan tambaya.
