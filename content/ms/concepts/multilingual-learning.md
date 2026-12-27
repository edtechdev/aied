---
connected_resources: [mglearn]
title: Pembelajaran Berbilang Bahasa
created: "2026-12-14T14:30:00-05:00"
updated: "2026-12-14T14:30:00-05:00"
translation_of: "concepts/multilingual-learning"
source_updated: "2026-12-13T10:20:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
technology: [llm]
ethics: [culturally-relevant-pedagogy, digital-divide, equity-in-ai-education, global-south, inclusive-learning, multilingual-learning]
discipline: [language learning]
confidence: medium
connected_concepts: [differential-effects-across-learner-groups, language-learning, llm, equity-in-ai-education, global-south, digital-divide, culturally-relevant-pedagogy, inclusive-learning, generative-ai]
connected_articles: [ai-scoring-language-bias-physics, bilingual-llm-lecture-companion-srl-2026, bush-quadrilingual-code-switching-conversational-ai-2026, genai-chatbots-language-learning-affordances-review-2026, iks-instruct-dataset-indian-knowledge, kutti-ai-voice-first-learning-companion, llm-comparative-judgment-writing-screening-2026, llm-cultural-relevance-k12, multilingual-adaptive-learning-nigeria-2026, scaffolding-critical-engagement-genai-minority-students, structural-silence-underrepresented-language-ai-2026, wang-lote-teachers-generative-ai-engagement-2026, xiao-k12-teachers-genai-cultural-distance-2026, broughton-ai-coaching-teacher-efficacy-multilingual-2026, bakken-writing-communities-driven-cross-linguistic-2026, paul-theory-practice-human-synergy-ethical-2026, wan-digital-scaffolding-minority-language-learners-2026, cantero-sandoval-bakhtinian-framework-multilingual-writing-2026]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
contributors: [editor]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> Pembelajaran berbilang bahasa dalam pendidikan AI menyentuh cara [[ai-technologies|teknologi]] pendidikan dan sistem berasaskan LLM menyokong pelajar merentas bahasa, dialek dan konteks linguistik sumber rendah — serta risiko pengecualian linguistik apabila sistem AI dibina terutamanya untuk bahasa dominan.

## Soalan untuk difikirkan

- Kebanyakan model AI dilatih terutamanya pada bahasa sumber tinggi seperti bahasa Inggeris. Jika anda berfikir, belajar atau ditaksir dalam bahasa yang berbeza, bagaimanakah itu mungkin merugikan anda secara sistematik — walaupun alat itu kelihatan 'berfungsi' dalam bahasa Inggeris?
- Apakah yang dituntut oleh ekuiti sebenar melebihi sekadar menterjemah kandungan AI ke bahasa lain?
- Pentaksiran automatik boleh mempamerkan bias bahasa, menghukum penutur bukan asli walaupun bagi penaakulan yang sama. Jika anda melaksanakan pemarkahan AI, apakah yang akan anda semak untuk memastikan ia adil merentas bahasa dan bukannya hanya tepat dalam satu bahasa?
- Bahasa sumber rendah boleh dilayani dengan [[llm-training-and-fine-tuning|penalaan halus]] model pada korpus yang terpilih, walaupun di bawah kekangan perkakasan yang praktikal. Apakah trade-off yang anda jangkakan antara kecekapan dan sejauh mana model itu menangani bahasa sumber rendah dengan setia?
- AI berbilang bahasa mesti melangkaui terjemahan untuk mencerminkan pedagogi yang relevan secara budaya — kandungan yang sesuai dari segi bahasa *dan* konteks. Bagaimanakah kandungan yang diterjemah dengan sempurna masih boleh gagal kepada pelajar jika ia mengabaikan konteks dan budaya tempatan?

## Pengenalan

