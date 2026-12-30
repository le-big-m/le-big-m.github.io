// =====================================================================
//  LE BIG M – site script
//  products, filters + search, cart, WhatsApp order, menu, animations
//  Needs products.js loaded before this file.
// =====================================================================

const CART_KEY = 'shms-cart';
const WA_SVG = '<svg class="wa-icon"><use href="#i-wa"/></svg>';

function formatPrice(p) {
    return p == null ? t('Prix sur WhatsApp') : p + ' ' + STORE.currency;
}

function waLink(text) {
    return 'https://wa.me/' + STORE.whatsapp + '?text=' + encodeURIComponent(text);
}

function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// ---------------------------------------------------------------------
//  Store links: data-store="whatsapp|maps|instagram|phone"
// ---------------------------------------------------------------------
function wireStoreLinks(root) {
    root.querySelectorAll('[data-store]').forEach(el => {
        const kind = el.dataset.store;
        let href = null;
        if (kind === 'whatsapp') href = waLink(el.dataset.message || 'Salam LE BIG M 👋');
        if (kind === 'maps') href = STORE.maps;
        if (kind === 'instagram') href = STORE.instagram;
        if (kind === 'phone') href = 'tel:+' + STORE.whatsapp;
        if (!href || el.tagName !== 'A') return;
        el.href = href;
        if (kind !== 'phone') { el.target = '_blank'; el.rel = 'noopener'; }
    });
    root.querySelectorAll('[data-store-text]').forEach(el => {
        const key = el.dataset.storeText;
        if (STORE[key]) el.textContent = STORE[key];
    });
}
wireStoreLinks(document);

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---------------------------------------------------------------------
//  Header: shadow on scroll + mobile menu
// ---------------------------------------------------------------------
const header = document.querySelector('.site-header');
const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
    const setMenu = open => {
        navLinks.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', open);
        menuToggle.querySelector('.material-symbols-outlined').textContent = open ? 'close' : 'menu';
    };
    menuToggle.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
    navLinks.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
}

// ---------------------------------------------------------------------
//  Reveal on scroll
// ---------------------------------------------------------------------
const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    : null;

function observeReveals(root) {
    root.querySelectorAll('.reveal:not(.in)').forEach(el => {
        if (revealObserver) revealObserver.observe(el);
        else el.classList.add('in');
    });
}

// ---------------------------------------------------------------------
//  Product cards
// ---------------------------------------------------------------------
// Illustration for products without a photo (product emoji, else by section)
const SECTION_EMOJI = { shields: '🕶️', retro: '👓', sport: '🏄', snapbacks: '🧢', fitted: '👑', dad: '😌', trucker: '🌅', fivepanel: '🏕️', sportcap: '🏃' };

function productEmoji(p) {
    return p.emoji || SECTION_EMOJI[p.section] || '🛍️';
}

function productVisual(p) {
    return p.image
        ? `<img ${p.cover ? 'class="cover"' : ''} src="${escapeHtml(p.image)}" alt="${escapeHtml(pBrand(p) + ' ' + pName(p))}" loading="lazy">`
        : (typeof vitrineArt === "function" ? `<span class="ph-art" aria-hidden="true">${vitrineArt(p)}</span>` : `<span class="ph-emoji" aria-hidden="true">${productEmoji(p)}</span>`);
}

function askPriceLink(p) {
    return waLink(`Salam LE BIG M 👋\nch7al taman dyal: ${p.brand} – ${p.name}${p.meta ? " (" + p.meta + ")" : ""} ?\nwach kayn? o chno l alwan li kaynin?`);
}

function priceBlock(p) {
    return p.price == null
        ? `<a class="price-ask" href="${askPriceLink(p)}" target="_blank" rel="noopener">${WA_SVG}<span>${t('Prix sur')}<br>WhatsApp</span></a>`
        : `<span class="price">${p.price} <small>${STORE.currency}</small>${p.oldPrice ? ` <s>${p.oldPrice}</s>` : ''}</span>`;
}

function badgeHtml(p) {
    if (!p.badge) return '';
    const cls = p.badge === 'New' ? 'badge badge-new' : (p.badge.startsWith('-') || p.badge === 'Drop') ? 'badge badge-promo' : 'badge';
    return `<span class="${cls}">${escapeHtml(t(p.badge))}</span>`;
}

function productCard(p, bgClass, delay) {
    const search = pSearch(p);
    const priceHtml = priceBlock(p);

    return `
        <li class="product-card reveal ${delay ? 'reveal-delay-' + delay : ''}" data-search="${escapeHtml(search)}">
            <button class="product-image ${p.image ? '' : 'placeholder ' + bgClass}" data-view="${escapeHtml(p.id)}" data-bg="${p.image ? '' : bgClass}" aria-label="${t('Voir')} ${escapeHtml(pName(p))}">
                ${badgeHtml(p)}
                ${p.spin ? '<span class="spin-chip"><span class="material-symbols-outlined">360</span>360°</span>' : ''}
                ${productVisual(p)}
                <span class="zoom-hint"><span class="material-symbols-outlined">zoom_in</span></span>
            </button>
            <div class="product-info">
                <span class="product-brand">${escapeHtml(pBrand(p))}</span>
                <h3><button class="title-btn" data-view="${escapeHtml(p.id)}" data-bg="${p.image ? '' : bgClass}">${escapeHtml(pName(p))}</button></h3>
                <span class="product-meta">${escapeHtml(pMeta(p))}</span>
                <div class="product-bottom">
                    ${p.preview ? `<span class="soon-tag">${t('Bientôt')}</span>` : `${priceHtml}
                    <button class="btn-add" data-id="${escapeHtml(p.id)}" aria-label="${t('Ajouter')} ${escapeHtml(pName(p))}">
                        <span class="material-symbols-outlined">add_shopping_cart</span><span class="lbl">${t('Ajouter')}</span>
                    </button>`}
                </div>
            </div>
        </li>`;
}

