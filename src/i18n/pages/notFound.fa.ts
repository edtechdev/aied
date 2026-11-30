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

const fa: NotFoundStrings = {
  title: 'صفحه یافت نشد',
  h1: 'صفحه یافت نشد',
  messageHtml:
    'صفحه‌ای را که خواسته بودید نیافتیم. پیوندی که شما را به اینجا آورده ممکن است کهنه باشد، یا نام صفحه تغییر کرده باشد. می‌توانید از <a href="/aied/">صفحهٔ اصلی</a> دوباره آغاز کنید.',
  searchHtml:
    'یا در ادامه در سراسر پایگاه دانش جست‌وجو کنید. هر مقاله، مفهوم، پرسش متداول و منبع نمایه شده است، و فیلترها جست‌وجو را بر پایهٔ رشته، سطح، مخاطب یا روش پژوهش محدود می‌کنند.',
};

export default fa;
