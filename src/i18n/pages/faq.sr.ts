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

const sr: FaqStrings = {
  title: 'FAQ',
  h1: 'Често постављана питања',
  introHtml:
    'Овај одељак одговара на честа питања о <strong>AI у образовању</strong> — шта истраживања показују о томе како AI утиче на наставу и учење и како наставници, предавачи и дизајнери наставе могу те доказе применити у пракси. Сваки одговор извлачи налазе из истраживања сажетих у овој бази знања, повезујући питање са релевантним <a href="/aied/concepts/">појмовима</a> и чланцима за дубље читање.',
  assistantHtml:
    'Имате питање на које овде нема одговора? Питајте сопственог AI асистента помоћу странице <a href="/aied/ai">Коришћење ове базе знања са сопственим AI асистентом</a>, која објашњава како усмерити агента на цео каталог ради утемељених одговора са цитатима.',
  empty: 'Још нема FAQ.',
  sectionHeadings: {
    'Start here': 'Почните овде',
    'Course and institutional policy': 'Правила предмета и установе',
    'Designing courses and activities': 'Обликовање предмета и активности',
    'Assessment, feedback and integrity': 'Процена, повратна информација и академска честитост',
    'How students learn and use AI': 'Како ученици и студенти уче и користе AI',
    'Particular learners, access and wellbeing': 'Различити ученици, приступ и добробит',
    'Careers and AI literacy': 'Каријере и AI писменост',
    'Building and evaluating educational AI': 'Израда и евалуација образовног AI',
    'Research practice': 'Истраживачка пракса',
  },
  sectionBlurbs: {
    'Start here': 'Два широка питања која вреди прочитати пре конкретних, без обзира на вашу улогу.',
    'Course and institutional policy': 'За наставнике који пишу правила која читају студенти, те за администраторе и стручњаке за развој наставе који их одређују на нивоу програма.',
    'Designing courses and activities': 'За свакога ко одлучује где AI улази у задатак, семестар или онлајн предмет, и за наставнике који желе да поврате време које им је AI требало да уштеди.',
    'Assessment, feedback and integrity': 'Највећа скупина, јер су овде докази најоштрији и јер последице завршавају у досијеу студента.',
    'How students learn and use AI': 'За питања о томе шта студенти заиста добијају, шта ризикују да изгубе и како уз њих сачувати учење.',
    'Particular learners, access and wellbeing': 'За наставнике и стручне службе који дизајн прилагођавају онима који су заиста у учионици, и за администраторе који мисле на оне који нису.',
    'Careers and AI literacy': 'За дизајнере наставе и руководиоце програма који одговарају студентима што питају чему све то служи.',
    'Building and evaluating educational AI': 'За програмере, дизајнере наставе и истраживаче који тутора, симулацију или платформу уводе у стварни предмет.',
    'Research practice': 'За истраживаче који у овој области извештавају, рецензирају или планирају рад.',
  },
};

export default sr;
