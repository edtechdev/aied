/**
 * Copy for the resources index page (`/aied/resources`). The list itself is built
 * from the `resources` collection, which stays in English until those pages are
 * translated; the labels here are what a reader sees above it.
 */
export interface ResourcesStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraphs, in order. May contain inline HTML. */
  introHtml: string[];
  /** Shown when the collection is empty. */
  empty: string;
  /** Group heading per `resource_type` slug. */
  groupLabels: Record<string, string>;
  /** Labels for the searchable, sortable resource list. */
  listUi: {
    search: string;
    all: string;
    cost: string;
    free: string;
    freeAccount: string;
    freemium: string;
    openness: string;
    open: string;
    notOpen: string;
    openSource: string;
    openLicensed: string;
    sort: string;
    sortName: string;
    sortUpdated: string;
    showing: string;
    noResults: string;
    clear: string;
  };
}

const id: ResourcesStrings = {
  title: 'Sumber Daya',
  h1: 'Alat Gratis dan Sumber Daya',
  introHtml: [
    'Kumpulan kurasi alat gratis, koleksi, instrumen, dan format untuk AI dalam pendidikan: hal-hal yang bisa langsung Anda gunakan hari ini, bukan riset yang harus Anda baca lebih dulu. Sebagian besar dibuat oleh pendidik, perancang pembelajaran, pustakawan, dan peneliti, dan banyak di antaranya dibangun dengan bantuan AI oleh orang yang bukan pengembang profesional.',
    'Tidak semua yang ada di sini bersifat interaktif. Di samping alat peramban dan tutor AI, ada perpustakaan prompt siap pakai, koleksi aktivitas kelas, dokumen singkat dan kebijakan, instrumen asesmen, serta format berkas terbuka. Setiap entri menautkan ke halaman tentang alat tersebut: siapa pembuatnya, jenisnya, apakah kode sumbernya terbuka, berapa biayanya, dan kapan tautannya terakhir diperiksa.',
    'Setiap entri menautkan ke situs eksternal yang tidak dikendalikan oleh basis pengetahuan ini, dan tautannya diperiksa secara berkala; setiap halaman menampilkan tanggal terakhir konfirmasi tautannya. Bila sebuah alat telah pindah, ditutup, atau belum tercantum padahal layak ada di sini, <a href="https://github.com/edtechdev/aied/issues" target="_blank" rel="noopener">buka isu</a> di repositori.',
  ],
  empty: 'Belum ada sumber daya.',
  groupLabels: {
    application: 'Aplikasi',
    'ai tutor': 'Tutor AI',
    'custom app builder': 'Pembuat aplikasi dan materi pembelajaran AI (dengan RAG)',
    'agent skill': 'Keterampilan Agen',
    'developer tool': 'Alat pengembang dan server',
    'prompt or gem library': 'Perpustakaan Prompt',
    'collection of tools': 'Koleksi Alat',
    'app gallery': 'Galeri aplikasi kelas',
    'collection of activities': 'Koleksi Aktivitas',
    'assessment instrument': 'Alat penilaian dan umpan balik',
    'open format or specification': 'Format dan Spesifikasi Terbuka',
    'research collection': 'Riset dan bukti',
    'ebook or guide': 'Ebook dan Panduan',
    'case study collection': 'Koleksi Studi Kasus',
    'dataset or benchmark': 'Kumpulan Data dan Benchmark',
  },
  listUi: {
    search: 'Cari sumber daya',
    all: 'Semua',
    cost: 'Biaya',
    free: 'Gratis',
    freeAccount: 'Gratis dengan akun',
    freemium: 'Freemium',
    openness: 'Keterbukaan',
    open: 'Sumber terbuka atau lisensi terbuka',
    notOpen: 'Tidak terbuka',
    openSource: 'Sumber terbuka',
    openLicensed: 'Lisensi terbuka',

    sort: 'Urutkan menurut',
    sortName: 'Nama (A–Z)',
    sortUpdated: 'Terbaru diperbarui',
    showing: 'Menampilkan {shown} dari {total}',
    noResults: 'Tidak ada sumber daya ditemukan.',
    clear: 'Hapus filter',
  },
};

export default id;