function bgFor(p, i) {
    const sec = SECTIONS.find(s => s.section === p.section);
    return sec ? sec.bg[i % sec.bg.length] : 'bg-1';
}

// 2 familles: lunettes w casquettes (produits.html#shades / #caps)
const SHADE_SECTIONS = ['shields', 'retro', 'sport'];
const FAMILY = { shades: SHADE_SECTIONS, caps: (typeof SECTIONS !== 'undefined' ? SECTIONS.map(s => s.section) : []).filter(s => !SHADE_SECTIONS.includes(s)) };

// Page l'ewla: Nouveautés (badge New/Drop) w Best sellers (badge Best seller), 8 w 4 produits
function renderHomeGrid(rootId, test, max) {
    const root = document.getElementById(rootId);
    if (!root || typeof PRODUCTS === 'undefined') return;
    let items = PRODUCTS.filter(test).sort((x, y) => (y.spin ? 1 : 0) - (x.spin ? 1 : 0));
    // caps b tswira l'ewlin, w n9te3 l 3adad kaml d star (4) bach ma tb9ach carte wa7edha
    items = items.slice(0, max);
    if (items.length > 4) items = items.slice(0, Math.floor(items.length / 4) * 4);
    root.innerHTML = items.map((p, i) => productCard(p, bgFor(p, i), i % 4)).join('');
    if (!items.length) root.closest('section').hidden = true;
}
renderHomeGrid('featured-new', p => p.badge === 'New' || p.badge === 'Drop', 8);
renderHomeGrid('featured-best', p => p.badge === 'Best seller', 4);

