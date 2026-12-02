/**
 * Copy for the 404 page (`/aied/404.html`). The page is otherwise the search
 * page, so the only strings it adds are the heading and the two ways out.
 */
export interface NotFoundStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** First paragraph. May contain inline HTML and links. */
  messageHtml: string;
  /** Second paragraph, pointing at the search form below. */
  searchHtml: string;
}

const ms: NotFoundStrings = {
  title: 'Halaman Tidak Dijumpai',
  h1: 'Halaman Tidak Dijumpai',
  messageHtml:
    'Kami tidak dapat menjumpai halaman yang anda minta. Pautan yang membawa anda ke sini mungkin sudah lapuk, atau halaman itu mungkin telah dinamakan semula. Anda boleh bermula semula dari <a href="/aied/">laman utama</a>.',
  searchHtml:
    'Atau cari di seluruh pangkalan pengetahuan di bawah. Setiap artikel, konsep, Soalan Lazim dan sumber diindeks, dan penapis menyempitkan carian mengikut disiplin, tahap, khalayak atau kaedah penyelidikan.',
};

export default ms;
