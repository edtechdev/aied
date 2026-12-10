---
title: "Amplify GenAI"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Ang MIT-licensed na enterprise generative AI platform ng Vanderbilt, naka-deploy sa sariling AWS account ng isang institusyon: mga custom assistant sa mga lokal na dokumento, retrieval-augmented na sagot, pagbabahagi sa buong organisasyon, at cost accounting hanggang sa indibidwal na mensahe."
url: https://www.amplifygenai.org/
source_code: https://github.com/gaiin-platform
author: "Vanderbilt University (gaiin-platform)"
author_url: https://www.vanderbilt.edu/agi/platforms/amplify/
resource_type: [developer tool, collection of tools]
access: [free]
license: "MIT"
last_verified: "2026-11-12"
technology: [generative-ai, llm, open-source, rag]
audience: [administrators, instructors, faculty developers, educational technology developers]
level: [higher ed]
connected_resources: [mindrouter]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [rag, open-source, edtech-platform, governance]
translation_of: "resources/amplify-genai"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang Amplify [[generative-ai|GenAI]] ay kabaligtarang taya kaysa sa isang lisensiya para sa buong kampus sa isang komersyal na assistant: ang institusyon mismo ang nagpapatakbo ng plataporma, sa loob ng sarili nitong account sa Amazon Web Services, at nagbabayad para sa ginagamit nito. Itinayo ito ng Vanderbilt para sa sarili nitong komunidad, inilabas sa ilalim ng MIT sa tatlong repositoryo, at ngayon ay iniaalok ito sa ibang organisasyon bilang alternatibo sa per-seat na kontrata sa enterprise, sa argumentong ang mamahaling bahagi ay dapat ang mga modelo kaysa ang bilang ng upuan.

## Ano ang magagawa mo rito

Bumubuo ang mga gumagamit ng mga custom assistant sa pamamagitan ng pag-upload ng mga dokumento o pagkonekta ng mga pinagmulan ng datos, at sumasagot ang mga assistant gamit ang [[rag|retrieval-augmented generation]] sa materyal na iyon kaysa sa pangkalahatang training lamang. Maaaring ibahagi ang mga assistant sa buong organisasyon, ikadena sa isang pag-uusap, at bigyan ng mga prompt template; gumagawa rin ang plataporma ng mga PowerPoint at Word file, diagram at [[visualization|visualisasyon]]. Nakukuha ng mga administrador ang kailangan ng isang shared service: cost accounting hanggang sa antas ng mensahe, mga limitasyon para sa bawat gumagamit, mga folder at workspace, at SSO, lahat sa isang deployment na kontrolado ng institusyon.

Ang desisyon sa disenyo na pinakamahalaga para sa isang [[higher-ed|kolehiyo]] ay ang modelo ng accounting. Iniulat ng Vanderbilt na sa 1,300 pilot user, ang gastos nito sa bawat gumagamit ay humigit-kumulang \$3 kada buwan kasama ang AWS, at kalahati ng mga gumagamit na iyon ay kumonsumo ng wala pang \$1 kada buwan sa mga token. Inilahad ng unibersidad ang mga bilang na iyon bilang case study, hindi bilang na-audit na benchmark. Ginagantimpalaan ng usage-based billing ang isang kampus kung saan ang isang minorya ng mga gumagamit ang gumagawa ng karamihan sa trabaho, na siyang normal na hugis ng pagtanggap ng AI, at ginagawa nitong masasagot mula sa mga log kaysa sa isang kontrata ang tanong ng tanggapan ng pananalapi ("magkano ito sa bawat mag-aaral?").

## Para kanino ito

Para sa central IT at mga tanggapan ng CIO na nagpapatakbo na ng mga workload sa AWS at gusto ng alternatibong sinusuportahan ng komunidad kaysa sa isang komersyal na enterprise assistant; para sa fakulti na kailangan ng mga assistant na nakabatay sa materyal ng kurso nang hindi ipinapadala ito sa consumer product ng isang vendor; at para sa mga institusyong gusto ng isang lugar kung saan makikita kung ano ang ginagawa ng mga tao sa mga modelo. Dahil naka-deploy ito sa sariling account ng institusyon, sinasagot ng deployment mismo kaysa sa pangako ng isang vendor ang tanong tungkol sa data residency.

## Mga Tala at Paalala

Libreng i-lisensiya, hindi libreng patakbuhin: ang institusyon ang nagbabayad sa AWS at sa mga provider ng modelo. Dumadaan ang pagpili ng modelo sa Amazon Bedrock (Anthropic, Mistral) o OpenAI at Microsoft Azure, at hindi ipinatupad ang pagpapatakbo ng sariling lokal na modelo. Tahasan ding sinasabi ng proyekto na hindi nito kayang suportahan ang mga indibidwal na deployment at itinuturo ang mga organisasyon sa mga komersyal na partner, kaya kasama sa makatotohanang gastos ang kawani o isang kontratista. Isa itong deployment na may tatlong repositoryo (frontend, backend, infrastructure) na may sampu-sampung star kaysa libu-libo, at ang paghahambing ng gastos sa itaas ay karanasan mismo ng Vanderbilt kaysa isang kontroladong pag-aaral. Ang mga institusyong mas gustong panatilihin ang inference sa hardware na pag-aari nila ay dapat tumingin sa [MindRouter](/aied/resources/mindrouter/) at basahin ang dalawa nang magkasama: ang Amplify ay isang application layer sa mga modelo ng vendor, ang MindRouter ay isang gateway sa inyong sariling mga GPU.
