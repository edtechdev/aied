---
title: "edrys-Lite"
created: "2026-12-02T20:45:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Isang open-source at browser-based na silid-aralan para sa mga remote laboratory: sumasali ang mga mag-aaral sa pamamagitan ng link, nagbabahagi ng tunay na kagamitan sa isang station, at nagtatrabaho nang sama-sama sa mga room, kasama ang lokal na development server na nagpapahintulot sa isang AI agent na itayo ang lab at sa isang tutor agent na sumagot sa mga mag-aaral habang tumatakbo ito."
url: https://edrys-labs.github.io/
source_code: https://github.com/edrys-labs/edrys-Lite
author: "André Dietrich, Sebastian Zug and the edrys-labs contributors"
resource_type: [application, developer tool]
access: [free]
license: "MPL-2.0"
last_verified: "2026-12-01"
foundations: [learning-design]
pedagogy: [active-learning, experiential-learning]
technology: [simulation, llm]
audience: [instructors, software developers]
level: [higher ed, k 12]
confidence: high
connected_resources: [liascript]
translation_of: resources/edrys-lite
source_updated: "2026-12-01T18:30:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
connected_videos: [edrys-lite-ai-agent-remote-lab]
connected_concepts: [virtual-labs, simulation, learning-design, active-learning, experiential-learning, open-source, llm, agentic-ai, cs-education]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**edrys-Lite** ay isang silid-aralan ng remote laboratory na tumatakbo nang buo sa browser. Isinusulat ng [[teacher-role|guro]] ang klase bilang isang `lab.yml` file na nagpapangalan sa mga room, station at module nito; binubuksan ng mga mag-aaral ang isang link, at ang sinumang may hawak ng station ay nagbabahagi ng tunay na kagamitan — Arduino, robot, serial instrument — sa lahat ng nasa room sa pamamagitan ng peer-to-peer na koneksyon. Walang dapat i-install sa server, walang database, at walang account: ang pagkakakilanlan ay isang key pair na nilikha sa browser, at ang estado ng klase ay sinisinkronisa gamit ang CRDT para hindi ma-overwrite ng dalawang mag-aaral na nag-e-edit ng parehong code ang gawa ng isa't isa.

Kung hinaharangan ng network ang WebRTC, maaaring mag-fallback ang klase sa isang WebSocket relay, at ito ang tanging piraso ng imprastrukturang maaaring kailanganing patakbuhin mismo ng isang institusyon.

## Ano ang magagawa mo rito

Ang **station** ay isang browser tab na nakakabit sa isang piraso ng hardware. Ang **room** ay nagpapangkat ng mga mag-aaral at maaaring ilipat, hatiin sa mga breakout, o i-lock para tanging ang guro ang naglilipat ng mga tao sa pagitan ng mga ito. Ang **module** ay isang pane — editor, terminal, serial plotter, video surface, quiz — at nag-uusap ang mga module sa isa't isa sa pamamagitan ng maliit na real-time API, kaya lumalabas ang mga sukat ng station sa chart ng mag-aaral at tumatakbo ang code ng mag-aaral sa board ng station. May kasamang library ng mga module at template ng lab ang proyekto: embedded systems para sa isang kurso sa TU Bergakademie Freiberg, ROS2 robotics, isang web-serial starter, isang Arduino Alvik template.

Ginagawa nitong isang [[virtual-labs|remote laboratory]] ito para sa mga klase na may totoong hardware pero kulang ang dami, hindi isang [[simulation|simulator]]. Nananatiling tunay ang kagamitan; ang lumilipat sa online ay ang bench, ang pila ng naghihintay at ang room.

### Ang dalawang agent

Nagdagdag ang proyekto ng AI layer noong huling bahagi ng 2026, at sadyang asimetriko ang dalawang agent.

Ang **teacher agent** ay tumatakbo sa lokal na development server (`edrys-dev`) at ito ang sarili mong coding agent — Claude Code o Copilot — na konektado sa MCP. Nag-e-edit ito ng `lab.yml` at ng mga module mo mula sa chat panel na nakadok sa tabi ng live na klase, at nababasa nito ang tumatakbong klase: mga room, user, kung aling module ang nagpadala ng ano, at ang mga error mula sa sarili mong code. Ang isang "Execute" button na walang nakakabit ay lumilitaw bilang isang mensaheng hindi dumating, kaysa isang haka-haka mula sa configuration.

