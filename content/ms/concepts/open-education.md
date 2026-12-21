---
title: "Pendidikan Terbuka"
created: "2026-12-14T13:54:02-05:00"
updated: "2026-12-14T13:54:02-05:00"
translation_of: "concepts/open-education"
source_updated: "2026-11-22T12:10:00-05:00"
translation_note: "Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli."
type: concept
technology: [open-source, generative-ai]
pedagogy: [active-learning, collaborative-learning]
foundations: [curriculum-design]
institutions: [educational-policy-ai, governance]
ethics: [equity-in-ai-education]
audience: [instructors, administrators, policymakers, curriculum designers]
level: [higher ed, adult learning]
confidence: high
connected_resources: [okstate-ai-oer-case-studies-doers-2026]
contributors: [editor]
ai_assist:
  - model: deepseek/deepseek-v4.1-flash-1017
    role: translation
    date: "2026-12-13"
    agent: hermes-agent
connected_concepts: [open-source, legal-issues-and-risks, regulation, generative-ai, educational-policy-ai, governance, equity-in-ai-education, curriculum-design, active-learning, collaborative-learning, authentic-assessment, sustainability, global-south, ai-literacy, digital-divide, accessibility, change-management]
connected_articles: [beznosko-local-ai-rag-physics-oer-2026, powell-chatbot-enhanced-oer-composition-2026, jordan-faculty-ai-oer-creation-2025, tlili-double-edged-sword-oer-generative-ai-2026, atenas-oer-digital-public-goods-2026, deimann-rethinking-openness-ai-2026, clinton-lisell-open-pedagogy-ai-tools-2026, duan-open-educational-practices-evolution-2026, guo-teachers-ai-literacy-open-education-practices-2026, rodes-paragarino-oer-generative-ai-framework-2026, gonzalez-miy-active-learning-mentoring-ai-oer-2026, ryu-developing-ai-literacy-oer-2026, ahmadfard-interactive-oer-review-2026, patino-ai-international-cooperation-open-education-2026, peng-personalized-recommendation-oer-2026, panda-editorial-digital-transformation-open-education-2026, salhab-integrating-generative-open-educational-practices-2026, bachtiar-personalized-learning-distance-education-impact-2026]
---

*Ini terjemahan mesin bagi halaman bahasa Inggeris, belum disemak oleh penutur asli.*

> **Pendidikan Terbuka** — gerakan dan amalan mengajar dengan kandungan berlesen terbuka, serta pedagogi yang menganggap pelajar sebagai pengeluar kandungan itu dan bukan pengguna semata-mata. Dua artifaknya ialah sumber pendidikan terbuka dan tugasan pedagogi terbuka; lesennya ialah yang menjadikan penggunaan semula sah di sisi undang-undang, dan dakwaannya ialah kedua-duanya menurunkan kos dan meluaskan kepengarangan. [[generative-ai|AI generatif]] kini menekan ketiga-tiganya: ia meruntuhkan kos menghasilkan kandungan, ia mengaburkan siapa pengarang sumber yang diadun semula, dan ia memberi institusi alternatif murah kepada harta bersama yang mereka diminta membiayai.

## Soalan untuk difikirkan

- Jika sesuatu model boleh mendraf satu unit kursus dalam beberapa minit, apakah yang masih mewajarkan lesen, jejak atribusi dan proses semakan yang dibawa oleh kandungan terbuka?
- Sesuatu sumber boleh terbuka dari segi lesen tetapi tertutup dalam amalan: failnya boleh dimuat turun tetapi kursus di sekelilingnya mengandaikan makmal, bahasa atau sambungan yang tiada pada pelajar. Keterbukaan yang mana satu anda ukur apabila anda melaporkan penerimaan?
- Pedagogi terbuka meminta pelajar menerbitkan kerja mereka. Siapa yang memiliki apa yang pelajar hasilkan dengan alat generatif, siapa yang memberi persetujuan untuk pelepasannya, dan siapa yang menanggung kos apabila ia salah?
- [[teacher-role|Guru]] yang memiliki [[ai-literacy|literasi AI]] meramalkan [[pedagogy|amalan pengajaran]] terbuka, tetapi hubungan itu melemah apabila sokongan institusi meningkat. Apakah implikasi penyongsangan itu terhadap program latihan yang dibina atas andaian bahawa sokongan hanya membantu?
- Jika teks yang dijana AI tidak boleh dihakcipta, adakah buku teks yang ditulis mesin secara automatik terbuka, dan apakah kesannya terhadap hujah bagi pembiayaan awam OER?

