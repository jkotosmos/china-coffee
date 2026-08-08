/* ============================================================================
   Логика страницы: язык, каталог, разметка для поисковиков.
   Зависит от I18N (i18n.js) и PRODUCTS / CATEGORIES / MARKUP (data.js).
   ============================================================================ */
'use strict';

const SITE = 'https://jkotosmos.github.io/china-coffee/';
const PAGE_STEP = 9;
const LOCALES = { ru: 'ru-RU', en: 'en-US', zh: 'zh-CN' };
const OG_LOCALES = { ru: 'ru_RU', en: 'en_US', zh: 'zh_CN' };

const CONTACT = {
  phone: '+79001433601',                 // он же WhatsApp
  telegram: 'https://t.me/speakkek',
  email: 'speakkek@gmail.com'
};

const state = {
  lang: 'ru',
  cat: 'all',
  query: '',
  sort: 'default',
  shown: PAGE_STEP
};

const $  = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ------------------------------------------------------------------ утилиты */

/** Ключ из словаря текущего языка; если его там нет — русский вариант. */
function t(key) {
  const dict = I18N[state.lang] || I18N.ru;
  return dict[key] !== undefined ? dict[key] : (I18N.ru[key] !== undefined ? I18N.ru[key] : key);
}

function esc(str) {
  return String(str).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Цена прайса + наценка. Округляем до десятых — иначе вылезают хвосты вида 32.56. */
function priced(base) {
  return Math.round(base * MARKUP * 10) / 10;
}

function money(base, currency) {
  const value = priced(base);
  try {
    return new Intl.NumberFormat(LOCALES[state.lang], {
      style: 'currency', currency,
      minimumFractionDigits: 0, maximumFractionDigits: 1
    }).format(value);
  } catch (e) {
    return value + ' ' + currency;      // страховка для старых движков
  }
}

function num(value) {
  try { return new Intl.NumberFormat(LOCALES[state.lang]).format(value); }
  catch (e) { return String(value); }
}

function catLabel(key) {
  const cat = CATEGORIES.find(c => c.key === key);
  return cat ? (cat[state.lang] || cat.ru) : key;
}

function packLabel(packKey) {
  const pack = PACKS[packKey];
  const tpl = packKey === 'box15' ? t('pack_box') : t('pack_case');
  return tpl.replace('{dims}', pack.dims).replace('{gross}', num(pack.gross));
}

function waHref(extra) {
  const text = extra ? t('wa_msg') + ' — ' + extra : t('wa_msg');
  return 'https://wa.me/' + CONTACT.phone.replace(/\D/g, '') + '?text=' + encodeURIComponent(text);
}

/* ------------------------------------------------------------------- языки */

function applyI18n() {
  const dict = I18N[state.lang] || I18N.ru;

  document.documentElement.lang = dict.html_lang || state.lang;
  document.title = t('meta_title');
  $('#metaDesc').content = t('meta_desc');
  $('#ogTitle').content  = t('meta_title');
  $('#ogDesc').content   = t('og_desc');
  $('#ogLocale').content = OG_LOCALES[state.lang] || 'ru_RU';

  $$('[data-i18n]').forEach(el      => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML   = t(el.dataset.i18nHtml); });
  $$('[data-i18n-ph]').forEach(el   => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-alt]').forEach(el  => { el.alt         = t(el.dataset.i18nAlt); });
  $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });

  $$('.lang-switch button').forEach(btn => {
    const on = btn.dataset.lang === state.lang;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-pressed', String(on));
  });

  $('#heroWa').href = waHref();
  $('#barWa').href  = waHref();
  $('#waLink').href = waHref();

  // ru-RU отдаёт «31 декабря 2026 г.» — точка в конце даёт «г..» перед следующей фразой
  const validUntil = new Date(PRICE_VALID_UNTIL)
    .toLocaleDateString(LOCALES[state.lang], { year: 'numeric', month: 'long', day: 'numeric' })
    .replace(/\.$/, '');
  $('#priceNote').textContent = t('price_note').replace('{date}', validUntil);

  renderFeatured();
  renderFilters();
  renderFaq();
  renderCatalog();
  renderJsonLd();
}

function setLang(lang, push) {
  if (!I18N[lang]) return;
  state.lang = lang;
  try { localStorage.setItem('yc_lang', lang); } catch (e) { /* приватный режим */ }
  if (push) {
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  }
  applyI18n();
}

function detectLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl && I18N[fromUrl]) return fromUrl;

  let saved = null;
  try { saved = localStorage.getItem('yc_lang'); } catch (e) { /* нет доступа */ }
  if (saved && I18N[saved]) return saved;

  const nav = (navigator.languages && navigator.languages[0] || navigator.language || 'ru').toLowerCase();
  if (nav.startsWith('zh')) return 'zh';
  if (nav.startsWith('ru') || nav.startsWith('uk') || nav.startsWith('be') || nav.startsWith('kk')) return 'ru';
  return 'en';
}

