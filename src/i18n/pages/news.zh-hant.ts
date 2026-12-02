/**
 * Copy for the newsletter archive (`/aied/news`) and the chrome of one issue.
 *
 * The issues themselves are English-only: they live in content/en/newsletters, carry
 * no translations, and their markdown is the whole body. What a translated reader
 * gets here is the surrounding copy, so a Traditional Chinese visitor can see what the
 * newsletter is, when issues appeared, and how to get back to the list.
 */
import type { NewsStrings } from './news.en';

const zhHant: NewsStrings = {
  title: 'AIEd Research Weekly Update',
  description:
    '教育中的人工智慧知識庫的每週電子報：新研究對教師、開發者、研究者與管理者意味著什麼。',
  introHtml:
    '來自<a href="/aied/">教育中的人工智慧知識庫</a>的每週簡報，說明當週發表的新研究對教師、開發者、研究者與管理者意味著什麼。每一期都為每項論斷連結其背後的論文，末尾的內部工作記錄則追蹤網站本身的變動。',
  feedsHtml:
    '內容透過兩個 RSS 摘要發布。<a href="/aied/news/rss.xml">電子報摘要</a>只收錄各期，每週一則。<a href="/aied/rss.xml">知識庫摘要</a>在每篇新文章摘要加入時即收錄，與各期取材相同，但頻率高得多。',
  emailHtml:
    '如需透過電子郵件接收每一期，請把電子報摘要貼到<a href="https://blogtrottr.com/">Blogtrottr</a>，這是一個免費的第三方服務，會依你選擇的時間表把摘要寄到你的信箱。它的郵件帶有廣告。',
  linkedinHtml:
    '你也可以在<a href="https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=7519570283561852928">LinkedIn</a>上追蹤它，每一期都會以 LinkedIn 電子報的形式出現在你的動態中。',
  empty: '尚未發布任何期號。',
  allIssues: '全部期號',
  otherIssuesAria: '其他期號',
  issueLabel: '第 {issue} 期',
};

export default zhHant;
