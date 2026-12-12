/**
 * Progressive enhancement for the takeaways FAQ: section toolbars, section printing,
 * short handouts and the prediction widget for the opening study.
 *
 * Everything here is optional by design. Without JavaScript the page keeps its static
 * tables, its fragment links and all eight sections; nothing below removes content that
 * the reader needs.
 */
import { TAKEAWAY_AUDIENCES, AUDIENCE_CHOOSER } from '../data/takeawayAudiences';

const PAGE_TITLE = 'What Are the Main Takeaways From AI in Education Research, and What Should We Be Doing Differently?';
const ATTRIBUTION = 'AI in Education Knowledge Base';

const OPTIONS = [
  'The general-purpose chatbot group would outperform both other groups.',
  'The specially designed AI tutor group would outperform the no-AI group.',
  'Both AI groups would score significantly lower than the no-AI group.',
  'The general-purpose chatbot group would score lower than the no-AI group, with no significant difference between the specially designed tutor and no-AI groups.',
];

const FEEDBACK = [
  'Practice scores made the chatbot look strong. On the exam without AI it scored 17 percent below the group that never used AI, so completing the problems did not carry over.',
  'The tutor group gained 127 percent on practice and then did not differ significantly from the group that never used AI. Better practice alone cannot show an independent gain.',
  'Only the general chatbot group fell below the no-AI group. The tutor group was statistically indistinguishable from it on the exam.',
  'That is what happened: the chatbot group scored 17 percent below the no-AI group, and the tutor group showed no significant difference. Same model, different design. Which part of your own assignment would you still be practicing?',
];

const base = () => `${location.origin}${location.pathname.replace(/\/+$/, '')}`;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, string> = {}, text?: string) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => node.setAttribute(k, v));
  if (text) node.textContent = text;
  return node;
}


/** Copy, or hand the reader a selected field when the clipboard is blocked. */
async function copyOrShow(button: HTMLElement, text: string, done: string, idle: string) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = done;
    window.setTimeout(() => { button.textContent = idle; }, 2500);
  } catch {
    let field = button.nextElementSibling as HTMLInputElement | null;
    if (!field || !field.classList.contains('takeaway-fallback')) {
      field = el('input', { class: 'takeaway-fallback', readonly: '', 'aria-label': 'Copy this link' }) as HTMLInputElement;
      button.after(field);
    }
    field.value = text;
    field.focus();
    field.select();
    button.textContent = 'Press Ctrl+C';
  }
}

function toolbar(fragment: string, label: string, key: string, section: HTMLElement) {
  const wrap = el('div', { class: 'takeaway-tools', 'data-pagefind-ignore': '' });

  const copy = el('button', { type: 'button', class: 'takeaway-action' }, 'Copy section link');
  copy.addEventListener('click', () => {
    void copyOrShow(copy, `${base()}#${fragment}`, 'Link copied', 'Copy section link');
  });

  const print = el('button', { type: 'button', class: 'takeaway-action' }, 'Print this section');
  print.addEventListener('click', () => printSection(section, label, fragment));

  const handout = el('button', { type: 'button', class: 'takeaway-action' }, 'Download short handout');
  handout.addEventListener('click', () => downloadHandout(section, label, key, fragment));

  const seeAlso = findSeeAlso(section);
  const explore = seeAlso
    ? el('a', { class: 'takeaway-action', href: seeAlso }, 'Explore the research')
    : el('a', { class: 'takeaway-action', href: `#${AUDIENCE_CHOOSER}` }, 'Choose another audience');

  wrap.append(copy, print, handout, explore);

  if (key === 'student') {
    const share = el('button', { type: 'button', class: 'takeaway-action' }, 'Share with my class');
    share.addEventListener('click', () => {
      const message = `Before your next assignment, try one of these ways of studying with AI. Which one helped you figure out what you still need to practice? ${base()}#${fragment} Follow your assignment's AI guidelines.`;
      void copyOrShow(share, message, 'Message copied', 'Share with my class');
    });
    wrap.append(share);
  }

  return wrap;
}

function findSeeAlso(section: HTMLElement): string | null {
  const marks = Array.from(section.querySelectorAll('p, strong'));
  const marker = marks.find((n) => (n.textContent || '').trim().toLowerCase() === 'see also');
  const scope = marker?.closest('p')?.nextElementSibling ?? null;
  const link = (scope || section).querySelector('a[href]');
  return link ? (link as HTMLAnchorElement).getAttribute('href') : null;
}