// ---------------------------------------------------------------------
//  Carousel dyal page l'ewla: kaydour wa7do mn l'imin l l'isser, bla 9a6ta.
//  Les produits kayjiw mn PRODUCTS (b tswira l'ewlin). Ila kan l'catalogue
//  khawi, kayban "Le catalogue arrive bientôt" (#pc-empty).
// ---------------------------------------------------------------------
function carouselCard(p, i, clone) {
    const tab = clone ? ' tabindex="-1"' : '';
    const price = p.preview ? `<span class="pc-price muted">${t('Bientôt')}</span>` : p.price == null ? `<span class="pc-price muted">${t('Prix sur')} WhatsApp</span>` : `<span class="pc-price">${p.price} ${STORE.currency}</span>`;
    return `<li class="pc-card"${clone ? ' aria-hidden="true"' : ''}>
        <button class="pc-media ${p.image ? '' : 'placeholder ' + bgFor(p, i)}" type="button" data-view="${escapeHtml(p.id)}"${tab} aria-label="${t('Voir')} ${escapeHtml(pName(p))}">
            ${badgeHtml(p)}${productVisual(p)}
        </button>
        <span class="pc-brand">${escapeHtml(pBrand(p))}</span>
        <button class="pc-name" type="button" data-view="${escapeHtml(p.id)}"${tab}>${escapeHtml(pName(p))}</button>
        ${price}
    </li>`;
}
function initCarousel() {
    const box = document.getElementById('pc'), track = document.getElementById('pc-track');
    if (!box || !track) return;
    const list = typeof PRODUCTS !== 'undefined' ? PRODUCTS.slice() : [];
    if (!list.length) {
        box.hidden = true;
        const empty = document.getElementById('pc-empty');
        if (empty) empty.hidden = false;
        return;
    }
    // tsawer l'7a9i9iyin l'ewlin, mn ba3d les dessins; max 16 bach ykoun khfif
    let items = list.filter(p => p.image).concat(list.filter(p => !p.image));
    // f l'aperçu: casquette, lunettes, casquette... bach ykoun mkhellet
    if (typeof PREVIEW_MODE !== 'undefined' && PREVIEW_MODE) { const c = items.filter(p => !SHADE_SECTIONS.includes(p.section)), s = items.filter(p => SHADE_SECTIONS.includes(p.section)); items = []; while (c.length || s.length) { if (c.length) items.push(c.shift()); if (s.length) items.push(s.shift()); } }
    items = items.slice(0, 16);
    const one = items.map((p, i) => carouselCard(p, i, false)).join('');
    const dup = items.map((p, i) => carouselCard(p, i, true)).join('');
    track.innerHTML = one + dup;
    // loop infinie: nzido copies 7tta l'scroll y9der ydouz set kamel + 3ard l'écran
    // (b 9lil d les produits, jouj copies ma kaykfiwch f écran 3rid → kan kaywqef f l'akhir)
    let cards = [...track.children];
    const fill = () => {
        const c0 = track.children[0], c1 = track.children[items.length];
        const setW = c1 ? c1.offsetLeft - c0.offsetLeft : 0;
        if (!setW) return;
        let guard = 0;
        while (track.scrollWidth - box.clientWidth < setW + 40 && guard++ < 20) track.insertAdjacentHTML('beforeend', dup);
        if (guard) cards = [...track.children];
    };
    fill();

    // ---- effet "vague": les cartes kaytl3o w kayhbto b7al mouja w homa ydouzou,
    //      b loun kamel (bla ma ybhtou). Mrtbet b blasa dyal l'carte, donc kaytbe3 7tta l'scroll b sbe3. ----
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const WAVE = reduce ? 0 : 14;             // ch7al katl3 l'carte (px)
    const wave = () => {
        const w = box.clientWidth, sl = box.scrollLeft;
        if (!w) return;
        for (const c of cards) {
            const mid = c.offsetLeft + c.offsetWidth / 2 - sl;      // blasa dyal l'carte f l'box
            if (mid < -c.offsetWidth || mid > w + c.offsetWidth) continue;
            const ph = (mid / w) * Math.PI * 2;                     // mouja wa7da kamla f l'3ard
            c.style.transform = `translateY(${(Math.sin(ph) * WAVE).toFixed(1)}px) rotate(${(Math.cos(ph) * 1.6).toFixed(2)}deg)`;
        }
    };
    box.classList.add('pc-wave');
    wave();
    box.addEventListener('scroll', wave, { passive: true });
    window.addEventListener('resize', () => { fill(); wave(); });

    if (reduce) return;                       // bla 7araka: z-zaboun kaydour b sbe3o
    const SPEED = 32;                         // px f t-tanya
    let pos = box.scrollLeft, last = 0, half = 0;
    let v = SPEED, target = SPEED;            // l'vitesse kat9rrab b chwiya l target (bla 9at3a)
    let hold = false, holdT = 0;              // hold = z-zaboun kaydour b sbe3o (touch / wheel)
    const n = items.length;
    const measure = () => { const c = track.children; half = c[n] ? c[n].offsetLeft - c[0].offsetLeft : track.scrollWidth / 2; };
    measure();
    window.addEventListener('resize', measure);
    track.querySelectorAll('img').forEach(im => im.complete || im.addEventListener('load', () => { fill(); measure(); }, { once: true }));

    // souris fou9 l'carousel: kayt9ell 7tta ywqef; mnin katkhrj: kayrj3 direct (kayzid f l'vitesse b chwiya)
    box.addEventListener('mouseenter', () => { target = 0; });
    box.addEventListener('mouseleave', () => { target = SPEED; });
    box.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) target = 0; });
    box.addEventListener('focusout', () => { target = SPEED; });
    const grab = ms => { hold = true; clearTimeout(holdT); if (ms) holdT = setTimeout(release, ms); };
    const release = () => { hold = false; pos = box.scrollLeft; v = 0; };
    box.addEventListener('touchstart', () => grab(0), { passive: true });
    box.addEventListener('touchend', () => grab(900), { passive: true });
    box.addEventListener('wheel', () => grab(700), { passive: true });
    // ila z-zaboun dar scroll b sbe3o, n9adou l'loop bla 9a6ta
    box.addEventListener('scroll', () => {
        if (!hold || !half) return;
        if (box.scrollLeft >= half) box.scrollLeft -= half;
        else if (box.scrollLeft <= 0) box.scrollLeft += half;
    }, { passive: true });

    function step(now) {
        const dt = last ? Math.min(64, now - last) : 0;
        last = now;
        if (!hold && half && !document.hidden) {
            v += (target - v) * Math.min(1, dt / 220);           // ~0.4s bach yt9ell / yrje3
            if (v > 0.05) {
                pos += v * dt / 1000;
                if (pos >= half) pos -= half;
                box.scrollLeft = pos;
            } else pos = box.scrollLeft;
        }
        requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}
initCarousel();

// Catégories: rasm + 3adad dyal kol famille
document.querySelectorAll('.cat-art[data-art]').forEach(el => {
    // rasm dyal l'famille (machi produit): kayn f vitrine-art.js
    const p = { id: el.dataset.art, section: el.dataset.section, name: '', brand: '' };
    if (typeof vitrineDrawing === 'function') el.innerHTML = vitrineDrawing(p);
});
document.querySelectorAll('[data-count]').forEach(el => {
    const fam = FAMILY[el.dataset.count] || [];
    const n = typeof PRODUCTS !== 'undefined' ? PRODUCTS.filter(p => !p.preview && fam.includes(p.section)).length : 0;
    el.textContent = n ? `${n} ${t('produits')}` : '';
});

