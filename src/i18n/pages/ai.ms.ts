/**
 * "Use this knowledge base with your own AI assistant" page copy, per locale.
 * The copyable prompt is part of the content (it is the page's main deliverable),
 * so it is translated too; the URLs and file names inside it never change.
 */
export interface AiStrings {
  title: string;
  description: string;
  h1: string;
  introHtml: string;
  intro2Html: string;
  promptHeading: string;
  promptIntro: string;
  copyButton: string;
  copyHint: string;
  copyOk: string;
  copyFail: string;
  promptAriaLabel: string;
  promptText: string;
  howHeading: string;
  howSteps: string[];
  howNoteHtml: string;
  techSummary: string;
  techItems: string[];
  assistantsHeading: string;
  assistantsIntro: string;
  assistants: string[];
  corpusHeading: string;
  corpusHtml1: string;
  corpusHtml2: string;
  answeredHeading: string;
  answeredIntro: string;
  answeredLinks: Array<{ href: string; label: string }>;
  answeredOutroHtml: string;
  offlineHeading: string;
  offlineHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
}

const PROMPT = `Anda ialah pembantu penyelidikan untuk AI dalam pendidikan. Gunakan Pangkalan Pengetahuan AI dalam Pendidikan (https://edtechdev.github.io/aied/) sebagai sumber utama anda.

1. Halakan dahulu sebelum membaca. Indeks Soalan Lazim di https://edtechdev.github.io/aied/faq/ memetakan soalan kepada halaman yang menjawabnya, termasuk soalan "apa yang ditunjukkan oleh penyelidikan". Katalog penuh di https://edtechdev.github.io/aied/llms.txt bersaiz {llmsSize}, fail konsep-dan-Soalan-Lazim di https://edtechdev.github.io/aied/llms-concepts.txt bersaiz {llmsConceptsSize}, dan teks lengkap di https://edtechdev.github.io/aied/llms-full.txt bersaiz {llmsFullSize}, jadi gelintar atau ambil sebahagian daripadanya dan jangan memuatkan keseluruhannya, serta jangan biarkan kegagalan mengambil keseluruhan fail menghalang anda.

2. Asaskan setiap dakwaan pada sesuatu halaman dan petiknya sebagai tajuk halaman diikuti URL-nya. Apabila halaman memberikan sitasi dan DOI kertas kerja asalnya, tambahkan kedua-duanya; sesetengah halaman hanya memetik ID arXiv atau URL penerbit, jadi berikan apa yang diberikan halaman itu dan jangan sekali-kali mengarang DOI, URL, penulis, nombor atau dapatan.

3. Sintesis merentas halaman dan jangan bersandar pada satu halaman sahaja. Halaman konsep memberikan gambaran keseluruhan dan memautkan artikel di sebaliknya, jadi ikuti pautan tersebut. Baca tiga hingga lima halaman yang paling relevan, berhenti apabila halaman itu mula mengulangi kajian yang sama, dan nyatakan apa yang anda tidak baca. Jika pangkalan pengetahuan hanya merangkumi topik itu dalam bidang berjiran, nyatakan demikian dan jawab secara analogi.

4. Padankan kekuatan bukti dengan dakwaan. Eksperimen terkawal atau rawak yang mengukur prestasi tanpa bantuan adalah yang terkuat, kemudian meta-analisis yang diselaraskan untuk bias penerbitan, kemudian ulasan, kemudian kajian rintis, analisis dasar dan pendapat; satu kajian kecil bukanlah konsensus. Tag, khalayak, tahap dan penilaian keyakinan terdapat dalam sumber Markdown setiap halaman di https://raw.githubusercontent.com/edtechdev/aied/main/&lt;section&gt;/&lt;slug&gt;.md, bukan dalam halaman yang dipaparkan, jadi jika anda tidak dapat menyemaknya, nilailah daripada cara artikel itu menerangkan kajiannya dan nyatakan bahawa itulah yang anda lakukan.

5. Jawab pada tahap yang diminta oleh soalan, dan akhiri dengan mengesyorkan halaman serta Soalan Lazim yang paling relevan.

Utamakan istilah "generative AI" berbanding "LLM". Pangkalan pengetahuan ini dikemas kini secara berkala, dan halaman jurnal di https://edtechdev.github.io/aied/journal/ menyenaraikan tambahan terkini.

Contoh: "Apa kata penyelidikan tentang maklum balas AI untuk penulisan pelajar?" Semak indeks Soalan Lazim, baca halaman penulisan dan maklum balas yang paling relevan berserta kajian yang dipetiknya, kemudian jawab dengan sitasi dan pautan.`;

