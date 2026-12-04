---
title: "eLearning Prompt Library da ActionMap Prompt Studio"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/elearning-prompt-library"
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Rumbun ajiya biyu na ƙirar koyarwa na Sunil Iyer: ɗakin ajiyar prompt guda 22 da za a kwafa da liƙa, kowanne an yi masa alama da kaʼidar koyo da yake amfani da ita, da ActionMap Prompt Studio, mai gini na burauza kawai wanda ke juya manufar aiki da SOP zuwa prompt na JSON sannan ya nuna amsar samfurin a cikin wani fanni tsayayye mai samun dama."
url: https://github.com/linuxsunil/elearning-prompt-library
source_code: https://github.com/linuxsunil/elearning-prompt-library
author: "Sunil Iyer"
author_url: https://github.com/linuxsunil
resource_type: [prompt or gem library, application]
access: [free]
license: "MIT (the prompt library; the studio states none)"
last_verified: "2026-11-28"
foundations: [ai-literacy, learning-design]
pedagogy: [learning-theories]
technology: [generative-ai, prompt-engineering]
audience: [instructional designers, educational technology developers, curriculum designers]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**eLearning Prompt Library** rumbun ajiya ne na GitHub na Sunil Iyer wanda ke tattara [[prompt-engineering|prompts na AI]] da aka rubuta wa masu ƙirar koyarwa, masu ƙirƙirar eLearning da masu gudanar da ayyukan L&D. Fayilolin prompt guda 22 suna cikin manyan ɗakunan rukuni bakwai — [[learning-design|ƙirar koyarwa]], haɓaka abin ciki, Articulate Storyline da Rise, kimantawa, gudanar da ayyuka, QA da bita, da kafofin watsa labarai na AI. Kowanne fayil toshe ne na kwafa da liƙa mai wuraren ajiya a cikin baƙaƙe, kuma kowanne yana ambaton [[learning-theories|kaʼidar koyo]] da yake amfani da ita; wata takarda ta bayani tare da shi tana lissafa kaʼidoji 60 a cikin iyalai shida. Raʼayin marubucin shi ne cewa prompts na gama gari suna samar da abin ciki da ke kama da na koyarwa ba tare da an kafa shi a kan yadda mutane suke koyo ba, kuma sanya wa kowanne prompt alamar wata kaʼida mai suna shi ne abin da ke sa tarin ya zama mai amfani.