// Full catalogue (products page)
const productsRoot = document.getElementById('products');
if (productsRoot && typeof PRODUCTS !== 'undefined') {
    productsRoot.innerHTML = SECTIONS.map(sec => {
        const items = PRODUCTS.filter(p => p.section === sec.section);
        if (!items.length) return '';
        return `
            <section class="product-section" data-section="${sec.section}" id="sec-${sec.section}">
                <div class="section-head">
                    <h2><span class="section-emoji">${sec.emoji}</span>${sectionTitle(sec)}</h2>
                    <span class="count">${PREVIEW_MODE ? t('Aperçu') : items.length + ' ' + t(items.length > 1 ? 'produits' : 'produit')}</span>
                </div>
                <ul class="product-grid">
                    ${items.map((p, i) => productCard(p, sec.bg[i % sec.bg.length], i % 4)).join('')}
                    <li class="product-card ask-card reveal">
                        <h3>${t('Vous cherchez autre chose ?')}</h3>
                        <p>${t("On a beaucoup d'autres modèles en boutique.")}</p>
                        <a class="btn-whatsapp" target="_blank" rel="noopener"
                           href="${waLink('Salam LE BIG M, wach 3ndkom modèles khrin f ' + sec.title + ' ?')}">
                            ${WA_SVG}${t('Demander')}
                        </a>
                    </li>
                </ul>
            </section>`;
    }).join('');
    // catalogue khawi: message n9i, bla filtres w bla recherche
    if (!PRODUCTS.length) {
        productsRoot.innerHTML = `<div class="pc-empty shop-empty">
            <span class="material-symbols-outlined" aria-hidden="true">inventory_2</span>
            <strong>${t('Le catalogue arrive bientôt.')}</strong>
            <p>${t('Écris-nous sur WhatsApp pour voir les modèles disponibles.')}</p>
            <a class="btn-whatsapp" target="_blank" rel="noopener" href="${waLink('Salam LE BIG M 👋')}">${WA_SVG}WhatsApp</a>
        </div>`;
        document.querySelectorAll('.filter-chips, .filter-bar, .page-hero .search').forEach(el => { el.hidden = true; el.style.display = 'none'; });
    }

    const chips = document.querySelectorAll('.filter-chips .chip');
    // n-khbbiw les filtres li ma fihom 7tta produit
    if (!PREVIEW_MODE) chips.forEach(ch => { const f = ch.dataset.filter; if (f && f !== 'all' && !PRODUCTS.some(p => p.section === f || (FAMILY[f] || []).includes(p.section))) ch.hidden = true; });
    const searchInput = document.getElementById('product-search');
    if (searchInput && /[?&]search=1/.test(location.search)) setTimeout(() => { searchInput.focus(); searchInput.scrollIntoView({ block: 'center' }); }, 150);
    const noResults = document.getElementById('no-results');
    let currentFilter = 'all';

    function applyFilters() {
        const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
        let visibleTotal = 0;

        document.querySelectorAll('.product-section').forEach(section => {
            const secOk = currentFilter === 'all' || section.dataset.section === currentFilter || (FAMILY[currentFilter] || []).includes(section.dataset.section);
            let visibleInSection = 0;

            section.querySelectorAll('.product-card:not(.ask-card)').forEach(card => {
                const show = secOk && (!q || card.dataset.search.includes(q));
                card.style.display = show ? '' : 'none';
                if (show) {
                    visibleInSection++;
                    card.classList.add('in');
                }
            });

            const askCard = section.querySelector('.ask-card');
            if (askCard) askCard.style.display = q ? 'none' : '';

            section.classList.toggle('hidden', !secOk || visibleInSection === 0);
            visibleTotal += secOk ? visibleInSection : 0;
        });

        if (noResults) noResults.classList.toggle('show', visibleTotal === 0);
    }

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            currentFilter = chip.dataset.filter;
            applyFilters();
        });
    });

    if (searchInput) searchInput.addEventListener('input', applyFilters);

    // produits.html#shields opens the "Shield" filter
    const hashFilter = location.hash.replace('#', '');
    const hashChip = document.querySelector(`.filter-chips .chip[data-filter="${hashFilter}"]`);
    if (hashChip) hashChip.click();
    else if (FAMILY[hashFilter]) { chips.forEach(c => c.classList.remove('active')); currentFilter = hashFilter; applyFilters(); }
    window.addEventListener('hashchange', () => {
        const h = location.hash.replace('#', '');
        const c = document.querySelector(`.filter-chips .chip[data-filter=""]`);
        if (c) c.click();
        else if (FAMILY[h]) { chips.forEach(x => x.classList.remove('active')); currentFilter = h; applyFilters(); }
    });
}

observeReveals(document);

// ---------------------------------------------------------------------
//  Cart (saved in localStorage, shared by all pages)
// ---------------------------------------------------------------------
function loadCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch (e) { return {}; }
}

let cart = loadCart();   // { productId: quantity }

function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* private mode */ }
}

function findProduct(id) {
    return (typeof PRODUCTS !== 'undefined') ? PRODUCTS.find(p => p.id === id) : null;
}

document.body.insertAdjacentHTML('beforeend', `
    <div class="cart-overlay" id="cart-overlay"></div>
    <aside class="cart-drawer" id="cart-drawer" aria-label="${t('Panier')}">
        <div class="cart-head">
            <h2>${t('Mon panier 🛍️')}</h2>
            <button class="cart-close" id="cart-close" aria-label="${t('Fermer')}">
                <span class="material-symbols-outlined">close</span>
            </button>
        </div>
        <ul class="cart-items" id="cart-items"></ul>
        <div class="cart-foot">
            <p class="cart-total" id="cart-total"></p>
            <a class="btn-whatsapp btn-block" id="cart-order" target="_blank" rel="noopener">
                ${WA_SVG}${t('Commander sur WhatsApp')}
            </a>
            <button class="cart-clear" id="cart-clear">${t('Vider le panier')}</button>
        </div>
    </aside>
`);

