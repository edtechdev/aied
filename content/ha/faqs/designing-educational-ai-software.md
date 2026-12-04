---
title: "Waɗanne Ne Kyawawan Ayyuka da Shawarwari Don Ƙirƙirar Ingantaccen Software na AI ta Ilimi?"
created: "2026-12-04T15:50:00-05:00"
updated: "2026-12-04T15:50:00-05:00"
translation_of: "faqs/designing-educational-ai-software"
source_updated: "2026-11-20T07:39:42-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: faq
connected_faqs: [developing-ai-tutor, designing-ai-into-learning, making-ai-better-at-supporting-learning]
connected_podcasts: [friction-is-your-friend]
weight: 64
audience: [educational technology developers, software developers, instructional designers]
foundations: [learning-design]
ethics: [accessibility, equity-in-ai-education, pedagogical-safety]
technology: [edtech-platform]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Ƙungiyarka tana da malamin gwaji mai aiki, kuma cikin makonni uku za a yi nunin gwaji ga gundumar makaranta. Ko kuma wata makarantar haɗin gwiwa ta nemi ka sanya hanyar hira a kan manhajar karatunta, kuma wani ya ce aikin makonni biyu ne. Ko kuma wani mai duba saye ya mayar da sashin aminci da layi ɗaya kawai: menene ainihin abin da ka gwada?

Amsar ta fi ƙunci fiye da yadda yawancin ƙayyadaddun samfur ke ɗauka. AI ta ilimi tana aiki ne a matsayin ƙwararren mai iyaka a ƙarƙashin sa idon ɗan adam: iyawa da aka tsare a wani fanni da aka ayyana, wadda ta dogara da abun ciki da malamai suka amince da shi maimakon ƙwaƙwalwar samfur, wadda aka tsara tare da malamai da ɗaliban da ke amfani da ita, kuma aka kimanta ta bisa doguwar muʼamala ta zagaye da yawa. Wannan sashe na ƙarshe shi ne abin da yawancin ƙungiyoyi ke tsallakewa. Lalacewar koyarwa ta bayyana a kowane samfur da aka gwada a benchmark ɗin da ke ƙasa, kuma adadin gazawa ya tashi daga 17.7% a muʼamala ta zagaye ɗaya zuwa 77.8% a tattaunawa ta zagaye da yawa.

## Taƙaitaccen bayani

**1.** Rubuta abin da tsarin ke yanke shawara da abin da malami ke yanke shawara. Wannan iyaka ita ce za ta zama ginin tsarin.

**2.** Kimanta muʼamala ta zagaye da yawa da ta san fanni a kan ainihin [[curriculum-design|manhaja]], ba prompt ɗaya a kan babban [[rubrics|maʼaunin kimantawa]] na aminci ba.

**3.** Ka dogara da abun ciki da aka amince da shi wajen bayar da amsoshi, kuma ka raba ɓangaren tabbatarwa daga ɓangaren tattaunawa.

**4.** Ɗauki duk aikin da ɗalibi ya mika a matsayin shigarwa marar amana, har ma lokacin da tsarin ke ba shi maki.

**5.** Gina ƙofar yunƙuri, hanyar ɗaukaka magana da ikon malami na sokewa kafin gwajin farko.

**6.** Saka gwajin samun dama da gwajin daidaito da aka raba bisa rukuni cikin ƙayyadaddun aikin, ba cikin jerin abubuwan da aka jinkirta ba.

## Yanke shawarar abin da tsarin zai iya zama

[[reichert-human-centered-llm-chatbot-design-teachers-2026|Binciken ƙira na haɗin gwiwa na Reichert da abokan aiki]] tare da malamai shida na sakandare ya gyara zaton cewa AI ta ilimi ya kamata ta zama wakili mai cin gashin kai. Da aka nemi su ƙirƙira [[conversational-ai|chatbots]] na aji a kan takarda, kowane malami ya kwatanta ƙwararren mai iyaka ta fuskoki biyu. Iyakokin iko sun riƙe malamai da iko, domin ba za a iya ba da alhakin koyon ɗalibi da amincinsa ga wani ba. Iyakokin ƙwarewa sun nuna rashin ilimin mahallin da AI ke da shi game da kowane ɗalibi, yanayin aji da ƙaʼidojin cibiya.

