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

const ha: NotFoundStrings = {
  title: 'Ba a Sami Shafin Ba',
  h1: 'Ba a Sami Shafin Ba',
  messageHtml:
    'Ba mu sami shafin da ka nema ba. Hanyar haɗin da ta kawo ka nan tana iya zama daɗewa, ko an sake masa suna. Za ka iya sake farawa daga <a href="/aied/">shafin gida</a>.',
  searchHtml:
    'Ko kuma bincika duk rijiyar ilimi a ƙasa. Kowane muƙala, raʼayi, tambaya da albarkatu an yi musu jeri, kuma matatun suna taƙaita bincike bisa fanni, mataki, masu saurare ko hanyar bincike.',
};

export default ha;