Pembelajaran berbilang bahasa menyentuh pendidikan bagi pelajar yang belajar atau berfikir dalam bahasa selain bahasa dominan, dan ia merupakan dimensi ekuiti teras AI dalam pendidikan: [[generative-ai|AI generatif]] dilatih dan ditala secara besar-besaran pada bahasa sumber tinggi, yang boleh merugikan semua orang lain secara sistematik. Tema ini merentas kerja teknikal (menyesuaikan model kepada bahasa sumber rendah dan korpus dialek, [[rag|perolehan semula]] dalam bahasa bukan dominan), kebimbangan pedagogi ([[culturally-relevant-pedagogy|pengajaran berpaksikan tempatan]]), dan ekuiti struktur (siapa yang boleh mengakses AI pendidikan yang berguna sama sekali) — yang menjadikannya tidak terpisah daripada [[digital-divide|jurang digital]] dan [[equity-in-ai-education|ekuiti]].

## Gambaran keseluruhan

Pembelajaran berbilang bahasa ialah dimensi ekuiti teras [[ai-education|AI dalam pendidikan]]. AI generatif dan [[llm|LLM]] dilatih dan ditala secara besar-besaran pada bahasa sumber tinggi, yang boleh merugikan pelajar yang belajar atau berfikir dalam bahasa lain secara sistematik. Tema ini merentas cabaran teknikal (menyesuaikan model kepada bahasa sumber rendah, korpus dialek, [[rag|RAG]] dalam bahasa bukan dominan), kebimbangan [[pedagogy|pedagogi]] (pengajaran yang relevan secara budaya dan berpaksikan tempatan), dan ekuiti struktur (siapa yang mendapat akses kepada AI pendidikan yang berguna sama sekali).

## Pendekatan teknikal

- **Penalaan halus untuk bahasa sumber rendah:** Nwogo et al. (2026) [[multilingual-adaptive-learning-nigeria-2026|menala halus LLM yang telah disesuaikan dengan arahan pada korpus Pidgin Nigeria yang terpilih]] dalam platform [[adaptive-learning|pembelajaran adaptif]], dan menganalisis secara sistematik trade-off kuantisasi (4/5/8-bit) antara kesetiaan semantik dan kecekapan pengiraan — menunjukkan bahawa bahasa sumber rendah boleh dilayani dengan kekangan perkakasan yang praktikal. Lihat juga [[bilingual-llm-lecture-companion-srl-2026|rakan kuliah LLM dwibahasa]] untuk [[self-regulated-learning|pembelajaran kawal selia kendiri]].
- **Ekuiti korpus dan data:** membina korpus terpilih (contohnya Pidgin Nigeria, sistem pengetahuan India melalui [[iks-instruct-dataset-indian-knowledge|IKS-Instruct]]) ialah strategi berulang untuk membolehkan output model dalam bahasa pelajar sendiri.
- **[[speech-and-voice-technologies|Suara-dahulu]] dan konteks lisan:** [[kutti-ai-voice-first-learning-companion|rakan pembelajaran suara-dahulu]] dan [[structural-silence-underrepresented-language-ai-2026|analisis kesenyapan struktur]] menangani konteks di mana AI berasaskan teks gagal kepada penutur bahasa yang kurang terwakili.

## Ekuiti dan pedagogi

AI berbilang bahasa mesti melangkaui terjemahan untuk mencerminkan [[culturally-relevant-pedagogy|pedagogi yang relevan secara budaya]] — menghasilkan kandungan yang sesuai dari segi bahasa dan konteks. Kajian tentang [[llm-cultural-relevance-k12|relevan budaya LLM dalam K-12]] dan [[scaffolding-critical-engagement-genai-minority-students|penglibatan kritis dengan GenAI dalam kalangan pelajar minoriti]] menunjukkan bahawa penjajaran linguistik dan budaya menentukan sama ada pelajar benar-benar mendapat manfaat. Jika tidak ditangani, bias monolingual dalam AI mendalamkan [[digital-divide|jurang digital]] dan melemahkan [[equity-in-ai-education|ekuiti]] merentas [[global-south|Global Selatan]].

Satu audit terhadap prinsip AI berkaitan pendidikan di 28 universiti Australia mendapati tiada satu pun daripada 28 itu menangani pelajar daripada latar belakang bukan penutur bahasa Inggeris. Satu-satunya sebutan tentang bahasa ialah penggunaan yang dibenarkan di Edith Cowan dan larangan terjemahan AI di Bond, yang meninggalkan persoalan itu kepada kursus individu dan bukannya kepada prinsip institusi ([[gu-cultural-sensitivity-ai-principles-2026|Gu, 2026]]).

