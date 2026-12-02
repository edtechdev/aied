/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Malay visitor can see what the
 * newsletter is, when issues appeared, and how to get back to the list.
 */
export interface NewsStrings {
  /** <title> and the page heading. The newsletter's name, printed verbatim. */
  title: string;
  /** Meta description. */
  description: string;
  /** What the newsletter is and who it is for. May contain inline HTML. */
  introHtml: string;
  /** The two feeds, and how they differ. May contain inline HTML. */
  feedsHtml: string;
  /** How to get the newsletter by email, through a feed-to-email service. */
  emailHtml: string;
  /** How to follow the newsletter on LinkedIn. May contain inline HTML. */
  linkedinHtml: string;
  /** Shown when no issue is published. */
  empty: string;
  /** Back-link on an issue page. */
  allIssues: string;
  /** Accessible name of the previous/next issue navigation. */
  otherIssuesAria: string;
  /** Previous/next issue links. `{issue}` is the issue number. */
  issueLabel: string;
}

const ms: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'Surat berita mingguan Pangkalan Pengetahuan AI dalam Pendidikan: apa maksud penyelidikan baharu bagi pensyarah, pembangun, penyelidik dan pentadbir.',
  introHtml:
    'Taklimat mingguan daripada <a href="/aied/">Pangkalan Pengetahuan AI dalam Pendidikan</a> tentang apa maksud penyelidikan baharu yang terbit pada minggu itu bagi pensyarah, pembangun, penyelidik dan pentadbir. Setiap terbitan memautkan kertas kerja di sebalik setiap dakwaan, dan bahagian kerja dalaman di bawah menjejaki apa yang berubah di laman ini sendiri.',
  feedsHtml:
    'Dua suapan RSS membawanya. <a href="/aied/news/rss.xml">Suapan surat berita</a> hanya memuatkan terbitan, satu entri seminggu. <a href="/aied/rss.xml">Suapan pangkalan pengetahuan</a> memuatkan setiap ringkasan artikel baharu sebaik ditambah, iaitu bahan yang sama dengan sumber terbitan, pada kadar yang jauh lebih tinggi.',
  emailHtml:
    'Untuk menerima setiap terbitan melalui e-mel, tampal suapan surat berita ke dalam <a href="https://blogtrottr.com/">Blogtrottr</a>, perkhidmatan pihak ketiga percuma yang menghantar suapan ke peti masuk anda mengikut jadual yang anda pilih. Mesejnya mengandungi pengiklanan.',
  linkedinHtml:
    'Anda juga boleh mengikutinya di <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a>, tempat setiap terbitan disiarkan sebagai surat berita LinkedIn dalam suapan anda.',
  empty: 'Belum ada terbitan yang diterbitkan.',
  allIssues: 'Semua terbitan',
  otherIssuesAria: 'Terbitan lain',
  issueLabel: 'Terbitan {issue}',
};

export default ms;
