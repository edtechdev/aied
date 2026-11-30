---
title: "LESSON.md"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang bukas at plain-text na format para sa block-based na eLearning lesson, kasama ang isang agent skill na nagsusulat ng mga aralin, pagtatasa at buong bundle ng kurso sa format na iyon."
url: https://lesson.md/
author: "Dan Bashaw (LXD Integral)"
author_url: https://lxdintegral.com/
foundations: [learning-design]
pedagogy: [online-teaching-and-learning]
technology: [open-source, multimodal]
resource_type: [open format or specification, agent skill]
access: [free]
last_verified: "2026-09-20"
level: [higher ed]
audience: [instructional designers, curriculum designers, software developers, educational technology developers]
confidence: high
connected_resources: [id-toolbox, liascript]
connected_concepts: [learning-design, open-source, online-teaching-and-learning, multimodal, educational-technology-developers, assessment, edtech-platform]
translation_of: "resources/lesson-md"
source_updated: "2026-10-24T08:37:08-04:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang **LESSON.md** ay isang bukas na format para sa block-based na nilalamang eLearning: isang Markdown file na may YAML frontmatter at mga direktibang `:::` para sa teksto, larawan at knowledge check, nababasa ng tao at napaparso ng anumang tool. Umiiral ito dahil karaniwang nakakulong ang nilalaman ng kurso sa loob ng isang authoring tool, at dahil ang [[llm|malalaking language model]] ay makakatulong lamang sa mga araling aktuwal nilang nababasa.

## Ano ang magagawa mo rito
Sumulat ng aralin sa anumang text editor at i-import ito sa anumang tool na sumusuporta sa format, nang walang copy-paste at muling pag-format. Ang mga interaktibong bahagi — multiple-choice na knowledge check na may limitasyon sa pagtatangka at feedback sa antas ng sagot — ay ipinapahayag bilang simpleng property kaysa sa isang GUI. Ang kaakibat na `ASSESSMENT.md` sa ugat ng bundle ay nagiging markadong [[assessment|pagtatasa]] ng kurso. Nagpapadala rin ang proyekto ng isang skill na `lesson-md` na nagtuturo sa Claude, Codex o iba pang [[agentic-ai|agent]] ng format, kaya ang paglalarawan ng isang kurso sa simpleng wika ay nagbabalik ng mga aralin, pagtatasa at buong bundle.

## Para kanino ito
Para sa mga instructional designer at tagalikha ng kurso na gustong mabuhay ang kanilang nilalaman kahit magpalit ng tool, sa mga vendor ng eLearning na gustong may import at export na format na nauunawaan na ng kanilang mga user, at sa sinumang bumubuo ng AI-assisted na pagsulat sa ibabaw ng isang nababasang format. Kabilang sa mga kontribyutor si Dan Bashaw ng LXD Integral, at ang format ay may pampublikong changelog hanggang v1.8.