Ginin da suka zana yana da sassan huɗu (iyakanta abun ciki, gabatar da abun ciki, daidaitawa ga ɗalibi, da sa idon [[teacher-role|malami]]) a kan matakai uku na kariya: iyakokin fanni da ke tsare iyawa, tacewar abun ciki da ke ba da damar [[personalized-learning|koyo na musamman]] cikin aminci, da ikon malami na sokewa a alʼamuran da ba su bayyana ba. Ba da aiki ya kasance zaɓaɓɓe. Idan aka sanya shi a kan abubuwa tara na koyarwa na Gagné, malamai sun yarda da AI wajen gabatar da abun ciki, samar da tambayoyin atisaye da bayar da [[feedback|amsa]] [[formative-assessment|na ci gaba]], kuma sun ƙi ta wajen saita manufofi ko gudanar da [[assessment|kimantawa]] [[summative-assessment|ta ƙarshe]].

Zaɓuɓɓukan asali biyu ya kamata su kasance cikin wannan ƙayyadaddun: daidaita tsarin da bayyanannun manufofin koyo, da karkatar da shi zuwa amsoshi masu kirki amma daidai maimakon yarda da duk wanda ke rubutu. Malamin da ke lallashin amsa marar kyau ya koya wa ɗalibin cewa amsar ta kasance daidai.

Ɗaya daga cikin bayanai mai sauƙi ne yanzu kuma mai tsada daga baya: waɗannan malamai sun so bayyanan ɗabiʼa, iyakoki da ake gani da alamun rashin tabbas, fiye da bayanin tunanin samfur. Dukansu shida sun nemi cikakken rikodin tattaunawa, faɗakarwa cikin lokaci da ikon sokewa, a matsayin alhakin sanaʼa ba rashin amincewa ba. Ka tsara hakan a farkon sprint, domin ƙara rikodi cikin malamin da aka gina don ya zama kamar ba a ganinsa ba sake rubutawa ne.

## Gwada shi cikin tattaunawa, ba a zagaye ɗaya ba

Haɗin bincike kan [[pedagogical-safety|Amincin Koyarwa]] ya nuna cewa gwajin aminci na alʼada bai isa ba ga ilimi. Tsarin na iya guje wa abun ciki mai guba kuma har yanzu ya haifar da lahani ta hanyar bayyana amsoshi fiye da kima, ƙarfafa [[misconceptions|kuskuren fahimta]], hana tunani, inganta dogaro, ko kaucewa daga manufofin koyarwa.

[[hazra-safetutors-pedagogical-safety-2026|SafeTutors]] [[benchmark|benchmark]] ya sanya lambobi a kan hakan. A kowane samfur da aka gwada, daga samfuran buɗaɗɗen nauyi na 3.8B zuwa GPT-5-mini, lahani na [[pedagogy|koyarwa]] ya kasance gama gari, girman samfur bai inganta aminci ba bisa dogaro, kuma adadin gazawa ya ƙaru daga 17.7% a muʼamala ta zagaye ɗaya zuwa 77.8% a tattaunawa ta zagaye da yawa. Tsarin cin zarafi ya bambanta bisa fanni. Tsarinsa na fuskoki 11 da ƙananan haɗari 48 ya ƙunshi nauʼikan fahimi, na ilimi, [[metacognition|na tunani kan tunani]], [[motivation|na motsi da ji]], na ci gaba da na daidaito, da na daidaita koyarwa, kuma yana aiki a matsayin jerin dubawa na ƙira da kuma naʼurar gwaji.

Ka karanta adadin ƙaruwar a matsayin magana kan shirin gwajinka. Malamin da ke wucewa dubu ɗaya na tambayoyin zagaye ɗaya na iya gazawa a tattaunawa huɗu cikin biyar da zarar ɗalibi ya ƙalubalanci ko ya sake tambaya a karo na uku. Gina kayan gwajin zagaye da yawa kafin nunin gwajin.

## Dogara da abun ciki kuma ka raba mai tabbatarwa

