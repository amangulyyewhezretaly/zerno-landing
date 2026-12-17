// Зерно — небольшой JS для лендинга: бургер-меню, табы, анимация появления, валидация формы.

// ---------- Бургер-меню ----------
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  nav.classList.toggle('is-open', open);
}

burger.addEventListener('click', () => {
  setMenu(burger.getAttribute('aria-expanded') !== 'true');
});

// Закрываем меню после перехода по ссылке и по Escape
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    burger.focus();
  }
});

// ---------- Табы меню (с управлением стрелками) ----------
const tabs = Array.from(document.querySelectorAll('.tabs__btn'));

function selectTab(tab) {
  tabs.forEach((item) => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));

  tab.addEventListener('keydown', (event) => {
    let next = null;
    if (event.key === 'ArrowRight') next = tabs[(index + 1) % tabs.length];
    if (event.key === 'ArrowLeft') next = tabs[(index - 1 + tabs.length) % tabs.length];
    if (event.key === 'Home') next = tabs[0];
    if (event.key === 'End') next = tabs[tabs.length - 1];
    if (next) {
      event.preventDefault();
      selectTab(next);
      next.focus();
    }
  });
});

// ---------- Плавное появление блоков ----------
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

// ---------- Валидация формы ----------
const form = document.getElementById('order-form');
const success = document.getElementById('form-success');

const rules = {
  name: (input) => (input.value.trim().length >= 2 ? '' : 'Введите имя (минимум 2 буквы)'),
  phone: (input) => {
    const digits = input.value.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15 ? '' : 'Введите телефон полностью, например +7 900 000-00-00';
  },
  consent: (input) => (input.checked ? '' : 'Нужно согласие на обработку данных'),
};

function validateField(input) {
  const message = rules[input.name](input);
  const error = document.getElementById(`${input.name}-error`);
  error.textContent = message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  return !message;
}

Object.keys(rules).forEach((name) => {
  const input = form.elements[name];
  const eventName = input.type === 'checkbox' ? 'change' : 'blur';
  input.addEventListener(eventName, () => validateField(input));
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  success.hidden = true;

  const inputs = Object.keys(rules).map((name) => form.elements[name]);
  const results = inputs.map(validateField);
  const firstInvalid = inputs[results.indexOf(false)];

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // Учебный проект: данные никуда не отправляются, просто показываем сообщение.
  form.reset();
  inputs.forEach((input) => input.removeAttribute('aria-invalid'));
  success.hidden = false;
});
