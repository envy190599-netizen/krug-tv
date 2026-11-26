const masthead = document.querySelector('#site-header');
function updateHeaderOffset() {
  document.documentElement.style.setProperty('--masthead-height', masthead.offsetHeight + 'px');
}
updateHeaderOffset();
new ResizeObserver(updateHeaderOffset).observe(masthead);
const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  navigation.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
}
menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!masthead.contains(event.target) && menuButton.getAttribute('aria-expanded') === 'true') setMenu(false);
});
navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') { setMenu(false); menuButton.focus(); } });
window.matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) setMenu(false); });
const story = document.querySelector('#guest-story');
if (story) story.addEventListener('input', () => { document.querySelector('#story-count').textContent = `${story.value.length} / 3000`; });

function fieldError(field) {
  const value = field.value.trim();
  if (field.required && !value) return field.tagName === 'SELECT' ? 'Выберите программу.' : 'Заполните это поле.';
  if (!value) return '';
  if (field.type === 'email' && field.validity.typeMismatch) return 'Укажите почту в формате name@example.ru.';
  if (field.type === 'number' && (!Number.isInteger(Number(value)) || Number(value) < 18 || Number(value) > 120)) return 'Укажите возраст от 18 до 120 лет.';
  if (field.type === 'tel') {
    const digits = value.replace(/\D/g, '');
    if (!/^\+?[\d\s()-]+$/.test(value) || digits.length < 10 || digits.length > 15) {
      return 'Введите от 10 до 15 цифр. Допустимы плюс в начале, пробелы, скобки и дефисы.';
    }
  }
  if (field.minLength > 0 && value.length < field.minLength) return `Расскажите немного подробнее — минимум ${field.minLength} символов.`;
  return '';
}
function updateError(field, message) {
  const error = document.getElementById(`${field.id}-error`);
  if (message) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
  const descriptionIds = (field.getAttribute('aria-describedby') || '').split(' ').filter(Boolean).filter(id => id !== `${field.id}-error`);
  if (message && error) descriptionIds.push(error.id);
  if (descriptionIds.length) field.setAttribute('aria-describedby', descriptionIds.join(' ')); else field.removeAttribute('aria-describedby');
  if (error) error.textContent = message;
}
document.querySelectorAll('[data-local-form]').forEach(form => {
  const fields = [...form.querySelectorAll('input,textarea,select')];
  const summary = form.querySelector('.error-summary');
  let submitted = false;
  function renderSummary(errors, moveFocus = false) {
    summary.replaceChildren();
    summary.hidden = !errors.length;
    if (!errors.length) return;
    const title = document.createElement('strong'); title.textContent = 'Проверьте отмеченные поля'; summary.append(title);
    const list = document.createElement('ul');
    for (const {field, message} of errors) {
      const item = document.createElement('li'); const link = document.createElement('a');
      const label = form.querySelector(`label[for="${field.id}"]`);
      link.href = `#${field.id}`; link.textContent = `${label?.textContent.replace(' *', '')}: ${message}`;
      link.addEventListener('click', event => { event.preventDefault(); field.focus(); });
      item.append(link); list.append(item);
    }
    summary.append(list); if (moveFocus) summary.focus();
  }
  function getErrors() { return fields.map(field => ({field, message:fieldError(field)})).filter(item => item.message); }
  for (const field of fields) {
    field.addEventListener('blur', () => { if (field.value || submitted) updateError(field, fieldError(field)); });
    field.addEventListener('input', () => { if (field.hasAttribute('aria-invalid') || submitted) updateError(field, fieldError(field)); if (submitted) renderSummary(getErrors()); });
    field.addEventListener('change', () => { if (submitted) { updateError(field, fieldError(field)); renderSummary(getErrors()); } });
  }
  form.addEventListener('submit', event => {
    event.preventDefault(); submitted = true;
    const errors = getErrors(); fields.forEach(field => updateError(field, fieldError(field))); renderSummary(errors, true);
    if (errors.length) return;
    form.hidden = true;
    const panel = form.parentElement.querySelector('.success-panel'); panel.hidden = false; panel.focus(); panel.scrollIntoView({block:'center', behavior:window.matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'});
  });
  form.parentElement.querySelector('[data-reset-form]').addEventListener('click', () => {
    form.parentElement.querySelector('.success-panel').hidden = true; form.hidden = false; submitted = false; summary.hidden = true; fields.forEach(field => updateError(field, '')); fields[0].focus();
  });
});

const film = document.querySelector('#production-film');
if (film) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function updatePlayback() {
    if (motion.matches) {
      film.pause();
    } else {
      // The poster stays visible if autoplay is unavailable.
      film.play().catch(() => {});
    }
  }
  motion.addEventListener('change', updatePlayback);
  updatePlayback();
}

const serviceField = document.querySelector('#service');
if (serviceField) {
  const slug = new URLSearchParams(location.search).get('service');
  const choice = Array.from(serviceField.options).find(option => option.dataset.service === slug);
  if (choice) serviceField.value = choice.value;
}
