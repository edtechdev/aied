---
title: "Aklatan ng mga Prompt sa eLearning at ActionMap Prompt Studio (eLearning Prompt Library and ActionMap Prompt Studio)"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ang dalawang repository ng instructional design ni Sunil Iyer: isang aklatan ng 22 copy-paste na AI prompt na bawat isa ay may tag ng learning theory na inilalapat nito, at ang ActionMap Prompt Studio, isang browser-only na builder na gumagawa ng JSON prompt mula sa isang performance goal at SOP at nagre-render ng sagot ng modelo sa isang nakapirming accessible na shell."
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
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [prompt-engineering, learning-design, learning-theories, generative-ai]
translation_of: "resources/elearning-prompt-library"
source_updated: "2026-11-28T17:58:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."

---


*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**eLearning Prompt Library** ay isang GitHub repository ni Sunil Iyer na nagbubuklod ng mga [[prompt-engineering|AI prompt]] na isinulat para sa mga instructional designer, eLearning developer at L&D project manager. Dalawampu't dalawang prompt file ang nakalagay sa pitong folder ng kategorya — [[learning-design|instructional design]], pagbuo ng nilalaman, Articulate Storyline at Rise, pagtatasa, pamamahala ng proyekto, QA at review, at AI media. Ang bawat file ay isang copy-and-paste na bloke na may mga bracket na placeholder, at bawat isa ay nagpangalan ng [[learning-theories|learning theory]] na inilalapat nito; may kasamang reference document na naglilista ng animnapung theory sa anim na pamilya. Ang balangkas ng may-akda ay ito: ang mga generic na prompt ay gumagawa ng nilalamang mukhang instructional ngunit walang pagkakaugat sa kung paano natututo ang mga tao, at ang paglalagay ng tag na theory sa bawat prompt ang dahilan kung bakit nagiging magagamit ang set.