/* ---------------------------------------------------------------- флагман */

function renderFeatured() {
  $('#featuredPrices').innerHTML = FEATURED.prices.map(p => `
    <div class="price-card">
      <dt>${esc(t('price_' + p.key))}</dt>
      <dd>${esc(money(p.base, p.cur))}<small>/${esc(t('unit_' + p.unit))}</small></dd>
    </div>`).join('');
}

/* ---------------------------------------------------------------- каталог */

function renderFilters() {
  const items = [{ key: 'all', label: t('filter_all') }]
    .concat(CATEGORIES.map(c => ({ key: c.key, label: c[state.lang] || c.ru })));

  $('#filters').innerHTML = items.map(item => `
    <button type="button" class="chip${item.key === state.cat ? ' active' : ''}"
            data-cat="${esc(item.key)}" aria-pressed="${item.key === state.cat}">${esc(item.label)}</button>`).join('');
}

/** Поиск идёт по всем трём языкам сразу: русскоязычный покупатель ищет «гейша»,
    закупщик — «Geisha», китайский партнёр — 瑰夏. Все три должны находить лот. */
function haystack(product) {
  return [
    product.name.ru, product.name.en, product.name.zh,
    product.note.ru, product.note.en, product.note.zh,
    I18N.ru['origin_' + product.from], I18N.en['origin_' + product.from], I18N.zh['origin_' + product.from],
    catLabel(product.cat)
  ].join(' ').toLowerCase();
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  let list = PRODUCTS.filter(p =>
    (state.cat === 'all' || p.cat === state.cat) &&
    (!q || haystack(p).includes(q)));

  if (state.sort === 'price_asc')  list = list.slice().sort((a, b) => a.w - b.w);
  if (state.sort === 'price_desc') list = list.slice().sort((a, b) => b.w - a.w);
  if (state.sort === 'stock')      list = list.slice().sort((a, b) => b.stock - a.stock);
  return list;
}

function cardHtml(p) {
  const name = p.name[state.lang] || p.name.ru;
  const note = p.note[state.lang] || p.note.ru;
  return `
  <article class="product">
    <div class="product-media">
      <picture>
        <source type="image/webp" srcset="img/${p.img}-450.webp 450w, img/${p.img}.webp 900w" sizes="(min-width:1000px) 30vw, (min-width:620px) 46vw, 92vw">
        <img src="img/${p.img}.jpg" srcset="img/${p.img}-450.jpg 450w, img/${p.img}.jpg 900w" sizes="(min-width:1000px) 30vw, (min-width:620px) 46vw, 92vw"
             width="900" height="675" loading="lazy" decoding="async" alt="${esc(name)}">
      </picture>
      <span class="badge">${esc(catLabel(p.cat))}</span>
    </div>
    <div class="product-body">
      <h3 class="product-title">${esc(name)}</h3>
      <p class="product-note">${esc(note)}</p>

      <div class="product-prices">
        <span class="price-main">${esc(money(p.w, 'USD'))}<small>${esc(t('lbl_per_kg'))}</small></span>
        <span class="price-alt">${esc(t('lbl_retail'))} ${esc(money(p.r, 'USD'))}</span>
      </div>

      <ul class="product-meta">
        <li><span class="k">${esc(t('lbl_origin'))}</span><span class="v">${esc(t('origin_' + p.from))}</span></li>
        <li><span class="k">${esc(t('lbl_stock'))}</span><span class="v">${esc(num(p.stock))} ${esc(t('unit_t'))}</span></li>
        <li><span class="k">${esc(t('lbl_shelf'))}</span><span class="v">24 ${esc(t('months'))}</span></li>
        <li><span class="k">${esc(t('lbl_pack'))}</span><span class="v">${esc(packLabel(p.pack))}</span></li>
      </ul>

      <div class="product-cta">
        <a class="btn btn-ghost btn-sm" href="${esc(waHref(name))}" target="_blank" rel="noopener noreferrer">${esc(t('ask_price'))}</a>
      </div>
    </div>
  </article>`;
}

function renderCatalog() {
  const list = filtered();
  const slice = list.slice(0, state.shown);

  $('#grid').innerHTML = slice.map(cardHtml).join('');
  $('#empty').hidden = list.length > 0;
  $('#count').textContent = t('found_n')
    .replace('{shown}', num(slice.length))
    .replace('{total}', num(list.length));
  $('#loadMore').hidden = slice.length >= list.length;
}

