/* =========================================================
   GENDO. Командующий Nerv — интерактивность (Vanilla JS, ES6+)
   1. Бургер-меню            6. Раскрытие «Дополнительной информации»
   2. Плавная прокрутка       7. Кнопка «Наверх»
   3. Подсветка пункта меню   8. Появление блоков при прокрутке
   4. Слайдер галереи         9. Валидация и отправка формы (Formspree)
   5. Окно просмотра (lightbox)
   ========================================================= */

document.documentElement.classList.remove('no-js');

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/* ---------- 1. Бургер-меню ---------- */
function initBurgerMenu() {
  const burger = $('.burger');
  const menu = $('.mobile-menu');
  const closeBtn = $('.mobile-menu__close');
  if (!burger || !menu) return;

  const open = () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    closeBtn.focus();
  };

  const close = () => {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
  };

  burger.addEventListener('click', open);
  closeBtn.addEventListener('click', () => {
    close();
    burger.focus();
  });

  // Клик по пункту: закрываем меню, прокрутка выполнится обработчиком якорей
  $$('[data-menu-link]', menu).forEach((link) => link.addEventListener('click', close));

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) close();
  });

  // Если экран расширился до планшета — меню не должно оставаться открытым
  window.matchMedia('(min-width: 768px)').addEventListener('change', (event) => {
    if (event.matches) close();
  });
}

/* ---------- 2. Плавная прокрутка к якорям с учётом шапки ---------- */
function initSmoothScroll() {
  const header = $('.header');

  $$('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = id === '#top' ? document.body : $(id);
      if (!target) return;

      event.preventDefault();
      const offset = id === '#top' ? 0 : header.offsetHeight;
      const top = id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - offset + 1;
      window.scrollTo({ top, behavior: 'smooth' });
      history.replaceState(null, '', id === '#top' ? location.pathname : id);
    });
  });
}

/* ---------- 3. Подсветка активного пункта меню ---------- */
function initScrollSpy() {
  const links = $$('.nav__link');
  const sections = links.map((link) => $(link.getAttribute('href'))).filter(Boolean);
  if (!sections.length) return;

  const update = () => {
    const line = window.scrollY + window.innerHeight * 0.35;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= line) current = section;
    });
    // В самом низу страницы подсвечиваем «Контакты»
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      current = sections[sections.length - 1];
    }
    links.forEach((link) => {
      link.classList.toggle('is-active', current && link.getAttribute('href') === `#${current.id}`);
    });
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- 4. Слайдер галереи ---------- */
const gallery = {
  current: 0,
  goTo: () => {},
  images: [],
};

function initSlider() {
  const slider = $('.slider');
  if (!slider) return;

  const track = $('.slider__track', slider);
  const slides = $$('.slider__slide', slider);
  const captions = $$('.slider__caption', slider);
  const thumbs = $$('.slider__thumb', slider);
  const dots = $$('.slider__dot', slider);
  const counter = $('.slider__counter', slider);
  const total = slides.length;
  const pad = (n) => String(n).padStart(2, '0');

  gallery.images = $$('.slider__img', slider).map((img) => ({ src: img.src, alt: img.alt }));

  const goTo = (index) => {
    gallery.current = (index + total) % total;
    const i = gallery.current;
    track.style.transform = `translateX(-${i * 100}%)`;
    counter.textContent = `${pad(i + 1)} / ${pad(total)}`;
    captions.forEach((el, n) => el.classList.toggle('is-active', n === i));
    thumbs.forEach((el, n) => {
      el.classList.toggle('is-active', n === i);
      el.setAttribute('aria-selected', String(n === i));
    });
    dots.forEach((el, n) => el.classList.toggle('is-active', n === i));
    // inert убирает скрытые слайды и их кнопки из фокуса и дерева доступности
    slides.forEach((el, n) => { el.inert = n !== i; });
  };
  gallery.goTo = goTo;

  $('.slider__arrow--prev', slider).addEventListener('click', () => goTo(gallery.current - 1));
  $('.slider__arrow--next', slider).addEventListener('click', () => goTo(gallery.current + 1));
  thumbs.forEach((thumb, n) => thumb.addEventListener('click', () => goTo(n)));
  dots.forEach((dot, n) => dot.addEventListener('click', () => goTo(n)));

  // Клавиатура: стрелки, когда фокус внутри слайдера
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') goTo(gallery.current - 1);
    if (event.key === 'ArrowRight') goTo(gallery.current + 1);
  });

  // Свайп на сенсорных экранах
  let startX = 0;
  let startY = 0;
  let swiped = false;
  track.addEventListener('touchstart', (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
    swiped = false;
  }, { passive: true });
  track.addEventListener('touchend', (event) => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped = true;
      goTo(gallery.current + (dx < 0 ? 1 : -1));
    }
  });

  // Клик по кадру — открыть крупно (если это был не свайп)
  $$('.slider__frame', slider).forEach((frame, n) => {
    frame.addEventListener('click', () => {
      if (swiped) return;
      openLightbox(n);
    });
  });

  goTo(0);
}

/* ---------- 5. Окно просмотра изображения ---------- */
let lightboxTrigger = null;

function renderLightbox() {
  const box = $('.lightbox');
  const { src, alt } = gallery.images[gallery.current];
  $('.lightbox__img', box).src = src;
  $('.lightbox__img', box).alt = alt;
  $('.lightbox__caption', box).textContent = `Кадр ${gallery.current + 1} из ${gallery.images.length} — ${alt}`;
}

