const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!open));
  menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
  navigation?.classList.toggle('is-open', !open);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
    navigation.classList.remove('is-open');
  });
});

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => {
    const service = document.querySelector('#service');
    if (service) service.value = link.dataset.service;
  });
});

document.querySelector('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get('name') || '').trim();
  const phone = String(formData.get('phone') || '').trim();
  const service = String(formData.get('service') || '').trim();
  const details = String(formData.get('message') || '').trim();
  const subject = `Quote request: ${service}`;
  const body = [
    `Hello, my name is ${name}.`,
    `I'm interested in: ${service}.`,
    phone ? `My phone number is: ${phone}.` : '',
    details ? `A few details: ${details}` : '',
  ].filter(Boolean).join('\n\n');
  const note = document.querySelector('#form-note');
  if (note) note.textContent = 'Opening your email app with the request details…';
  window.location.href = `mailto:mapheche@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());
