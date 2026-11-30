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

const sr: NotFoundStrings = {
  title: 'Страница није пронађена',
  h1: 'Страница није пронађена',
  messageHtml:
    'Нисмо могли да пронађемо страницу коју сте тражили. Веза која вас је довела овде можда је застарела или је страница преименована. Можете почети изнова са <a href="/aied/">почетне странице</a>.',
  searchHtml:
    'Или претражите целу базу знања испод. Индексирани су сви чланци, појмови, FAQ и ресурси, а филтери сужавају претрагу по дисциплини, нивоу, публици или дизајну истраживања.',
};

export default sr;