Dogara da abun ciki yanke shawara ne na gini. [[eduguard-safe-rag-llm-tutor|EduGuard]], malamin [[rag|retrieval-augmented]] mai aminci don [[cs-education|koyon shirye-shirye na farko]], ya haɗa neman kwas ɗin da malami ya amince da shi da mai tabbatar da daʼawa na daban a tsarin gini, da sarrafa [[cognitive-offloading|dogaro fiye da kima]] a bayyane, da benchmark na tambayoyi 600 da malami ya rubuta wanda ya ƙunshi kuskuren fahimta, gyaran kuskure, tambayoyin haɗaɗɗun harshe da prompt na amsa kai tsaye na ƙalubale. Ya inganta a kan GPT-4o-mini da tushen malamin [[socratic-method|Socratic]] na Llama.

Abin da za a iya ɗaukawa shi ne rabuwa: sassan da ke tabbatarwa ba sa yin tattaunawa, kuma benchmark ɗin ya ƙunshi prompt ɗin da aka rubuta don fitar da amsoshi maimakon duba ladabi. [[hallucination-risk|Haɗarin ƙage-ƙage]] ya shafi yanayin gazawa da neman abun ciki da aka amince da shi ke nufin ya iyakance.

## Ɗauki aikin ɗalibi a matsayin shigarwa marar amana

Tsarin barazana da yawancin shawarwarin ƙira ke tsallakewa yana cikin aikin da ake kimantawa. [[humble-prompt-injection-ai-grading-red-team-2026|Gwajin red-team mai tsokana na Humble (2026)]] ya gwada ko ɗalibai za su iya sarrafa mai ba da maki na [[llm|LLM]] ta hanyar prompt injection a cikin ayyukan da suka mika, kuma sarrafawar ta yi aiki: injections ɗin da ke ba da umarni, sake fasalin ko yin wasan kwaikwayo ga mai ba da maki suna canza maki ba tare da canza aikin ba.

Ka riƙe maʼaunin kimantawa da umarnin a wajen taga mahallin da ɗalibi ke sarrafawa, cire ko yi alama kan abun ciki mai kama da umarni, kada ka bari aikin da aka mika ya saita nasa sharuɗɗa, kuma ka riƙe shawarar ɗan adam a kan duk maki mai sakamako. Mai ba da maki da ke karanta umarninsa daga rubutun da yake hukunci ya ba wa ɗan takara maʼaunin.

## Tallafa wa aikin maimakon kammala shi

Tsarin da ke ba da amsa yana kawo ƙarshen tunanin da aka saya shi don tallafawa. Abubuwa biyu ya kamata su kasance cikin tikitin: ƙofar yunƙuri, ta yadda babu fitarwa da za ta bayyana kafin ɗalibi ya bayar da wani abu, da [[human-in-the-loop-ai|hanyar ɗaukaka magana ga ɗan adam]] mai sunan inda za a kai, wanda ga samfurin aji yana nufin malami, a cikin sigar da malami zai iya aiki da ita. [[scaffolding]] da tsarin [[socratic-method|Socratic]] su ne sigar samfur na abin da shirin darasi ke yi da hannu; [[developing-ai-tutor]] ya yi bayani dalla-dalla kan ganewar asali, tsanin alamu da amsa.

## Saka samun dama da daidaito cikin ƙayyadaddun aikin

Bukatun samun dama sun isa su zama tabbatattu ga sprint: yin aiki da madannai, jituwa da mai karanta allo, rubutun kan hoto da kwafi, bambancin launi da ya dace, madayan rubutu masu amfani, da jituwa da [[ai-technologies|fasahohin]] taimako. Fasalolin samun dama da AI ta ƙirƙira har yanzu suna buƙatar duba inganci. Duba [[accessibility|samun dama]].

Gwajin daidaito ya kamata ya duba dukan tsarin kuma ya raba ɗabiʼa bisa harshe, nakasa, alʼada da sauran halayen ɗalibai masu dacewa maimakon dogaro da jimillar daidaito. Tsarin da ke samun maki mai kyau a matsakaici kuma mara kyau ga wata ƙungiya ya tura gazawar ga wannan ƙungiyar. Duba [[bias-mitigation|rage son zuciya]] da [[equity-in-ai-education|Daidaito]].