## Pengenalan

Pendidikan terbuka bukan [[open-source|sumber terbuka]], dan kekeliruan itu merugikan kedua-duanya. Sumber terbuka berkisar tentang **artifak yang dihantar dan dilesenkan oleh pembangun**, terutamanya kod, pemberat model dan set data, supaya sesuatu sistem boleh dilesenkan, diaudit, diubah suai dan digunakan semula. Pendidikan terbuka berkisar tentang **apa yang ditugaskan oleh guru dan apa yang dihasilkan oleh pelajar**, dan pelesenannya wujud supaya institusi kedua boleh menggantikan, menterjemah, mengadun semula atau membetulkan sesuatu sumber tanpa meminta kebenaran. Kedua-duanya berkongsi jentera undang-undang (Creative Commons, dalam pendidikan; lesen perisian permisif, dalam kod), model pengeluaran (komuniti sukarelawan dan komuniti dibiayai geran), dan kini antagonis bersama dalam AI generatif, yang keupayaannya menghasilkan artifak itu hampir percuma menggugat asas ekonomi bagi kedua-duanya.

Keduanya berbeza pada perkara yang penting. Pelepasan sumber terbuka dinilai berdasarkan sama ada sistem itu boleh dibina semula dan diperiksa. Sesuatu sumber pendidikan dinilai berdasarkan sama ada guru dengan pelajar yang berbeza, bahasa yang berbeza dan belanjawan yang berbeza benar-benar boleh menggunakannya — satu dakwaan pedagogi dan bukan teknikal, dan itulah sebabnya pendidikan terbuka sentiasa membawa hujah amalan di samping hujah pelesenannya. [[deimann-rethinking-openness-ai-2026|Deimann dan Lukács (2026)]] memberikan versi paling tajam bagi perkara itu: selepas dua puluh lima tahun advokasi keterbukaan, rejim institusi di tengah-tengah pendidikan ditinggalkan utuh, kerana gerakan itu menumpukan pada deklarasi dan projek khusus.

Literatur era AI oleh itu berkisar tentang tiga perkara serentak: sumbernya, amalannya, dan sama ada salah satu daripadanya bertahan apabila penjanaan hampir percuma. Dari segi sumber, soalannya ialah siapa yang menghasilkannya, siapa yang melesenkannya, dan sama ada sumber yang ditulis AI dikira. Dari segi amalan, soalannya ialah apa yang diminta oleh pedagogi terbuka daripada pelajar dan sama ada ia mengajar mereka sesuatu yang boleh diukur.

## Apa yang sebenarnya diliputi oleh keterbukaan

Sumber pendidikan terbuka ialah kandungan yang dilepaskan di bawah lesen yang membenarkan penggunaan semula, semakan, adunan semula dan pengedaran semula. Segala-galanya dalam bidang ini terletak di hilir kebenaran itu dan kewajipan untuk mengatribusikannya. [[gonzalez-miy-active-learning-mentoring-ai-oer-2026|González Miy (2026)]] menunjukkan rupa kewajipan itu dalam sebuah projek kecil: sebelas peserta yang bekerja dalam talian selama dua minggu menghasilkan laman enam halaman, sebuah [[conversational-ai|chatbot]], sebuah manual dan lima tutorial video, dilepaskan di bawah CC BY-NC-SA, dan pakej yang terhasil mendapat skor tinggi bagi ketelusan tetapi hanya sederhana bagi pelesenan, kebolehulangan, kebolehsuaian dan kebolehcapaian. Terbuka pada namanya, terbuka sebahagian pada penggunaannya.

Literatur pelesenan bersifat terperinci kerana kegagalannya juga terperinci. [[ryu-developing-ai-literacy-oer-2026|Ryu (2026)]] membina [[rubrics|rubrik]] tujuh prinsip untuk menyemak bahan literasi AI berlesen terbuka daripada sampel bertujuan enam belas kertas teras, lanjutan tujuh belas kertas dan tiga puluh enam rujukan bersasar. [[atenas-oer-digital-public-goods-2026|Atenas, Farrow, Caldwell, Costello dan Havemann (2026)]] berhujah bahawa unit tadbir urus patut beralih daripada sumber kepada infrastruktur yang mengehosnya, kerana harta bersama fail individu tanpa platform yang diselenggara ialah masalah pemecahan dan bukannya harta bersama.

## Keruntuhan penjanaan dan anjakan ke arah barang awam digital

