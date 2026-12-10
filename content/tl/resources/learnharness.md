---
title: "LearnHarness"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang libre at open-source (AGPL-3.0) na desktop app kung saan sinusukat ng mga AI agent ang alam na ng isang mag-aaral, nagpaplano ng mapa ng dependency tungo sa layunin, nagtuturo ng isang hakbang ng pangangatwiran sa bawat pagkakataon, at nag-aangkop ng pagsasanay — na may persistent na knowledge graph ng mga proposisyon at reasoning chain na binabasa ng mga susunod na sesyon sa halip na magsimula muli."
url: https://learnharness.ai
source_code: https://github.com/amosblomqvist/learnharness
author: "Amos Blomqvist"
author_url: https://github.com/amosblomqvist
resource_type: [ai tutor, application]
access: [free]
license: "AGPL-3.0"
last_verified: "2026-11-02"
foundations: [agentic-ai]
pedagogy: [mastery-learning, scaffolding, productive-failure]
technology: [generative-ai, intelligent-tutoring, llm]
audience: [learners, instructors, educational technology developers]
confidence: high
connected_resources: [deeptutor]
connected_videos: [learnharness-agent-harness]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [agentic-ai, intelligent-tutoring, mastery-learning, scaffolding]
translation_of: "resources/learnharness"
source_updated: "2026-11-02T07:40:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **LearnHarness** ay isang desktop application para sa [[agentic-ai|agent-assisted]] na pagkatuto na nag-aayos ng isang aralin sa paligid ng [[prior-knowledge|alam na ng isang mag-aaral]] kaysa sa isang listahan ng paksa. Inilalarawan ng proyekto ang apat na hakbang: **measure**, pagsusuri sa mga ideyang nakasalalay ang layunin upang mahanap kung saan nagtatapos ang pag-unawa; **plan**, pagbuo ng mapa ng dependency tungo sa layunin at pagpapakita nito bilang mapa ng aralin; **teach**, pagtatrabaho nang isang hakbang ng pangangatwiran sa bawat pagkakataon sa isang ritmong predict–explain–check upang maayos ang mga kalituhan bago pa may itayo sa ibabaw ng mga ito; at **practice**, isang daloy ng mga problemang nakatutok sa sariling mga kahirapan ng mag-aaral.

## Ano ang magagawa mo rito

Ang kakaibang input ay ang thinking field: isinusulat o idinidikta ng mga mag-aaral ang kanilang pangangatwiran at kawalan ng katiyakan sa halip na sumagot lamang, na itinuturing ng proyekto bilang paraan ng paglalarawan ng agent sa pangangatwiran kaysa sa isang talaang tama/mali. Maaari rin itong magsaliksik ng mga tanong sa background, lumikha ng mga biswal na paliwanag at bumuo ng mga interaktibong demonstrasyon.

Ang naipon ay isang [[knowledge-graph|knowledge graph]] ng mga proposisyon at reasoning chain, na naka-link pabalik sa kanilang pinagmulang sesyon at binabasa ng mga susunod na teaching at practice agent bilang konteksto; maaaring mag-import ng mga tala. Sinasabi ng proyekto na iniimbak ng graph ang mga ideya at koneksyon, hindi ang mga rating ng kakayahan.

## Para kanino ito

Para sa mga malayang mag-aaral na nagtatrabaho sa mahirap na materyal, at sa mga guro o developer na gustong makita kung ano ang hitsura ng isang agent-native na [[intelligent-tutoring|AI tutor]] kapag nasusuri ang mga prompt at estado nito. TypeScript ito, tumatakbo mula sa source, at ang mga test nito ay dokumentadong deterministic, walang tawag sa modelo.

## Mga tala at pag-iingat

Sinasaklaw ng libre ang software, hindi ang inference: nagdadala ang mga mag-aaral ng provider key, subscription, lokal na Claude Code CLI o anumang OpenAI-compatible endpoint, at nagbabayad sa provider nang walang markup; ang isang live meter ay tinatantya lamang ang mga kilalang gastos sa API. Nananatili sa makina bilang plain file ang mga rekord, chat at key, ngunit nagbababala ang proyekto na hindi ibig sabihin ng lokal na imbakan ay offline na pagproseso, dahil ang mga request sa modelo, opsyonal na dikta at web research ay umaabot sa mga panlabas na serbisyo. Hindi pinirmahan ang Windows x64 installer, kaya magbababala ang Windows. Walang iniulat na pag-aaral sa bisa, kaya nakasalalay ang kaso sa nakasaad na rasyonal kaysa sa nasukat na kinalabasan; ang repositoryo ay may humigit-kumulang 4,800 stars nang suriin noong 2 Nobyembre 2026.