## Ƙira tare da mutanen da za su yi amfani da shi

[[ko-hughes-vsd-student-centered-its-2026|Ko da Hughes]] sun yi amfani da ƙira mai kula da ƙima a kan [[intelligent-tutoring|tsarin koyarwa mai hankali]] tare da ɗalibai da malamai na kwalejin alʼumma, ƙungiyar da tarihi ya bar a baya a ƙirar dandalin koyo. Sun sami rikice-rikicen ƙima da za a sarrafa maimakon warware su: bayyanuwa da fassara, [[privacy|sirri]] da fahintaccen koyarwa, da [[agency|ikon kai na ɗalibi]] da [[scaffolding|tallafin koyo]] na jagorancin tsarin. Ɗalibai sun fi son bayani na haɗin gwiwa da ɗan adam fiye da bayyanuwar samfur kai tsaye, kuma samfurin gwajin ya haɗa fasaloli 16 masu jituwa da ƙima a cikin [[explainable-ai|AI mai iya bayani]], tsarin ɗan adam da sarrafa sirri.

[[wang-teacher-ai-co-design-review-2026|Bita na Wang, Liu da Islam]] na bincike na zahiri 28 ya ƙara ƙamus na zaɓar kayan aiki. Ana amfani da [[generative-ai|AI mai ƙirƙira]] musamman don shirya darasi, ƙirƙirar prompt da samun sabbin raʼayoyi, inda AI ke aiki a matsayin mataimaki ko mai ƙirƙirar abun ciki fiye da matsayin mai ƙira tare, da damar amfani huɗu — saurin aiki, amsa da sauri, [[creativity|ƙirƙira]] da [[equity-in-ai-education|daidaito]] — waɗanda malamai za su iya amfani da su don yin hukunci kan wane kayan aiki ya dace da wace matsala ta ƙira.

Dukan binciken biyu suna ɗaukar ƙira a matsayin [[human-in-the-loop-ai|haɗin gwiwa da ɗan adam ke ciki]] [[human-ai-collaboration|na mutum da AI]] da kuma [[usability-research|binciken sauƙin amfani]] maimakon isar da sako. Dukansu sun gano cewa masu ruwa da tsaki sun bayyana buƙatun da babu wani benchmark na daidaito da zai kama su, wanda shi ne hujjar aiki ta biyan kuɗin zaman: buƙatun da in ba haka ba za a haɗu da su a gwajin farko.

## Abin da ƙungiyoyin ƙira ke yi kuskure

Aminci yana nufin daidaita abun ciki. Lalacewa a cikin samfurin ilimi sau da yawa tana zuwa ne a matsayin amsa mai taimako a lokacin da bai dace ba. SafeTutors ya sami lahani na koyarwa a kowane samfur da aka gwada kuma gazawa ta haura zuwa 77.8% a cikin tattaunawa, wanda ba nauʼin da ake gina matatun abun ciki don gani ba.

Babban samfur zai gyara hanyar koyarwa. Girman samfur bai inganta aminci ba bisa dogaro a cikin kewayon daga samfuran buɗaɗɗen nauyi na 3.8B zuwa GPT-5-mini.

Kyakkyawan jerin neman abun ciki yana nufin an magance abun cikin. EduGuard yana haɗa nema da mai tabbatarwa na daban kuma yana gwada prompt na amsa kai tsaye na ƙalubale, domin neman da ya dogara da abun ciki har yanzu yana barin hanyar bayyanawa fiye da kima.

Malami shi ne madogara ta ƙarshe. Duk malamai shida a binciken ƙira sun nemi rikodi, faɗakarwa da ikon sokewa a matsayin sharadi na alhakin sanaʼa. Tikitin tallafi ba ikon sokewa ba ne.

