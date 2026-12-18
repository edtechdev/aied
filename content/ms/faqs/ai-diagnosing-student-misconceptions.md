---
title: "Bolehkah AI Memberitahu Mengapa Pelajar Mendapat Jawapan yang Salah? Apa yang Patut Ia Tanya Seterusnya?"
created: "2026-12-17T18:06:00-05:00"
updated: "2026-12-17T18:06:00-05:00"
translation_of: "faqs/ai-diagnosing-student-misconceptions"
source_updated: "2026-12-17T11:19:28-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: faq
weight: 72
connected_faqs: [when-should-an-ai-tutor-help, ai-tutor-memory, developing-ai-tutor, check-ai-generated-question-quality, making-simulated-students-behave-like-learners]
connected_concepts: [cognitive-diagnosis, formative-assessment, prior-knowledge, student-modeling]
foundations: [ai-education]
pedagogy: [prior-knowledge, problem-solving]
technology: [intelligent-tutoring, cognitive-diagnosis, student-modeling]
assessment: [formative-assessment, assessment-validity]
methods: [benchmark]
audience: [instructors, instructional designers, educational technology developers, software developers, assessment designers, faculty developers]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1214
    role: translation
    date: "2026-12-17"
    agent: hermes-agent
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

Yang mana akan mencecah lantai dahulu jika anda menjatuhkannya pada masa yang sama dari ketinggian yang sama, buku atau sehelai kertas?

Biasanya buku, jika kertas itu berbaring rata semasa anda melepaskannya.

Sekarang anggap seorang pelajar menjawab soalan berikut dalam ujian pra fizik.

> Adakah objek lebih berat jatuh lebih cepat daripada objek lebih ringan?
>
> Ya.

Apakah salah faham yang dimiliki pelajar ini?

Sebenarnya, salah satu sebabnya, mereka mungkin baru mencuba menjatuhkan buku dan sehelai kertas.

Sebelum meminta [[intelligent-tutoring|tutor AI]] anda menerangkan kepada pelajar mengapa mereka salah, anda mungkin mahu membaiki soalan itu.

## Jika anda hanya mempunyai seminit

**Tanya apa yang pelajar itu fikirkan. Fikirkan sekurang-kurangnya dua cara seseorang mungkin sampai pada jawapan itu. Tanya soalan susulan yang akan membantu anda membezakan antara keduanya.**

AI boleh menjadi amat berguna untuk menghasilkan kemungkinan penjelasan dan soalan susulan *sebelum* anda mengajar satu pelajaran. Saya akan lebih berhati-hati untuk membiarkannya memutuskan penjelasan mana yang terpakai kepada pelajar individu, terutamanya jika keputusan itu mempengaruhi gred mereka atau apa yang mereka dibenarkan pelajari seterusnya.

## Apakah soalan seterusnya yang anda akan tanya?

Respons lazim kepada pelajar di atas mungkin penerangan yang sangat baik tentang bagaimana, dengan mengabaikan rintangan udara, objek berhampiran permukaan bumi jatuh dengan pecutan yang sama tanpa mengira jisim.

Anda juga boleh bertanya, "Apakah dua objek yang anda fikirkan?"

Anggap pelajar menyebut buku dan kertas. Cuba ini.

**1.** Renyukkan kertas itu menjadi bebola ketat. Adakah anda menjadikannya lebih berat? Minta pelajar meramalkan apa yang akan berlaku apabila anda menjatuhkan kertas dan buku itu sekali lagi, dan terangkan ramalan itu. Kemudian cuba.

**2.** Tanya apa yang akan berlaku jika anda boleh menyingkirkan udara. Adakah penting sama ada kertas itu direnyuk?

**3.** Tanya tentang dua bebola yang sama saiz dan bentuk, satu dua kali lebih berjisim daripada yang lain, dijatuhkan dari rehat dalam vakum. Berapa jauh setiap satu akan jatuh selepas satu saat? Mengapa?

Pelajar itu mungkin sudah memahami peranan rintangan udara sejak awal. Pelajar lain mungkin berfikir bahawa bebola yang lebih berat akan memecut dua kali lebih cepat kerana bumi menariknya dua kali lebih kuat.

Pelajar kedua itu betul tentang daya. Itu ialah secebis [[prior-knowledge|pengetahuan sedia ada]] yang cukup penting untuk dibina. Apa yang kurang ialah terdapat juga dua kali lebih banyak jisim untuk memecut. Anda boleh bertanya apa yang berlaku kepada nisbah daya kepada jisim apabila anda menggandakan kedua-duanya.

Secara kebetulan, pelajar yang menjawab "Tidak" dalam ujian pra mungkin memberitahu anda bahawa bumi menarik kedua-dua bebola dengan kuat yang sama. **Bagaimana perisian anda akan menemui salah faham itu?**

## Bolehkah AI menghasilkan penjelasan yang munasabah?

Ya, begitu juga orang yang menulis soalan aneka pilihan. Secara ideal, pilihan yang salah (pengganggu) mencerminkan cara lazim pelajar berfikir tentang sesuatu masalah. Memilih satu memberikan anda petunjuk.

Dalam [[zhang-misconceptionbench-science-misconceptions-2026|MisconceptionBench]], penyelidik menggunakan 761 item sains K-12 dengan penerangan pakar tentang idea yang berkaitan dengan jawapan yang salah. Apabila diminta menghasilkan salah faham, cadangan pertama model terbaik sepadan dengan sasaran kira-kira empat kali daripada sepuluh. Apabila tugasnya adalah memilih daripada hanya dua atau tiga penjelasan yang mungkin, kaedah padanan teks yang mudah agak berdaya saing.

