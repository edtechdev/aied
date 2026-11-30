/**
 * Copy for the FAQ index page (`/aied/faq`). The questions themselves come from
 * the `faqs` collection.
 */
export interface FaqStrings {
  /** <title> for the page. */
  title: string;
  /** The page heading. */
  h1: string;
  /** Intro paragraph. May contain inline HTML and links. */
  introHtml: string;
  /** Second intro paragraph, pointing at the bring-your-own-assistant page. */
  assistantHtml: string;
  /** Shown when the collection is empty. */
  empty: string;
  /**
   * Optional localized labels for the FAQ index sections, keyed by the English
   * heading from src/data/faqIndex.ts. A locale without an entry falls back to the
   * English heading, which is the site's usual rule for an untranslated heading.
   */
  sectionHeadings?: Record<string, string>;
  /** Optional localized section blurbs, keyed the same way. */
  sectionBlurbs?: Record<string, string>;
}

const fa: FaqStrings = {
  title: 'پرسش‌های متداول',
  h1: 'پرسش‌های متداول',
  introHtml:
    'این بخش به پرسش‌های رایج دربارهٔ <strong>هوش مصنوعی در آموزش</strong> پاسخ می‌دهد — اینکه پژوهش دربارهٔ تأثیر هوش مصنوعی بر آموزش و یادگیری چه می‌گوید، و مربیان، مدرسان و طراحان آموزشی چگونه می‌توانند آن شواهد را به کار ببندند. هر پاسخ یافته‌های پژوهش‌های خلاصه‌شده در سراسر این پایگاه دانش را خلاصه می‌کند و پرسش را به <a href="/aied/concepts/">مفاهیم</a> و مقاله‌های مرتبط برای خواندن بیشتر پیوند می‌دهد.',
  assistantHtml:
    'پرسشی دارید که اینجا پاسخ داده نشده است؟ با استفاده از صفحهٔ <a href="/aied/ai">استفاده از این پایگاه دانش با دستیار هوش مصنوعی خودتان</a> از دستیار هوش مصنوعی خود بپرسید؛ آن صفحه نشان می‌دهد چگونه یک عامل را به فهرست کامل متصل کنید تا پاسخ‌های مستند و ارجاع‌دار بگیرید.',
  empty: 'هنوز پرسش متداولی وجود ندارد.',
};

export default fa;
