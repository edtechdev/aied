---
title: "Canvas MCP"
created: "2026-11-16T07:29:00-05:00"
type: resource
summary: "Seva ya MCP ya chanzo huria inayomruhusu Claude, Cursor, Codex na mawakala wengine kusoma na kutenda ndani ya Canvas LMS — zana za mwanafunzi, mwalimu na mbunifu wa mafunzo, huku vitendo vya kuandika vikiwa vimewekewa masharti na ufichuzi wa data ya wanafunzi ukiwa wa hiari."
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
translation_of: resources/canvas-mcp
source_updated: "2026-11-16T07:29:00-05:00"
translation_note: "Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-16"
    agent: hermes-agent
connected_concepts: [agentic-ai, institutional-ai-infrastructure]
---

*Tafsiri ya kiotomatiki ya ukurasa huu wa Kiingereza, ambayo haijakaguliwa na mzungumzaji mzawa.*

**Canvas MCP** ni seva ya [[open-source|chanzo huria]] ya Model Context Protocol ya Vishal Sachdev inayounganisha mteja wa AI na instansi ya Canvas LMS: wakala anaweza kuorodhesha kazi zijazo za mwanafunzi, kusoma kazi na mawasilisho ya kozi, kutuma ujumbe kwa darasa, au kukagua kozi kwa upatikanaji, yote kupitia zana ambazo seva hufichua badala ya uchimbaji wa skrini wa papo hapo.

## Unachoweza kufanya nacho

Seva hii huja na familia tatu za zana. Zana za mwanafunzi hujibu "nini kinadaiwa wiki hii", "nimewasilisha kila kitu", "nina majaribio mangapi ya maswali yaliyobaki" dhidi ya endpoint za `self` za Canvas zenyewe. Zana za mwalimu huorodhesha na kuunda kazi, kusoma mawasilisho, kuweka alama kwa wingi, kutuma mazungumzo na kuvuta [[learning-analytics|uchanganuzi wa kazi]]. Zana za mbunifu wa mafunzo hushughulikia ukaguzi wa ubora wa kozi na skana za upatikanaji za WCAG. Hadi zana 128 zinapatikana kwa jumla, ingawa wasifu chaguo-msingi husajili chache zaidi na zana zilizowekewa masharti ya kipengele huongeza idadi. Juu ya zana hizo, ujuzi nane wa wakala hupanga mapishi ya hatua nyingi — mpango wa wiki, ukaguzi wa afya ya kozi asubuhi, mti wa maamuzi wa kuweka alama kwa wingi, mchakato wa mapitio ya marika, ukaguzi wa kozi kabla ya muhula — zinazoweza kusakinishwa katika mawakala zaidi ya 40 kupitia `skills.sh`.

## Ni kwa nani

Waalimu wanaotaka wakala ashughulikie usomaji wa kawaida na utumaji ujumbe kuzunguka kozi, na [[institutional-ai-infrastructure|timu za kitaasisi]] zinazotathmini kile wakala aliyeunganishwa na LMS anaweza kufikia kwa kweli. Wabunifu wa mafunzo hupata hapa kitu kilicho karibu zaidi na ukaguzi wa kozi wa kiotomatiki. Mradi ni mfano uliofanyiwa kazi wa [[agentic-ai|zana za mawakala]] katika kiwango cha LMS ya taasisi moja badala ya [[conversational-ai|chatbot]] ya jumla.

## Vidokezo na tahadhari

Usanidi ni wa ndani: Python 3.11 au baadaye, tokeni ya API ya Canvas na URL, na mteja wa MCP, pamoja na kiendelezi kinachoweza kubofyiwa mara mbili kwa Claude Desktop. Seva ya umma inayohifadhiwa imestaafu, hivyo usambazaji wa pamoja unamaanisha kujihifadhia nyuma ya uthibitishaji wa taasisi yenyewe. Zana za kuandika zimewekewa masharti — seva za HTTP ni za kusoma tu isipokuwa zana za kuandika zimeruhusiwa waziwazi, kufuta kunahitaji tokeni za uthibitisho, na utekelezaji wa msimbo huendeshwa katika sanduku la mchanga linalofunga mlango linaposhindwa. Vidhibiti vya faragha ni vya kuchagua: ufichuzi wa majibu, ufichaji wa barua pepe na uchujaji wa PII lazima viwashwe, na README ni makini kwamba hivi vinaweza kusaidia wajibu wa FERPA bila kuanzisha utiifu, ambao hutegemea usambazaji na mtoa huduma wa AI. Hakuna telemetri katika seva, lakini Canvas na mteja uliochaguliwa huweka kumbukumbu zao wenyewe. Mradi una leseni ya MIT, unaendelezwa kwa bidii, na miongozo yake yenyewe ndiyo mamlaka kuhusu majina ya zana na usanidi wa sasa.