Pengeluaran kursus ialah tempat anjakan itu sudah boleh diukur: [[mooc-to-maic|MAIC]] melaporkan pengeluaran [[online-teaching-and-learning|MOOC]] yang menjunam daripada kira-kira \$25,000 dan 60 jam setiap kursus kepada kurang daripada \$2 dan 30 minit dengan penjanaan [[llm|LLM]] secara [[agentic-ai|berbilang ejen]]. Jika kos pengeluaran menghampiri sifar, hujah bahawa OER menjimatkan wang kehilangan kuasanya, dan yang tinggal ialah kebebasan pelesenan, kebolehpengesahan dan jaminan kualiti.

[[tlili-double-edged-sword-oer-generative-ai-2026|Tlili, Farrow, Bozkurt, Amiel, Wiley dan Downes (2026)]] menyusun anjakan itu di sekitar lima soalan pembingkaian dan sampai kepada bacaan undang-undang yang meresahkan. Kerana Pejabat Hak Cipta Amerika Syarikat menganggap prompt semata-mata tidak mencukupi untuk kepengarangan, sumber yang dijana sepenuhnya oleh AI mungkin jatuh ke dalam domain awam dan memenuhi syarat, pada bacaan ketat, sebagai terbuka secara lalai. Istilah mereka bagi kegagalan yang bertentangan ialah *openwashing*, iaitu apabila sesuatu artifak dipersembahkan sebagai terbuka sedangkan data latihannya, saluran paipnya atau lesennya tidak. Soalan kepengarangan juga merupakan soalan undang-undang sebelum ia menjadi soalan pelesenan, dan [[legal-issues-and-risks|sisi undang-undang dan hak cipta]] merentasi salah laku sama seperti ia merentasi pemilikan.

Respons dasar dalam literatur ini ialah mengelaskan semula. Atenas dan rakan-rakan mencadangkan agar OER dianggap sebagai barang awam digital, yang memindahkan penyelesaiannya daripada menghasilkan lebih banyak kandungan kepada membina infrastruktur bukan komersial yang ditadbir secara awam. Mereka mengukur infrastruktur itu terhadap prinsip ROAM-X dan piawaian data FAIR, dan menggambarkan landskap yang sudah menampung lebih dua bilion karya berlesen terbuka dan 303 Penunjuk Keuniversalan Internet. Itu ialah pengalihan semula yang boleh dipertahankan bagi gerakan yang menghabiskan dua dekad pada pengeluaran kandungan.

Hujah institusi bagi keterbukaan juga dibuat atas dasar autonomi. [[panda-editorial-digital-transformation-open-education-2026|Panda (2026)]] berhujah dalam sebuah editorial bahawa transformasi digital dalam pembelajaran terbuka dan fleksibel ialah transformasi pedagogi dan bukannya penerimaan teknologi, dan sesuatu teknologi hanya memperoleh kredibiliti apabila ia sejajar dengan pedagogi yang sesuai dalam konteks setempat. [[rodes-paragarino-oer-generative-ai-framework-2026|Rodés-Paragarino dan Atenas (2026)]] mengubahnya menjadi rangka kerja tujuh tiang bagi integrasi OER dan AI generatif yang bertanggungjawab, dibina daripada analisis dokumentari serta pengesahan pakar dan bengkel penyertaan dengan 81 peserta di Bilbao pada Disember 2025.

## Pedagogi terbuka dan anjakan ke arah amalan

Pedagogi terbuka memindahkan pelajar daripada pengguna kepada penyumbang: sesuatu tugasan menghasilkan sesuatu yang diterbitkan, dilesenkan dan boleh digunakan semula. [[clinton-lisell-open-pedagogy-ai-tools-2026|Clinton-Lisell (2026)]] menyediakan ujian paling bersih bagi idea itu dalam bidang ini. Dua seksyen kursus pengenalan [[early-childhood-elementary-ai-education|perkembangan kanak-kanak]] mengemas kini buku teks yang sama, satu daripadanya dengan alat AI generatif. Merentas 113 tugasan, pelajar dalam kedua-dua seksyen melaporkan kemahiran [[information-and-media-literacy|literasi maklumat dan media]] yang berkembang, dan keuntungan itu tidak dapat dibezakan secara statistik antara keduanya: kesan masa F(1, 84) = 47.30, p < 0.001, partial η2 = 0.36, berbanding interaksi masa dengan seksyen F(1, 84) = 0.04, p = 0.85. Seksyen AI menyiapkan lebih banyak kerja dan mendapat skor sedikit lebih rendah, 174.73 berbanding 173.86 daripada 180.

