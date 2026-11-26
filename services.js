import { createMaterialCard } from './assets/zi/material-card.js';

const services = [
  {
    "slug": "television",
    "title": "Телевизионный продакшн",
    "image": "assets/service-television.webp",
    "imageAlt": "Видеокамера с открытым монитором на съёмочной площадке",
    "meta": "Разрабатываем формат и пишем сценарий. Снимаем передачи в студии и на выезде."
  },
  {
    "slug": "live",
    "title": "Прямые эфиры и трансляции",
    "image": "assets/service-live.jpg",
    "imageAlt": "Два специалиста за пультом прямой трансляции",
    "meta": "Снимаем интервью и события в несколько камер. Ведём прямую трансляцию с площадки."
  },
  {
    "slug": "commercial",
    "title": "Рекламные ролики",
    "image": "assets/service-commercial.webp",
    "imageAlt": "Предметная съёмка в студии с осветительными приборами",
    "meta": "Показываем продукт в действии. Пишем сценарий, снимаем и монтируем рекламу для телевидения и интернета."
  },
  {
    "slug": "digital",
    "title": "Видео для соцсетей",
    "image": "assets/service-digital.webp",
    "imageAlt": "Студийный микрофон и наушники для записи подкаста",
    "meta": "Записываем интервью и подкасты. Из длинного разговора монтируем короткие видео для соцсетей."
  },
  {
    "slug": "editing",
    "title": "Монтаж и постпродакшн",
    "image": "assets/service-editing.webp",
    "imageAlt": "Монтажёр за рабочими мониторами",
    "meta": "Собираем сюжет из отснятых кадров, подбираем музыку и выравниваем звук. Добавляем графику и титры."
  }
];

const gallery = document.querySelector('[data-services]');
for (const service of services) {
  const card = createMaterialCard({
    ...service,
    href: 'contacts.html?service=' + service.slug + '#project',
    showType: false,
  });
  const heading = card.querySelector('h3');
  heading.id = 'service-' + service.slug;
  card.setAttribute('aria-labelledby', heading.id);
  gallery.append(card);
}