Translanguaging ialah satu kemampuan yang ditambahkan oleh [[conversational-ai|chatbot]] generatif dan yang tidak dimiliki alat bahasa terdahulu. Dalam [[meta-analysis-systematic-review|tinjauan sistematik]] terhadap 24 kajian, pelajar meminta frasa dan penjelasan berkonteks dalam bahasa mereka sendiri sebagai jambatan ke bahasa sasaran — satu penggunaan yang dikelaskan oleh penyemak sebagai sub-kemampuan baharu dan bukannya yang dibungkus semula ([[genai-chatbots-language-learning-affordances-review-2026|Lopez & Arabadzhy (2026)]]).

Kos bahasa dalam pengenalan alat boleh diukur: [[zangari-student-created-ai-agents-codesigned-instruction-2026|Zangari et al. (2026)]] mendapati pelajar yang mempelajari bahasa Inggeris menghabiskan masa yang jauh lebih lama pada tutorial membina agen berperancah berbanding penutur asli, manakala tugasan reka bentuk terbuka tidak menunjukkan perbezaan.

Bahasa Inggeris mendominasi walaupun di tempat empat bahasa digunakan setiap hari. Dalam kalangan 42 pelajar di Curaçao dan Aruba, dua pertiga menamakan bahasa Inggeris sebagai bahasa pilihan mereka untuk AI, dan hanya sesi GPT beralih ke arah Papiamentu apabila perbualan beralih kepada hal tempatan ([[bush-quadrilingual-code-switching-conversational-ai-2026|Bush et al. (2026)]]).

**Bahasa yang tidak disokong ialah dinding struktural, bukan masalah gesaan.** Dalam temu bual dengan 30 guru K-12 di Afrika Selatan, Taiwan dan Amerika Syarikat, lapan tidak dapat memperoleh output Sepedi, Sesotho atau Afrikaans yang boleh digunakan, dan seorang guru Taiwan tidak dapat memperoleh sama sekali mana-mana daripada dua bahasa tempatan ([[xiao-k12-teachers-genai-cultural-distance-2026|Xiao et al. (2026)]]). Penulis menamakan jurang antara repertoir budaya lalai model dan tuntutan bilik darjah sebagai **jarak budaya** dan menggrednya mengikut usaha yang dibelanjakan guru dan sama ada usaha itu menghasilkan output yang boleh digunakan. Suntingan kecil menandakan jarak rendah, gesaan semula yang berterusan menandakan jarak pertengahan, dan bahasa yang tiada, pengetahuan yang tidak didigitalkan serta penapis kandungan menandakan jarak tinggi, yang tidak dapat ditutup oleh usaha guru. Jarak terikat pada tugasan dan bukannya pada alat atau budaya, jadi guru yang sama berada pada beberapa tahap.

## Bias pentaksiran

Kebimbangan berbilang bahasa juga mempengaruhi [[automated-assessment|pentaksiran automatik]]: [[ai-scoring-language-bias-physics|pemarkahan AI boleh mempamerkan bias bahasa]] (contohnya dalam [[physics-education|fizik]]), menghukum penutur bukan asli. Memastikan alat pentaksiran adil merentas bahasa ialah sebahagian daripada [[assessment-validity|kesahan pentaksiran]].

Pertimbangan perbandingan berasaskan LLM ialah kes di mana bias mengikut garis dasar manusia dan bukannya model: skor bagi penulisan informatif Gred 3–6 bertumpu dengan [[rubrics|rubrik]] penyelidik (r = .59–.73) dan menunjukkan pola bias ramalan bagi pelajar berbilang bahasa yang serupa dengan pemarkahan manusia, tanpa bukti bahawa keupayaan atau kos model yang lebih tinggi memperbaiki kesahan ([[llm-comparative-judgment-writing-screening-2026|Mercer & Reed (2026)]]).