function printSection(section: HTMLElement, label: string, fragment: string) {
  const head = el('div', { class: 'takeaway-print-head' });
  head.innerHTML =
    `<p class="takeaway-print-title"><strong>${escapeHtml(label)}</strong></p>` +
    `<p>${escapeHtml(ATTRIBUTION)} · ${escapeHtml(PAGE_TITLE)}</p>` +
    `<p>${escapeHtml(`${base()}#${fragment}`)}</p>`;
  section.prepend(head);
  section.classList.add('print-target');
  document.documentElement.classList.add('printing-takeaway');

  const cleanup = () => {
    document.documentElement.classList.remove('printing-takeaway');
    section.classList.remove('print-target');
    head.remove();
    window.removeEventListener('afterprint', cleanup);
  };
  window.addEventListener('afterprint', cleanup);
  window.print();
  window.setTimeout(cleanup, 1000);
}

function downloadHandout(section: HTMLElement, label: string, key: string, fragment: string) {
  const audience = TAKEAWAY_AUDIENCES.find((a) => a.key === key);
  const clone = section.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('.takeaway-tools, .takeaway-print-head, script, style').forEach((n) => n.remove());

  const excerpt = selectExcerpt(clone);
  excerpt.querySelectorAll('a[href]').forEach((a) => {
    const href = a.getAttribute('href') || '';
    try {
      a.setAttribute('href', new URL(href, `${base()}/`).href);
    } catch {
      /* leave as-is */
    }
  });

  const doc = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(label)} takeaways: AI in education research</title>
