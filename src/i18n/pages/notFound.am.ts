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

const am: NotFoundStrings = {
  title: 'ገጹ አልተገኘም',
  h1: 'ገጹ አልተገኘም',
  messageHtml:
    'የጠየቁትን ገጽ ማግኘት አልቻልንም። እዚህ ያመጣዎት አገናኝ ጊዜው ያለፈበት ሊሆን ይችላል፣ ወይም ገጹ ተሰይሞ ሊሆን ይችላል። ከ<a href="/aied/">መነሻ ገጽ</a> እንደገና መጀመር ይችላሉ።',
  searchHtml:
    'ወይም ከታች ያለውን ሙሉ የእውቀት መሠረት ይፈልጉ። እያንዳንዱ ጽሑፍ፣ ጽንሰ-ሐሳብ፣ ተደጋጋሚ ጥያቄና ሀብት በመረጃ ጠቋሚ ውስጥ ይገኛል፤ ማጣሪያዎቹም ፍለጋን በትምህርት ዘርፍ፣ በደረጃ፣ በታዳሚ ወይም በጥናት ዘዴ ያጠባሉ።',
};

export default am;
