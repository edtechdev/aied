---
title: "Canvas MCP"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/canvas-mcp"
source_updated: "2026-11-16T07:29:00-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Sabar MCP mai buɗaɗɗen tushe wadda ke ba Claude, Cursor, Codex da sauran wakilai damar karantawa da yin aiki a cikin Canvas LMS — kayan aikin ɗalibi, malami da mai tsara koyo, tare da ayyukan rubutu ƙarƙashin ƙofa da zaɓin ɓoye bayanan ɗalibi."
url: https://github.com/vishalsachdev/canvas-mcp
source_code: https://github.com/vishalsachdev/canvas-mcp
author: "Vishal Sachdev"
author_url: https://github.com/vishalsachdev
resource_type: [developer tool, agent skill]
access: [free]
license: "MIT"
last_verified: "2026-11-16"
foundations: [agentic-ai]
technology: [llm]
audience: [instructors, instructional designers, administrators, learners]
level: [higher ed]
connected_resources: []
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [agentic-ai, institutional-ai-infrastructure]
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**Canvas MCP** [[open-source|sabar buɗaɗɗen tushe]] ce ta Model Context Protocol daga Vishal Sachdev wadda ke haɗa wani abokin ciniki na AI da Canvas LMS: wakili na iya lissafa ayyukan da ɗalibi zai yi nan gaba, karanta ayyuka da abubuwan da aka mika na wani kwas, aika saƙo ga aji, ko duba kwas don ganin yadda samun dama yake, duk ta hanyar kayan aikin da sabar ke buɗewa maimakon ɗebe bayanai daga allo ba tare da tsari ba.

## Abin da za ka iya yi da shi

Ƙungiyoyin kayan aiki uku ne sabar ke bayarwa. Kayan aikin ɗalibi suna amsa tambayoyin da suka shafi aikin wannan makon, ko an mika duka abubuwa, da adadin ƙoƙarin tambaya da ya rage, duk a kan maƙallan `self` na Canvas kanta. Kayan aikin malami suna lissafa da ƙirƙirar ayyuka, karanta abubuwan da aka mika, yin babban kimantawa, aika tattaunawa da ɗauko [[learning-analytics|nazarin koyo]] na ayyuka. Kayan aikin mai tsara koyo sun haɗa da duba ingancin kwas da binciken samun dama na WCAG. Har zuwa kayan aiki 128 ne ke samuwa gaba ɗaya, ko da yake bayanin da aka saba yana rajista kaɗan kuma kayan aikin da ke ƙarƙashin ƙofa suna ƙara adadin. A saman kayan aikin, ƙwarewar wakilai takwas suna tattara hanyoyi masu matakai da yawa — shirin mako ɗaya, duba lafiyar kwas na safe, bishiyar shawara ta babban kimantawa, hanyar bita ta takwarori, duba kwas kafin zangon karatu — waɗanda za a iya shigar da su cikin wakilai sama da 40 ta `skills.sh`.

## Ga wa aka yi shi

Malamai da suke so wakili ya gudanar da karatu da aika saƙonni na yau da kullum a kusa da wani kwas, da [[institutional-ai-infrastructure|ƙungiyoyin cibiyoyi]] da ke kimanta abin da wakili da aka haɗa da LMS zai iya kaiwa. Masu tsara koyo suna samun abin da ya fi kusa da bitar kwas ta atomatik a nan. Aikin misali ne da aka yi aiki a kan [[agentic-ai|kayan aikin wakilai]] a matakin LMS na cibiya ɗaya maimakon wani [[conversational-ai|chatbot]] na gama gari.

## Bayanai da gargadi

Saiti na gida ne: Python 3.11 ko sabon, token da URL na Canvas API, da abokin ciniki na MCP, tare da wani ƙari da za a buɗe da danna sau biyu ga Claude Desktop. An daina sabar da aka shirya wa jamaʼa, don haka turawa ta raba tana nufin ɗaukar sabar da kanka a bayan tabbatarwar cibiyar. Kayan aikin rubutu suna ƙarƙashin ƙofa — sabar HTTP karatu ne kawai sai an ba da izinin kayan aikin rubutu a fili, gogewa na buƙatar token tabbatarwa, kuma gudanar da lamba yana gudana a cikin akwati da ke rufewa idan ya kasa. Kulawar keɓantawa zaɓi ne: ɓoye amsa, rufewar imel da tace PII dole ne a kunna su, kuma README yana da hankali cewa waɗannan na iya tallafawa wajibcin FERPA ba tare da kafa bin kaʼida ba, wanda ya dogara da turawa da mai ba da AI. Babu telemetry a cikin sabar, amma Canvas da abokin cinikin da aka zaɓa suna riƙe nasu log ɗin. Aikin yana ƙarƙashin lasisin MIT, ana ƙara haɓaka shi, kuma jagororinsa nasa ne ke da iko kan sunayen kayan aiki na yanzu da tsarin saiti.
