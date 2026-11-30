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

const tl: NotFoundStrings = {
  title: 'Hindi Natagpuan ang Pahina',
  h1: 'Hindi Natagpuan ang Pahina',
  messageHtml:
    'Hindi namin natagpuan ang pahinang hiniling mo. Maaaring luma na ang link na nagdala sa iyo rito, o naipalit na ang pangalan ng pahina. Maaari kang magsimulang muli sa <a href="/aied/">pangunahing pahina</a>.',
  searchHtml:
    'O maghanap sa buong base ng kaalaman sa ibaba. Naka-index ang bawat artikulo, konsepto, FAQ at mapagkukunan, at pinaliit ng mga filter ang paghahanap ayon sa disiplina, antas, mambabasa o pamamaraan ng pananaliksik.',
};

export default tl;