const drawer = document.getElementById('cart-drawer');
const overlay = document.getElementById('cart-overlay');

function openCart() { renderCart(); drawer.classList.add('open'); overlay.classList.add('open'); }
function closeCart() { drawer.classList.remove('open'); overlay.classList.remove('open'); }

document.querySelectorAll('.cart-icon').forEach(el => el.addEventListener('click', openCart));
document.getElementById('cart-close').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });

function cartEntries() {
    return Object.entries(cart)
        .map(([id, qty]) => ({ product: findProduct(id), qty }))
        .filter(e => e.product && !e.product.preview && e.qty > 0);
}

function updateCount(bump) {
    const total = cartEntries().reduce((n, e) => n + e.qty, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = total;
        if (bump) {
            el.classList.add('bump');
            setTimeout(() => el.classList.remove('bump'), 200);
        }
    });
}

function renderCart() {
    const list = document.getElementById('cart-items');
    const entries = cartEntries();
    const orderBtn = document.getElementById('cart-order');

    if (!entries.length) {
        list.innerHTML = '<li class="cart-empty"><span class="material-symbols-outlined">shopping_bag</span>' + t('Votre panier est vide.') + '<br><a href="produits.html">' + t('Voir les produits →') + '</a></li>';
        document.getElementById('cart-total').textContent = '';
        orderBtn.classList.add('disabled');
        orderBtn.removeAttribute('href');
        return;
    }

    list.innerHTML = entries.map(({ product: p, qty }) => `
        <li class="cart-item">
            <div class="cart-thumb">${p.image
                ? `<img src="${escapeHtml(p.image)}" alt="">`
                : (typeof vitrineArt === "function" ? `<span class="ph-art">${vitrineArt(p)}</span>` : `<span class="ph-emoji">${productEmoji(p)}</span>`)}</div>
            <div class="cart-item-info">
                <strong>${escapeHtml(pBrand(p))}</strong>
                <span>${escapeHtml(pName(p))}</span>
                <small>${formatPrice(p.price)}</small>
            </div>
            <div class="qty">
                <button data-qty="-1" data-id="${escapeHtml(p.id)}" aria-label="${t('Moins')}">−</button>
                <span>${qty}</span>
                <button data-qty="1" data-id="${escapeHtml(p.id)}" aria-label="${t('Plus')}">+</button>
            </div>
        </li>`).join('');

    const known = entries.filter(e => e.product.price != null);
    const sum = known.reduce((s, e) => s + e.product.price * e.qty, 0);
    const unknown = entries.length - known.length;
    document.getElementById('cart-total').textContent =
        known.length
            ? `Total: ${sum} ${STORE.currency}` + (unknown ? ` + ${unknown} ${t('produit(s) prix sur WhatsApp')}` : '')
            : t('Les prix vous seront confirmés sur WhatsApp.');

    const lines = entries.map(({ product: p, qty }) =>
        `• ${qty} × ${p.brand} – ${p.name}` + (p.price != null ? ` (${p.price} ${STORE.currency})` : ''));
    const message = `Salam LE BIG M 👋\nBghit ncommander:\n${lines.join('\n')}` +
        (known.length ? `\n\nTotal: ${sum} ${STORE.currency}` : '') +
        `\n\nL lon: \nSmiti: \nL3onwan: `;
    orderBtn.classList.remove('disabled');
    orderBtn.href = waLink(message);
}

document.getElementById('cart-items').addEventListener('click', e => {
    const btn = e.target.closest('button[data-qty]');
    if (!btn) return;
    const id = btn.dataset.id;
    cart[id] = (cart[id] || 0) + Number(btn.dataset.qty);
    if (cart[id] <= 0) delete cart[id];
    saveCart();
    renderCart();
    updateCount(false);
});

document.getElementById('cart-clear').addEventListener('click', () => {
    cart = {};
    saveCart();
    renderCart();
    updateCount(false);
});

// "Ajouter" buttons (event delegation, works for generated cards)
document.addEventListener('click', e => {
    const btn = e.target.closest('.btn-add');
    if (!btn || !btn.dataset.id) return;
    const id = btn.dataset.id;
    const prod = findProduct(id); if (prod && prod.preview) return;   // l'aperçu ma kaytcommandach
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
    updateCount(true);

    const icon = btn.querySelector('.material-symbols-outlined');
    const lbl = btn.querySelector('.lbl');
    btn.classList.add('added');
    if (icon) icon.textContent = 'check';
    if (lbl) lbl.textContent = t('Ajouté');
    setTimeout(() => {
        btn.classList.remove('added');
        if (icon) icon.textContent = 'add_shopping_cart';
        if (lbl) lbl.textContent = t('Ajouter');
    }, 1200);
});

updateCount(false);

// ---------------------------------------------------------------------
//  Product quick view
// ---------------------------------------------------------------------
document.body.insertAdjacentHTML('beforeend', `
    <div class="qv" id="qv" role="dialog" aria-modal="true" aria-label="${t('Détails du produit')}" hidden>
        <div class="qv-backdrop" data-qv-close></div>
        <div class="qv-box">
            <button class="qv-close" data-qv-close aria-label="${t('Fermer')}"><span class="material-symbols-outlined">close</span></button>
            <div class="qv-media" id="qv-media"></div>
            <div class="qv-body" id="qv-body"></div>
        </div>
    </div>
`);

