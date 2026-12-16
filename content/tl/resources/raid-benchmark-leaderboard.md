---
title: "Leaderboard ng RAID Benchmark"
created: "2026-11-30T15:47:39-05:00"
updated: "2026-11-30T15:47:39-05:00"
type: resource
summary: "Isang pampublikong leaderboard ng mga AI-text detector na iniiskor sa RAID, isang benchmark na ginawa upang subukan ang tibay laban sa mga modelo, domain, setting ng decoding at pag-atakeng adversarial."
url: https://raid-bench.xyz/leaderboard
author: "Liam Dugan and the RAID team (University of Pennsylvania)"
resource_type: [research collection, dataset or benchmark]
access: [free]
last_verified: "2026-11-17"
assessment: [ai-detection, academic-integrity]
audience: [researchers, administrators, instructors]
level: [higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-11-30"
    agent: hermes-agent
connected_concepts: [ai-detection, academic-integrity, benchmark]
translation_of: "resources/raid-benchmark-leaderboard"
source_updated: "2026-11-17T13:05:00-05:00"
translation_note: "Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita."
---

*Awtomatikong salin ng makina ito ng pahinang Ingles at hindi pa nasusuri ng katutubong tagapagsalita.*

Ang RAID ang benchmark sa likod ng karamihan sa mga seryosong pag-aangkin tungkol sa [[ai-detection|AI-text detection]], at ang leaderboard nito ang lugar para tingnan kung nakakaligtas ba ang nailathalang kawastuhan ng isang detector sa pagbabago ng modelo, domain, setting ng decoding o sinadyang pag-atake. Iniiskor ang mga entry sa test set at maaaring magsumite ang sinumang sumusunod sa proseso ng pagsusumite ng repositoryo.

## Ano ang magagawa mo rito

Mag-filter ayon sa domain — abstract, aklat, balita, tula, resipi, Reddit, review, wiki — ayon sa estratehiya ng decoding (greedy o sampling), ayon sa parusa sa pag-uulit, at ayon sa pag-atakeng adversarial, kasama ang whitespace, homoglyph, pagpapalit ng kasingkahulugan, paraphrase, zero-width space at pagtatanggal ng artikulo. Pagkatapos ay ihambing ang isang detector sa mga sukatan: AUROC, TPR sa 5% na false-positive rate, at TPR sa 1%.

Ang set ng filter na iyon ang punto. Ang isang detector na malapit sa 1.000 ang iskor sa pinagsama-samang bilang ay maaaring bumagsak kapag naparaphrase na ang teksto o nagbago ang pinagmulang modelo, at nakikita mo sa leaderboard ang pagbagsak bago magtaya ang isang institusyon ng kasong [[academic-integrity|maling gawi]] dito. Ang hanay ng 1% na false-positive ang pinakamahalaga sa edukasyon, dahil sa sukat ng institusyon, ang 1% na rate ng pagkakamali ay nangangahulugan ng daan-daang mag-aaral na maling naakusahan.

## Para kanino ito

Para sa mga mananaliksik na nagtatasa ng mga pamamaraan ng deteksyon, sa mga administrador na nagsusulat ng patakarang maaaring sumangguni sa isang detector, at sa mga instruktor na gustong makakuha ng konkretong sagot sa "matetektahan ba ito?" bago sabihin iyon sa isang syllabus.

## Mga tala at pag-iingat

Sinusukat ng benchmark ang deteksyon ng tekstong nalikha ng makina, hindi ang maling gawi: ang mag-aaral na gumamit ng AI sa pagpaplano, pagbabalangkas o pagrerebisyon ay gumagawa ng tekstong hindi idinisenyo ang mga detector upang mahuli, at ang mag-aaral na [[language-learning|nagsusulat sa ikalawang wika]] ay kilalang panganib sa false-positive na hindi maipapakita ng isang leaderboard. Ang RAID ay isang artifact ng pananaliksik na pinapanatili ng isang pang-akademikong pangkat; sinusubaybayan ng saklaw ang mga generator model sa test set nito, kaya maaaring kulang ang representasyon ng mga bagong modelo hangga't hindi naisasariwa ang benchmark. Niraranggo ng leaderboard ang mga detector, hindi ang mga gawi ng kanilang vendor sa paghawak ng datos, at walang sinasabi ang mataas na AUROC tungkol sa kung legal o etikal bang isumite ang gawain ng mag-aaral sa serbisyong iyon sa iyong hurisdiksyon.
