/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Spanish visitor can see what the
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

const fa: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    'خبرنامهٔ هفتگی پایگاه دانش هوش مصنوعی در آموزش: اینکه پژوهش‌های تازه برای مدرسان، توسعه‌دهندگان، پژوهشگران و مدیران چه معنایی دارند.',
  introHtml:
    'خلاصه‌ای هفتگی از <a href="/aied/">پایگاه دانش هوش مصنوعی در آموزش</a>، دربارهٔ اینکه پژوهش‌های تازه‌منتشرشده در همان هفته برای مدرسان، توسعه‌دهندگان، پژوهشگران و مدیران چه معنایی دارند. هر شماره برای هر ادعا به مقالهٔ پشت آن پیوند می‌دهد، و بخش کارهای داخلی در پایان، تغییرهای خود سایت را پی می‌گیرد.',
  feedsHtml:
    'دو خوراک RSS آن را منتشر می‌کنند. <a href="/aied/news/rss.xml">خوراک خبرنامه</a> فقط شماره‌ها را دارد، هفته‌ای یک مدخل. <a href="/aied/rss.xml">خوراک پایگاه دانش</a> هر خلاصهٔ مقالهٔ تازه را به‌محض افزوده‌شدن دارد، که همان مطالبی است که شماره‌ها از آن گرفته می‌شوند، با آهنگی بسیار سریع‌تر.',
  emailHtml:
    'برای دریافت هر شماره از راه ایمیل، خوراک خبرنامه را در <a href="https://blogtrottr.com/">Blogtrottr</a> جای‌گذاری کنید؛ سرویس رایگان و شخص ثالثی که یک خوراک را بر پایهٔ زمان‌بندی دلخواه شما به صندوق ورودی می‌فرستد. پیام‌های آن تبلیغاتی است.',
  linkedinHtml:
    'همچنین می‌توانید آن را در <a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a> دنبال کنید، جایی که هر شماره به‌صورت یک خبرنامهٔ LinkedIn در خوراک شما منتشر می‌شود.',
  empty: 'هنوز شماره‌ای منتشر نشده است.',
  allIssues: 'همهٔ شماره‌ها',
  otherIssuesAria: 'شماره‌های دیگر',
  issueLabel: 'شمارهٔ {issue}',
};

export default fa;
