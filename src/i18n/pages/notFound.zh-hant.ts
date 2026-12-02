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

const zhHant: NotFoundStrings = {
  title: '找不到頁面',
  h1: '找不到頁面',
  messageHtml:
    '我們找不到你請求的頁面。帶你來到這裡的連結可能已經失效，或者頁面已經重新命名。你可以從<a href="/aied/">首頁</a>重新開始。',
  searchHtml:
    '也可以在下方搜尋整個知識庫。所有文章、概念、常見問題（FAQ）與資源都已建立索引，篩選器可依學科、教育階段、受眾或研究方法縮小搜尋範圍。',
};

export default zhHant;
