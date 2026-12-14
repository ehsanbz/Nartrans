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
  ro: 'NAR TRANS | Transport rutier de mărfuri între Iran și Balcani',
  fa: 'نار ترانس | حمل جاده‌ای کالا بین ایران و کشورهای حوزهٔ بالکان'
};
const descriptions = {
  en: art.alt,
  ro: 'Camion NAR TRANS la poalele muntelui Ararat',
  fa: 'کامیون نار ترانس در دامنهٔ کوه آرارات'
};
const meta = document.querySelector('meta[name="description"]');
const summaries = {
  en: meta.content,
  ro: 'Transport rutier sub acoperirea carnetului TIR din Iran către Balcani, în special România, și din zonele libere ale Bulgariei către orice destinație din Iran.',
  fa: 'حمل جاده‌ای کالا با کارنه تیر از ایران به کشورهای حوزهٔ بالکان، به‌ویژه رومانی، و از انبارهای مناطق آزاد بلغارستان به سراسر ایران.'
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
  meta.content = summaries[lang];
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
  const subject = {
    en: 'Request for an international road freight quotation',
    ro: 'Cerere de ofertă pentru transport rutier internațional',
    fa: 'استعلام کرایهٔ حمل بین‌المللی کالا'
  }[lang];
  const intro = {
    en: 'Dear NAR TRANS team,\r\n\r\nPlease provide a freight quotation for the shipment described below.',
    ro: 'Bună ziua,\r\n\r\nVă rog să îmi transmiteți o ofertă de transport pentru expediția descrisă mai jos.',
    fa: 'با سلام و احترام،\r\n\r\nخواهشمند است کرایهٔ حمل محمولهٔ زیر را اعلام فرمایید.'
  }[lang];
  const lines=[...form.querySelectorAll('input,textarea')].map(el=>el.labels[0].querySelector('span').textContent+': '+el.value.trim());
  location.href='mailto:info@nartrans.eu?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent([intro,'',...lines].join('\r\n'));
};

form.hidden = false;