**ActionMap Prompt Studio** shi ne takwaransa na wannan marubucin, wanda ke aiki a burauza kawai, a [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Yana ɗaukar manufar aiki da wata hanya ta asali, ya zaɓi kaʼida ta farko da ta biyu daga wannan tarin kaʼidoji 60, sannan ya haɗa babban prompt wanda sakamakonsa ya keɓe ga JSON kawai. Ana kwafa prompt ɗin a hannu cikin Gemini, Claude ko [[generative-ai|ChatGPT]]; a liƙa amsar baya; sannan wani fanni na kwas tsayayye ya nuna ta a cikin fayil ɗaya na `.html` mai dogaro da kansa. Babu abin da ke gudana a uwar garke, kuma babu maɓallin API cikin lamarin.

## Abin da za ka iya yi da shi

An tsara ɗakin ajiyar bisa aikin samarwa maimakon bisa kayan aiki. Prompts ɗinsa na ƙirar koyarwa sun haɗa da nazarin giɓi bisa [[bloom-taxonomy|tsarin Bloom]], binciken nauyin tunani, juya bayanan masanan fanni zuwa shirin darasi, zaɓar kaʼida, tsara sashe na abubuwan tara na Gagné, taswirar aiki da binciken samun dama na UDL. Prompts ɗin abin ciki suna gina sifofin zanen labari, rubutun magana da bita na motsa rai na ARCS. Prompts ɗin Storyline da Rise suna magana kan dabarun kunna abubuwa, jeren tubalan Rise da ƙayyadaddun muʼamala na HTML5; prompts ɗin kimantawa sun haɗa da yanayin rassa, rumbun tambayoyi da shirin kimantawa na Kirkpatrick; kuma prompts biyu na gudanar da ayyuka da biyu na QA sun kammala tarin.

Prompts ɗin ba su dogara da wani kayan aiki ba — README ɗin ya ce suna gudana a Claude, ChatGPT ko Gemini — kuma jagorar bayar da gudummuwa tana roƙon kowane marubuci ya ba da gajerun "Notes" uku zuwa biyar ɗauke da shawarwarin gyara.

Studio ɗin yana mai da wannan tarin kaʼidoji zuwa hanyar samarwa mai matakai uku. Za ka shigar da manufar da SOP; injin yanke shawara yana zaɓar kaʼidojin kuma yana saka dokokin fiʼili na Revised Bloom da iyakar sauƙin karatu na aji 8 cikin prompt ɗin; za ka kwafa wannan prompt cikin wani samfuri sannan ka liƙa JSON ɗin baya. Sannan fannin yana samar da shimfidar, don haka samfurin da ya rubuta markup mara kyau ba zai iya lalata shafin ba.

Rumbun ajiyarsa ya haɗa da fitarwa guda biyu da aka yi daga takarda asali ɗaya, SOP na amsa zamba: shafin karatu na tsayawa mai katunan juyawa da kimantawa na Daidai/Kuskure, da kwaikwayon taswirar aiki wanda ke buɗewa a kan imel na babban jamiʼi da aka yi kama da na gaskiya kuma yana bayar da sakamakon a kan layin lokaci. Wannan biyun shi ne mafi bayyanan nuni ga daʼawar marubucin, kuma kwatancen na marubucin ne da kansa ba gwajin mai zaman kansa ba.

Sakamako fayil ɗaya ne na HTML, wanda README ɗin ya ce ya dace da ɗaukar nauyin yanar gizo, saka a cikin Rise 360 ko naɗewa da SCORM.

## Waɗanda ya dace da su

Masu ƙirar koyarwa da masu ƙirƙirar fasahar ilimi waɗanda suke son wurin farawa mai alamar kaʼida maimakon akwatin prompt fanko, da ƙungiyoyin L&D da ke gina kwasa-kwasan Articulate Rise ko Storyline. Ya dace da wanda ya riga ya san ko wace kaʼida ta dace da wani aiki kuma yana son tallafin prompt. Tarin samarwa ne na ƙwararru wanda aka yi wa manya da [[professional-training|koyon aiki]], ba kayan aikin aji ba ga ɗalibai.

Studio ɗin ya dace da wannan mutumin a wani mataki na gaba, lokacin da abin da ake bayarwa ya zama yanayi maimakon takarda. Yana buƙatar tsarin aiki na asali, don haka kayan aiki ne na wurin aiki ko na bin kaʼidoji kafin ya zama na koyarwa.

## Bayanan kula da gargaɗi

- **Adadin sun sabawa juna.** Alamar README na ɗakin ajiyar da jadawalin ɗakunansa duka suna cewa prompts 23 ne; rumbun ajiyar yana ɗauke da fayilolin prompt 22 na Markdown, kuma jadawalin da ke cikinsa ya tsaya a 22.
- **Alamar kaʼida taswirar marubucin ce da kansa.** Babu wani abin da ke tabbatar da cewa prompt yana amfani da kaʼidar da ya ambata. "Evidence-based" da "production-ready" daʼawar marubuci ne, kuma kowanne sakamako har yanzu yana buƙatar duban masanin fanni kafin ya shiga kwas. Rumbun kaʼidoji 60 na studio ɗin shi ma irin wannan taswirar ce da ba a tabbatar da ita ba.
- **Samun dama daʼawa ce, ba bincike ba.** An bayyana fannin studio ɗin a matsayin wanda aka kulle kuma ya cika WCAG 2.1 AA, kuma ba a bayar da rahoton wani bincike na ɓangare na uku. Ɗauke shi a matsayin wurin farawa mafi kyau fiye da shafin da samfuri ya rubuta, ba a matsayin rikodin bin kaʼidoji ba.
- **Kwatancen demo na marubucin ne.** Fitarwa biyu daga SOP ɗaya suna nuna shafi mai tsayawa gefe da kwaikwayon taswirar aiki; ko na biyun yana koyar da ƙari, ba a auna shi ba.
- **Lasisi ya bambanta tsakanin biyun.** Ɗakin ajiyar prompt yana ƙarƙashin lasisin MIT, kyauta don kwafa da daidaitawa tare da ambaton marubuci. Rumbun ajiyar studio ɗin bai bayyana wani lasisi ba, don haka ana iya karanta lambarsa amma ba a ba da lasisin sake amfani da ita ba.
- **Sabo ƙwarai kuma ba a tantance shi ba.** Ɗakin ajiyar yana da mai ba da gudummuwa ɗaya da taurari biyu kuma an ƙirƙira shi a ranar 15 Nuwamba 2026; an ƙirƙira studio ɗin a ranar 26 Nuwamba 2026 da commits takwas da taurari biyu. Ba a wallafa wani saki ga ko wanne ba. Adadin karɓuwa kamar yadda aka karanta a ranar 28 Nuwamba 2026.
- **Ya dogara da samfuri.** Ingancin sakamakon studio ɗin ya dogara da JSON da samfuri ya mayar; amsa mara kyau da zaɓin kaʼida mara dace duka suna shiga fannin ba a canza su ba.