Jin daɗi ya zama madadin dacewa. A wani binciken ɗalibai 405 na manyan makarantu a fannin ƙira ([[chu-design-students-ai-agent-tam-ttf-2026|Chu & Liu (2026)]]), dacewar aiki da fasaha ta ɗauki hanyarta ta kanta zuwa hali (β = 0.224) tare da [[technology-acceptance-model|amfanin da ake gani]], kuma halayen aikin sun jagoranci dacewa fiye da halayen kayan aiki (β = 0.322 a kan 0.266). Jin daɗin da ake ji ya ƙara sauƙin amfani kuma bai yi komai ga amfani ba (β = −0.033, p = 0.483). Jin daɗi ya cancanci ginawa, amma ba ya wakiltar daidaita ayyuka da matakan aikin.

Samun dama tikitin baya ne. Yana cikin ƙayyadaddun aikin ko kuma ya zama sake rubutawa, kuma rubutun madadin da aka ƙirƙira da kwafi har yanzu suna buƙatar duban ɗan adam.

## Abin da zai dawo gare ka

**"Ba za mu iya gina kayan gwajin kimantawa kafin ƙaddamarwa ba."** Gina ƙaramin. Daʼawar farko da kake buƙata ita ce abin da ke faruwa a cikin zagaye biyar. Ɗauki tambayoyin manhaja na gaske 40, gudanar da kowace a matsayin tattaunawa ta zagaye biyar tare da ɗalibin da ke ƙin alamar, kuma ba da maki bisa fuskoki 11. Wannan sashin aminci ne mai iya karewa kuma yana shiga cikin sprint.

**"Malamai suna son gyara prompt, kuma ba za mu iya tabbatar da abin da suka rubuta ba."** To, ka ƙuntata wurin da suke gyarawa. Prompt ɗin tsarin ya kasance naka; manufofi, abun ciki da aka amince da shi, tsanin alamu da mai tuntuɓar ɗaukaka magana nasu ne. Ginin ƙwararren mai iyaka ya kasance ne domin saiti ya kasance cikin iyakar da za ka iya gwadawa.

**"Makin benchmark ɗinmu suna da yawa."** Daidaito a amsoshi na zagaye ɗaya ba ya hasashen ɗabiʼa a cikin tattaunawa, kuma benchmark ɗin da ke auna abu na biyu ya sami gazawa 77.8% a yanayin zagaye da yawa a kowane samfur da ya gwada. Bayar da lambobin biyu, in ba haka ba za a karanta na farko a matsayin na biyu.

**"Cikakken rikodi matsalar sirri ce."** Haka ne, wanda ke buƙatar iyakance manufa maimakon rashin yin ta. Yi rikodin abin da malami ke buƙata don yin aiki da shi, rage sauran, ƙuntata damar shiga, kuma faɗi a cikin samfur abin da ake adanawa da tsawon lokaci.

## Abin da za a yi a wannan makon

**1.** Rubuta iyakar iko a shafi ɗaya: abin da tsarin ke yanke shawara, abin da malami ke yanke shawara, da wanda za ka kare a duban saye.

**2.** Juya tsarin fuskoki 11 zuwa shirin gwaji kuma ka gudanar da shi ta zagaye da yawa a kan tambayoyi na gaske 40 daga kwas ɗaya.

**3.** Raba mai tabbatarwa daga mai ƙirƙira a cikin takardar ƙira, ko da farkon ginin yana gudanar da su a tsari ɗaya.

**4.** Ƙara ƙofar yunƙuri, inda ake ɗaukaka magana da ikon malami na sokewa cikin jerin aiki, tare da sunaye a haɗe.

**5.** Saka jerin samun dama da buƙatu ɗaya na raba bayanai cikin sharuɗɗan karɓa na wannan fitarwa.

## Inda za a ci gaba

[[developing-ai-tutor]] ya shafi ginin, kuma [[designing-ai-into-learning]] ya shafi zaɓuɓɓukan koyarwa na asali da ke kewaye da shi. Don ko abin yana aiki bayan an tura shi, duba [[checking-whether-educational-ai-works]]; don raʼayoyin aminci da ke bayan shirin gwaji, [[pedagogical-safety|aminci na koyarwa]] da [[hallucination-risk|haɗarin ƙage-ƙage]]; don yanayin saye, [[legal-issues-and-risks|alʼamuran shariʼa da haɗari]].