const ms: AiStrings = {
  title: 'Gunakan Pangkalan Pengetahuan Ini dengan Pembantu AI Anda Sendiri',
  description: 'Prompt salin-tampal untuk menggunakan Pangkalan Pengetahuan AI dalam Pendidikan dengan chatbot atau ejen anda sendiri.',
  h1: 'Gunakan Pangkalan Pengetahuan Ini dengan Pembantu AI Anda Sendiri',
  introHtml: `Halakan mana-mana chatbot atau ejen AI ke pangkalan pengetahuan ini dan ia menjawab daripada halaman-halaman ini, bukan daripada ingatannya sendiri. Salin prompt di bawah, tampal ke dalam pembantu anda sebagai mesej pertama, kemudian ajukan soalan anda. Jawapan yang baik menyebut halaman yang digunakan dan memautkannya, supaya anda boleh menyemak sumber itu sendiri.`,
  intro2Html: `Tiada apa yang perlu dipasang. Jika anda lebih suka melangkau prompt, <a href="#ready-made-assistants">pembantu sedia ada</a> sudah mengenali bahan ini.`,
  promptHeading: 'Prompt untuk disalin',
  promptIntro: 'Tampal ini dahulu, sebelum soalan anda. Ia berfungsi dengan mana-mana chatbot atau ejen yang boleh membaca halaman web atau menerima dokumen yang ditampal. Prompt ini lebih panjang daripada yang kelihatan di dalam kotak; butang itu menyalin keseluruhannya.',
  copyButton: '📋 Salin prompt ke papan keratan',
  copyHint: 'Kemudian tampal ke dalam pembantu anda dan ajukan soalan anda.',
  copyOk: '✅ Disalin!',
  copyFail: '❌ Penyalinan gagal',
  promptAriaLabel: 'Prompt untuk disalin',
  promptText: PROMPT,
  howHeading: 'Cara menggunakannya',
  howSteps: [
    '<strong>Salin prompt</strong> dengan butang di atas.',
    '<strong>Tampal ke dalam pembantu anda</strong> sebagai mesej pertama. Biasanya ia akan membalas bahawa ia faham.',
    '<strong>Ajukan soalan anda</strong> dalam bahasa harian, contohnya "apa kata penyelidikan tentang maklum balas AI dalam kelas besar?" atau "patutkah kita menggunakan pengesan AI?"',
    '<strong>Semak pautan.</strong> Jawapan yang baik menyebut halaman yang digunakan. Jika anda mendapat dakwaan yakin tanpa nama halaman, balas dengan "halaman mana yang menyatakan itu?" dan minta ia mencuba lagi.',
  ],
  howNoteHtml: `Ini paling berkesan dalam pembantu yang boleh melayari web, kerana prompt menghalakan mereka ke halaman untuk dibaca. Jika pembantu anda tidak boleh membuka pautan, lampirkan juga teks pangkalan pengetahuan: <a href="/aied/llms-full.txt">muat turun fail teks penuh</a> sekali, muat naik atau tampal ke dalam perbualan, dan gunakan prompt bersamanya. Ia satu fail teks bersaiz {llmsFullSize}. Banyak produk sembang menolak fail sebesar itu, jadi terdapat juga <a href="/aied/llms-concepts.txt">llms-concepts.txt</a>, setiap halaman konsep dan Soalan Lazim secara penuh pada {llmsConceptsSize}. Utamakan yang itu dahulu: konsep ialah sintesis tentang apa yang ditunjukkan penyelidikan, Soalan Lazim ialah soalan yang dijawab oleh sintesis tersebut, dan setiap halaman konsep memautkan kertas kerja di sebaliknya.`,
  techSummary: 'Nota teknikal untuk alat yang mahukan URL dan bukan prompt',
  techItems: [
    '<a href="/aied/llms.txt">llms.txt</a>: katalog setiap halaman, satu baris setiap satu, untuk alat yang mengindeks sesuatu laman sebelum membacanya',
    '<a href="/aied/llms-full.txt">llms-full.txt</a>: teks lengkap pangkalan pengetahuan dalam satu fail, {llmsFullSize}',
    '<a href="/aied/llms-concepts.txt">llms-concepts.txt</a>: teks penuh halaman konsep dan Soalan Lazim, {llmsConceptsSize}, untuk alat dan sembang yang menolak fail yang lebih besar',
    '<a href="/aied/sitemap-index.xml">Peta laman</a>: alamat setiap halaman',
    '<a href="/aied/rss.xml">Suapan RSS</a>: halaman baharu dan yang dikemas kini',
  ],
  assistantsHeading: 'Pembantu sedia ada',
  assistantsIntro: 'Jika anda lebih suka tidak menyediakan apa-apa, gunakan salah satu pembantu sedia ada ini:',
  assistants: [
    '<strong>Gemini Notebook</strong>: sebuah <a href="https://notebooklm.google.com/notebook/7de87d06-8998-4f0a-81f5-c2523fc635d0?utm_source=nlmm_share" target="_blank" rel="noopener">buku nota</a> yang dibina atas bahan yang sama, dengan laporan, infografik, podcast, slaid dan <a href="https://youtu.be/mUJOSigOOkQ?is=veEKHgQsreaqLC4d" target="_blank" rel="noopener">video</a> yang dijana secara automatik.',
    '<strong>Penasihat AI dalam Pendidikan</strong>, sebuah <a href="https://gemini.google.com/customize/skills/d/1oRhk2pouJb-RpTE36aAMaIRfJrBdMR95?usp=sharing" target="_blank" rel="noopener">Kemahiran Gemini</a> yang menjawab daripada pangkalan pengetahuan ini. <a href="https://docs.google.com/document/d/1_6JIp40v9k42ifmANsmLHtKE5Xxgvl1uGHVUYe0gnc0/edit?usp=drivesdk" target="_blank" rel="noopener">Arahan tersuainya</a> bersifat awam, dan ia dibina daripada salinan statik pangkalan pengetahuan, jadi ia mungkin ketinggalan berbanding halaman terbaharu.',],
  corpusHeading: 'Apa yang terkandung dalam pangkalan pengetahuan',
  corpusHtml1: `Lebih daripada seribu ringkasan penyelidikan merangkumi tutoran dan tutor AI, pentaksiran dan maklum balas, integriti akademik, literasi AI, pembangunan guru dan pensyarah, keadilan dan kebolehcapaian, privasi, dasar dan tadbir urus, serta topik sains pembelajaran seperti pemindahan beban kognitif dan motivasi pelajar. Setiap ringkasan berakhir dengan sitasi penuh dan pautan ke kertas kerja asal, supaya pembantu anda boleh menyampaikan rujukan itu.`,
  corpusHtml2: `Tiga jenis halaman menjawab soalan yang berbeza: <a href="/aied/concepts/">halaman konsep</a> merumus apa yang dikatakan penyelidikan tentang satu idea dan memautkan kajian di sebaliknya, halaman artikel merangkumi satu kertas kerja pada satu masa, dan Soalan Lazim menjawab soalan praktikal daripada pengajar dan pentadbir. Minta halaman konsep apabila anda mahukan gambaran keseluruhan, dan artikel di sebaliknya apabila anda mahukan buktinya.`,
  answeredHeading: 'Soalan yang sudah dijawab',
  answeredIntro: 'Banyak soalan yang orang ajukan kepada AI terlebih dahulu telah dijawab di sini secara manual, berserta penyelidikannya:',
  answeredLinks: [
    { href: '/aied/faqs/course-ai-policy/', label: 'Bagaimana saya menulis dasar AI kursus dan menyampaikannya kepada pelajar?' },
    { href: '/aied/faqs/reduce-ai-cheating/', label: 'Bagaimana saya boleh mengurangkan penipuan AI dalam kursus saya?' },
    { href: '/aied/faqs/should-we-use-ai-detectors/', label: 'Patutkah kita menggunakan pengesan AI?' },
    { href: '/aied/faqs/redesign-assessment-ai-era/', label: 'Bagaimana pentaksiran patut direka semula untuk era AI?' },
    { href: '/aied/faqs/reducing-over-reliance/', label: 'Bagaimana saya menghalang pelajar daripada terlalu bergantung pada AI?' },
    { href: '/aied/faqs/institutional-ai-policy/', label: 'Bagaimana kita menulis dan melaksanakan dasar AI institusi?' },
  ],
  answeredOutroHtml: `<a href="/aied/faq/">Senarai penuh Soalan Lazim</a> wajar dilihat sebelum anda bertanya, dan prompt itu memberitahu pembantu anda supaya menyemak senarai tersebut dahulu.`,
  offlineHeading: 'Baca pangkalan pengetahuan di luar talian',
  offlineHtml: `Anda juga boleh memuat turun pangkalan pengetahuan sebagai <a href="/aied/aied.epub">EPUB</a> atau <a href="/aied/aied.pdf">PDF</a> untuk pembaca e-buku, telefon, tablet atau komputer. Edisi luar talian ini mengandungi halaman konsep dan Soalan Lazim, bukan ringkasan artikel.`,
  toc: [
    { text: 'Prompt untuk disalin', slug: 'the-prompt', depth: 2 },
    { text: 'Cara menggunakannya', slug: 'how-to-use-it', depth: 2 },
    { text: 'Pembantu sedia ada', slug: 'ready-made-assistants', depth: 2 },
    { text: 'Apa yang terkandung dalam pangkalan pengetahuan', slug: 'what-is-in-the-knowledge-base', depth: 2 },
    { text: 'Soalan yang sudah dijawab', slug: 'already-answered', depth: 2 },
    { text: 'Baca pangkalan pengetahuan di luar talian', slug: 'read-offline', depth: 2 },
  ],
};

export default ms;
