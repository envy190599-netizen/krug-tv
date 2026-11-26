const page = document.body.dataset.page;
const skip = document.createElement('a');
skip.className = 'skip-link';
skip.href = '#main';
skip.textContent = 'К содержимому';
document.querySelector('#site-header').before(skip);
const closeIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const brand = '<a class="brand" href="index.html" aria-label="Круг ТВ — главная"><img src="assets/krug-tv.svg" width="170" height="50" alt="КРУГ ТВ"></a>';
const currentPage = name => page === name ? 'aria-current="page"' : '';
document.querySelector('#site-header').innerHTML = `
  <div class="masthead container">
    <div class="masthead-brand">${brand}<span>Телевизионный продакшн</span></div>
    <kt-action class="menu-button" type="button" aria-label="Открыть меню" aria-expanded="false" aria-controls="navigation"><span class="menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><span class="close-icon">${closeIcon}</span></kt-action>
    <nav class="header-nav" id="navigation" aria-label="Основная навигация">
      <div class="header-links">
        <a href="index.html" ${currentPage('home')}>Главная</a>
      <a href="index.html#projects">Наши проекты</a>
      <a href="index.html#services">Услуги</a>
      <a href="contacts.html" ${currentPage('contacts')}>Контакты</a>
      </div>
      <div class="header-actions">
      <kt-action data-variant="secondary" href="guests.html" ${currentPage('guests')}>Стать гостем</kt-action>
      <kt-action href="contacts.html#project">Обсудить проект</kt-action>
      </div>
    </nav>
  </div>`;
document.querySelector('#site-footer').innerHTML = `
  <div class="footer-shell container">
    <div class="footer-top">
      <div>${brand}</div>
      <nav class="footer-links" aria-label="Навигация в подвале">
        <a href="index.html#projects">Наши проекты</a><a href="index.html#services">Услуги</a>
        <a href="contacts.html">Контакты</a><a href="guests.html">Гостям</a>
      </nav>
    </div>
    <div class="footer-bottom">
      <p>© ${new Date().getFullYear()} Круг ТВ</p>
      <nav class="legal-links" aria-label="Правовая информация">
        <a href="legal.html#privacy">Политика конфиденциальности</a>
        <a href="legal.html#cookies">Файлы cookie</a>
        <a href="legal.html#terms">Условия использования</a>
      </nav>
    </div>
  </div>`;

// Render a single native interactive element. Labels inside linked tiles remain spans
// so the entire tile has one keyboard stop and one accessible name.
class StudioAction extends HTMLElement {
  connectedCallback() {
    const tag = this.hasAttribute('href') ? 'a' : this.hasAttribute('data-tile-label') ? 'span' : 'button';
    const control = document.createElement(tag);
    for (const attribute of this.attributes) {
      if (attribute.name !== 'data-tile-label') control.setAttribute(attribute.name, attribute.value);
    }
    if (tag === 'button' && !control.hasAttribute('type')) control.type = 'button';
    control.classList.add('ui-action');
    if (this.closest('[data-media]')) control.classList.add('ui-action-media');
    control.append(...this.childNodes);
    this.replaceWith(control);
  }
}
customElements.define('kt-action', StudioAction);

for (const intro of document.querySelectorAll('[data-page-title]')) {
  const kicker = document.createElement('p');
  kicker.className = 'eyebrow';
  kicker.textContent = intro.dataset.pageKicker;
  const title = document.createElement('h1');
  title.textContent = intro.dataset.pageTitle;
  intro.prepend(kicker, title);
}

for (const panel of document.querySelectorAll('[data-form-title]')) {
  const title = document.createElement('h2');
  title.textContent = panel.dataset.formTitle;
  const required = document.createElement('p');
  required.textContent = 'Поля со звёздочкой обязательны';
  panel.append(title, required);
}

for (const wrapper of document.querySelectorAll('[data-field-label]')) {
  const control = wrapper.querySelector('input, select, textarea');
  const label = document.createElement('label');
  label.htmlFor = control.id;
  label.textContent = wrapper.dataset.fieldLabel;
  const error = document.createElement('span');
  error.className = 'field-error';
  error.id = control.id + '-error';
  wrapper.prepend(label);
  wrapper.append(error);
}

for (const form of document.querySelectorAll('[data-local-form]')) {
  const summary = document.createElement('div');
  summary.className = 'error-summary';
  summary.tabIndex = -1;
  summary.hidden = true;
  form.prepend(summary);
}

for (const panel of document.querySelectorAll('[data-success-title]')) {
  panel.tabIndex = -1;
  const icon = document.createElement('span');
  icon.className = 'success-icon';
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = '✓';
  const title = document.createElement('h2');
  title.textContent = panel.dataset.successTitle;
  const back = document.createElement('kt-action');
  back.dataset.resetForm = '';
  back.textContent = panel.dataset.backLabel;
  panel.prepend(icon);
  panel.append(title, back);
}

