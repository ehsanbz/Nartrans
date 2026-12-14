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

const art = document.querySelector('.art');
const strings = [...document.querySelectorAll('[data-fa]')].map(el=>{
  const prop = el.hasAttribute('data-label') ? 'ariaLabel' : el.hasAttribute('data-hint') ? 'placeholder' : 'textContent';
  return {el,prop,en:el[prop],ro:el.dataset.ro || el.dataset.label || el.dataset.hint,fa:el.dataset.fa};
});
const titles = {
  en: document.title,
  ro: 'NAR TRANS | Transport rutier între Iran și Balcani',
  fa: 'نار ترانس | حمل‌ونقل جاده‌ای بین ایران و بالکان'
};
const descriptions = {
  en: art.alt,
  ro: 'Camion NAR TRANS la poalele muntelui Ararat',
  fa: 'کامیون نار ترانس در دامنهٔ کوه آرارات'
};
const url = new URL(location.href);
let saved;
try { saved = localStorage.getItem('narLanguage'); } catch {}
let lang = [url.searchParams.get('lang'), saved, 'en'].find(code => ['en', 'ro', 'fa'].includes(code));

function display() {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.title = titles[lang];
  art.alt = descriptions[lang];
  for (const item of strings) item.el[item.prop] = item[lang];
  languages.forEach(button => button.setAttribute('aria-pressed', String(button.lang === lang)));
  setMenu(false);
}
languages.forEach(button => button.addEventListener('click', () => {
  lang = button.lang;
  display();
  try { localStorage.setItem('narLanguage', lang); } catch {}
  const current = new URL(location.href);
  current.searchParams.set('lang', lang);
  try { history.replaceState(null, '', current); } catch {}
}));
display();

form.onsubmit=e=>{
  e.preventDefault();
  const subject = {en:'Road transport quote request',ro:'Cerere de ofertă pentru transport',fa:'درخواست استعلام کرایه حمل بین‌المللی'}[lang];
  const intro = {en:'Please send me a quote for this shipment.',ro:'Vă rog să îmi trimiteți o ofertă pentru acest transport.',fa:'با سلام، لطفاً کرایه حمل محموله زیر را اعلام کنید.'}[lang];
  const lines=[...form.querySelectorAll('input,textarea')].map(el=>el.labels[0].querySelector('span').textContent+': '+el.value.trim());
  location.href='mailto:info@nartrans.eu?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent([intro,'',...lines].join('\r\n'));
};

form.hidden = false;
