// ZI 2.0 · prototype-mobile/site-components.js @ 91fc431
export const createMaterialCard = (item) => {
  const card = document.createElement("a");
  const image = document.createElement("img");
  const imageFrame = document.createElement("div");
  imageFrame.className = "card-photo-frame";
  image.className = "card-photo";
  imageFrame.append(image);
  const type = document.createElement("span");
  const content = document.createElement("div");
  const title = document.createElement("h3");
  const meta = document.createElement("p");

  card.className = "material-card";
  card.href = item.href;
  card.draggable = false;
  imageFrame.classList.add("material-card__image");
  image.src = item.image;
  image.alt = item.imageAlt || "";
  image.loading = "lazy";
  image.draggable = false;
  type.className = "content-badge";
  type.textContent = item.type;
  content.className = "material-card__content";
  title.textContent = item.displayTitle || item.title;
  meta.className = "material-card__meta";
  meta.textContent = item.meta || item.categoryLabel || "";
  // Some catalogs pass a category-only meta string; keep their source date visible too.
  if (item.date && !/\d{4}/.test(meta.textContent)) {
    const date = new Date(`${item.date}T12:00:00`);
    if (!Number.isNaN(date.getTime())) {
      const dateText = new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })
        .format(date).replace(' г.', '');
      meta.textContent = [meta.textContent, dateText].filter(Boolean).join(' · ');
    }
  }
  if (item.dateIsDemo) {
    meta.dataset.demoDate = '';
    meta.title = 'Условная дата публикации для прототипа';
    meta.setAttribute('aria-label', `${meta.textContent}. Условная дата публикации для прототипа`);
  }
  content.append(title);
  if (item.showMeta !== false) content.append(meta);
  card.append(imageFrame);
  if (item.showType !== false) card.append(type);
  card.append(content);
  return card;
};