Amalan mempunyai literatur kematangannya sendiri. [[duan-open-educational-practices-evolution-2026|Duan (2026)]] menapis 540 rekod kepada empat belas model amalan pendidikan terbuka di bawah [[meta-analysis-systematic-review|PRISMA]] 2020, membandingkannya pada tiga dimensi, dan menyimpulkan bahawa AI generatif terletak di bawah model yang sedia ada dan bukannya menggantikannya — hujah yang diletakkan oleh kertas itu bertentangan dengan [[tpack|TPACK]]. [[ahmadfard-interactive-oer-review-2026|Ahmadfard (2026)]] sampai kepada kesimpulan yang serupa tentang interaktiviti dalam tinjauan berstruktur yang bermula pada 1970: ciri interaktif lebih merupakan hujah reka bentuk daripada kesan yang terbukti, dan saiz kesan terkuat yang dilaporkannya dipinjam daripada kerja [[physics-education|pendidikan fizik]] terdahulu dan bukannya diukur dalam OER.

Dua kajian selanjutnya menunjukkan betapa pantas lapisan amalan menjadi lapisan tadbir urus. [[patino-ai-international-cooperation-open-education-2026|Patiño, Martínez-Pérez, Ramírez-Montoya dan Miranda (2026)]] mendokumentasikan residensi UNESCO dan ICDE seramai 110 peserta dari 13 negara dalam 10 pasukan, tetapi asas tinjauan mereka ialah 72 respons daripada 54 institusi tanpa kadar respons, yang merupakan sokongan tipis bagi peta jalan yang menyasarkan Agenda 2030 PBB. Dan [[guo-teachers-ai-literacy-open-education-practices-2026|Guo, Lu dan Gao (2026)]] meninjau 512 guru merentas 30 wilayah China tentang sama ada literasi AI diterjemahkan kepada amalan pengajaran terbuka, menemui laluan tidak langsung melalui tingkah laku inovatif sebanyak 0.218 pada sokongan institusi rendah yang menurun kepada 0.042 yang tidak signifikan pada sokongan tinggi.

Masalah pelesenan ialah tempat amalan terbuka dan [[generative-ai|AI generatif]] berlanggar dalam bidang ini. [[jordan-faculty-ai-oer-creation-2025|Jordan et al. (2025)]] membayar tujuh ahli fakulti untuk membina bahan terbuka dengan ChatGPT dalam kohort lapan minggu, dan mendapati output program itu sendiri tidak dapat membawa lesen Creative Commons: teks yang dijana model memasuki domain awam tanpa kepengarangan yang diperlukan oleh lesen untuk berpaut. Mereka berhujah supaya lapisan berlesen dipisahkan daripada lapisan yang dijana model. Pendekatan kedua mengekalkan model di dalam kursus: [[powell-chatbot-enhanced-oer-composition-2026|Powell et al. (2026)]] melatih pembantu penulisan pada satu buku teks terbuka dan dokumen kursusnya, supaya pembantu itu melanjutkan sumber tersebut dan bukannya menggantikannya, dan [[beznosko-local-ai-rag-physics-oer-2026|Beznosko et al. (2026)]] menunjukkan langkah yang sama pada perkakasan setempat, menjana kuiz daripada bahan pengajar tanpa apa-apa dihantar kepada vendor.
## Ekuiti, kelestarian dan Global Selatan

Hujah [[equity-in-ai-education|ekuiti]] bagi kandungan terbuka ialah yang tertua: sumber yang percuma tidak boleh dikenakan harga sehingga tidak mampu dimiliki. Ia juga yang paling mudah didakwa dan paling jarang diuji. Versi era AI lebih berhati-hati. Atenas dan rakan-rakan membingkaikan OER sebagai tuas bagi komuniti terpinggir dan bagi penyertaan bermakna dalam pengumpulan data, sambil memberi amaran bahawa kebergantungan berlebihan pada sumber yang dijana berisiko merendahkan [[creativity|kreativiti]] dan pertimbangan manusia. Tlili dan rakan-rakan menamakan mekanisme yang merendahkan tuas itu: ralat terjemahan, bias data latihan, dan gelung [[hallucination-risk|halusinasi]] di mana kandungan yang dijana dikitar semula ke dalam data latihan bagi model seterusnya.

