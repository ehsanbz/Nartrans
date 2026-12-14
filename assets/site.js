const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
const form = document.querySelector('#quote');
const languages = document.querySelectorAll('.languages button');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});

const translations = [...document.querySelectorAll('[data-ro], [data-hint], [data-label]')].map(element => {
  const prop = element.hasAttribute('data-hint') ? 'placeholder' :
    element.hasAttribute('data-label') ? 'ariaLabel' : 'textContent';
  return {element, prop, en: element[prop], ro: element.dataset.ro || element.dataset.hint || element.dataset.label};
});
const englishTitle = document.title;
function translate(lang) {
  document.documentElement.lang = lang;
  document.title = lang === 'ro' ? 'NAR TRANS | Transport rutier internațional · București' : englishTitle;
  for (const item of translations) item.element[item.prop] = item[lang];
  document.querySelector('.art').alt = lang === 'ro'
    ? 'Camion NAR TRANS la poalele muntelui Ararat' : 'NAR TRANS truck beneath Mount Ararat';
  languages.forEach(button => button.setAttribute('aria-pressed', String(button.lang === lang)));
}
languages.forEach(button => button.addEventListener('click', () => {
  translate(button.lang);
  try { localStorage.setItem('narLanguage', button.lang); } catch {}
}));
try { if (localStorage.getItem('narLanguage') === 'ro') translate('ro'); } catch {}

form.addEventListener('submit', event => {
  event.preventDefault();
  const ro = document.documentElement.lang === 'ro';
  const lines = [...form.querySelectorAll('input, textarea')].map(field =>
    field.labels[0].querySelector('span').textContent + ': ' + field.value.trim());
  const subject = ro ? 'Cerere de ofertă pentru transport' : 'Road transport quote request';
  const text = [ro ? 'Bună ziua,' : 'Hello NAR TRANS,', '',
    ro ? 'Vă rog să îmi trimiteți o ofertă pentru acest transport.' : 'Please send me a quote for this shipment.',
    '', ...lines].join('\r\n');
  window.location.href = 'mailto:info@nartrans.eu?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(text);
});
form.hidden = false;