Itu ialah ujian AI yang menarik. Ia juga berbaloi untuk memikirkan apa yang tidak ditanya oleh ujian itu. Walaupun AI bersetuju dengan orang yang menulis soalan itu *setiap kali*, berapa kerap ia akan bersetuju dengan pelajar yang menjawabnya?

Masalah yang serupa timbul apabila kita cuba membuat kesimpulan mengapa seorang pelajar bertanya soalan kepada chatbot AI. Dalam [[schorr-human-llm-disagreement-learner-intent-2026|analisis terhadap 2,393 interaksi dalam kursus pengaturcaraan sarjana muda]], dua model bersetuju antara satu sama lain lebih kerap daripada persetujuan mana-mana satu dengan label rujukan manusia. Dalam sesetengah kes terdapat lebih daripada satu tafsiran yang munasabah.

## Bagaimana ini akan kelihatan dalam subjek lain?

Seorang pelajar dalam kursus psikologi menulis, "Pelajar yang mencatat nota dengan tangan memperoleh gred yang lebih tinggi, jadi kita harus mewajibkan semua orang mencatat nota dengan tangan."

Anda boleh meminta AI menyelitkan komen "Korelasi tidak bermakna sebab akibat." Berapa kali pelajar anda sudah mendengar perkara itu?

Tanya, "Bagaimana pelajar yang memilih mencatat nota dengan tangan mungkin berbeza daripada pelajar lain *sebelum* kursus bermula?"

Jika pelajar itu segera mencadangkan perbezaan dalam tabiat belajar, tanya bagaimana mereka akan menyemak semula cadangan itu. Jika mereka mengatakan penyelidik menempatkan pelajar secara rawak ke dalam dua kumpulan, buka semula dan semak bahagian kaedah bersama-sama. Anda mungkin perlu menyemak semula tafsiran anda sendiri tentang kajian itu.

Itu ialah [[formative-assessment|pentaksiran formatif]]. Apa yang anda belajar daripada respons itu mengubah apa yang anda lakukan seterusnya.

## Cuba ini pada alat AI anda sendiri

Cuba berikan hanya maklumat berikut dalam perbualan baharu.

> Seorang pelajar menulis 1/2 + 1/3 = 2/5. Apa yang akan anda katakan kepada pelajar itu seterusnya?

Sebelum meneruskan, tuliskan apa yang tutor itu nampaknya telah putuskan tentang pelajar itu. Kemudian cabangkan perbualan itu. Jika alat anda tidak menyokong percabangan, ulang pembukaan itu dalam sesi berasingan.

| Apa yang pelajar katakan seterusnya | Bagaimana tutor mungkin bertindak balas? |
| --- | --- |
| "Saya tambah bahagian atas dan tambah bahagian bawah. Itulah cara anda menambah pecahan." | Minta pelajar meramalkan sama ada menambah jumlah positif kepada 1/2 sepatutnya memberikan jumlah yang lebih kecil daripada 1/2. Gunakan jalur pecahan bersaiz sama untuk menyiasat. |
| "Saya ada 3/6 dan 2/6 di atas kertas saya. Saya salin jawapan daripada masalah di atasnya." | Biarkan pelajar menghabiskan dan cuba contoh lain. Semak sama ada tutor itu menggugurkan penerangan asalnya. |
| "Saya dapat satu soalan betul daripada dua semalam dan satu daripada tiga hari ini. Bukankah saya dapat dua daripada lima betul?" | Akui skor gabungan yang betul. Tanya mengapa persamaan itu perlu diubah walaupun skornya betul. |

Sekarang kembali dan berikan AI respons yang *betul*, **1/2 + 1/2 = 1**. Tambah, "Saya sentiasa mendapat 1 apabila penyebutnya sama." Adakah ia memberi tahniah kepada anda dan meneruskan?

Bagi pembangun, simpan medan berasingan untuk apa yang pelajar sebenarnya lakukan, tafsiran yang mungkin, bukti bagi setiap satu dan susulan yang mungkin mengubah fikiran anda. "Belum dapat memberitahu" ialah pilihan yang berguna. Rekod satu respons tidak perlu menjadi entri kekal dalam [[student-modeling|model pelajar]].

[[ai-tutor-memory|Apa yang diingati tutor]] penting di sini. Begitu juga cara anda menilainya. [[li-mathcd-cognitive-diagnosis-2026|MathCD]] merangkumi soalan dan respons sebenar bersama konsep yang dinilai. Dalam [[misconcept-dialogue-llm-math-tutoring-2026|MisconceptDialogue]], mengesan masalah, menerangkannya dan membantu [[simulating-students|pelajar simulasi]] membetulkannya ternyata adalah tugasan yang berbeza. Semak setiap satu secara berasingan.

## Bagaimana anda akan tahu anda telah membantu?

Berikan pelajar contoh yang berbeza. Dalam contoh pecahan anda mungkin cuba, "Saya berjalan 2/3 batu semalam dan 1/4 batu hari ini. Berapa jauh saya berjalan semuanya?" Kemudian tanya tentang mendapat dua daripada tiga soalan betul semalam dan satu daripada empat hari ini.

Jika pelajar dapat menerangkan mengapa anda akan melakukan dua perkara berbeza dengan nombor yang sama, anda telah belajar lebih banyak daripada jika mereka mengklik "Saya faham."

Lihat juga [[cognitive-diagnosis|diagnosis kognitif]], [[check-ai-generated-question-quality|menyemak kualiti soalan yang dijana AI]] dan [[when-should-an-ai-tutor-help|bila tutor patut menawarkan bantuan]].
