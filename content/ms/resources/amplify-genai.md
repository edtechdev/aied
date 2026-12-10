---
title: "Amplify GenAI"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
type: resource
summary: "Platform AI generatif perusahaan berlesen MIT daripada Vanderbilt, digunakan dalam akaun AWS institusi itu sendiri: pembantu tersuai di atas dokumen tempatan, jawapan diperkukuh capaian, perkongsian merentas organisasi, dan perakaunan kos hingga ke peringkat mesej individu."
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
translation_of: "resources/amplify-genai"
source_updated: "2026-11-13T00:25:09-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [rag, open-source, edtech-platform, governance]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Amplify [[generative-ai|GenAI]] ialah pertaruhan yang bertentangan dengan lesen seluruh kampus untuk pembantu komersial: institusi menjalankan platform itu sendiri, di dalam akaun Amazon Web Services miliknya sendiri, dan membayar apa yang digunakannya. Vanderbilt membinanya untuk komunitinya sendiri, melepaskannya di bawah MIT merentas tiga repositori, dan kini menawarkannya kepada organisasi lain sebagai alternatif kepada kontrak perusahaan yang dikenakan bayaran bagi setiap tempat duduk, dengan hujah bahawa bahagian yang mahal sepatutnya model dan bukan bilangan tempat duduk.

## Apa yang anda boleh lakukan dengannya

Pengguna membina pembantu tersuai dengan memuat naik dokumen atau menyambung sumber data, dan pembantu itu menjawab dengan [[rag|penjanaan diperkukuh capaian]] ke atas bahan tersebut dan bukan daripada latihan am semata-mata. Pembantu boleh dikongsi merentas organisasi, dirantai dalam satu perbualan, dan diberi templat prompt; platform ini juga menghasilkan fail PowerPoint dan Word, rajah dan [[visualization|visualisasi]]. Pentadbir mendapat apa yang diperlukan oleh perkhidmatan kongsi: perakaunan kos hingga ke peringkat mesej, had setiap pengguna, folder dan ruang kerja, serta SSO, semuanya dalam penggunaan yang dikawal institusi.

Keputusan reka bentuk yang paling penting bagi sebuah [[higher-ed|kolej]] ialah model perakaunan. Vanderbilt melaporkan bahawa dengan 1,300 pengguna perintis, kos bagi setiap pengguna ialah kira-kira \$3 sebulan termasuk AWS, dan bahawa separuh daripada pengguna itu menggunakan kurang daripada \$1 sebulan dalam token. Universiti itu mengemukakan angka tersebut sebagai kajian kes, bukan penanda aras yang diaudit. Pengebilan berasaskan penggunaan memberi ganjaran kepada kampus di mana golongan minoriti pengguna melakukan sebahagian besar kerja, iaitu bentuk biasa penerimaan AI, dan ia menjadikan soalan pejabat kewangan ("berapa kosnya bagi setiap pelajar?") boleh dijawab daripada log dan bukan daripada kontrak.

## Untuk siapa

IT pusat dan pejabat CIO yang sudah menjalankan beban kerja di AWS dan mahukan alternatif yang disokong komuniti kepada pembantu perusahaan komersial; fakulti yang memerlukan pembantu berasaskan bahan kursus tanpa menghantarnya ke produk pengguna sesuatu vendor; dan institusi yang mahukan satu tempat untuk melihat apa yang orang lakukan dengan model. Kerana ia digunakan dalam akaun institusi sendiri, soalan kediaman data dijawab oleh penggunaan itu dan bukan oleh janji vendor.

## Nota dan kaveat

Percuma untuk dilesenkan, bukan percuma untuk dijalankan: institusi membayar AWS dan penyedia model. Pilihan model melalui Amazon Bedrock (Anthropic, Mistral) atau OpenAI dan Microsoft Azure, dan menjalankan model tempatan sendiri tidak dilaksanakan. Projek itu menyatakan dengan jelas bahawa ia tidak dapat menyokong penggunaan individu dan merujuk organisasi kepada rakan komersial, jadi kos realistik termasuk kakitangan atau kontraktor. Ia ialah penggunaan tiga repositori (bahagian hadapan, bahagian belakang, infrastruktur) dengan puluhan bintang dan bukan ribuan, dan perbandingan kos di atas ialah pengalaman Vanderbilt sendiri dan bukan kajian terkawal. Institusi yang lebih suka menyimpan inferens pada perkakasan milik sendiri wajar melihat [MindRouter](/aied/resources/mindrouter/) dan membaca kedua-duanya bersama: Amplify ialah lapisan aplikasi di atas model vendor, MindRouter ialah gerbang di atas GPU anda sendiri.
