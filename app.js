/* ==========================================================================
   RORI — Application Fleuriste Interactive
   Catalogue, Panier, Click & Collect / Vélo, Sur-Mesure, Ateliers, FR / EN
   ========================================================================== */

(function () {
  const DATA = window.RORI_DATA;

  const state = {
    lang: 'fr',
    category: 'all',
    season: 'hiver',
    selectedSizes: {},
    custom: {
      palette: 'creme',
      size: 'M',
      wrap: 'lin'
    },
    cart: loadCart(),
    delivery: 'pickup', // 'pickup' | 'bike'
    deliveryDate: getTomorrowISO(),
    deliverySlot: '10h – 13h',
    giftNote: '',
    lastOrder: null,
    workshopSpots: Object.fromEntries(DATA.workshops.map((w) => [w.id, w.spots])),
    modalProductId: null
  };

  function getTomorrowISO() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem('rori_cart_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('rori_cart_v1', JSON.stringify(state.cart));
    } catch {
      // ignore storage errors
    }
  }

  function t(key) {
    return DATA.i18n[state.lang][key];
  }

  function formatEuro(amount) {
    return state.lang === 'fr' ? `${amount} €` : `€${amount}`;
  }

  /* ========================================================================
     TOAST FEEDBACK
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  /* ========================================================================
     STATIC & HERO RENDERING
     ======================================================================== */
  function renderLanguageBindings() {
    document.documentElement.lang = state.lang;
    document.getElementById('langToggleBtn').textContent = state.lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    const navLabels = t('nav');
    document.querySelectorAll('[data-nav-idx]').forEach((el) => {
      const idx = Number(el.getAttribute('data-nav-idx'));
      if (navLabels[idx]) el.textContent = navLabels[idx];
    });

    // Curved 3-arc hero tagline
    document.getElementById('curvedText1').textContent = t('curved1');
    document.getElementById('curvedText2').textContent = t('curved2');
    document.getElementById('curvedText3').textContent = t('curved3');

    // Left organic cream panel (11 horizontal lines from Procreate mockup)
    const leftList = document.getElementById('leftMenuList');
    leftList.innerHTML = t('leftMenu')
      .map(
        (item) => `
        <li class="left-menu-item">
          <a href="${item.target}" data-left-filter="${item.filter || ''}">
            <span>${item.label}</span>
            <span class="left-menu-dot" aria-hidden="true">→</span>
          </a>
        </li>`
      )
      .join('');

    leftList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        const filter = link.getAttribute('data-left-filter');
        if (filter) {
          state.category = filter;
          renderFilters();
          renderProducts();
        }
      });
    });

    // Bottom 4 peeking cards in hero + expanded Univers cards below fold
    const peekCards = t('peekCards');
    const peekArts = ['solaire', 'sechees', 'mariage', 'atelier'];

    document.getElementById('heroBottomStrip').innerHTML = peekCards
      .map(
        (c) => `
        <a href="${c.target}" class="peek-card-col" data-peek-filter="${c.filter || ''}">
          <span class="peek-card-label">${c.title}</span>
          <span class="peek-card-top">${c.sub}</span>
        </a>`
      )
      .join('');

    document.getElementById('universGrid').innerHTML = peekCards
      .map(
        (c, i) => `
        <a href="${c.target}" class="univers-card" data-peek-filter="${c.filter || ''}">
          <div class="univers-art">${DATA.illustrations[peekArts[i]]}</div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
          <span class="univers-link">${c.cta} →</span>
        </a>`
      )
      .join('');

    document.querySelectorAll('[data-peek-filter]').forEach((el) => {
      el.addEventListener('click', () => {
        const f = el.getAttribute('data-peek-filter');
        if (f) {
          state.category = f;
          renderFilters();
          renderProducts();
        }
      });
    });

    // Events bullets & illustration
    document.getElementById('eventsBullets').innerHTML = t('eventsBullets')
      .map((line) => `<li>${line}</li>`)
      .join('');
    document.getElementById('eventsArtSlot').innerHTML = DATA.illustrations.mariage;

    // Opening hours table
    document.getElementById('hoursTable').innerHTML = t('hoursRows')
      .map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`)
      .join('');

    // Form options & placeholder translation
    const evTypeSelect = document.getElementById('evType');
    if (evTypeSelect && t('evTypes')) {
      const types = t('evTypes');
      Array.from(evTypeSelect.options).forEach((opt, i) => {
        if (types[i]) opt.textContent = types[i];
      });
    }
    const evMsg = document.getElementById('evMsg');
    if (evMsg && t('evMsgPlaceholder')) {
      evMsg.placeholder = t('evMsgPlaceholder');
    }
  }

  /* ========================================================================
     SHOP FILTERS & CATALOGUE
     ======================================================================== */
  function renderFilters() {
    const filters = t('filters');
    const bar = document.getElementById('filterBar');
    bar.innerHTML = Object.entries(filters)
      .map(
        ([key, label]) => `
        <button
          type="button"
          class="filter-pill ${state.category === key ? 'active' : ''}"
          data-filter="${key}"
          role="tab"
          aria-selected="${state.category === key}"
        >${label}</button>`
      )
      .join('');

    bar.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.getAttribute('data-filter');
        renderFilters();
        renderProducts();
      });
    });
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    const sizes = t('sizes');
    const list =
      state.category === 'all'
        ? DATA.products
        : DATA.products.filter((p) => p.category === state.category);

    grid.innerHTML = list
      .map((p) => {
        const activeSize = state.selectedSizes[p.id] || 'M';
        const price = p.prices[activeSize];
        return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-visual" data-open-modal="${p.id}">
            <span class="product-badge">${p.badge[state.lang]}</span>
            ${DATA.illustrations[p.art]}
          </div>
          <div class="product-meta">
            <h3 class="product-name" data-open-modal="${p.id}">${p.name[state.lang]}</h3>
            <span class="product-price">${formatEuro(price)}</span>
          </div>
          <p class="product-stems">${p.stems[state.lang]}</p>
          <div class="size-selector" role="group" aria-label="Taille">
            ${['S', 'M', 'L']
              .map(
                (sz) => `
              <button type="button" class="size-btn ${activeSize === sz ? 'active' : ''}" data-pick-size="${p.id}:${sz}">
                ${sizes[sz]}
              </button>`
              )
              .join('')}
          </div>
          <div class="product-actions">
            <button type="button" class="btn-primary" data-add-product="${p.id}">${t('addToCart')} · ${formatEuro(price)}</button>
            <button type="button" class="btn-secondary" data-open-modal="${p.id}">${t('detailsBtn')}</button>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-pick-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [id, sz] = btn.getAttribute('data-pick-size').split(':');
        state.selectedSizes[id] = sz;
        renderProducts();
      });
    });

    grid.querySelectorAll('[data-add-product]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-add-product');
        const product = DATA.products.find((p) => p.id === id);
        const sz = state.selectedSizes[id] || 'M';
        addToCart({
          uid: `${id}-${sz}`,
          title: product.name[state.lang],
          subtitle: t('sizes')[sz],
          price: product.prices[sz],
          art: product.art
        });
      });
    });

    grid.querySelectorAll('[data-open-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        openProductModal(el.getAttribute('data-open-modal'));
      });
    });
  }

  /* ========================================================================
     SEASONS & CUSTOM BOUQUET COMPOSER
     ======================================================================== */
  function renderSeasons() {
    const tabsEl = document.getElementById('seasonTabs');
    tabsEl.innerHTML = Object.entries(DATA.seasons)
      .map(
        ([key, obj]) => `
        <button type="button" class="season-tab ${state.season === key ? 'active' : ''}" data-season="${key}">
          ${obj.label[state.lang]}
        </button>`
      )
      .join('');

    tabsEl.querySelectorAll('.season-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.season = btn.getAttribute('data-season');
        renderSeasons();
      });
    });

    const current = DATA.seasons[state.season];
    document.getElementById('seasonIntro').textContent = current.intro[state.lang];
    document.getElementById('seasonStemsGrid').innerHTML = current.stems
      .map(
        (s) => `
        <div class="stem-chip">
          <strong>${s.name[state.lang]}</strong>
          <span>${s.origin[state.lang]}</span>
        </div>`
      )
      .join('');
  }

  function renderCustomComposer() {
    const palettes = t('palettes');
    const sizes = t('sizes');
    const wraps = t('wraps');
    const sizePrices = { S: 38, M: 52, L: 72 };

    const palEl = document.getElementById('paletteOptions');
    palEl.innerHTML = palettes
      .map(
        (p) => `
        <button type="button" class="palette-opt ${state.custom.palette === p.id ? 'active' : ''}" data-palette="${p.id}">
          <span class="palette-swatches">${p.colors.map((c) => `<i style="background:${c}"></i>`).join('')}</span>
          <span>${p.label}</span>
        </button>`
      )
      .join('');

    palEl.querySelectorAll('.palette-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.custom.palette = btn.getAttribute('data-palette');
        renderCustomComposer();
      });
    });

    const szEl = document.getElementById('customSizeSelector');
    szEl.innerHTML = ['S', 'M', 'L']
      .map(
        (sz) => `
        <button type="button" class="size-btn ${state.custom.size === sz ? 'active' : ''}" data-custom-size="${sz}">
          ${sizes[sz]} · ${formatEuro(sizePrices[sz])}
        </button>`
      )
      .join('');

    szEl.querySelectorAll('.size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.custom.size = btn.getAttribute('data-custom-size');
        renderCustomComposer();
      });
    });

    const wrapEl = document.getElementById('customWrapSelector');
    wrapEl.innerHTML = wraps
      .map(
        (w) => `
        <button type="button" class="delivery-opt ${state.custom.wrap === w.id ? 'active' : ''}" data-custom-wrap="${w.id}">
          ${w.label}
        </button>`
      )
      .join('');

    wrapEl.querySelectorAll('.delivery-opt').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.custom.wrap = btn.getAttribute('data-custom-wrap');
        renderCustomComposer();
      });
    });

    const activePal = palettes.find((p) => p.id === state.custom.palette) || palettes[0];
    const activeWrap = wraps.find((w) => w.id === state.custom.wrap) || wraps[0];
    const total = sizePrices[state.custom.size] + activeWrap.extra;

    document.getElementById('customSummaryText').textContent = `${activePal.label} · ${sizes[state.custom.size]}`;
    document.getElementById('customPriceTotal').textContent = formatEuro(total);
  }

  /* ========================================================================
     SUBSCRIPTIONS & WORKSHOPS
     ======================================================================== */
  function renderSubscriptions() {
    document.getElementById('subsGrid').innerHTML = DATA.subscriptions
      .map(
        (sub) => `
        <article class="sub-card ${sub.featured ? 'featured' : ''}">
          <span class="sub-tag">${sub.tag[state.lang]}</span>
          <h3>${sub.name[state.lang]}</h3>
          <div class="sub-price">${formatEuro(sub.price)} <span>${sub.unit[state.lang]}</span></div>
          <p style="margin:0;font-size:0.9rem;">${sub.desc[state.lang]}</p>
          <ul class="sub-perks">
            ${sub.perks[state.lang].map((pk) => `<li>${pk}</li>`).join('')}
          </ul>
          <button
            type="button"
            class="${sub.featured ? 'btn-cream' : 'btn-primary'}"
            data-add-sub="${sub.id}"
            style="width:100%;"
          >${t('chooseSub')}</button>
        </article>`
      )
      .join('');

    document.querySelectorAll('[data-add-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sub = DATA.subscriptions.find((s) => s.id === btn.getAttribute('data-add-sub'));
        addToCart({
          uid: sub.id,
          title: sub.name[state.lang],
          subtitle: sub.unit[state.lang].replace('/', '').trim(),
          price: sub.price,
          art: 'champetre'
        });
      });
    });
  }

  function renderWorkshops() {
    document.getElementById('workshopsGrid').innerHTML = DATA.workshops
      .map((w) => {
        const spots = state.workshopSpots[w.id];
        return `
        <article class="workshop-card">
          <div class="workshop-top">
            <span class="workshop-date">${w.date[state.lang]}</span>
            <span class="workshop-spots">${spots > 0 ? `${spots} ${t('spotsLeft')}` : (state.lang === 'fr' ? 'Complet' : 'Sold out')}</span>
          </div>
          <h3>${w.name[state.lang]}</h3>
          <p>${w.desc[state.lang]}</p>
          <div class="workshop-foot">
            <span class="workshop-price">${formatEuro(w.price)}</span>
            <button
              type="button"
              class="btn-primary"
              data-book-workshop="${w.id}"
              ${spots <= 0 ? 'disabled style="opacity:0.45;cursor:not-allowed;"' : ''}
            >${t('bookWorkshop')}</button>
          </div>
        </article>`;
      })
      .join('');

    document.querySelectorAll('[data-book-workshop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-book-workshop');
        if (state.workshopSpots[id] <= 0) return;
        const w = DATA.workshops.find((item) => item.id === id);
        state.workshopSpots[id] -= 1;
        renderWorkshops();
        addToCart({
          uid: w.id,
          title: w.name[state.lang],
          subtitle: w.date[state.lang],
          price: w.price,
          art: 'atelier'
        });
      });
    });
  }

  /* ========================================================================
     PRODUCT DETAIL MODAL
     ======================================================================== */
  function openProductModal(productId) {
    state.modalProductId = productId;
    renderProductModal();
    document.getElementById('backdrop').classList.add('open');
    const modal = document.getElementById('productModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProductModal() {
    state.modalProductId = null;
    const modal = document.getElementById('productModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.getElementById('cartDrawer').classList.contains('open')) {
      document.getElementById('backdrop').classList.remove('open');
    }
  }

  function renderProductModal() {
    if (!state.modalProductId) return;
    const p = DATA.products.find((item) => item.id === state.modalProductId);
    const activeSize = state.selectedSizes[p.id] || 'M';
    const sizes = t('sizes');
    const price = p.prices[activeSize];

    const card = document.getElementById('productModalCard');
    card.innerHTML = `
      <button class="icon-close-btn modal-close-abs" id="closeModalBtn" type="button" aria-label="Fermer">&times;</button>
      <div class="modal-visual">${DATA.illustrations[p.art]}</div>
      <div style="display:flex;flex-direction:column;gap:12px;padding-right:16px;">
        <span class="sub-tag">${p.badge[state.lang]}</span>
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.65rem;">${p.name[state.lang]}</h3>
        <p style="margin:0;font-size:0.92rem;color:var(--espresso-muted);">${p.description[state.lang]}</p>
        <p style="margin:0;font-size:0.86rem;"><strong>${state.lang === 'fr' ? 'Composition :' : 'Stems:'}</strong> ${p.stems[state.lang]}</p>
        <div class="size-selector">
          ${['S', 'M', 'L']
            .map(
              (sz) => `
            <button type="button" class="size-btn ${activeSize === sz ? 'active' : ''}" data-modal-size="${sz}">
              ${sizes[sz]} · ${formatEuro(p.prices[sz])}
            </button>`
            )
            .join('')}
        </div>
        <div class="modal-care-box">
          <strong style="display:block;margin-bottom:4px;">✿ ${t('careTitle')}</strong>
          ${p.care[state.lang]}
        </div>
        <button type="button" class="btn-primary" id="modalAddBtn" style="margin-top:auto;">
          ${t('addToCart')} · ${formatEuro(price)}
        </button>
      </div>
    `;

    card.querySelector('#closeModalBtn').addEventListener('click', closeProductModal);
    card.querySelectorAll('[data-modal-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSizes[p.id] = btn.getAttribute('data-modal-size');
        renderProducts();
        renderProductModal();
      });
    });
    card.querySelector('#modalAddBtn').addEventListener('click', () => {
      addToCart({
        uid: `${p.id}-${activeSize}`,
        title: p.name[state.lang],
        subtitle: sizes[activeSize],
        price: p.prices[activeSize],
        art: p.art
      });
      closeProductModal();
      openCart();
    });
  }

  /* ========================================================================
     CART & CHECKOUT DRAWER
     ======================================================================== */
  function addToCart(item) {
    state.lastOrder = null;
    const existing = state.cart.find((c) => c.uid === item.uid);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...item, qty: 1 });
    }
    saveCart();
    updateCartBadge(true);
    renderCart();
    showToast(`${t('toastAdded')} (${item.title})`);
  }

  function updateCartBadge(animate) {
    const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
    const badge = document.getElementById('cartCount');
    badge.textContent = count;
    if (animate) {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
      setTimeout(() => badge.classList.remove('bump'), 280);
    }
  }

  function openCart() {
    closeProductModal();
    document.getElementById('backdrop').classList.add('open');
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    renderCart();
  }

  function closeCart() {
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (!state.modalProductId) {
      document.getElementById('backdrop').classList.remove('open');
    }
  }

  function renderCart() {
    const body = document.getElementById('cartBody');
    const footer = document.getElementById('cartFooter');

    if (state.lastOrder) {
      body.innerHTML = `
        <div class="order-receipt">
          <div style="font-size:2rem;">✿</div>
          <h3>${t('receiptTitle')}</h3>
          <p style="margin:0;opacity:0.9;">${t('receiptSub')}</p>
          <div style="background:rgba(247,217,152,0.14);border-radius:16px;padding:14px;margin-top:8px;text-align:left;font-size:0.86rem;">
            <div><strong>N° :</strong> ${state.lastOrder.number}</div>
            <div><strong>${t('dateLabel')} :</strong> ${state.lastOrder.date} (${state.lastOrder.slot})</div>
            <div><strong>${t('shipping')} :</strong> ${state.lastOrder.deliveryLabel}</div>
            ${state.lastOrder.note ? `<div><strong>${t('noteLabel')} :</strong> « ${state.lastOrder.note} »</div>` : ''}
            <div style="margin-top:6px;font-size:1rem;"><strong>${t('total')} : ${formatEuro(state.lastOrder.total)}</strong></div>
          </div>
          <button type="button" class="btn-cream" id="receiptContinueBtn" style="margin-top:10px;">${t('newOrderBtn')}</button>
        </div>
      `;
      footer.innerHTML = '';
      body.querySelector('#receiptContinueBtn').addEventListener('click', () => {
        state.lastOrder = null;
        closeCart();
      });
      return;
    }

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:2.4rem;margin-bottom:8px;">✿</div>
          <p>${t('cartEmpty')}</p>
          <a href="#bouquets" class="btn-primary" id="emptyExploreBtn">${t('shopTitle')}</a>
        </div>
      `;
      footer.innerHTML = '';
      body.querySelector('#emptyExploreBtn').addEventListener('click', closeCart);
      return;
    }

    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const shipping = state.delivery === 'bike' ? 8 : 0;
    const total = subtotal + shipping;

    body.innerHTML = `
      ${state.cart
        .map(
          (item) => `
        <div class="cart-item">
          <div class="cart-thumb">${DATA.illustrations[item.art] || DATA.illustrations.solaire}</div>
          <div>
            <h4 class="cart-item-title">${item.title}</h4>
            <div class="cart-item-sub">${item.subtitle} · ${formatEuro(item.price)}</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty="${item.uid}:-1" aria-label="-">−</button>
              <strong>${item.qty}</strong>
              <button type="button" class="qty-btn" data-qty="${item.uid}:1" aria-label="+">+</button>
            </div>
          </div>
          <div style="font-family:var(--font-display);font-weight:700;">${formatEuro(item.price * item.qty)}</div>
        </div>`
        )
        .join('')}

      <div class="checkout-box">
        <div class="delivery-toggle">
          <button type="button" class="delivery-opt ${state.delivery === 'pickup' ? 'active' : ''}" data-delivery="pickup">${t('deliveryPickup')}</button>
          <button type="button" class="delivery-opt ${state.delivery === 'bike' ? 'active' : ''}" data-delivery="bike">${t('deliveryBike')}</button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="field">
            <label for="cartDateInput">${t('dateLabel')}</label>
            <input id="cartDateInput" type="date" value="${state.deliveryDate}" />
          </div>
          <div class="field">
            <label for="cartSlotSelect">${t('slotLabel')}</label>
            <select id="cartSlotSelect">
              <option value="10h – 13h" ${state.deliverySlot === '10h – 13h' ? 'selected' : ''}>10h – 13h</option>
              <option value="14h – 17h" ${state.deliverySlot === '14h – 17h' ? 'selected' : ''}>14h – 17h</option>
              <option value="17h – 19h30" ${state.deliverySlot === '17h – 19h30' ? 'selected' : ''}>17h – 19h30</option>
            </select>
          </div>
        </div>

        <div class="field">
          <label for="giftNoteInput">${t('noteLabel')}</label>
          <textarea id="giftNoteInput" rows="2" placeholder="${t('notePlaceholder')}">${state.giftNote}</textarea>
        </div>
      </div>
    `;

    footer.innerHTML = `
      <div class="summary-row"><span>${t('subtotal')}</span><span>${formatEuro(subtotal)}</span></div>
      <div class="summary-row"><span>${t('shipping')}</span><span>${shipping === 0 ? t('free') : formatEuro(shipping)}</span></div>
      <div class="summary-row total"><span>${t('total')}</span><span>${formatEuro(total)}</span></div>
      <button type="button" class="btn-primary" id="checkoutConfirmBtn" style="width:100%;margin-top:4px;">${t('checkoutBtn')} · ${formatEuro(total)}</button>
    `;

    body.querySelectorAll('[data-qty]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [uid, deltaStr] = btn.getAttribute('data-qty').split(':');
        const delta = Number(deltaStr);
        const item = state.cart.find((c) => c.uid === uid);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
          state.cart = state.cart.filter((c) => c.uid !== uid);
        }
        saveCart();
        updateCartBadge(false);
        renderCart();
      });
    });

    body.querySelectorAll('[data-delivery]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.delivery = btn.getAttribute('data-delivery');
        renderCart();
      });
    });

    body.querySelector('#cartDateInput').addEventListener('change', (e) => {
      state.deliveryDate = e.target.value;
    });
    body.querySelector('#cartSlotSelect').addEventListener('change', (e) => {
      state.deliverySlot = e.target.value;
    });
    body.querySelector('#giftNoteInput').addEventListener('input', (e) => {
      state.giftNote = e.target.value;
    });

    footer.querySelector('#checkoutConfirmBtn').addEventListener('click', () => {
      const orderNum = `RORI-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      state.lastOrder = {
        number: orderNum,
        date: state.deliveryDate,
        slot: state.deliverySlot,
        deliveryLabel: state.delivery === 'bike' ? t('deliveryBike') : t('deliveryPickup'),
        note: state.giftNote.trim(),
        total
      };
      state.cart = [];
      state.giftNote = '';
      saveCart();
      updateCartBadge(true);
      renderCart();
    });
  }

  /* ========================================================================
     GLOBAL EVENT LISTENERS & INITIALIZATION
     ======================================================================== */
  function renderAll() {
    renderLanguageBindings();
    renderFilters();
    renderProducts();
    renderSeasons();
    renderCustomComposer();
    renderSubscriptions();
    renderWorkshops();
    updateCartBadge(false);
    if (state.modalProductId) renderProductModal();
  }

  function init() {
    // Default wedding date
    const evDate = document.getElementById('evDate');
    if (evDate) evDate.value = getTomorrowISO();

    // Language switch button in top-right scalloped corner
    document.getElementById('langToggleBtn').addEventListener('click', () => {
      state.lang = state.lang === 'fr' ? 'en' : 'fr';
      renderAll();
      if (document.getElementById('cartDrawer').classList.contains('open')) {
        renderCart();
      }
      showToast(state.lang === 'fr' ? 'Version française activée' : 'Switched to English');
    });

    // Cart open / close
    document.getElementById('openCartBtn').addEventListener('click', openCart);
    document.getElementById('closeCartBtn').addEventListener('click', closeCart);
    document.getElementById('backdrop').addEventListener('click', () => {
      closeCart();
      closeProductModal();
    });

    // Escape key closes drawer/modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCart();
        closeProductModal();
      }
    });

    // Mobile nav toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobilePanel = document.getElementById('mobileNavPanel');
    mobileBtn.addEventListener('click', () => {
      const open = mobilePanel.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobilePanel.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mobilePanel.classList.remove('open');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Custom bouquet add button
    document.getElementById('addCustomBouquetBtn').addEventListener('click', () => {
      const palettes = t('palettes');
      const sizes = t('sizes');
      const wraps = t('wraps');
      const sizePrices = { S: 38, M: 52, L: 72 };
      const pal = palettes.find((p) => p.id === state.custom.palette);
      const wrap = wraps.find((w) => w.id === state.custom.wrap);
      const price = sizePrices[state.custom.size] + wrap.extra;

      addToCart({
        uid: `custom-${state.custom.palette}-${state.custom.size}-${state.custom.wrap}`,
        title: state.lang === 'fr' ? `Bouquet Sur-Mesure (${pal.label})` : `Bespoke Bouquet (${pal.label})`,
        subtitle: `${sizes[state.custom.size]} · ${wrap.id === 'vase' ? '+ Vase' : 'Lin'}`,
        price,
        art: state.custom.wrap === 'vase' ? 'vase' : 'solaire'
      });
    });

    // Wedding / Events quote form
    document.getElementById('eventsForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const banner = document.getElementById('eventsSuccess');
      banner.classList.add('visible');
      e.target.reset();
      if (evDate) evDate.value = getTomorrowISO();
      showToast(state.lang === 'fr' ? 'Demande de devis envoyée !' : 'Quote inquiry sent!');
    });

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
