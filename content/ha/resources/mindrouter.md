---
title: "MindRouter"
created: "2026-12-04T16:30:00-05:00"
updated: "2026-12-04T16:30:00-05:00"
translation_of: "resources/mindrouter"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna."
type: resource
summary: "Ƙofar shigar inference mai lasisin Apache-2.0 daga Jamiʼar Idaho wadda ke gaba da tarin nodes na GPU na vLLM da Ollama a harabar jamiʼa a bayan API guda ɗaya mai jituwa da OpenAI, tare da tsarin rabon lokaci bisa adalci, iyakokin token ga kowane mai amfani, SSO, rikodin duba, da sa ido kan GPU da makamashi kai tsaye."
url: https://github.com/ui-insight/MindRouter
source_code: https://github.com/ui-insight/MindRouter
author: "University of Idaho (ui-insight)"
resource_type: [developer tool, agent skill]
access: [free]
license: "Apache-2.0"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source]
audience: [administrators, educational technology developers, faculty developers]
level: [higher ed]
connected_resources: [amplify-genai]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-04"
    agent: hermes-agent
connected_concepts: [llm, open-source, edtech-platform]
---

*Wannan shafi fassarar inji ne daga shafin Turanci, ba a duba shi da masu jin harshen ba tukuna.*

Yawancin tattaunawar AI a harabar jamiʼa suna farawa ne da tambayar wane model za a saya, sannan su tsaya kafin tambaya mafi wuya: a ina ake gudanar da shi, wa yake auna yawan amfani da shi, kuma wa zai iya ganin bayanan rajista. MindRouter amsa ce ga wannan tambaya ta biyu. Ƙofar shiga ce da cibiyar kanta ke gudanarwa a kan kayan aikinta, wadda ke tsaye a gaban wata ƙungiyar sabar [[llm|LLM]] masu bambancin nauʼi (nodes na vLLM da Ollama a kan GPU da cibiyar ke da su) kuma tana buɗe API guda ɗaya da ke magana da yarukan OpenAI, Anthropic da Ollama, tana fassara a tsakaninsu domin lambar abokin ciniki da ke akwai ta ci gaba da aiki.

## Abin da za ka iya yi da shi

Nuna wa kayan aiki ƙofar shiga maimakon wani tushe na mai siyarwa. A bayanta, MindRouter yana gudanar da sassan da turawa ta raba ke buƙata: tsarin rabon lokaci bisa adalci tare da weighted deficit round robin, iyakokin token da buƙatu ga kowane mai amfani, damar shiga bisa matsayi tare da SSO na zaɓi ta Azure AD/Entra, Google, kowace mai bayar da OIDC ko SAML 2.0, da cikakken rikodin duba na prompt, amsoshi da kayan aiki. Wakilin gefe na GPU yana ba da rahoton yawan amfani, ƙwaƙwalwar aiki, zafin jiki da wutar lantarki na kowace node, don haka [[administrator|mai gudanarwa]] zai iya ganin kuɗin makamashi ga kowace buƙata kuma ya fitar da wani backend a hankali idan lokacin gyara ya yi. Ya ƙunshi fiye da hira: embeddings, hangen nesa, ƙirƙirar hoto da bidiyo, [[speech-and-voice-technologies|juya rubutu zuwa magana]] da juya magana zuwa rubutu, da OCR na takardu. Yana kuma ba da sabar MCP da ƙwarewar wakilai don mataimakan rubuta lambar.

Hujjar da ta fi dacewa da kwaleji ita ce wadda aikin ya ambata: [[institutional-ai-infrastructure|mallakar AI na cibiyar]]. Prompt da takardu suna zama a kan kayan aikin da cibiyar ke gudanarwa maimakon wucewa ta girgijen wani kamfani na uku, wanda ya fi sauƙin kare wa majalisar malamai ko ofishin [[privacy|sirri]] fiye da yarjejeniyar sarrafa bayanai da wani mai siyarwa. Ko wannan hujja tana tsayawa ya dogara da ko cibiyar na da GPU, wutar lantarki da maʼaikata. Ƙofar shigar tana mai da ɗaukar nauyin gudanarwa a cikin gida abu mai iya sarrafawa, ba mai araha ba.

## Ga wa aka yi shi

Ƙungiyoyin lissafin bincike da IT na tsakiya masu ƙarfin GPU da ke akwai, cibiyoyin koyarwa da koyo da ke son wuri guda don auna amfanin malamai da ɗalibai, da masu gudanarwa da ke auna dandamalin kasuwanci da ake ɗauka a kan gudanar da inference da kansu. Turawar Docker Compose ce mai rubutaccen tsarin SSO da tambari na musamman, kuma ana kula da ita a Jamiʼar Idaho, inda marubucin ya gabatar da ita a taron PEARC na 2026; aikin yana da taurari 22 da forks 3 ya zuwa Nuwamba 2026.

## Bayanai da gargadi

Kyauta kuma [[open-source|buɗaɗɗen tushe]] a ƙarƙashin Apache-2.0, amma kuɗin yana motsawa ne maimakon ɓacewa: kayan aiki, wutar lantarki, da lokacin maʼaikata na gudanar da ƙungiyar sabar. Manhajar sabuwa ce bisa maʼaunin kayan aikin fasaha na yanzu, tana da masu ba da gudummawa uku, cibiya ɗaya da ta samo ta, kuma ana fitar da ita a ɗaruruwan tags, don haka ya kamata kwaleji ta gwada ta tare da wata hidima da ke akwai maimakon a matsayin hanya ɗaya tilo ta samun model. Ba a sami wata kimantawa da aka wallafa na halin tsarin rabo da iyaka a ƙarƙashin nauyin harabar na gaske a cikin ajiyar lambar ba; takardar PEARC ita ce wurin da za a duba bayanin marubuta da kansu.
