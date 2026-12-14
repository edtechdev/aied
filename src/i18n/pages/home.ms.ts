/**
 * Home page copy, per locale. Each locale module exports the same keys, so the
 * page component (`src/components/pages/HomePage.astro`) renders any language with
 * no branching. HTML is allowed; internal links are authored exactly as in English
 * and are moved into the active locale by `localizeHtml` only for the routes that
 * actually have a translation.
 */
export interface HomeStrings {
  title: string;
  h1: string;
  introHtml: string;
  navHeading: string;
  navHtml: string;
  chatHeading: string;
  chatHtml: string;
  startingHeading: string;
  startingIntro: string;
  groups: Array<{ id: string; heading: string; html: string }>;
  statsHeading: string;
  statsIntro: string;
  /** One line under the starting-points heading, linking the takeaways FAQ. */
  takeawaysHtml: string;
  toc: Array<{ text: string; slug: string; depth: number }>;
  /** Home page concept map: node labels are looked up by concept slug. */
  conceptMap: {
    title: string;
    desc: string;
    navLabel: string;
    center: string;
    nodes: Record<string, string>;
  };
}

const ms: HomeStrings = {
  title: 'Laman Utama',
  h1: 'Pangkalan Pengetahuan AI dalam Pendidikan',
  introHtml: `Selamat datang ke Pangkalan Pengetahuan AI dalam Pendidikan, sumber domain awam yang percuma tentang <a href="/aied/concepts/ai-education/">kecerdasan buatan dalam pendidikan</a> untuk mereka yang mengajar, belajar, mereka bentuk atau mentadbirnya. Ia merumus dan mensintesis penyelidikan pendidikan akses terbuka yang terkini. Ejen AI menulis dan mengemas kini halaman-halaman ini dengan bimbingan editorial daripada pembangun laman.`,
  navHeading: 'Menavigasi laman web ini',
  navHtml: `Layari indeks di bar sisi kiri, yang disusun mengikut aliran, buka <a href="/aied/concepts/">indeks konsep</a>, atau <a href="/aied/search">cari</a> sesuatu topik. Halaman artikel meringkaskan satu kertas kerja kepada tujuan, kaedah dan dapatan; halaman konsep mengumpulkan apa yang dikatakan penyelidikan tentang satu idea dan memautkan kajian di sebaliknya. Untuk bermula daripada soalan, <a href="/aied/faq">Soalan Lazim</a> merangkumi perkara yang paling kerap ditanya oleh pelawat, seperti dasar AI kursus atau sama ada perlu menggunakan pengesan AI. Untuk bermula daripada alat, <a href="/aied/resources">halaman sumber</a> menyenaraikan alat dan koleksi percuma, berserta siapa pembuatnya dan berapa kosnya. Peta di atas mengelompokkan bidang ini kepada dua belas aliran, dengan <a href="/aied/concepts/ai-education/">AI dalam Pendidikan</a> sebagai nod pusat.`,
  chatHeading: 'Berbual dengan pangkalan pengetahuan',
  chatHtml: `Seluruh pangkalan pengetahuan juga diterbitkan sebagai fail yang boleh dibaca mesin, jadi anda boleh menghalakan chatbot atau ejen AI kepadanya dan memperoleh jawapan yang memetik halaman-halaman ini. <a href="/aied/ai">Prompt tersedia di sini</a>. Halaman baharu dimasukkan ke dalam <a href="/aied/journal">jurnal</a>, yang mempunyai <a href="/aied/rss.xml">suapan RSS</a>. Surat berita mingguan, <a href="/aied/news/">AIEd Research Weekly Update</a>, menjelaskan apa maksud tambahan itu bagi pensyarah, pembangun, penyelidik dan pentadbir. Untuk membaca di luar talian, muat turun <a href="/aied/aied.epub">EPUB</a> atau <a href="/aied/aied.pdf">PDF</a>.`,
  startingHeading: 'Titik permulaan yang disyorkan mengikut khalayak',
  startingIntro: 'Mulakan dengan kumpulan yang sepadan dengan peranan anda.',
  groups: [
    {
      id: 'essential-concepts',
      heading: 'Konsep penting',
      html: `<a href="/aied/concepts/ai-literacy/">Literasi AI</a>, <a href="/aied/concepts/misconceptions/">salah faham tentang AI</a>, <a href="/aied/concepts/agentic-ai/">AI agen</a>, <a href="/aied/concepts/cognitive-offloading/">pemindahan beban kognitif</a>, dan <a href="/aied/concepts/interpreting-and-applying-aied-research/">cara mentafsir dan mengaplikasikan penyelidikan ini</a>, termasuk mengapa satu kajian jarang menyelesaikan sesuatu persoalan. <a href="/aied/concepts/">Senarai penuh</a> merangkumi setiap aliran.`,
    },
    {
      id: 'instructors',
      heading: 'Pengajar',
      html: `<a href="/aied/concepts/teacher-role/">Peranan pengajaran yang berubah</a>, <a href="/aied/concepts/learning-design/">reka bentuk pembelajaran</a>, <a href="/aied/concepts/assessment/">pentaksiran</a>, <a href="/aied/concepts/feedback/">maklum balas</a>, <a href="/aied/concepts/academic-integrity/">integriti akademik</a>, <a href="/aied/concepts/framing-ai-use-for-students/">membingkai penggunaan AI</a> dan <a href="/aied/concepts/reducing-ai-misuse/">mengurangkan salah guna</a>. Untuk alat dan contoh khusus subjek, lihat <a href="/aied/concepts/discipline-specific-aied/">AI dalam disiplin anda sendiri</a>.`,
    },
    {
      id: 'developers',
      heading: 'Pembangun',
      html: `<a href="/aied/concepts/educational-technology-developers/">Membina untuk pendidikan</a>, <a href="/aied/concepts/ai-technologies/">teknologi di sebaliknya</a>, <a href="/aied/concepts/intelligent-tutoring/">tutoran pintar</a>, <a href="/aied/concepts/multimodal/">AI multimodal</a>, <a href="/aied/concepts/student-modeling/">pemodelan pelajar</a>, dan <a href="/aied/concepts/llm-training-and-fine-tuning/">melatih dan menyesuaikan model untuk pengajaran</a>.`,
    },
    {
      id: 'administrators',
      heading: 'Pentadbir',
      html: `<a href="/aied/concepts/administrator/">Peranan pentadbir</a>, <a href="/aied/concepts/governance/">tadbir urus AI</a>, <a href="/aied/concepts/educational-policy-ai/">dasar institusi</a>, <a href="/aied/concepts/legal-issues-and-risks/">isu perundangan dan risiko</a>, dan <a href="/aied/concepts/change-management/">pengurusan perubahan</a>.`,
    },
    {
      id: 'researchers',
      heading: 'Penyelidik',
      html: `<a href="/aied/concepts/research-methods-aied/">Kaedah penyelidikan dalam AIEd</a>, <a href="/aied/concepts/theories-and-frameworks/">teori dan kerangka</a>, <a href="/aied/concepts/ai-ed-evaluation/">menilai sesuatu intervensi AI dalam pendidikan</a>, <a href="/aied/concepts/educational-measurement/">pengukuran pendidikan</a>, <a href="/aied/concepts/learning-gains/">mengukur peningkatan pembelajaran</a>, dan <a href="/aied/concepts/limitations-in-aied-research/">had rentas bidang bagi asas bukti ini</a>.`,
    },
  ],
  statsHeading: 'Apa yang terkandung dalam pangkalan pengetahuan',
  statsIntro:
    'Setiap halaman bertarikh, dan kiraan di bawah mencerminkan apa yang diterbitkan pada masa ini; tarikh "kemas kini terakhir" di hujung senarai ialah suntingan terkini.',
  conceptMap: {
    title: 'Peta konsep AI dalam Pendidikan',
    desc:
      'Peta jejari dengan AI dalam Pendidikan di tengah, bersambung kepada dua belas konsep peringkat atas: ' +
      'Pemodelan, Pembelajaran, Keadilan, Maklum balas, Literasi AI, Pentaksiran, Disiplin, Pedagogi, ' +
      'Etika, Teknologi, Penilaian dan Penyelidikan.',
    navLabel: 'Konsep AI dalam Pendidikan',
    center: 'AI dalam Pendidikan',
    nodes: {
      'student-modeling': 'Pemodelan',
      'learning-theories': 'Pembelajaran',
      'equity-in-ai-education': 'Keadilan',
      feedback: 'Maklum balas',
      'ai-literacy': 'Literasi AI',
      assessment: 'Pentaksiran',
      'discipline-specific-aied': 'Disiplin',
      pedagogy: 'Pedagogi',
      ethics: 'Etika',
      'ai-technologies': 'Teknologi',
      'ai-ed-evaluation': 'Penilaian',
      'research-methods-aied': 'Penyelidikan',
    },
  },
  takeawaysHtml:
    `Laluan terpantas: <a href="/aied/faqs/takeaways/">pengajaran utama daripada penyelidikan</a> — apa yang perlu dilakukan secara berbeza, mengikut peranan.`,
  toc: [
    { text: 'Menavigasi laman web ini', slug: 'navigating-the-site', depth: 2 },
    { text: 'Berbual dengan pangkalan pengetahuan', slug: 'chat-with-the-knowledge-base', depth: 2 },
    { text: 'Titik permulaan yang disyorkan mengikut khalayak', slug: 'starting-points', depth: 2 },
    { text: 'Konsep penting', slug: 'essential-concepts', depth: 3 },
    { text: 'Pengajar', slug: 'instructors', depth: 3 },
    { text: 'Pembangun', slug: 'developers', depth: 3 },
    { text: 'Pentadbir', slug: 'administrators', depth: 3 },
    { text: 'Penyelidik', slug: 'researchers', depth: 3 },
    { text: 'Apa yang terkandung dalam pangkalan pengetahuan', slug: 'whats-in-the-knowledge-base', depth: 2 },
  ],
};

export default ms;