const qv = document.getElementById('qv');
const SECTION_LABEL = Object.fromEntries(SECTIONS.map(s => [s.section, s.title]));

// ---- Viewer 360°: kaydour wa7do, w z-zaboun y9der ydourou b sbe3o (p.spin = tsawer mn kol jiha) ----
function spinHtml(p) {
    const alt = escapeHtml(pBrand(p) + ' ' + pName(p));
    return `<div class="spin" data-spin aria-label="${alt} – 360°">${p.spin.map((s, i) => `<img src="${escapeHtml(s)}" alt="${i ? '' : alt}" draggable="false" style="opacity:${i ? 0 : 1}">`).join('')}<span class="spin-hint"><span class="material-symbols-outlined">360</span>${t('Glisse pour tourner')}</span></div>`;
}
function initSpin(root) {
    const imgs = [...root.querySelectorAll('img')], n = imgs.length;
    let a = 0, auto = true, drag = null, resume;
    const smooth = k => { const x = Math.min(1, Math.max(0, (k - 0.42) / 0.16)); return x * x * (3 - 2 * x); };
    function render() {
        const f = ((a % n) + n) % n, i = Math.floor(f), j = (i + 1) % n, k = smooth(f - i);
        imgs.forEach((im, x) => {
            im.style.zIndex = x === j ? 2 : x === i ? 1 : 0;
            im.style.opacity = x === i ? 1 : x === j ? k : 0;
            im.style.transform = `scaleX(${1 - 0.06 * Math.sin(Math.PI * k)})`; im.style.filter = k > 0 && k < 1 ? `blur(${(Math.sin(Math.PI * k) * 1.5).toFixed(2)}px)` : "";
        });
    }
    function tick() {
        if (!root.isConnected) return;
        if (auto) a += 0.008;
        render();
        requestAnimationFrame(tick);
    }
    root.addEventListener('pointerdown', e => { drag = { x: e.clientX, a0: a }; auto = false; clearTimeout(resume); root.setPointerCapture(e.pointerId); root.classList.add('grabbing'); });
    root.addEventListener('pointermove', e => { if (drag) a = drag.a0 - (e.clientX - drag.x) / 110; });
    const end = () => { if (!drag) return; drag = null; root.classList.remove('grabbing'); resume = setTimeout(() => { auto = true; }, 2500); };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    tick();
}

// tswira wa7da: katdour wa7dha f 3D (yemin w lisser), w t9der tjbedha b sbe3k
function turnHtml(p) {
    const alt = escapeHtml(pBrand(p) + ' ' + pName(p));
    return `<div class="turn" data-turn aria-label="${alt}"><div class="turn-card"><img src="${escapeHtml(p.image)}" alt="${alt}" draggable="false"></div><span class="turn-shadow" aria-hidden="true"></span><span class="spin-hint"><span class="material-symbols-outlined">360</span>${t('Glisse pour tourner')}</span></div>`;
}
function initTurn(root) {
    const card = root.querySelector('.turn-card'), sh = root.querySelector('.turn-shadow');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let t0 = performance.now(), off = 0, drag = null, auto = !reduce, resume;
    const tick = now => {
        if (!root.isConnected) return;
        if (auto) off *= 0.96;
        const ang = (auto ? 34 * Math.sin((now - t0) / 1300) : 0) + off;
        const a = Math.max(-60, Math.min(60, ang));
        card.style.transform = `rotateY(${a.toFixed(2)}deg)`;
        sh.style.transform = `translateX(-50%) scaleX(${(1 - Math.abs(a) / 220).toFixed(3)})`;
        requestAnimationFrame(tick);
    };
    root.addEventListener('pointerdown', e => { drag = { x: e.clientX, o: off }; auto = false; clearTimeout(resume); root.setPointerCapture(e.pointerId); root.classList.add('grabbing'); });
    root.addEventListener('pointermove', e => { if (drag) off = drag.o + (e.clientX - drag.x) * 0.35; });
    const end = () => { if (!drag) return; drag = null; root.classList.remove('grabbing'); resume = setTimeout(() => { t0 = performance.now(); auto = !reduce; }, 1800); };
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
    requestAnimationFrame(tick);
}

