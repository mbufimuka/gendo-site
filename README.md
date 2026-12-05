# GENDO. Командующий Nerv

Сайт-визитка для **Гэндо Икари** — командующего организации Nerv из аниме «Евангелион».
Одностраничный адаптивный сайт: биография и хронология, мотивация персонажа, организации Nerv и Seele,
галерея образа в разных адаптациях, цитаты, комментарии создателей, лор для фанатов и форма обратной связи.

Учебная практика УП.11, разработчик — Парфенова Д. Г., группа ИСП-34.

## 🔴 Живая демо

### [mbufimuka.github.io/gendo-site](https://mbufimuka.github.io/gendo-site/)

## Скриншоты

| Десктоп (1440 px) | Мобильный (360 px) | Мобильное меню |
|---|---|---|
| ![Главный экран, десктоп](docs/screenshots/desktop.jpg) | ![Главный экран, мобильный](docs/screenshots/mobile.jpg) | ![Мобильное меню](docs/screenshots/mobile-menu.jpg) |

## Технологии и инструменты

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6-F7DF1E?logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=github&logoColor=white)
![Figma](https://img.shields.io/badge/Figma-F24E1E?logo=figma&logoColor=white)
![Formspree](https://img.shields.io/badge/Formspree-E5122E?logoColor=white)

- **HTML5** — семантическая разметка (`header`, `nav`, `main`, `section`, `footer`), атрибуты доступности
- **CSS3** — CSS-переменные, Flexbox и Grid, медиазапросы, именование классов по BEM
- **Vanilla JavaScript (ES6+)** — без библиотек и фреймворков
- **Formspree** — отправка формы на почту без backend-кода
- **Figma** — дизайн-система, макеты и интерактивный прототип
- **GitHub Pages** — хостинг

## Функциональность

- адаптивный дизайн для десктопа, планшета и смартфона (контрольные точки 1279 / 1023 / 767 / 359 px)
- навигация с плавной прокруткой и подсветкой текущего раздела
- бургер-меню на мобильных (закрывается крестиком, Esc и выбором пункта)
- слайдер галереи: стрелки, миниатюры, точки, клавиатура и свайп
- просмотр кадра крупно в модальном окне
- раскрывающийся блок «Дополнительная информация»
- форма обратной связи с валидацией на JavaScript, сообщениями об ошибке и успешной отправке
- кнопка «Наверх» и плавное появление блоков при прокрутке
- Lighthouse: Performance 90–100, Accessibility 100, Best Practices 100, SEO 100

## Установка и запуск

```bash
git clone https://github.com/mbufimuka/gendo-site.git
cd gendo-site
```

Откройте папку в VS Codium и запустите `index.html` через расширение **Live Server**
(правый клик по файлу → *Open with Live Server*). Сайт откроется по адресу `http://127.0.0.1:5500/`.

Без редактора можно использовать любой статический сервер, например:

```bash
python -m http.server 5500
```

## Структура проекта

```
gendo-site/
├── index.html            — разметка всей страницы
├── styles/
│   ├── style.css         — переменные, базовые стили и стили блоков (десктоп)
│   └── responsive.css    — адаптивность: планшет и мобильные
├── scripts/
│   └── script.js         — меню, прокрутка, слайдер, модальное окно, форма
├── assets/images/        — изображения (JPEG/WebP) и фон с сотами (SVG)
├── docs/
│   ├── TZ-GENDO.pdf      — техническое задание
│   └── screenshots/      — скриншоты для README
├── FUTURE.md             — планы по развитию
└── README.md
```

## Ссылки

- Техническое задание: [docs/TZ-GENDO.pdf](docs/TZ-GENDO.pdf)
- Макеты и прототип в Figma: [GENDO — сайт-визитка Гэндо Икари](https://www.figma.com/design/CQRHb2kuSCOLpAuCXklDVF/)
- Планы по развитию: [FUTURE.md](FUTURE.md)

---

Фан-сайт. Neon Genesis Evangelion © Gainax, khara. Образовательный проект.