## Implikasi untuk pengajar dalam konteks berbilang bahasa

- **Luaskan AI kepada bahasa pelajar sendiri, bukan hanya bahasa Inggeris.** Tala halus atau konfigurasikan model untuk bahasa sumber rendah dan bukan dominan ([[multilingual-adaptive-learning-nigeria-2026|platform Pidgin Nigeria]]) dan bukannya memaksa alat bahasa Inggeris semata-mata; pasangkan AI dengan [[rag|RAG]] dan korpus tempatan seboleh mungkin.
- **Lindungi pentaksiran daripada bias bahasa.** [[ai-scoring-language-bias-physics|Pemarkahan AI]] boleh menghukum penutur bukan asli — gunakan penilaian yang peka bahasa atau dimoderasi manusia untuk melindungi [[assessment-validity|kesahan pentaksiran]] dan [[equity-in-ai-education|keadilan]].
- **Cerminkan budaya dan konteks, bukan hanya terjemahan.** AI berbilang bahasa mesti melangkaui terjemahan kepada [[culturally-relevant-pedagogy|pedagogi yang relevan secara budaya]] — hasilkan kandungan yang sesuai dari segi bahasa dan konteks ([[llm-cultural-relevance-k12|relevan budaya K-12]]).
- **Pasangkan AI dengan struktur sokongan berbilang bahasa.** Gunakan mod suara-dahulu dan lisan ([[kutti-ai-voice-first-learning-companion|rakan suara-dahulu]]) di mana AI berasaskan teks gagal, dan sokong [[self-regulated-learning|pengawalseliaan kendiri]] dalam konteks dwibahasa ([[bilingual-llm-lecture-companion-srl-2026|rakan kuliah dwibahasa]]).
- **Perhatikan jurang digital.** Bias monolingual dalam AI mendalamkan [[digital-divide|jurang digital]] dan melemahkan akses merentas [[global-south]] — rancang infrastruktur dan akses yang saksama seiring dengan pilihan alat.

- **Kerja adaptif itu jatuh kepada guru.** [[wang-lote-teachers-generative-ai-engagement-2026|Wang, Ding & Liu (2026)]] mendapati guru universiti bahasa selain bahasa Inggeris menyesuaikan gesaan, membetulkan bahasa model, mengkontekstualkan semula kandungan secara budaya dan bertukar alat sebagai perkara biasa. Kerja itu dikenakan oleh hierarki linguistik dan bukannya oleh kecekapan digital yang lemah, dan ia tidak kelihatan dalam statistik penggunaan yang hanya mengira sama ada alat itu digunakan.

## Salah faham lazim

- **"Bahasa sasaran patut mendominasi dari hari pertama."** Dalam **tinjauan sistematik terhadap 24 kajian**, pelajar meminta **frasa dan penjelasan berkonteks dalam bahasa mereka sendiri sebagai jambatan ke bahasa sasaran** — satu penggunaan yang dikelaskan oleh penyemak sebagai sub-kemampuan yang benar-benar baharu dan bukannya jalan pintas. Sokongan bahasa ibunda berfungsi sebagai [[scaffolding|perancah]], bukan sebagai pengelakan.
- **"Pentaksiran bahasa AI berat sebelah terhadap penulis berbilang bahasa."** Di sini bias mengikut **garis dasar manusia dan bukannya model**: pertimbangan perbandingan berasaskan LLM pada **penulisan informatif Gred 3-6 yang bertumpu dengan rubrik penyelidik (r = .59-.73)** dan menunjukkan pola yang sama seperti yang ditunjukkan oleh penilai manusia. Itu bukan bukti keadilan secara mutlak — ia bukti bahawa model itu tidak memperkenalkan herotan baharu di atas yang sedia ada.
- **"Output berkualiti terjemahan ialah bahagian yang berguna."** Penggunaan jambatan itu bersifat penjelasan dan bersituasi, bukan pengganti. Alat yang menggantikan penghasilan pelajar sendiri menyingkirkan amalan yang dimaksudkan untuk dibolehkan oleh jambatan itu.