function openQuickView(id, bgClass) {
    const p = findProduct(id);
    if (!p) return;
    const media = document.getElementById('qv-media');
    media.className = 'qv-media ' + (p.image ? '' : 'placeholder ' + (bgClass || ''));
    // ila ma kantch tswira: chakhsiya labsa l'produit + rasm sghir dyal l'produit
    // ila ma kantch tswira: l'produit kaydour f 3D (luxe.js mount3D), w t9der tdourou b sbe3k
    if (qv3d) { qv3d.destroy(); qv3d = null; }
    const use3d = !p.image && !p.spin && typeof window.mount3D === 'function';
    media.innerHTML = badgeHtml(p) + (use3d
        ? `<div class="qv-3d" id="qv-3d"><div class="qv-3d-fallback">${vitrineArt(p)}</div><span class="showroom-hint"><span class="material-symbols-outlined">360</span>${t('Glisse pour tourner')}</span></div>`
        : (p.spin ? spinHtml(p) : p.image ? turnHtml(p) : productVisual(p)));
    if (p.spin) initSpin(media.querySelector('[data-spin]'));
    else if (p.image) initTurn(media.querySelector('[data-turn]'));
    if (use3d) {
        const el = document.getElementById('qv-3d'), want = p.id;
        window.mount3D(el, p).then(api => {
            // ila tsddat l'fenêtre wla tbddel l'produit 9bel ma ytcharja
            if (qv.hidden || !el.isConnected || want !== p.id) { api.destroy(); return; }
            qv3d = api;
            el.classList.add('ready');
        }).catch(() => { /* bla internet: kayb9a r-rasm */ });
    }
    document.getElementById('qv-body').innerHTML = `
        <span class="qv-pet">${SECTION_EMOJI[p.section] || '🛍️'} ${(IS_EN ? SECTION_TITLE_EN[p.section] : SECTION_LABEL[p.section]) || ''}</span>
        <span class="product-brand">${escapeHtml(pBrand(p))}</span>
        <h2>${escapeHtml(pName(p))}</h2>
        ${p.meta ? `<p class="qv-meta">${escapeHtml(pMeta(p))}</p>` : ''}
        ${p.preview ? `
        <div class="qv-price"><span class="qv-ask">${t('Aperçu – les vrais modèles arrivent bientôt.')}</span></div>
        <div class="qv-actions">
            <a class="btn-whatsapp" href="${waLink('Salam LE BIG M 👋')}" target="_blank" rel="noopener">${WA_SVG}${t('Écris-nous sur WhatsApp')}</a>
        </div>` : `
        <div class="qv-price">${p.price == null ? '<span class="qv-ask">' + t('Prix et couleurs – demandez-nous sur WhatsApp') + '</span>' : priceBlock(p)}</div>
        <div class="qv-actions">
            <button class="btn btn-dark btn-add qv-add" data-id="${escapeHtml(p.id)}">
                <span class="material-symbols-outlined">add_shopping_cart</span><span class="lbl">${t('Ajouter')}</span>
            </button>
            <a class="btn-whatsapp" href="${askPriceLink(p)}" target="_blank" rel="noopener">${WA_SVG}${t('Demander le prix')}</a>
        </div>`}
        <ul class="qv-perks">
            <li><span class="material-symbols-outlined">storefront</span>${t('Essayage possible en boutique')}</li>
            <li><span class="material-symbols-outlined">chat</span>${t('Réponse rapide sur WhatsApp')}</li>
        </ul>`;
    qv.hidden = false;
    requestAnimationFrame(() => qv.classList.add('open'));
    document.body.style.overflow = 'hidden';
}

let qv3d = null;
function closeQuickView() {
    if (qv.hidden) return;
    if (qv3d) { qv3d.destroy(); qv3d = null; }
    qv.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { qv.hidden = true; }, 250);
}

document.addEventListener('click', e => {
    const v = e.target.closest('[data-view]');
    if (v) { openQuickView(v.dataset.view, v.dataset.bg); return; }
    if (e.target.closest('[data-qv-close]')) closeQuickView();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeQuickView(); });

// ---- Essayage 3D b l'caméra (tryon.js kaytcharja ghir mnin z-zaboun kayclicki) ----
document.addEventListener('click', e => {
    const b = e.target.closest('[data-tryon]');
    if (!b) return;
    const p = findProduct(b.dataset.tryon);
    if (!p) return;
    import('./tryon.js?v=20261229c').then(m => m.openTryOn(p, { t, name: pName(p), colors: (typeof VITRINE_COLORS !== 'undefined' && VITRINE_COLORS[p.id]) || null }))
        .catch(() => alert(t("Impossible de charger l'essayage. Vérifie ta connexion internet.")));
});

// ---------------------------------------------------------------------
//  Vitrine (home): msdouda f lwel, kat7el wa7dha, rfouf kaydouro
//  Bach tbeddel chno kayban f kol raf, bddel les sections hna.
// ---------------------------------------------------------------------
const SHELF_ROWS = [
    { label: 'Casquettes',         sections: ['snapbacks', 'fitted', 'dad', 'trucker', 'fivepanel', 'sportcap'], speed: 46, photos: true },
    { label: 'Lunettes',           sections: ['shields', 'retro', 'sport'], speed: 34, reverse: true }
];

