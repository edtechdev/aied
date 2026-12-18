---
title: "Learning Commons"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "resources/learning-commons"
source_updated: "2026-12-17T13:51:04-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Kayan aikin AI na buɗaɗɗen tushe don samfuran ilimi: taswirar ilimi ta maʼaunai da manhajoji, masu kimantawa don ba da maki ga fitowar LLM, ƙwarewar wakilai marasa dogaro kan takamaiman samfuri don ayyukan malamai, da Curriculum Sync don loda manhajoji cikin tsarin sarrafa koyo."
url: https://learningcommons.org/
source_code: https://github.com/learning-commons-org
author: "Learning Commons"
author_url: https://learningcommons.org/about-us/
resource_type: [collection of tools, dataset or benchmark, agent skill]
access: [free with account]
license: "Code MIT (Knowledge Graph, Evaluators) and Apache-2.0 (Agent Skills); educational datasets licensed per publisher and per dataset"
last_verified: "2026-12-17"
foundations: [curriculum-design]
technology: [open-source]
audience: [software developers, educational technology developers, curriculum designers]
level: [k 12]
confidence: high
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
connected_concepts: [curriculum-design, open-source, educational-nlp, agentic-ai, edtech-platform, llm]
---
*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

**Learning Commons** yana wallafa kayan aiki uku na buɗaɗɗen tushe don ɗora fasalolin AI a kan ainihin abin cikin manhaja — **[[knowledge-graph|Taswirar Ilimi]]** na maʼaunin ilimi, manhajoji da binciken kimiyyar koyo, ɗakin karatu na **Evaluators** don yin hukunci kan rubutun da aka ƙirƙira, da **[[agentic-ai|Ƙwarewar Wakilai]]** marasa dogaro kan takamaiman samfuri don ayyukan malamai na yau da kullum — kuma yana tafiyar da dandamali da ke ƙara Curriculum Sync don loda manhajoji cikin [[edtech-platform|tsarin sarrafa koyo]].

## Abin da za ka iya yi da shi

**Daidaita abin da aka ƙirƙira da maʼauni.** Taswirar Ilimi tana tsara maʼaunai, [[curriculum-design|manhajoji]] da bincike a matsayin abubuwa da alaƙa ƙarƙashin tsarin da aka raba. Samfuri na iya neman maʼaunin da wani abu ya kamata ya nufa, bin alaƙar abin da ake buƙata kafin kowane abu, ko ɗora abin da malami mai koyarwa ke bayarwa a kan manhajar da ya kamata ya koyar, ba tare da gina da kula da bututun bayanansa ba.

**Ba da maki ga fitowar da aka ƙirƙira kafin ɗalibai su gan ta.** **Evaluators** suna auna sifofin [[llm|fitowar LLM]] — rikitaccen rubutu, [[feedback|amsa]], daidaitawa da maʼauni da ƙwarewar dawwama — kuma ana fitar da su a matsayin SDK na Python da TypeScript a npm da PyPI. A aikace suna aiki a matsayin duba koma-baya idan prompt ko samfuri ya canza, a matsayin kwatance tsakanin samfuran da ake laʼakari, ko a matsayin tacewa kan abubuwan da aka ƙirƙira da bayaninsu.

**Haɗa aikin malami cikin Ƙwarewar Wakilai.** Learning Commons yana wallafa [Agent Skills](https://github.com/learning-commons-org/agent-skills), ƙwarewa buɗaɗɗiya marasa dogaro kan takamaiman samfuri da ke taimaka wa mataimakan AI su samar da kayan koyarwa na K-12 da suka dace da maʼauni ta hanyar haɗa umarni, nassoshi, da [[guardrails]], don wani aikin malami na musamman. Rukunin na yanzu ya ƙunshi ayyuka biyar: samar da gajeren gwajin lissafi na fahimta, duba da gyara shirin darasi da ke akwai bisa maʼaunin da yake ambata, bambance darasi zuwa matakin ƙasa/a tsakiya/sama na ƙwarewa, ƙirƙirar shirin darasi da ya dace da maʼauni, da shirya malami ya yi tsammanin matsalolin ɗalibai a wani darasin da ke akwai. Ƙwarewar tana amfani da buɗaɗɗen tsarin Agent Skills — ana iya shigar da ita da `npx skills add learning-commons-org/agent-skills` kuma ana amfani da ita a Claude Code, Cursor, ko Codex — kuma tana iya jawo bayanai daga Taswirar Ilimi ta hanyar uwar garken MCP na zaɓi. Rumbun ajiyar ya haɗa da ma'aunin kimantawa a cikin `evals/`, kuma [takardun bayani](https://docs.learningcommons.org/agent-skills/understanding-agent-skills/introduction) suna bayyana ƙwarewar da wuraren amfani; an haɗa ƙwarewar farko da ma'aunin tare da Anthropic.

**Matsar da manhaja cikin tsarin sarrafa koyo.** Curriculum Sync shine matakin dandamali da ke mai da taswirar maʼauni zuwa wani abu da kwas zai iya amfani da shi a cikin LMS.

## Ga wa aka yi shi

Masu ƙirƙira da ke gina fasalolin AI cikin manhaja da kayayyakin [[assessment|kimantawa]], da ƙungiyoyin manhaja ko maʼauni da ke ba da bayanan da waɗannan kayayyaki ke daidaitawa da su. [[teacher-role|Malamai]] suna iya amfani da Agent Skills da kansu, amma yadda rumbun ajiyar da kansa ya bayyana shi shine kayan aiki ga mutanen da ke fitar da kayan aiki.

## Bayanai da gargadi

Kasancewa [[open-source|buɗaɗɗen tushe]] ba ya mai da bayanan buɗaɗɗe. Lambar Taswirar Ilimi da ta Evaluator MIT ce kuma Agent Skills Apache-2.0 ne, yayin da kowane rukunin bayanai yana ɗauke da lakabin damar shigarsa — Open, Open + Gated, ko Gated — kuma abin da ke Gated ba ya ƙarƙashin buɗaɗɗun lasisin da rumbun ajiyar ya ambata, don haka duba katalojin bayanai kafin ka ɗauka cewa kana da damar sake amfani. Abin da ke cikin prompt ɗin Evaluator CC BY 4.0 ne, amma CLEAR da PERSUADE 2.0 da aka yi wa sharhi da suke amfani da su CC BY-NC-SA 4.0 ne. Dandamali da bayanan da ke bayansa suna buƙatar asusu.