<style>
 body{font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1c1c1e;max-width:42rem;margin:2rem auto;padding:0 1.25rem}
 h1{font-size:1.5rem;line-height:1.3;margin:0 0 .35rem}
 .meta{color:#555;font-size:.85rem;margin:0 0 1.5rem}
 h2{font-size:1.2rem;margin:1.8rem 0 .6rem}
 h3{font-size:1.02rem;margin:1.3rem 0 .4rem}
 table{border-collapse:collapse;width:100%;font-size:.92rem;margin:.8rem 0}
 th,td{border:1px solid #ccc;padding:.4rem .5rem;text-align:left;vertical-align:top}
 blockquote{margin:.8rem 0;padding:.4rem .9rem;border-left:3px solid #999;color:#333}
 a{color:#1a4fa0}
 ul,ol{padding-left:1.3rem}
 @media print{body{margin:0;max-width:none} a{color:inherit} }
</style>
</head>
<body>
<h1>${escapeHtml(label)} takeaways</h1>
<p class="meta">${escapeHtml(ATTRIBUTION)} · <a href="${escapeHtml(`${base()}#${fragment}`)}">Read the full section</a></p>
${excerpt.innerHTML}
</body>
</html>`;

  const blob = new Blob([doc], { type: 'text/html' });
  const link = el('a', { href: URL.createObjectURL(blob), download: audience?.handout || `aied-${key}-takeaways.html` });
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

/** Short version, a diagnostic block, one activity block, and up to three links. */
function selectExcerpt(section: HTMLElement): HTMLElement {
  const out = el('div');
  const children = Array.from(section.children);
  const isSeeAlso = (n: Element) => (n.textContent || '').trim().toLowerCase() === 'see also';

  const shortVersion = children.find(
    (n) => n.tagName === 'P' && (n.textContent || '').startsWith('The short version'),
  );
  if (shortVersion) out.append(shortVersion.cloneNode(true));

  const headings = children.filter((n) => /^H[34]$/.test(n.tagName));
  const tryHeading = headings.find((h) => /something to try|something worth|questions to ask/i.test(h.textContent || ''));
  const picks = [headings[0], tryHeading].filter(Boolean) as Element[];

  const appended = new Set<Element>();
  for (const heading of picks) {
    if (appended.has(heading)) continue;
    let node: Element | null = heading;
    while (node && !/^H[234]$/.test(node.tagName) || node === heading) {
      if (isSeeAlso(node)) break;
      out.append(node.cloneNode(true));
      appended.add(node);
      node = node.nextElementSibling;
      if (node && /^H[234]$/.test(node.tagName) && node !== heading) break;
    }
  }

  const marker = children.find(isSeeAlso);
  const list = marker?.nextElementSibling;
  if (list && list.tagName === 'UL') {
    const copy = list.cloneNode(true) as HTMLElement;
    Array.from(copy.querySelectorAll('li')).slice(3).forEach((li) => li.remove());
    const p = el('p');
    p.append(el('strong', {}, 'See also'));
    p.append(copy);
    out.append(p);
  }

  if (!out.children.length) children.forEach((n) => out.append(n.cloneNode(true)));
  return out;
}

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function enhancePrediction(root: HTMLElement) {
  const question = Array.from(root.querySelectorAll('p')).find((p) =>
    (p.textContent || '').includes('Which group would you expect to perform best'),
  );
  if (!question) return;
  const table = root.querySelector('table');
  if (!table) return;

  question.id = 'prediction-question';

  const form = el('form', { class: 'prediction', 'data-pagefind-ignore': '' });
  const field = el('fieldset', { 'aria-labelledby': 'prediction-question' });
  field.append(el('legend', { class: 'visually-hidden' }, 'Your prediction'));

  const inputs: HTMLInputElement[] = [];
  OPTIONS.forEach((text, i) => {
    const id = `prediction-option-${i + 1}`;
    const label = el('label', { class: 'prediction-option', for: id });
    const input = el('input', { type: 'radio', name: 'prediction', id, value: String(i) }) as HTMLInputElement;
    input.addEventListener('change', () => {
      show.disabled = false;
    });
    inputs.push(input);
    label.append(input, el('span', {}, text));
    field.append(label);
  });

  const actions = el('div', { class: 'prediction-actions' });
  const show = el('button', { type: 'submit', class: 'takeaway-action', disabled: '' }, 'Show findings');
  const skip = el('button', { type: 'button', class: 'takeaway-action' }, 'Skip to the results');
  actions.append(show, skip);
  field.append(actions);
  form.append(field);

  const feedback = el('p', { class: 'prediction-feedback', role: 'status', 'aria-live': 'polite' });

  // The table and the paragraphs that interpret it stay visible without JavaScript and
  // are wrapped here so the enhanced page can reveal them together.
  const findings = el('div', { class: 'prediction-findings' });
  const start = table;
  const stop = Array.from(root.children).find((n) =>
    (n.textContent || '').startsWith('So does AI help or hurt learning'),
  );
  let node: Element | null = start;
  const moving: Element[] = [];
  while (node && node !== stop) {
    moving.push(node);
    node = node.nextElementSibling;
  }
  moving.forEach((n) => findings.append(n));
  findings.hidden = true;

  const resultsHeading = el('h3', { id: 'prediction-results', tabindex: '-1' }, 'What happened');
  resultsHeading.hidden = true;

  form.append(feedback);
  if (stop) stop.parentElement?.insertBefore(resultsHeading, stop);
  else root.append(resultsHeading);
  resultsHeading.after(findings);
  resultsHeading.parentElement?.insertBefore(form, resultsHeading);

  const reveal = (choice: number | null) => {
    findings.hidden = false;
    resultsHeading.hidden = false;
    feedback.textContent = choice === null ? '' : FEEDBACK[choice];
    feedback.hidden = choice === null;
    form.querySelectorAll('input').forEach((i) => { (i as HTMLInputElement).disabled = true; });
    resultsHeading.focus({ preventScroll: false });
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const picked = inputs.find((i) => i.checked);
    reveal(picked ? Number(picked.value) : null);
  });
  skip.addEventListener('click', () => reveal(null));
}

function enhance() {
  const root = document.querySelector('[data-pagefind-body]') as HTMLElement | null;
  if (!root) return;
  const headings = Array.from(root.querySelectorAll('h2')) as HTMLHeadingElement[];
  const firstH2 = headings[0];

  if (firstH2 && firstH2.id === 'if-you-only-have-a-minute') enhancePrediction(root);

  for (const audience of TAKEAWAY_AUDIENCES) {
    const h2 = headings.find((h) => h.id === audience.fragment);
    if (!h2) continue;

    const section = el('section', { class: 'takeaway-section', 'data-audience': audience.key });
    h2.parentElement?.insertBefore(section, h2);
    section.append(h2);

    let next = section.nextElementSibling;
    while (next && !(next.tagName === 'H2')) {
      const after = next.nextElementSibling;
      section.append(next);
      next = after;
    }

    h2.after(toolbar(audience.fragment, audience.shortLabel, audience.key, section));
  }

  anchorToHash();
}

/** Re-anchor a shared role link after the sections have moved nodes around. */
function anchorToHash() {
  const hash = decodeURIComponent(location.hash.slice(1));
  if (!hash || !TAKEAWAY_AUDIENCES.some((a) => a.fragment === hash)) return;
  const jump = () => {
    const target = document.getElementById(hash);
    if (target) target.scrollIntoView({ block: 'start' });
  };
  requestAnimationFrame(() => requestAnimationFrame(jump));
  window.setTimeout(jump, 250);
}

window.addEventListener('load', () => anchorToHash(), { once: true });

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', enhance, { once: true });
} else {
  enhance();
}