/* -------------------------------------------------------------------- FAQ */

const FAQ_KEYS = ['1', '2', '3', '4', '5', '6', '7'];

function renderFaq() {
  $('#faqList').innerHTML = FAQ_KEYS.map(n => `
    <details>
      <summary>${esc(t('q' + n))}</summary>
      <p class="answer">${esc(t('a' + n))}</p>
    </details>`).join('');
}

/* -------------------------------------------------- разметка для поисковых */

function renderJsonLd() {
  const lang = state.lang;

  const org = {
    '@type': 'Organization',
    '@id': SITE + '#org',
    name: 'Yunnan Coffee',
    url: SITE,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    sameAs: [CONTACT.telegram, 'https://wa.me/' + CONTACT.phone.replace(/\D/g, '')],
    description: I18N[lang].meta_desc,
    areaServed: ['RU', 'KZ', 'BY', 'CN'],
    address: { '@type': 'PostalAddress', addressRegion: 'Yunnan', addressLocality: 'Baoshan', addressCountry: 'CN' }
  };

  const itemList = {
    '@type': 'ItemList',
    '@id': SITE + '#catalog',
    name: I18N[lang].catalog_title,
    numberOfItems: PRODUCTS.length,
    itemListElement: PRODUCTS.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: p.name[lang] || p.name.ru,
        description: p.note[lang] || p.note.ru,
        image: SITE + 'img/' + p.img + '.jpg',
        category: catLabel(p.cat),
        countryOfOrigin: { ru: 'CN', et: 'ET', co: 'CO', cr: 'CR', jm: 'JM' }[p.from],
        offers: {
          '@type': 'Offer',
          price: priced(p.w),
          priceCurrency: 'USD',
          eligibleQuantity: { '@type': 'QuantitativeValue', unitCode: 'KGM', value: 1 },
          priceValidUntil: PRICE_VALID_UNTIL,
          availability: 'https://schema.org/InStock',
          seller: { '@id': SITE + '#org' }
        }
      }
    }))
  };

  const faq = {
    '@type': 'FAQPage',
    '@id': SITE + '#faq',
    mainEntity: FAQ_KEYS.map(n => ({
      '@type': 'Question',
      name: I18N[lang]['q' + n],
      acceptedAnswer: { '@type': 'Answer', text: I18N[lang]['a' + n] }
    }))
  };

  const website = {
    '@type': 'WebSite',
    '@id': SITE + '#site',
    url: SITE,
    name: 'Yunnan Coffee',
    inLanguage: I18N[lang].html_lang,
    publisher: { '@id': SITE + '#org' }
  };

  $('#ldGraph').textContent = JSON.stringify(
    { '@context': 'https://schema.org', '@graph': [org, website, itemList, faq] });
}

/* ------------------------------------------------------------- интерактив */

function bind() {
  $$('.lang-switch button').forEach(btn =>
    btn.addEventListener('click', () => setLang(btn.dataset.lang, true)));

  $('#filters').addEventListener('click', e => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.cat = chip.dataset.cat;
    state.shown = PAGE_STEP;
    renderFilters();
    renderCatalog();
  });

  let searchTimer;
  $('#search').addEventListener('input', e => {
    clearTimeout(searchTimer);
    const value = e.target.value;
    searchTimer = setTimeout(() => {
      state.query = value;
      state.shown = PAGE_STEP;
      renderCatalog();
    }, 180);
  });

  $('#sort').addEventListener('change', e => {
    state.sort = e.target.value;
    state.shown = PAGE_STEP;
    renderCatalog();
  });

  $('#loadMore').addEventListener('click', () => {
    state.shown += PAGE_STEP;
    renderCatalog();
  });

  const toggle = $('#navToggle');
  const mobileNav = $('#mobileNav');
  toggle.addEventListener('click', () => {
    const open = mobileNav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  mobileNav.addEventListener('click', e => {
    if (e.target.closest('a')) {
      mobileNav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // нижняя панель появляется, когда герой уехал вверх
  const bar = $('#mobileBar');
  const hero = $('.hero');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => bar.classList.toggle('show', !entry.isIntersecting),
      { rootMargin: '-60% 0px 0px 0px' }).observe(hero);
  } else {
    bar.classList.add('show');
  }
}

/* Появление по скроллу. Скрываем только то, что и так за пределами экрана,
   поэтому сломанный или отложенный observer не оставит пустую страницу. */
function initReveal() {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('pending');
      obs.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

  $$('.reveal').forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;  // уже на экране
    el.classList.add('pending');
    io.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  $('#year').textContent = new Date().getFullYear();
  state.lang = detectLang();
  bind();
  applyI18n();
  initReveal();
});