const cabinet = document.getElementById('cabinet');
const shelvesRoot = document.getElementById('cabinet-shelves');
if (cabinet && shelvesRoot && typeof PRODUCTS !== 'undefined') {
    const itemHtml = (p, hidden) =>
        `<a class="shelf-item" href="produits.html#${p.section}" ${hidden ? 'aria-hidden="true" tabindex="-1"' : ''} title="${escapeHtml(pName(p))}">
            <span class="e" aria-hidden="true">${typeof vitrineArt === "function" ? vitrineArt(p) : productEmoji(p)}</span>
            <span class="n">${escapeHtml(pName(p))}</span>
        </a>`;

    shelvesRoot.innerHTML = SHELF_ROWS.map(row => {
        let items = PRODUCTS.filter(p => row.sections.includes(p.section));
        if (row.photos) { const ph = items.filter(p => p.image); if (ph.length >= 6) items = ph; }   // raf d les casquettes: ghir tsawer real
        while (items.length && items.length < 10) items = items.concat(items);   // 3mmer r-raf
        return `
            <div class="shelf ${row.reverse ? 'reverse' : ''}${items.length ? '' : ' empty'}" style="--speed:${row.speed}s">
                <span class="shelf-label">${t(row.label)}</span>
                <div class="shelf-track">
                    ${items.length ? '' : `<span class="shelf-soon">${t('Bientôt en vitrine')}</span>`}
                    ${items.map(p => itemHtml(p, false)).join('')}
                    ${items.map(p => itemHtml(p, true)).join('')}
                </div>
            </div>`;
    }).join('');

    // L'vitrine msdouda f lwel, w kat7el ghir mnin z-zaboun kayjbed l'poignée.
    // Ila kanet m7loula, l'click 3la l'poignée (ola 3la l'bab) kaysedd-ha.
    const handles = cabinet.querySelectorAll('.handle');
    const setOpen = open => {
        cabinet.classList.toggle('open', open);
        cabinet.classList.add('touched');
        if (open) {
            cabinet.classList.add('opening');
            setTimeout(() => cabinet.classList.remove('opening'), 1700);
        }
        handles.forEach(h => h.setAttribute('aria-label', t(open ? 'Fermer la vitrine' : 'Ouvrir la vitrine')));
    };
    const pull = e => {
        e.stopPropagation();
        const h = e.currentTarget.classList.contains('handle') ? e.currentTarget : e.currentTarget.querySelector('.handle');
        if (h) { h.classList.remove('pulled'); void h.offsetWidth; h.classList.add('pulled'); }
        // l'poignée katjbed chwiya 9bel ma yt7el l'bab
        setTimeout(() => setOpen(!cabinet.classList.contains('open')), 220);
    };
    handles.forEach(h => h.addEventListener('click', pull));
    // l'bab kollo kayt-clicka 7tta howa (sahel f tilifon)
    cabinet.querySelectorAll('.door').forEach(d => d.addEventListener('click', pull));
    cabinet.classList.remove('open');
    handles.forEach(h => h.setAttribute('aria-label', t('Ouvrir la vitrine')));

    // ---- L'chakhsiya: katji, katjbed l'poignée, kat7el l'vitrine, w katb9a wa9fa 7daha ----
    const guy = document.getElementById('vitrine-guy');
    if (guy) {
        const wrap = guy.parentElement;
        const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const pos = () => {
            const W = wrap.clientWidth, gw = guy.offsetWidth;
            return { start: W + 30, pull: W / 2 - gw * 0.18, end: W - gw * 0.68 - 10 };
        };
        const moveTo = (x, ms) => {
            guy.style.transition = ms ? `transform ${ms}ms cubic-bezier(.45,0,.25,1)` : 'none';
            guy.style.transform = `translateX(${x}px)`;
        };
        const later = (ms, fn) => setTimeout(fn, ms);
        let state = 'waiting';
        const standBeside = () => { state = 'idle'; guy.classList.remove('walking', 'pulling'); guy.classList.add('idle'); };

        function play() {
            const p = pos();
            if (reduce) { moveTo(p.end, 0); setOpen(true); standBeside(); return; }
            state = 'walking';
            moveTo(p.start, 0);
            void guy.offsetWidth;
            guy.classList.add('show', 'walking');
            moveTo(p.pull, 1500);                                  // kayji l l'vitrine
            later(1500, () => {
                guy.classList.remove('walking');
                if (cabinet.classList.contains('open')) { walkAside(); return; }
                guy.classList.add('pulling');                       // kayjbed l'poignée
                later(380, () => {
                    const h = cabinet.querySelector('.door-right .handle');
                    if (h) { h.classList.remove('pulled'); void h.offsetWidth; h.classList.add('pulled'); }
                    setOpen(true);
                });
                later(1000, walkAside);
            });
        }
        function walkAside() {
            guy.classList.remove('pulling');
            guy.classList.add('walking');
            moveTo(pos().end, 1100);                                // kaytn77a l jnb w kayb9a wa9ef chadd l'bab
            later(1100, standBeside);
        }
        window.addEventListener('resize', () => { if (state === 'idle') moveTo(pos().end, 0); });
        // ila chi wa7ed sedd l'vitrine, l'vendeur kay7elha 3awtani mn ba3d chwiya
        let reopenT = 0;
        new MutationObserver(() => {
            clearTimeout(reopenT);
            if (state !== 'idle' || cabinet.classList.contains('open')) return;
            guy.classList.add('reopening');
            reopenT = setTimeout(() => {
                guy.classList.remove('reopening');
                guy.classList.add('pulling-door');
                later(420, () => { if (!cabinet.classList.contains('open')) setOpen(true); });
                later(1100, () => guy.classList.remove('pulling-door'));
            }, 2600);
        }).observe(cabinet, { attributes: true, attributeFilter: ['class'] });

        const start = () => later(700, play);
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver(es => {
                if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); }
            }, { threshold: 0.4 });
            io.observe(cabinet);
        } else start();
    }
}
