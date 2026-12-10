---
title: "Canvas MCP"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang open-source na MCP server na nagpapahintulot sa Claude, Cursor, Codex at iba pang agent na magbasa at kumilos sa loob ng Canvas LMS — mga kasangkapan para sa mag-aaral, edukador at learning designer, na may naka-gate na write action at opsyonal na anonymization para sa datos ng mag-aaral."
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
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [agentic-ai, institutional-ai-infrastructure]
translation_of: "resources/canvas-mcp"
source_updated: "2026-11-16T07:29:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **Canvas MCP** ay isang [[open-source|open-source]] na Model Context Protocol server ni Vishal Sachdev na nagkokonekta ng isang AI client sa isang instansiya ng Canvas LMS: makakapaglista ang agent ng mga darating na gawain ng mag-aaral, makakabasa ng mga takdang-aralin at pagsusumite ng isang kurso, makakapagpadala ng mensahe sa isang klase, o makakapagsuri ng isang kurso para sa accessibility, lahat sa pamamagitan ng mga kasangkapan na inilalantad ng server kaysa sa basta pag-scrape ng screen.

## Ano ang magagawa mo rito

Tatlong pamilya ng kasangkapan ang ipinapadala ng server. Sinasagot ng mga kasangkapan para sa mag-aaral ang "ano ang due ngayong linggo", "naisumite ko na ba lahat", "ilang pagtatangka sa quiz ang natitira sa akin" gamit ang sariling `self` endpoint ng Canvas. Ang mga kasangkapan para sa edukador ay naglilista at gumagawa ng mga takdang-aralin, nagbabasa ng mga pagsusumite, naggagrado nang bulk, nagpapadala ng mga pag-uusap at kumukuha ng [[learning-analytics|analytics]] ng takdang-aralin. Sinasaklaw ng mga kasangkapan para sa learning designer ang mga pagsusuri sa kalidad ng kurso at mga WCAG accessibility scan. Hanggang 128 kasangkapan ang magagamit sa kabuuan, bagaman mas kaunti ang nakarehistro sa default na profile at itinataas ng mga feature-gated na kasangkapan ang bilang. Bukod sa mga kasangkapan, may walong agent skill na nagpapakete ng multi-step na recipe — isang lingguhang plano, isang morning course-health check, isang decision tree sa bulk grading, isang pipeline sa peer review, isang course audit bago ang semestre — na mai-install sa mahigit 40 agent sa pamamagitan ng `skills.sh`.

## Para kanino ito

Para sa mga instruktor na gusto ng agent na humawak ng karaniwang pagbasa at pagpapadala ng mensahe sa paligid ng isang kurso, at sa [[institutional-ai-infrastructure|mga pangkat ng institusyon]] na sumusuri kung ano talaga ang naaabot ng isang agent na konektado sa LMS. Nakukuha ng mga learning designer ang pinakamalapit na bagay dito sa isang automatiko na pagsusuri ng kurso. Ang proyekto ay isang ginawang halimbawa ng [[agentic-ai|agentic na tooling]] sa antas ng LMS ng isang institusyon kaysa isang pangkalahatang [[conversational-ai|chatbot]].

## Mga Tala at Paalala

Lokal ang setup: Python 3.11 o mas bago, isang Canvas API token at URL, at isang MCP client, na may double-clickable na extension para sa Claude Desktop. Retirado na ang pampublikong hosted na server, kaya ang isang shared na deployment ay nangangahulugan ng self-hosting sa likod ng sariling authentication ng institusyon. Naka-gate ang mga write tool — read-only ang mga HTTP server maliban kung tahasang pinayagan ang mga write tool, nangangailangan ng confirmation token ang mga delete, at tumatakbo ang code execution sa isang sandbox na nabibigo nang sarado. Opsyonal ang mga kontrol sa privacy: kailangang i-enable ang anonymization ng tugon, pagtatakip sa email at pag-filter ng PII, at maingat na sinasabi ng README na masusuportahan ng mga ito ang mga obligasyon sa FERPA nang hindi nagtatatag ng pagsunod, na nakadepende sa deployment at sa AI provider. Walang telemetry sa server, ngunit may sariling log ang Canvas at ang napiling client. Ang proyekto ay MIT-licensed, aktibong binuo, at ang sarili nitong mga gabay ang awtoridad sa kasalukuyang mga pangalan ng kasangkapan at konpigurasyon.
