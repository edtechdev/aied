// The opening prediction belongs to takeaways. All FAQs use faqHandouts for printing.
const OPTIONS = [
  'The chatbot group would score higher than the no-AI group. The tutor group would show no significant difference.',
  'The tutor group would score higher than the no-AI group. The chatbot group would show no significant difference.',
  'The tutor group would score lower than the no-AI group. The chatbot group would show no significant difference.',
  'The chatbot group would score lower than the no-AI group. The tutor group would show no significant difference.',
];

const FEEDBACK = [
  'The chatbot group scored 48 percent higher than the no-AI group on practice problems but 17 percent lower on the exam. The tutor group showed no significant difference on the exam.',
  'The tutor group scored 127 percent higher than the no-AI group on practice problems. On the exam, that difference was no longer significant, and the chatbot group scored 17 percent lower than the no-AI group.',
  'The tutor group’s exam scores did not differ significantly from the no-AI group’s. The chatbot group scored 17 percent lower than the no-AI group on the exam.',
  'That is what happened. The chatbot group scored 17 percent lower than the no-AI group on the exam. The tutor group showed no significant difference. Both tools used the same model. Which parts of your own assignment would each tool let you practice?',
];

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, string> = {}, text?: string) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([k, v]) => node.setAttribute(k, v));
  if (text) node.textContent = text;
  return node;
}

export function enhancePrediction(root: HTMLElement) {
  const question = Array.from(root.querySelectorAll('p')).find((p) =>
    (p.textContent || '').includes('Which group would you expect to perform best'),
  );
  if (!question || root.querySelector('.prediction')) return;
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
  if (!stop) return;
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
  stop.parentElement?.insertBefore(resultsHeading, stop);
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