**ActionMap Prompt Studio** ang browser-only na katambal ng parehong may-akda, nasa [linuxsunil/gemini-notebook-actionmap-prompt-studio](https://github.com/linuxsunil/gemini-notebook-actionmap-prompt-studio). Kumukuha ito ng isang performance goal at isang source procedure, pumipili ng primary at secondary theory mula sa parehong set ng animnapung theory, at bumubuo ng isang master prompt na ang output ay limitado sa JSON. Manu-manong kinokopya ang prompt sa Gemini, Claude o [[generative-ai|ChatGPT]]; ipinapadikit pabalik ang sagot; at nire-render ito ng isang nakapirming course shell tungo sa isang self-contained na `.html` file. Walang tumatakbo sa server, at walang API key na kasangkot.

## Ano ang magagawa mo rito

Inayos ang aklatan ayon sa gawaing produksyon kaysa ayon sa kasangkapan. Sinasaklaw ng mga prompt nitong pang-instructional design ang pagsusuri ng agwat laban sa [[bloom-taxonomy|Bloom's taxonomy]], isang cognitive-load audit, paggawa ng lesson plan mula sa tala ng SME, pagpili ng theory, pagpaplano ng Gagné nine-events na module, action mapping at isang UDL accessibility audit. Nagtatayo ng mga storyboard shell, narration script at ARCS motivation review ang mga prompt sa nilalaman. Tinutugunan ng mga prompt sa Storyline at Rise ang trigger logic, Rise block sequencing at HTML5 interaction specification; sinasaklaw ng mga prompt sa pagtatasa ang branching scenario, question bank at Kirkpatrick evaluation planning; at kinukumpleto ng dalawang prompt sa pamamahala ng proyekto at dalawa sa QA ang set.

Tool-agnostic ang mga prompt — sinasabi ng README na tumatakbo ang mga ito sa Claude, ChatGPT o Gemini — at hinihiling ng contribution guide sa bawat may-akda ng tatlo hanggang limang maikling "Notes" na may mga tip sa iteration.

Ginagawang production path ng studio ang parehong set ng theory sa tatlong hakbang. Ilalagay mo ang goal at ang SOP; pipiliin ng decision engine ang mga theory at isasama sa prompt ang Revised Bloom verb rules at isang grade-8 readability ceiling; kokopyahin mo ang prompt na iyon sa isang modelo at ipapadikit pabalik ang JSON. Ibinibigay naman ng shell ang layout, kaya hindi kayang sirain ng isang modelong mahina ang markup ang pahina.

May kasama sa repository nito ang dalawang export na ginawa mula sa isang source document, isang SOP sa pagtugon sa phishing: isang passive study page na may flip card at Correct/Incorrect na pagmamarka, at isang action-mapped na simulation na nagbubukas sa isang na-spoof na email ng executive at nag-uulat ng mga kahihinatnan sa isang timeline. Ang pares na iyon ang pinakamalinaw na pagpapakita ng pag-aangkin ng may-akda, at paghahambing ito ng may-akda mismo kaysa independiyenteng pagsubok.

Isang HTML file ang output, na ayon sa README ay angkop sa web hosting, sa Rise 360 embed o sa SCORM wrapping.

## Para kanino ito

Mga instructional designer at educational technology developer na nagnanais ng panimulang punto na may tag na theory kaysa blangkong prompt box, at mga L&D team na gumagawa ng kursong Articulate Rise o Storyline. Angkop ito sa taong alam na kung aling theory ang bagay sa isang proyekto at nagnanais ng prompt scaffold. Isa itong set para sa propesyonal na produksyon na nakatuon sa pagkatuto ng adulto at sa [[professional-training|lugar ng trabaho]], hindi isang kasangkapan sa silid-aralan para sa mga mag-aaral.

Angkop ang studio sa parehong tao sa mas huling yugto, kapag scenario na kaysa dokumento ang deliverable. Humihingi ito ng source procedure, kaya isa itong kasangkapan sa lugar ng trabaho o compliance bago maging kasangkapan sa pagtuturo.

## Mga tala at pag-iingat

- **Hindi magkasundo ang mga bilang.** Sinasabi ng README badge ng aklatan at ng talahanayan ng kategorya nito na 23 prompt; 22 Markdown prompt file ang laman ng repository, at ang sariling index table nito ay humihinto sa 22.
- **Sariling pagmamapa ng may-akda ang paglalagay ng tag na theory.** Walang nagpapatunay na inilalapat ng isang prompt ang theory na pinangalanan nito. "Evidence-based" at "production-ready" ang mga pag-aangkin ng may-akda, at ang bawat output ay kailangan pa ring suriin ng subject-matter expert bago ito ilagay sa isang kurso. Ang aklatan ng animnapung theory ng studio ay ang parehong hindi pa nabalidahang pagmamapa.
- **Isang pag-aangkin ang accessibility, hindi isang audit.** Inilalarawan ang shell ng studio bilang naka-lock at sumusunod sa WCAG 2.1 AA, at walang iniulat na third-party na pagsusuri. Ituring ito bilang mas mahusay na panimulang punto kaysa pahinang isinulat ng modelo, hindi bilang talaan ng pagsunod.
- **Sa may-akda ang demo na paghahambing.** Ipinapakita ng dalawang export mula sa isang SOP ang isang passive page sa tabi ng isang action-mapped na simulation; hindi sinusukat kung mas marami ang itinuturo ng pangalawa.
- **Magkaiba ang lisensya ng dalawa.** Lisensyado ang prompt library sa ilalim ng MIT, libreng kopyahin at iangkop nang may attribution. Walang nakasaad na lisensya ang studio repository, kaya mababasa ang code nito ngunit walang lisensya para sa muling paggamit.
- **Napakabata at hindi pa nasusuri.** May isang contributor at dalawang star ang aklatan at nalikha ito noong 15 Nobyembre 2026; nalikha ang studio noong 26 Nobyembre 2026 na may walong commit at dalawang star. Walang nailathalang release para sa alinman. Ang mga bilang ng pag-adopt ay ayon sa nabasa noong 28 Nobyembre 2026.
- **Nakadepende sa modelo.** Nakasalalay sa JSON na ibinabalik ng modelo ang kalidad ng output ng studio; ang isang mali ang format na sagot at isang hindi angkop na pagpili ng theory ay parehong dumarating sa shell nang walang pagbabago.