Ang **[[pedagogical-agent|tutor agent]]** ay iniaalok sa mga mag-aaral sa pamamagitan ng button sa class bar. Sinasagot nito ang mga tanong tungkol sa lab sa wika ng mag-aaral, nagbibigay ng hint kaysa solusyon, at binabasa ang kasalukuyang `lab.yml` at ang anumang ibinabahagi ng mga module sa room ng mag-aaral. Ang isang `tutor.md` sa tabi ng lab file ang gumagabay dito — "ang task 2 ay tungkol sa mga delay value, huwag ibigay ang mga numero" — at hindi kailanman natatanggap ng mga mag-aaral ang file na iyon.

Bawat tanong ay nagbubukas ng hiwalay na proseso na walang tool, walang MCP server, at walang kahit ano sa mga setting mo, sa isang walang laman na folder, kaya hindi maaabot ng mag-aaral ang mga file mo o ang shell mo sa pamamagitan ng tutor. Para sa mga agent na walang isang "no tools" switch, isa-isang dinidisable ng server ang mga tool at itinatapon ang anumang sagot na gumamit pa rin ng tool. May rate limit para sa bawat mag-aaral kada oras at para sa bawat klase, naka-encrypt ang chat sa pagitan ng browser at ng teacher tab, at sinasabihan ang mga mag-aaral na AI ang sumasagot at na nababasa ng guro ang usapan.

## Para kanino ito

Para sa mga kursong may kagamitan na at hindi kayang paupuin ang lahat dito: embedded systems, robotics, control at instrumentation, at ang bersiyon sa paaralan ng parehong problema kung saan isang Arduino lang ang naglilingkod sa buong klase. Para rin ito sa mga developer na gustong bumuo ng lab module kaysa platform — ordinaryong web components ang mga module, at ang class file ay isang maikling YAML na dokumento.

## Mga Tala at Paalala

Libre ang software sa ilalim ng Mozilla Public License 2.0. **Hindi libre ang mga agent sa ganoon ding kahulugan**: ang bawat tanong ay gumagastos ng credit sa account kung saan naka-sign in ang agent, at maaaring lumabag sa terms nito ang pagsagot sa isang klase gamit ang personal na Claude o [[generative-ai|ChatGPT]] plan, kaya kailangan ng isang klase ng API key. Kailangan ng tutor ang Node.js 20 o mas bago at isang lokal na coding agent, kaya ang makina ng guro ay bahagi ng silid-aralan — kailangang bukas ang tab habang nagtatrabaho ang mga mag-aaral.

Tapat ang mga limitasyong nakasaad dito. Hindi nakikita ng tutor ang screen o terminal ng mag-aaral, kaya hinihiling nito sa kanila na i-paste ang output. Hindi imbakan ng sikreto ang `tutor.md`, dahil maaaring makumbinsi ng matiyagang mag-aaral ang tutor na ulitin ito. Nagkakamali ang dalawang agent, at sinasabi mismo ito ng proyekto: subukan muna ang lab bilang mag-aaral sa isa pang browser, basahin ang anumang code na isinulat ng agent bago ito tumakbo sa isang station, at bantayan ang mga tanong sa unang mga sesyon.

Inilalarawan ang platform mismo sa isang kabanata ng conference — Dietrich, Zug, Aubel and Hyadi (2026), *Edrys-Lite—Shareable Peer-to-Peer Remote Labs—Using Only Browser Technologies*, in Auer et al. (eds), Smart Technologies for an All-Electric Society (STE 2025), Springer, pp. 83–95, [https://doi.org/10.1007/978-3-032-07333-4_8](https://doi.org/10.1007/978-3-032-07333-4_8). Hindi open access ang chapter na iyon, kaya ang lahat ng nasa itaas ay nagmumula sa sariling dokumentasyon, repository at blog ng proyekto; inilalarawan ng abstract nito ang parehong arkitektura — WebRTC para sa transport, Yjs para sa distributed state, ang serverless na disenyo na isinusulong bilang scalability at resilience, at ang pagbabahagi ng module bilang OER.

## Bakit ito nabibilang sa tabi ng mga virtual at remote na lab

Isa itong konkretong implementasyon ng kaayusang paulit-ulit na inilalarawan ng literatura pero bihirang itayo: tunay na kagamitan, remote na access, maraming mag-aaral sa isang rig, walang server na i-maintain. Dinadala rin nito ang [[pedagogy|pedagogy]] sa paraang dinadala ng isang lab bench — nasa class file at mga task ang design work, hindi sa platform — at ito ang puwang na tinukoy ng [[meta-analysis-systematic-review|scoping review]] sa mga remote laboratory. At inilalagay nito ang [[llm|LLM]] assistance kung saan pinakamanipis ang literatura, sa loob ng laboratory session kaysa sa tabi nito, na may tahasang paghahati sa pagitan ng agent na nagtatayo at ng agent na tumutulong.
