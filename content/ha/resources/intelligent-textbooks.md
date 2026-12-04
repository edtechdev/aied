---
title: "Gina Litattafan Karatu Masu Hankali"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/intelligent-textbooks"
source_updated: "2026-10-10T11:10:00-04:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Jagorar buɗaɗɗen tushe ta Dan McCreary kan gina litattafan karatu masu hankali: litattafai na kan layi masu bincike, kewayawa, ƙamus na kalmomi, jerin abubuwan da ke ciki, sarrafa tambayoyi, dabarun lissafi da aka nuna, samfoti na kafofin sada zumunta, duba hanyoyin haɗi da jadawalin raʼayi mai sauƙin gani, waɗanda aka gina da MkDocs Material da AI mai ƙirƙira, tare da ɗakin karatu na MicroSims na muʼamala da AI ta ƙirƙira."
url: https://dmccreary.github.io/intelligent-textbooks/
source_code: https://github.com/dmccreary/intelligent-textbooks
author: "Dan McCreary"
resource_type: [ebook or guide, collection of activities]
access: [free]
license: "MIT (site content); CC BY-SA for MicroSims"
last_verified: "2026-10-10"
foundations: [curriculum-design, learning-design, design-thinking, misconceptions]
pedagogy: [active-learning, constructivist, self-directed-learning]
technology: [generative-ai, simulation, knowledge-graph, open-source, vibe-coding]
ethics: [accessibility]
assessment: [formative-assessment]
audience: [instructors, faculty developers, administrators]
level: [higher ed, graduate]
confidence: high
connected_resources: [pedagogical-promptbook, id-toolbox, claw-ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [curriculum-design, learning-design, pedagogical-patterns, generative-ai, simulation, knowledge-graph, vibe-coding, open-source, design-thinking, educational-development]
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Shafin **Intelligent Textbooks** jagora ne ta mataki-mataki ta Dan McCreary kan gina *litattafan karatu masu hankali* — litattafai na kan layi da suka zarce PDF ɗin da ba ya motsi ta hanyar ƙara bincike, kewayawa a shafin, ƙamus na kalmomi, jerin abubuwan da ke ciki, sarrafa tambayoyi, dabarun lissafi da aka nuna, samfoti na kafofin sada zumunta, duba hanyoyin haɗi, da **jadawalin raʼayi** mai sauƙin gani wanda ke nuna duk raʼayoyin da ke cikin kwas da abin da suka dogara da shi. Jagorar tana jayayya cewa yawancin kwasa-kwasan yau za su iya amfana daga litattafan karatu na kan layi masu inganci da waɗannan fasalulluka, kuma tana nuna yadda za a gina su ta amfani da tsarin gini na [MkDocs](http://mkdocs.com/) tare da jigon Material da AI mai ƙirƙira don ƙirƙira da kula da abin da ke ciki.

Babban abin da ya bambanta shi ne cewa littafin ana *rubuta shi cikin Markdown kuma AI ne ke ƙirƙira shi*, wani misali na zahiri na tsarin [[vibe-coding|rubutu da AI ke taimakawa]] da aka yi amfani da shi a kan [[curriculum-design|abin da ke cikin kwas]]: maimakon a riƙe wani babban shafi da hannu, kana bayanin kwas ɗin sannan ka bar AI mai ƙirƙira ya ƙirƙira kuma ya kula da shafukan, yayin da jerin kayan aiki ke gudanar da kewayawa, bincike da jadawalin raʼayi. Wani ɗakin karatu na [Claude Code Skills](https://dmccreary.github.io/ibook-skills/) yana iƙirarin sarrafa sama da kashi 90% na ayyukan da ake buƙata don gina littafi na mataki na 2 daga bayanin kwas.

## Wani kayan aiki na biyo baya: MicroSims

Abokin da ya fi dacewa da wannan jagora shi ne ɗakin karatu na **MicroSims** na McCreary a <https://dmccreary.github.io/microsims/> (tushe: [github.com/dmccreary/microsims](https://github.com/dmccreary/microsims)), wanda ke samar da simintin muʼamala da littafin karatu mai hankali ke haɗawa. *MicroSim* (micro-simulation) siminti ne mai sauƙi na muʼamala da aka ƙirƙira da AI don taimaka wa malamai su bayyana raʼayi, kuma ana iya haɗa shi a cikin littafin karatu mai hankali ko kowane shafi da ke karɓar `iframe`. MicroSims sun bambanta saboda dalilai uku: **ƙirƙira da AI ke taimakawa** (tsararrun dabarun ƙira suna mai da bayanin siminti cikin harshe na yau da kullum wani abu da za a iya rabawa), **haɗawa a kowane wuri** (ɓangare ɗaya na HTML `iframe` yana saka shi a kowane shafi), da **lamba bayyananna da za a iya gyara** (babu akwatin baƙi — dannawa ɗaya tana buɗe sim ɗin a editan yanar gizo, kuma lasisin Creative Commons yana barin yawancin malamai su yi amfani da su ba tare da kuɗin lasisi ba). Valerie Lockhart ce ta ƙirƙiro kalmar a shekarar 2023 bayan ta gano cewa malamai da ɗalibai suna iya gina siminti da ɗakin karatu na JavaScript p5.js ba tare da horo ko kaɗan ba.

Aikin kuma yana wallafa JSON Schema na bayanan MicroSim don kayan aikin AI su iya ƙirƙirar kwatancin da za a iya bincika, tare da rijistar MicroSim mai rarrabuwa a kan shirin aiki. Wata takardar bincike da ke bayyana tsarin — *MicroSims: A Framework for AI-Generated, Scalable Educational Simulations with Universal Embedding and Adaptive Learning Support* — tana kan arXiv ([2511.19864](https://arxiv.org/abs/2511.19864)). Misalan siminti sun haɗa da Bouncing Ball, Projectile Motion, String Harmonics, Conwayʼs Game of Life, Eulerʼs Formula, da jadawalin ribar kasuwar hannun jari, kowanne yana gudana kai tsaye a shafin.

## Waɗanda aka yi wa

Malamai da masu ƙirar koyarwa da ke son gina ko kula da littafin karatu na kwas, musamman a manyan makarantu da horon sanaʼa, tare da masu haɓaka ƙwarewar malamai da duk wanda ke amfani da AI mai ƙirƙira don rubuta abin da ya shafi ilimi. Ya dace da malamai waɗanda suka saba da tsarin aiki na Markdown da Git (ko kuma suna shirye su koya shi) kuma waɗanda suke son AI ya gudanar da kayan aikin shafin — bincike, kewayawa, jadawalin raʼayi — don su mai da hankali ga hanyar koyarwa.

## Bayanai da gargaɗi

Wannan jagora ce ta mai aiki da jerin kayan aiki, ba bincike da aka yi bita ba — tana gabatar da tsarin aiki da dalilin ilimi nata ("litattafan karatu masu hankali suna jagorantar ɗalibai ta raʼayoyi a kan hanyarsu ta neman ilimi") maimakon shaidar sakamakon koyo. Takardar bincike ta MicroSim ita ce abin da ya fi kusa da goyan bayan gwaji, kuma an wallafa ta da kanta a kan arXiv. Dukkan ayyukan biyu buɗaɗɗen tushe ne (rijistar intelligent-textbooks tana bayar da lasisin MIT da taurari 38; MicroSims tana bayar da lasisin Creative Commons da taurari 13) kuma ana kula da su sosai. Jadawalin raʼayi da tsarin da ƙamus ke kan gaba da gaske suna da amfani ga sauƙin gano abubuwa, amma jagorar tana ɗaukan tsarin rubutu na fasaha sosai — MkDocs, Git, da kayan aikin AI mai ƙirƙira — wanda zai iya zama cikas ga wasu malamai. Ya zuwa lokacin shigar da shi, rijistar MicroSims tana kan shirin aiki kawai, don haka gano wani siminti da ya riga ya kasance yana dogaro da bincike da kewayawar shafin kansa.
