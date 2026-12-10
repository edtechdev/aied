---
title: "conText"
created: "2026-12-02T21:30:00-05:00"
updated: "2026-12-09T22:45:00-05:00"
translation_of: "resources/context-aideatext"
source_updated: "2026-11-13T12:50:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: resource
summary: "Tutor pelayar percuma yang membaca foto buku nota, PDF atau teks, kemudian membimbing pelajar melaluinya secara Sokratik dalam bahasa Inggeris atau Sepanyol sambil melukis graf hidup bagi idea yang mereka hubungkan semasa bercakap."
url: https://context.aideatext.ai/?lang=en
author: "AIdeaText"
author_url: https://aideatext.ai/
resource_type: [custom app builder, ai tutor, application]
access: [free]
last_verified: "2026-11-12"
pedagogy: [socratic-method, metacognition, scaffolding]
technology: [conversational-ai, knowledge-graph, speech-and-voice-technologies]
assessment: [formative-assessment]
audience: [learners, instructors, faculty developers]
level: [k 12, higher ed]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-02"
    agent: hermes-agent
connected_concepts: [socratic-method, knowledge-graph, metacognition, scaffolding, formative-assessment, speech-and-voice-technologies]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

conText ialah demonstrasi kecil yang paling bersih bagi satu arah yang banyak diperkatakan oleh [[intelligent-tutoring|tutoran AI]] tetapi jarang dilaksanakan: model itu tidak menjawab soalan pelajar, ia mengemukakan soalan seterusnya, dan idea pelajar dilukis sebagai graf semasa mereka bercakap. Muat naik foto halaman buku nota, PDF atau teks, dan alat ini mula-mula menyatakan apa yang difahaminya, kemudian memulakan dialog [[socratic-method|Sokratik]] secara lisan. Setiap idea yang disebut pelajar muncul sebagai nod dalam [[knowledge-graph|graf pengetahuan]] hidup; tepi muncul apabila perbualan menghubungkannya, dan panel melaporkan berapa banyak idea masih belum bersambung.

## Apa yang boleh anda lakukan dengannya

Gelungnya sengaja pendek. Bahan dimasukkan (hingga 10 MB, lapan halaman PDF atau 15,000 aksara teks), tutor membacanya kembali, dan perbualan berlaku secara suara, dan laman itu menyatakan tutor tidak menggred dan tidak menulis untuk pelajar. Graf ialah artifak yang menjadikan sesi itu bernilai selepasnya: ia menunjukkan idea mana yang benar-benar dihubungkan oleh pelajar dan mana yang kekal longgar, iaitu sesuatu yang jauh lebih khusus untuk disemak daripada transkrip sembang. Sesi boleh dieksport sebagai fail XML graf dan dimuat naik semula pada hari lain untuk diteruskan, dan butang padam menghapusnya serta-merta; jika tidak, pelayan membuangnya selepas satu jam.

Gabungan itu, tutor yang menahan jawapan dan rekod visual penaakulan, berada dalam lingkungan apa yang cuba dicapai oleh [[scaffolding|perancah]] dan refleksi [[metacognition|metakognitif]], dan ia memberikan [[teacher-role|guru]] sesuatu yang konkrit untuk ditanyakan dan bukan esei siap atau nombor yang betul. Rangka kerja laman itu sendiri ialah andaian bahawa keputusan yang betul tidak lagi membuktikan pemahaman setelah [[generative-ai|AI generatif]] mampu menghasilkannya, jadi prosesnya mesti kelihatan.

## Untuk siapa ia

Pelajar yang sedang mengharungi bacaan atau set masalah dan mahu ditanya soalan dan bukan dijawab bagi pihak mereka, guru yang mahukan semakan rendah taruhan sama ada pelajar dapat menghubungkan idea, dan pembangun fakulti yang mencari contoh konkrit bukti proses. Guru mempunyai panduan selaras [[curriculum-design|kurikulum]] dalam bahasa Inggeris, Sepanyol, Portugis dan Perancis; alat itu sendiri berjalan dalam bahasa Inggeris dan Sepanyol, dan video panduan langkah demi langkah adalah dalam bahasa Sepanyol.

## Nota dan kaveat

Tiada harga atau akaun diterbitkan bagi alat yang menghadap pelajar, manakala penggunaan institusi (awan, atas premis atau hibrid) ditawarkan melalui cadangan tersuai dan satu mesyuarat; anggap "percuma" sebagai keadaan demo awam pada November 2026, bukan jaminan. Teks dan imej pergi ke perkhidmatan berhost yang dikuasakan oleh Claude, dan laman itu sendiri memberitahu pengguna supaya membuang nama, jumlah, alamat dan nama syarikat sebelum memuat naik, yang mengalihkan beban penyahkenalpastian kepada orang yang memuat naik dan bukan kepada platform. Sesi terpadam sendiri selepas sejam melainkan dieksport. Syarikat di sebaliknya juga memasarkan platform pentaksiran graf penaakulan yang lebih luas kepada institusi, dan dakwaannya tentang keupayaan membezakan graf deduktif, induktif, abduktif dan analogi datang daripada empat teks rujukan. Laman itu menyebutnya sebagai demonstrasi, dengan pengesahan berskala masih menanti.