Kelestarian masuk dua kali, sebagai pembiayaan dan sebagai tenaga. Hujah barang awam digital pada dasarnya ialah hujah kelestarian: harta bersama fail yang dibiayai geran dan terpecah-pecah tidak hidup lebih lama daripada gerannya, sedangkan infrastruktur yang ditadbir secara awam mungkin. Kes alam sekitar muncul dalam literatur keterbukaan yang lebih luas dan dalam [[sustainability|kelestarian]], di mana pelaporan kos inferens model dianggap sebagai kewajipan amalan terbuka dan bukan sebagai tambahan kemudian.

Dimensi [[global-south|Global Selatan]] ialah tempat bukti paling menipis. Kes bukan Barat dalam kelompok ini nyata tetapi sedikit: residensi kerjasama Amerika Latin, guru universiti terbuka China, dan pembingkaian infrastruktur sebagai prasyarat penyertaan. Dakwaan bahawa keterbukaan secara automatik mengagihkan semula kapasiti tidak disokong oleh kajian-kajian ini, dan beberapa daripadanya menyatakan demikian.

## Di mana sistem penulisan dan syor bertemu dengan hujah ini

Dua kertas dalam kelompok ini berkisar tentang sistem pengeluaran dan bukannya dasar. [[peng-personalized-recommendation-oer-2026|Peng (2026)]] membangunkan sistem syor mendalam hibrid untuk OER dan melaporkan ketepatan 93.6 peratus, kejituan 92.5 peratus, dapatan semula 91.0 peratus dan skor F1 90.2 pada 2,400 rekod interaksi. Jadual perbandingannya sendiri menunjukkan garis asas BERT4Rec pada F1 90.8 dengan dapatan semula yang sama, dan bahagian set datanya membiarkan bilangan pengguna, bilangan item dan sparsiti sebagai pemegang tempat. Dakwaan pemodelan itu sederhana; coraknya lazim: kemajuan berbanding garis asas yang kukuh lebih kecil daripada apa yang diisytiharkan oleh tajuk utamanya.

Yang kedua ialah peringatan bahawa sistem generatif boleh terbuka manakala kandungannya tertutup. OATutor menggandingkan asas kod MIT dengan teks algebra OpenStax CC BY, yang bermaksud lesen kod dan lesen kandungan perlu dikekalkan serasi melalui reka bentuk. Kewajipan teknikal tunggal itu ialah bentuk praktikal paling jelas bagi hubungan sumber terbuka dan pendidikan terbuka: objek berbeza, jentera undang-undang yang sama, dan kekangan keserasian yang terletak pada sesiapa sahaja yang memasang kedua-duanya.

## Salah faham lazim

**"Pendidikan terbuka dan sumber terbuka ialah keterbukaan yang sama."** Kedua-duanya berkongsi jentera pelesenan dan model pengeluaran dan ia tidak boleh ditukar ganti. Sumber terbuka ialah dakwaan tentang sistem yang boleh dibina dan diperiksa; pendidikan terbuka ialah dakwaan tentang sumber pengajaran yang boleh digunakan dan disesuaikan. Sesebuah sekolah boleh menjalankan perisian sumber terbuka sepenuhnya di atas buku teks tertutup, dan banyak yang berbuat demikian.

**"Terbuka bermaksud percuma kepada pelajar, dan itulah keseluruhan manfaatnya."** Kos ialah separuh yang boleh diukur. Separuh yang lain ialah kebenaran: sumber yang boleh disemak ialah sumber yang boleh dibetulkan, diterjemah dan disetempatkan oleh institusi kedua. Kajian dalam kelompok ini melaporkan penyempurnaan dan kepuasan jauh lebih kerap daripada penyesuaian, dan itulah sebabnya dakwaan penyesuaian masih sebahagian besarnya belum diuji.

**"AI menjadikan kandungan begitu murah sehingga OER sudah lapuk."** Bacaan sebaliknya tersedia dan lebih disokong. Jika penjanaan hampir percuma, barang yang langka menjadi lesen, jejak atribusi, proses semakan dan platform yang diselenggara. Itulah sebabnya literatur ini menumpu pada tadbir urus dan infrastruktur dan bukannya pada pengeluaran.

**"Menambah alat AI pada tugasan terbuka memperbaiki pembelajaran."** Satu-satunya ujian kuasi-eksperimen di sini mendapati pertumbuhan kemahiran yang dirasakan dalam kedua-dua kumpulan tanpa perbezaan yang dapat dikesan antara keduanya, di samping penyempurnaan yang lebih tinggi dan skor yang sedikit lebih rendah dalam seksyen AI. AI mengubah apa yang dihasilkan pelajar dan tidak mengubah apa yang mereka laporkan dipelajari.