function openLightbox(index) {
  const box = $('.lightbox');
  lightboxTrigger = document.activeElement;
  gallery.goTo(index);
  renderLightbox();
  box.hidden = false;
  document.body.classList.add('is-locked');
  $('.lightbox__close', box).focus();
}

function closeLightbox() {
  $('.lightbox').hidden = true;
  document.body.classList.remove('is-locked');
  if (lightboxTrigger) lightboxTrigger.focus();
}

function stepLightbox(step) {
  gallery.goTo(gallery.current + step);
  renderLightbox();
}

function initLightbox() {
  const box = $('.lightbox');
  if (!box) return;

  $('.lightbox__close', box).addEventListener('click', closeLightbox);
  $('.lightbox__nav--prev', box).addEventListener('click', () => stepLightbox(-1));
  $('.lightbox__nav--next', box).addEventListener('click', () => stepLightbox(1));

  // Клик по затемнённому фону закрывает окно
  box.addEventListener('click', (event) => {
    if (event.target === box) closeLightbox();
  });

  document.addEventListener('keydown', (event) => {
    if (box.hidden) return;
    if (event.key === 'Escape') closeLightbox();
    if (event.key === 'ArrowLeft') stepLightbox(-1);
    if (event.key === 'ArrowRight') stepLightbox(1);
  });
}

/* ---------- 6. Раскрытие «Дополнительной информации» ---------- */
function initMoreInfo() {
  const toggle = $('.more__toggle');
  const content = $('#more-content');
  if (!toggle || !content) return;

  const labelFull = $('.more__label--full', toggle);
  const labelShort = $('.more__label--short', toggle);

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    content.hidden = isOpen;
    labelFull.textContent = isOpen ? 'Дополнительная информация' : 'Скрыть';
    labelShort.textContent = isOpen ? 'Подробнее' : 'Скрыть';

    if (!isOpen) {
      content.classList.remove('is-opening');
      void content.offsetWidth; // перезапуск анимации
      content.classList.add('is-opening');
    } else {
      // При сворачивании возвращаем к кнопке, чтобы пользователь не «потерялся»
      const top = toggle.getBoundingClientRect().top + window.scrollY - $('.header').offsetHeight - 24;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
    }
  });
}

/* ---------- 7. Кнопка «Наверх» ---------- */
function initToTop() {
  const button = $('.to-top');
  if (!button) return;
  const update = () => button.classList.toggle('is-visible', window.scrollY > 600);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ---------- 8. Появление блоков при прокрутке ---------- */
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  items.forEach((item) => observer.observe(item));
}

/* ---------- 9. Форма обратной связи ---------- */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const RULES = {
  name: (value) => {
    if (!value) return 'Введите имя';
    if (value.length < 2) return 'Имя должно содержать минимум 2 символа';
    return '';
  },
  email: (value) => {
    if (!value) return 'Введите email';
    if (!EMAIL_PATTERN.test(value)) return 'Введите корректный email';
    return '';
  },
  message: (value) => {
    if (!value) return 'Напишите сообщение';
    if (value.length < 10) return 'Сообщение должно содержать минимум 10 символов';
    return '';
  },
};

function validateField(input) {
  const field = input.closest('.field');
  const error = $('.field__error', field);
  const message = RULES[input.name](input.value.trim());
  field.classList.toggle('is-invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
  if (message) input.setAttribute('aria-describedby', error.id);
  else input.removeAttribute('aria-describedby');
  error.textContent = message;
  return !message;
}

function initForm() {
  const form = $('.form');
  if (!form) return;

  const success = $('.form-success');
  const status = $('.form__status', form);
  const submit = $('.form__submit', form);
  const inputs = Object.keys(RULES).map((name) => form.elements[name]);

  // Проверка при уходе с поля и «живое» снятие ошибки при вводе
  inputs.forEach((input) => {
    input.addEventListener('blur', () => {
      if (input.value.trim()) validateField(input);
    });
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('is-invalid')) validateField(input);
    });
  });

  const showStatus = (text) => {
    status.textContent = text;
    status.classList.toggle('is-visible', Boolean(text));
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    showStatus('');

    const results = inputs.map(validateField);
    if (results.includes(false)) {
      inputs[results.indexOf(false)].focus();
      return;
    }

    if (form.action.includes('YOUR_FORM_ID')) {
      showStatus('Форма ещё не подключена: укажите ID формы Formspree в атрибуте action.');
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Отправка…';

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Formspree: ${response.status}`);

      form.reset();
      form.hidden = true;
      success.hidden = false;
      $('.form-success__again', success).focus();
    } catch (error) {
      showStatus('Не удалось отправить сообщение. Проверьте подключение к интернету и попробуйте ещё раз.');
    } finally {
      submit.disabled = false;
      submit.textContent = 'Отправить';
    }
  });

  $('.form-success__again', success).addEventListener('click', () => {
    success.hidden = true;
    form.hidden = false;
    inputs[0].focus();
  });
}

/* ---------- Запуск ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initBurgerMenu();
  initSmoothScroll();
  initScrollSpy();
  initSlider();
  initLightbox();
  initMoreInfo();
  initToTop();
  initReveal();
  initForm();
});
