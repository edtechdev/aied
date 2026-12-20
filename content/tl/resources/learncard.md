---
title: "LearnCard"
created: "2026-12-13T14:50:00-05:00"
updated: "2026-12-16T20:53:48-05:00"
type: resource
summary: "Isang open-source na wallet, SDK at network para sa W3C Verifiable Credentials, may CLI at agent skill para sa pag-isyu ng badge at isang MCP connector na nagpapahintulot sa Claude o ChatGPT na basahin ang credential ng mag-aaral at i-save ang session summary pabalik bilang verifiable record."
url: https://learncard.com/
source_code: https://github.com/learningeconomy/LearnCard
author: "Learning Economy Foundation"
author_url: https://www.learningeconomy.io/
resource_type: [application, developer tool, agent skill]
access: [free]
license: "MIT (LearnCard SDK and app)"
last_verified: "2026-12-13"
foundations: [learner-identity]
technology: [open-source, edtech-platform]
audience: [learners, instructors, administrators, software developers]
level: [k 12, higher ed]
confidence: high
translation_of: resources/learncard
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
source_updated: "2026-12-16T03:20:22-05:00"
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-16"
    agent: hermes-agent
connected_concepts: [learner-identity, open-source, edtech-platform]
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

**LearnCard** ang open-source na pagtatangka ng Learning Economy Foundation sa isang [[learner-identity|lifelong learning record]] na sumusuporta sa [[lifelong-learning|panghabambuhay na pagkatuto]] na hawak ng mag-aaral kaysa ng institusyon: isang wallet app sa web, iOS at Android kasama ang isang SDK at network para sa pag-isyu ng W3C Verifiable Credentials, kadalasan Open Badges 3.0, kaya ang badge na nakuha sa isang sistema ay maaaring ma-verify sa iba nang hindi tumatawag sa issuer.

## Ano ang magagawa mo rito

**Mag-isyu ng credential sa sinumang may email address.** Ang flow ay issuer → credential → holder → verifier. Naghahatid ang `send()` sa isang profile, isang DID, o isang email o telepono sa pamamagitan ng Universal Inbox na nagbibigay sa tatanggap ng claim link; kapag na-claim, ang credential ay iniimbak nang naka-encrypt sa ilalim ng DID na kontrolado ng holder. Maaaring markahan ng issuer ang status ng credential ngunit hindi niya maaabot ang kopya ng datos ng holder.

**Bigyan ang AI assistant ng aktwal na record ng mag-aaral.** Ang MCP connector sa `https://mcp.learncard.ai/` ay nagpapahintulot sa Claude (Pro o mas mataas) o ChatGPT (Plus o mas mataas) na basahin ang credential ng mag-aaral nang may pahintulot, kaya ang tutoring ay makakabuo sa kung ano ang napatunayan nang nagawa ng tao — at maaaring i-save ang session summary pabalik bilang verifiable credential. Inaaprubahan ng mag-aaral ang access sa pagkonekta at maaaring idiskonekta ito.

**Bumuo gamit ito mula sa isang agent.** Ang `npx @learncard/cli skill install` ay nagsusulat ng LearnCard skill sa isang Claude Code, Cursor o Codex project, at ipinapalathala ng docs ang `llms.txt`, `llms-full.txt` at anumang pahina bilang `.md`. Nagbabalik ang CLI ng isang JSON line kada command, tumatanggi sa mga write na walang `--write`, at walang kalabuan ang gabay sa agent: manatili sa `--network staging`, huwag kailanman mag-prompt, huwag kailanman i-print ang seed.

**Gamitin ang [[open-source|open-source]] na bahagi nang wala ang naka-host.** Ang wallet, SDK at network component ay nasa isang MIT repository; ang kapatid na platform, LearnCloud, ay isang naka-host na LER service.

## Para kanino ito

Mga registrar, program designer at [[edtech-platform|platform]] team na gustong ng portable micro-credential; mga developer na bumubuo ng tutor o dashboard sa record ng mag-aaral; mga mag-aaral na gustong ng isang wallet sa mga paaralan, club at employer.

## Mga tala at pag-iingat

Ang mga feature na nakaharap sa AI ay nakasalalay sa bayad na chat tier, at binabasa ng connector ang wallet kung pinapayagan ito ng mag-aaral. Ang production issuing ay isang aksyon sa totoong mundo: sinasabi ng agent docs na hindi na maibabalik ang isang send, at ang seed sa `.env` ng isang folder ang buong awtoridad ng issuer, kaya ang staging-first na tuntunin ng CLI ay hindi seremonya. Matagal nang mababa ang pagtanggap sa digital badge, at ang isang standard na format ay lumulutas sa verification, hindi sa kung may magbe-verify.

Pinapatakbo ng parehong foundation ang LearnCloud, ScoutPass (wallet ng World Scouting, na sinasabi nitong nag-isyu ng mahigit 70,000 badge sa unang linggo nito), SuperSkills! kasama ang LEGO Foundation, Metaversity, Skills Bridge, at ang Internet of Education.

## Mga kaugnay na konsepto

- [[learner-identity]]
- [[open-source]]
- [[edtech-platform]]
