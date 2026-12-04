---
title: "Nauʼin Tambayar Rubutu ta AI na Moodle"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/moodle-qtype-aitext"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Wani nauʼin tambayar Moodle na buɗaɗɗen tushe (GPL v3) wanda ke ba da maki ga amsoshin rubutu cikin walwala ta hanyar babban samfurin harshe a kan prompt na kowace tambaya da tsarin ba da maki na zaɓi, yana amfani da OpenAI, Azure ko samfurin Ollama da aka girka a gida, kuma yana nuna martanin AI ga mai ba da maki na mutum."
url: https://github.com/marcusgreen/moodle-qtype_aitext
source_code: https://github.com/marcusgreen/moodle-qtype_aitext
author: "Marcus Green"
resource_type: [developer tool]
access: [free]
license: "GPL v3 or later"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
assessment: [automated-essay-scoring, ai-feedback-quality, formative-assessment]
foundations: [academic-integrity]
audience: [instructors, educational technology developers, administrators]
level: [higher ed, k 12]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [automated-essay-scoring, ai-feedback-quality, formative-assessment, assessment-validity, open-source, academic-integrity]
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Yawancin haɗe-haɗen tambayoyin AI suna aika kowace amsa zuwa wata ƙayyadaddiyar kira ta ba da maki. Wannan nauʼin tambaya na Moodle ya yi kishiyar haka: malami ne ke rubuta [[rubrics|maʼaunin kimantawa]]. Kowace tambaya tana ɗauke da **prompt** da ke gaya wa samfurin yadda zai tantance amsar, da kuma **tsarin ba da maki** na zaɓi wanda ke bayyana yadda ake ba da maki, don haka tambayar "ka rubuta jumla a lokacin da ya wuce" za ta iya ƙayyade maki goma idan babu kuskure, sifili idan nahawu ya lalace, da cire maki ɗaya ga kowace kuskurar rubutu. Samfurin yana mayar da maki da [[feedback|martani]], kuma malami zai iya ganin wannan martanin a gefen amsar yayin da yake ba da maki da hannunsa.

## Abin da za ka iya yi da shi

Ƙara tambayar AIText a kowace jarrabawar Moodle, ka rubuta prompt da tsarin ba da maki, sannan ka gwada prompt ɗin da **mai gwada prompt** na AJAX a cikin fom ɗin gyara maimakon yin zagaye da gwaje-gwajen dubawa. Ba da maki yana gudana ta halayen tambaya biyu abokan tafiya (nan take da jinkirta) waɗanda dole ne a girka su tare da nauʼin tambayar, wanda hakan ke ware ba da maki na AI daga halayen asali na Moodle; gwaje-gwajen da suka riga suka yi amfani da tsohon halin `interactivecountback` suna ƙaura yayin haɓakawa. Idan ba a iya samun samfurin, ba da maki yana raguwa maimakon ya ba da kuskure, don haka ba a rasa wani gwaji. Domin tambayar nauʼin jarrabawa ce ta asali, sakamako yana shiga littafin maki kamar kowane abu, wanda shi ne abin da ƙungiyar kwas ke buƙata kafin ta ɗauki [[automated-assessment|ba da maki ta atomatik]] a matsayin gwajin farko maimakon nuni.

Ƙirar kuma tana ajiye maʼaunin kimantawa a wurin da ake yanke shawarar [[ai-feedback-quality|ingancin martani]]: a cikin prompt ɗin da malamin ya rubuta, ba a cikin tsoho na mai siyarwa ba. Ana iya duba ƙaʼidojin kuma a gyara su, ko da yake iyakar ingancin shi ne maʼaunin kansa, kuma prompt maras bayani yana haifar da ba da maki maras bayani. Cibiyoyi suna neman sa a cikin gwaje-gwajen da ba su da babban haɗari kuma masu yawa waɗanda [[formative-assessment|kimantawa na ci gaba]] ke dogaro da su, inda in ba haka ba mutum zai karanta amsoshi gajeru arbaʼin a dare ɗaya.

## Ga wa aka yi shi

Masu gudanarwa da masu ƙirƙira na Moodle waɗanda suka riga sun gudanar da rukunin yanar gizo, malamai waɗanda suke son ba da maki na AI ba tare da wani dandali na daban ko lasisin kasuwanci ba, da masu bincike waɗanda suke buƙatar ingantaccen tsarin ba da maki don yin nazari. Yana buƙatar Moodle 4.5 ko sabo da damar yin amfani da API na samfuri, ko OpenAI ko Azure ta hanyar tsarin AI na Moodle, ko kuma Ollama da aka girka a gida ta hanyar Local AI Manager, wanda ke ajiye rubutun ɗalibi a kayan aikin gida. Marcus Green ne ke kula da plugin ɗin, yana kan kasuwar plugin ɗin Moodle, kuma yana da taurari 33 da rassa 36 a lokacin rubuta wannan.

## Bayanai da gargadi

[[open-source|Buɗaɗɗen tushe]] ne ƙarƙashin GPL v3 ko sabo, amma kyauta ba ya nufin kyauta wajen gudanarwa: wani yana biyan kuɗin API ɗin samfurin, kuma ingancin ba da maki ya dogara da zaɓin samfuri da [[prompt-engineering|ƙirar prompt]]. Amsoshin rubutu suna barin sabar Moodle idan an yi amfani da mai bayarwa na nesa, don haka yarjejeniyar bayanan cibiyar ce ke ƙayyade abin da za a iya aikawa; hanyar Ollama ta gida tana nan domin rukunin yanar gizo da ba za su iya aika aikin ɗalibi waje ba. Maʼajiyar ba ta bayyana wani ingantaccen binciken daidaito ko jituwa ba, don haka bai kamata a ɗauki plugin ɗin bisa tsammanin cewa ba da maki na [[llm]] daidai yake da ba da maki na mutum ba. Dole ne a tabbatar da [[assessment-validity|inganci]] a gida a kan makin mutum kafin kowane maki ya sami nauyi. Halayen abokan tafiya wajibi ne: girka nauʼin tambayar shi kaɗai yana barin tambayoyin ba su da maki.
