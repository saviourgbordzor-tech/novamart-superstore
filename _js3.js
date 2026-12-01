
  /* ------------------------------------------------------------------------
     Product detail modal & hash routing
     ------------------------------------------------------------------------ */

  const relatedProducts = (product) => {
    const same = products.filter((item) => item.id !== product.id && item.category === product.category && item.stock > 0);
    const others = products.filter((item) => item.id !== product.id && item.category !== product.category && item.stock > 0);
    const list = [];
    [...same, ...others].forEach((item) => {
      if (list.length < 3 && !list.some((row) => row.id === item.id)) list.push(item);
    });
    if (list.length < 3) {
      products.forEach((item) => {
        if (list.length < 3 && item.id !== product.id && !list.some((row) => row.id === item.id)) list.push(item);
      });
    }
    return list;
  };

  const renderProductDetail = () => {
    const product = state.currentProduct;
    if (!product) return;
    const qty = Math.max(1, Math.min(state.pdQty, Math.max(1, product.stock)));
    const stock = stockInfo(product.stock);
    const isSaved = saved.has(product.id);
    const isOut = product.stock <= 0;
    const specs = product.specs.length
      ? product.specs
      : [
          ["Pack", product.size],
          ["Aisle", CATEGORY_LABELS[product.category]],
          ["Sold by", "Lizz Dee, Ho"],
        ];
    const related = relatedProducts(product);

    els.productDetail.innerHTML = `
      <div class="pd-grid">
        <div class="pd-media">
          <span class="media-fallback" aria-hidden="true">${esc(initials(product.name))}</span>
          ${product.img ? `<img src="${esc(product.img)}" alt="${esc(product.name)}" decoding="async" />` : ""}
          <span class="stock-tag ${stock.className}">${esc(stock.label)}</span>
        </div>
        <div class="pd-info">
          <div class="pd-breadcrumb">
            <button type="button" data-breadcrumb-all>Aisles</button>
            ${icon("chevron-right")}
            <button type="button" data-breadcrumb-category="${esc(product.category)}">${esc(CATEGORY_LABELS[product.category])}</button>
          </div>
          <span class="pd-brand">${esc(product.brand)}</span>
          <h2 class="pd-title" id="productModalTitle">${esc(product.name)}</h2>
          <p class="pd-size">${esc(product.size)}</p>

          <div class="pd-price-row">
            <div class="pd-price">${money(product.price)}<small>each · prices in GHS</small></div>
            <span class="pd-stock ${stock.className}">${esc(stock.label)}</span>
          </div>

          <p class="pd-desc">${esc(product.desc || "A dependable everyday item, stocked at our Ho store.")}</p>

          <div class="pd-specs">
            ${specs
              .map(
                ([label, value]) => `<div class="pd-spec-row"><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`
              )
              .join("")}
            <div class="pd-spec-row"><span>Aisle</span><strong>${esc(CATEGORY_LABELS[product.category])}</strong></div>
            <div class="pd-spec-row"><span>Pickup</span><strong>Free at Lizz Dee, Ho</strong></div>
          </div>

          <div class="pd-actions">
            <div class="qty-stepper" role="group" aria-label="Quantity of ${esc(product.name)}">
              <button type="button" data-pd-step="dec" aria-label="Decrease quantity" ${qty <= 1 ? "disabled" : ""}>${icon("minus")}</button>
              <b aria-live="polite">${qty}</b>
              <button type="button" data-pd-step="inc" aria-label="Increase quantity" ${qty >= product.stock || isOut ? "disabled" : ""}>${icon("plus")}</button>
            </div>
            <button class="btn btn-emerald" type="button" data-pd-add ${isOut ? "disabled" : ""}>
              ${icon("plus")}${isOut ? "Out of stock" : `Add to basket · ${money(product.price * qty)}`}
            </button>
            <button class="icon-btn pd-save-btn${isSaved ? " is-saved" : ""}" type="button" data-wish="${esc(product.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove from saved" : "Save for later"}" title="${isSaved ? "Remove from saved" : "Save for later"}">
              ${icon(isSaved ? "heart-fill" : "heart")}
            </button>
          </div>

          <p class="pd-meta-note">${icon("truck")}GHS ${DELIVERY_FEE} delivery in Ho · ${icon("store")}Free pickup at our store</p>
        </div>
      </div>
      <div class="pd-fbt">
        <div class="pd-fbt-head"><h3>Frequently bought together</h3><span>Pairs well with this basket</span></div>
        <div class="fbt-row">
          ${related
            .map(
              (item) => `
            <div class="fbt-item">
              ${media(item.img, item.name, "fbt-thumb")}
              <div class="fbt-info">
                <strong data-open-product="${esc(item.id)}">${esc(item.name)}</strong>
                <span>${money(item.price)}</span>
              </div>
              <button class="fbt-add" type="button" data-cart-action="add" data-id="${esc(item.id)}" ${item.stock <= 0 ? "disabled" : ""} aria-label="Add ${esc(item.name)} to cart">${icon("plus")}</button>
            </div>`
            )
            .join("")}
        </div>
      </div>`;
  };

  const openProduct = (id, options = {}) => {
    const product = findProduct(id);
    if (!product) {
      toast("That product is no longer on the shelf", "warn");
      return;
    }
    [els.cartLayer, els.savedLayer, els.accountLayer].forEach((layer) => {
      if (layer.classList.contains("is-open")) closeLayer(layer);
    });
    const wasOpen = els.productLayer.classList.contains("is-open");
    state.currentProduct = product;
    state.pdQty = 1;
    renderProductDetail();
    openLayer(els.productLayer);
    trackProduct(product.id);
    if (!options.fromHash) {
      const hash = `#product/${encodeURIComponent(product.id)}`;
      const nextState = { lizzdeeProduct: product.id };
      const push = options.push !== false && !wasOpen;
      if (push) history.pushState(nextState, "", hash);
      else history.replaceState(nextState, "", hash);
    }
  };

  const hideProduct = () => {
    closeLayer(els.productLayer);
    state.currentProduct = null;
  };

  const requestCloseProduct = () => {
    const hashOpen = location.hash.startsWith("#product/");
    if (hashOpen && history.state && history.state.lizzdeeProduct) {
      history.back();
      return;
    }
    if (hashOpen) history.replaceState(null, "", location.pathname + location.search);
    hideProduct();
  };

  const routeFromHash = () => {
    const match = /^#product\/(.+)$/.exec(location.hash);
    if (match) {
      const id = decodeURIComponent(match[1]);
      if (findProduct(id)) {
        openProduct(id, { fromHash: true });
        return;
      }
    }
    hideProduct();
  };

  const jumpToCategory = (category) => {
    if (location.hash.startsWith("#product/")) {
      history.replaceState(null, "", location.pathname + location.search);
    }
    hideProduct();
    setCategory(category);
  };

  /* ------------------------------------------------------------------------
     Account & order history
     ------------------------------------------------------------------------ */

  const getUserOrders = () => {
    if (!state.user) return [];
    const phone = normalizePhone(state.user.phone);
    return orders.filter((order) => normalizePhone(order.customer?.phone) === phone);
  };

  const accountFormMarkup = () => {
    const editing = Boolean(state.user);
    const user = state.user || {};
    return `
      <div class="account-guest-intro">
        <h3>${editing ? "Update your Ho details" : "Sign in with your Ho details"}</h3>
        <p>${editing ? "Change the name, phone or delivery details saved on this device." : "No password needed. Save your name, phone and Ho address so checkout is a single tap — your wishlist and receipts stay with this profile."}</p>
      </div>
      <form class="account-form" id="accountForm" novalidate>
        <div class="field-grid">
          <label class="field">
            <span>Full name</span>
            <input id="accountName" type="text" value="${esc(user.name || "")}" placeholder="e.g. Esi Boateng" autocomplete="name" maxlength="60" />
            <small class="field-error" data-error-for="accountName"></small>
          </label>
          <label class="field">
            <span>Phone number</span>
            <input id="accountPhone" type="tel" value="${esc(user.phone || "")}" placeholder="024 123 4567" autocomplete="tel" maxlength="20" />
            <small class="field-error" data-error-for="accountPhone"></small>
          </label>
          <label class="field">
            <span>Default Ho area</span>
            <span class="select-fluid">
              <select id="accountArea">
                ${AREAS.map((area) => `<option ${user.area === area ? "selected" : ""}>${esc(area)}</option>`).join("")}
              </select>
              ${icon("chevron-down")}
            </span>
            <small class="field-error" data-error-for="accountArea"></small>
          </label>
          <label class="field">
            <span>Landmark / address</span>
            <input id="accountAddress" type="text" value="${esc(user.address || "")}" placeholder="e.g. Behind Dome market" autocomplete="street-address" maxlength="120" />
            <small class="field-error" data-error-for="accountAddress"></small>
          </label>
        </div>
        <div class="account-actions">
          ${
            editing
              ? `<button class="text-link" type="button" data-account-cancel>Cancel</button>`
              : `<span class="account-fineprint">Stored on this device only. No password needed.</span>`
          }
          <button class="btn btn-emerald" type="submit">${editing ? "Update my details" : "Save my details"}</button>
        </div>
      </form>`;
  };

  const orderCardMarkup = (order) => `
    <details class="order-card">
      <summary>
        <div class="order-card-id">
          <strong>#${esc(order.id)}</strong>
          <span>${esc(orderDate(order.createdAt))} · ${order.fulfilment === "pickup" ? "Pickup" : "Ho delivery"}</span>
        </div>
        <div class="order-card-total">
          <strong>${money(order.total)}</strong>
          <span class="order-status status-${esc(order.status)}">${esc(order.status)}</span>
        </div>
      </summary>
      <div class="order-detail">
        <ul>
          ${order.items
            .map(
              (item) => `<li><span>${esc(item.name)} × ${item.qty}</span><strong>${money(item.price * item.qty)}</strong></li>`
            )
            .join("")}
        </ul>
        <div class="order-detail-foot">
          <span>${esc(order.payment?.method || "Payment")}${order.payment?.channel ? ` · ${esc(order.payment.channel)}` : ""}</span>
          <span>${order.deliveryFee ? `Delivery ${money(order.deliveryFee)}` : "Pickup free"}</span>
        </div>
      </div>
    </details>`;

  const renderAccount = () => {
    if (!state.user || state.accountEditing) {
      els.accountBody.innerHTML = accountFormMarkup();
      return;
    }
    const user = state.user;
    const myOrders = getUserOrders();
    const activeTab = state.accountTab === "saved" ? "saved" : "orders";
    let panel = "";
    if (activeTab === "saved") {
      panel = savedGridMarkup();
    } else if (myOrders.length) {
      panel = `<div class="order-history">${myOrders.map(orderCardMarkup).join("")}</div>`;
    } else {
      panel = `
        <div class="account-empty">
          <p>No orders on this account yet. Your first Ho basket will be saved right here.</p>
          <button class="btn btn-ghost" type="button" data-close-account>Browse the aisles</button>
        </div>`;
    }

    els.accountBody.innerHTML = `
      <div class="account-profile">
        <div class="account-avatar" aria-hidden="true">${esc(initials(user.name))}</div>
        <div>
          <strong>${esc(user.name)}</strong>
          <span>${esc(user.phone)}${user.area ? ` · ${esc(user.area)}` : ""}</span>
        </div>
        <button class="text-link account-signout" type="button" data-signout>Sign out</button>
      </div>

      <div class="account-address">
        ${icon("location")}
        <div>
          <strong>${esc(user.area || "Ho")} delivery address</strong>
          <span>${esc(user.address || "No landmark saved yet")}</span>
        </div>
        <button class="text-link account-edit-link" type="button" data-account-edit>Edit</button>
      </div>

      <div class="account-tabs" role="tablist" aria-label="Account sections">
        <button class="account-tab ${activeTab === "orders" ? "is-active" : ""}" type="button" role="tab" aria-selected="${activeTab === "orders"}" data-account-tab="orders">Order history (${myOrders.length})</button>
        <button class="account-tab ${activeTab === "saved" ? "is-active" : ""}" type="button" role="tab" aria-selected="${activeTab === "saved"}" data-account-tab="saved">Saved items (${saved.size})</button>
      </div>

      <div class="account-panel">${panel}</div>`;
  };

  const openAccount = () => {
    renderAccount();
    openLayer(els.accountLayer);
  };

  const handleAccountSubmit = (event) => {
    event.preventDefault();
    ["accountName", "accountPhone", "accountArea", "accountAddress"].forEach((id) => setFieldError(id, ""));
    const nameInput = $("#accountName");
    const phoneInput = $("#accountPhone");
    const areaInput = $("#accountArea");
    const addressInput = $("#accountAddress");
    if (!nameInput || !phoneInput || !areaInput || !addressInput) return;

    const name = nameInput.value.trim();
    const phone = normalizePhone(phoneInput.value);
    const area = areaInput.value;
    const address = addressInput.value.trim();
    const errors = {};

    if (name.length < 2) errors.accountName = "Enter your full name.";
    if (!isPhone(phone)) errors.accountPhone = "Enter a valid Ghana number, e.g. 024 123 4567.";
    if (!AREAS.includes(area)) errors.accountArea = "Choose your default Ho area.";
    if (address.length < 4) errors.accountAddress = "Add a landmark or short address.";

    const keys = Object.keys(errors);
    keys.forEach((key) => setFieldError(key, errors[key]));
    if (keys.length) {
      document.getElementById(keys[0])?.focus();
      return;
    }

    state.user = {
      name,
      phone,
      area,
      address,
      createdAt: state.user?.createdAt || new Date().toISOString(),
    };
    state.accountEditing = false;
    writeJSON(STORAGE.user, state.user);
    syncCheckoutFields(true);
    updateHeader();
    renderAccount();
    toast(`Details saved for ${name.split(/\s+/)[0]}`);
    if (els.cartLayer.classList.contains("is-open")) {
      closeLayer(els.accountLayer);
    }
  };

  /* ------------------------------------------------------------------------
     Search & category interactions
     ------------------------------------------------------------------------ */

  const syncCategoryChips = () => {
    $$("#categoryChips .chip").forEach((chip) => {
      const active = chip.dataset.category === state.category;
      chip.classList.toggle("is-active", active);
      chip.setAttribute("aria-selected", active ? "true" : "false");
    });
  };

  const scrollCatalogIntoView = () => {
    const catalog = $("#catalog");
    if (!catalog) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    catalog.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const setCategory = (category, options = {}) => {
    const valid = category === "all" || category === "deals" || CATEGORY_LABELS[category];
    if (!valid) return;
    state.category = category;
    syncCategoryChips();
    trackCategory(category);
    renderProducts();
    if (options.scroll !== false) scrollCatalogIntoView();
  };

  const commitSearch = (options = {}) => {
    state.search = els.searchInput.value.trim();
    els.searchInput.value = state.search;
    els.searchClear.hidden = state.search.length === 0;
    if (state.search.length >= 2) trackSearch(state.search);
    hideSuggestions();
    renderProducts();
    if (options.scroll) scrollCatalogIntoView();
  };

  const handleSearchInput = () => {
    state.search = els.searchInput.value;
    els.searchClear.hidden = state.search.length === 0;
    renderProducts();
    renderSuggestions();
    window.clearTimeout(searchTrackTimer);
    const term = state.search.trim();
    if (term.length >= 3) {
      searchTrackTimer = window.setTimeout(() => trackSearch(term), 1000);
    }
  };

  const resetFilters = () => {
    state.search = "";
    state.category = "all";
    state.sort = "popular";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    els.sortSelect.value = "popular";
    syncCategoryChips();
    hideSuggestions();
    renderProducts();
    els.searchInput.focus();
  };

  /* ------------------------------------------------------------------------
     Store admin
     ------------------------------------------------------------------------ */

  const updateAdminClock = () => {
    if (!els.adminClock) return;
    els.adminClock.textContent = `Ho · ${new Date().toLocaleString("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  const renderAdminStats = () => {
    const revenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
    const openOrders = orders.filter((order) => order.status !== "Delivered").length;
    const lowStock = products.filter((product) => product.stock <= 5);
    const outOfStock = products.filter((product) => product.stock <= 0).length;
    const units = products.reduce((sum, product) => sum + product.stock, 0);
    const cards = [
      {
        label: "Order value",
        value: money(revenue),
        sub: `${orders.length} order${orders.length === 1 ? "" : "s"} placed`,
        icon: "cart",
        tone: "stat-icon-green",
      },
      {
        label: "Open orders",
        value: String(openOrders),
        sub: "Pending or packed",
        icon: "box",
        tone: "stat-icon-amber",
      },
      {
        label: "Low stock",
        value: String(lowStock.length),
        sub: `${outOfStock} out of stock`,
        icon: "alert",
        tone: "stat-icon-amber",
      },
      {
        label: "Units on shelf",
        value: String(units),
        sub: "Across all aisles",
        icon: "store",
        tone: "stat-icon-blue",
      },
    ];
    els.adminStats.innerHTML = cards
      .map(
        (card) => `
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">${esc(card.label)}</span>
          <span class="stat-icon ${card.tone}">${icon(card.icon)}</span>
        </div>
        <div class="stat-value">${esc(card.value)}</div>
        <div class="stat-sub">${esc(card.sub)}</div>
      </div>`
      )
      .join("");
  };

  const renderAdminOrders = () => {
    const filter = state.adminFilter;
    const list = filter === "all" ? orders.slice() : orders.filter((order) => order.status === filter);
    els.adminOrders.innerHTML = list
      .map(
        (order) => `
      <tr>
        <td>
          <span class="admin-order-id">#${esc(order.id)}</span>
          <span class="admin-order-time">${esc(orderDate(order.createdAt))}</span>
        </td>
        <td>
          <span class="admin-customer">${esc(order.customer?.name || "Guest")}</span>
          <span class="admin-customer-sub">${esc(order.customer?.phone || "")}</span>
        </td>
        <td class="admin-items-cell">
          ${order.items
            .slice(0, 2)
            .map((item) => `${esc(item.name)} ×${item.qty}`)
            .join("<br>")}
          ${order.items.length > 2 ? `<br>+${order.items.length - 2} more` : ""}
        </td>
        <td>
          <span class="admin-total">${money(order.total)}</span>
        </td>
        <td>
          <span class="admin-pay">${esc(order.payment?.method || "Payment")}</span>
          <span class="admin-pay-sub">${esc(order.payment?.channel || "")}${order.payment?.status ? ` · ${esc(order.payment.status)}` : ""}</span>
        </td>
        <td>
          <select class="admin-status-select status-${esc(order.status)}" data-order-status="${esc(order.id)}" aria-label="Status for order ${esc(order.id)}">
            ${ORDER_STATUSES.map(
              (status) => `<option value="${esc(status)}" ${order.status === status ? "selected" : ""}>${esc(status)}</option>`
            ).join("")}
          </select>
        </td>
      </tr>`
      )
      .join("");
    els.adminOrdersEmpty.hidden = list.length > 0;
  };

  const renderAdminStock = () => {
    const query = state.adminStockQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      if (!query) return true;
      return [product.name, product.brand, product.size, CATEGORY_LABELS[product.category]]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
    els.adminStockList.innerHTML = list
      .map((product) => {
        const low = product.stock <= 5;
        return `
        <div class="admin-stock-row">
          ${media(product.img, product.name, "admin-stock-thumb")}
          <div class="admin-stock-info">
            <span class="admin-stock-name">${esc(product.name)}</span>
            <span class="admin-stock-meta">${money(product.price)} · ${esc(CATEGORY_LABELS[product.category])}</span>
          </div>
          <div class="admin-stock-count">
            ${product.stock}
            ${low ? `<span class="admin-low-badge${product.stock <= 0 ? " is-out" : ""}">${product.stock <= 0 ? "Out" : "Low"}</span>` : ""}
          </div>
          <div class="admin-stock-actions">
            <button class="stock-step" type="button" data-stock-step="-1" data-id="${esc(product.id)}" aria-label="Remove one unit of ${esc(product.name)}" ${product.stock <= 0 ? "disabled" : ""}>${icon("minus")}</button>
            <button class="stock-step" type="button" data-stock-step="1" data-id="${esc(product.id)}" aria-label="Add one unit of ${esc(product.name)}" ${product.stock >= MAX_STOCK ? "disabled" : ""}>${icon("plus")}</button>
          </div>
        </div>`;
      })
      .join("");
    els.adminStockEmpty.hidden = list.length > 0;
  };

  const renderAdmin = () => {
    updateAdminClock();
    renderAdminStats();
    renderAdminOrders();
    renderAdminStock();
  };

  const openAdmin = () => {
    els.adminView.classList.add("is-open");
    els.adminView.setAttribute("aria-hidden", "false");
    syncBodyLock();
    renderAdmin();
    els.adminView.scrollTop = 0;
  };

  const closeAdmin = () => {
    els.adminView.classList.remove("is-open");
    els.adminView.setAttribute("aria-hidden", "true");
    syncBodyLock();
  };

  const updateProductStock = (id, delta) => {
    const product = findProduct(id);
    if (!product) return;
    const next = Math.max(0, Math.min(MAX_STOCK, product.stock + delta));
    if (next === product.stock) return;
    product.stock = next;
    saveProducts();
    clampCartToStock();
    renderProducts();
    renderRecommendations();
    renderAdminStock();
    renderAdminStats();
    if (els.savedLayer.classList.contains("is-open")) renderSaved();
    if (els.productLayer.classList.contains("is-open") && state.currentProduct?.id === id) renderProductDetail();
  };

  const handleOrderStatusChange = (select) => {
    const order = orders.find((row) => row.id === select.dataset.orderStatus);
    if (!order) return;
    const next = select.value;
    if (!ORDER_STATUSES.includes(next)) return;
    order.status = next;
    saveOrders();
    renderAdminStats();
    renderAdminOrders();
    if (state.user && els.accountLayer.classList.contains("is-open")) renderAccount();
    toast(`Order #${order.id} marked ${next}`);
  };

  const clearAdminErrors = () => {
    ["newName", "newSize", "newPrice", "newStock", "newImage"].forEach((id) => setFieldError(id, ""));
  };

  const handleAdminAddSubmit = (event) => {
    event.preventDefault();
    clearAdminErrors();
    const name = els.newName.value.trim();
    const brand = els.newBrand.value.trim();
    const category = els.newCategory.value;
    const size = els.newSize.value.trim();
    const price = Number(els.newPrice.value);
    const stockRaw = els.newStock.value.trim();
    const stock = Number(stockRaw);
    const desc = els.newDesc.value.trim();
    const imageRaw = els.newImage.value.trim();
    const errors = {};

    if (name.length < 2) errors.newName = "Give the product a clear name.";
    if (!Number.isFinite(price) || price <= 0) errors.newPrice = "Enter a price above GHS 0.";
    if (stockRaw === "" || !Number.isFinite(stock) || stock < 0 || !Number.isInteger(stock)) {
      errors.newStock = "Enter a whole number of units.";
    }
    let image = "";
    if (imageRaw) {
      image = safeImage(imageRaw);
      if (!image) errors.newImage = "Use a full http(s) image URL.";
    }

    const keys = Object.keys(errors);
    keys.forEach((key) => setFieldError(key, errors[key]));
    if (keys.length) {
      document.getElementById(keys[0])?.focus();
      return;
    }

    const product = normalizeProduct({
      id: `p-${Date.now().toString(36)}-${Math.floor(Math.random() * 99)}`,
      name,
      brand: brand || "Lizz Dee",
      category,
      size: size || "Each",
      price,
      stock,
      desc,
      img: image,
      popular: 0,
      specs: [
        ["Aisle", CATEGORY_LABELS[category]],
        ["Sold by", "Lizz Dee, Ho"],
        ["Pickup", "Free at store"],
      ],
    });

    if (!product) {
      toast("That product could not be published. Check the details.", "error");
      return;
    }

    products.unshift(product);
    saveProducts();

    state.category = "all";
    state.search = "";
    state.sort = "popular";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    els.sortSelect.value = "popular";
    syncCategoryChips();
    renderProducts();
    renderRecommendations();
    renderAdminStats();
    renderAdminStock();
    els.adminAddForm.reset();
    clearAdminErrors();
    toast(`${product.name} is live on the storefront`);
  };

  /* ------------------------------------------------------------------------
     Global events
     ------------------------------------------------------------------------ */

  let searchTrackTimer = 0;

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest("[data-close-cart]")) {
      closeLayer(els.cartLayer);
      return;
    }
    if (target.closest("[data-close-product]")) {
      requestCloseProduct();
      return;
    }
    if (target.closest("[data-close-account]")) {
      closeLayer(els.accountLayer);
      return;
    }
    if (target.closest("[data-close-saved]")) {
      closeLayer(els.savedLayer);
      return;
    }
    if (target.closest("[data-close-pay]")) {
      cancelPayment();
      return;
    }
    if (target.closest("[data-close-receipt]") || target.closest("[data-receipt-close]")) {
      closeLayer(els.receiptLayer);
      return;
    }
    if (target.closest("[data-whatsapp-receipt]")) {
      if (state.receiptWhatsAppUrl) window.open(state.receiptWhatsAppUrl, "_self");
      return;
    }

    if (!els.searchWrap.contains(target)) hideSuggestions();

    const fulfil = target.closest("[data-fulfilment]");
    if (fulfil) {
      state.fulfilment = fulfil.dataset.fulfilment === "pickup" ? "pickup" : "delivery";
      writeJSON(STORAGE.fulfilment, state.fulfilment);
      syncFulfilmentUI();
      renderCart();
      return;
    }

    const categoryBtn = target.closest("[data-category]") || target.closest("[data-footer-category]");
    if (categoryBtn) {
      setCategory(categoryBtn.dataset.category || categoryBtn.dataset.footerCategory);
      return;
    }

    const wishBtn = target.closest("[data-wish]");
    if (wishBtn) {
      toggleSaved(wishBtn.dataset.wish);
      return;
    }

    const unsaveBtn = target.closest("[data-unsave]");
    if (unsaveBtn) {
      if (saved.has(unsaveBtn.dataset.unsave)) toggleSaved(unsaveBtn.dataset.unsave);
      return;
    }

    const savedAdd = target.closest("[data-saved-add]");
    if (savedAdd) {
      addToCart(savedAdd.dataset.savedAdd);
      return;
    }

    const cartAction = target.closest("[data-cart-action]");
    if (cartAction) {
      const id = cartAction.dataset.id;
      const action = cartAction.dataset.cartAction;
      if (action === "add") addToCart(id);
      else if (action === "inc") changeCartQty(id, 1);
      else if (action === "dec") changeCartQty(id, -1);
      else if (action === "remove") removeCartItem(id);
      return;
    }

    const payTab = target.closest("[data-pay-tab]");
    if (payTab) {
      setPayTab(payTab.dataset.payTab);
      return;
    }

    const orderFilter = target.closest("[data-order-filter]");
    if (orderFilter) {
      state.adminFilter = orderFilter.dataset.orderFilter;
      $$("#adminFilters .admin-filter-btn").forEach((button) => {
        button.classList.toggle("is-active", button === orderFilter);
      });
      renderAdminOrders();
      return;
    }

    const stockStep = target.closest("[data-stock-step]");
    if (stockStep) {
      updateProductStock(stockStep.dataset.id, Number(stockStep.dataset.stockStep));
      return;
    }

    const accountTab = target.closest("[data-account-tab]");
    if (accountTab) {
      state.accountTab = accountTab.dataset.accountTab === "saved" ? "saved" : "orders";
      renderAccount();
      return;
    }

    if (target.closest("[data-signout]")) {
      state.user = null;
      state.accountEditing = false;
      state.accountTab = "orders";
      writeJSON(STORAGE.user, null);
      renderAccount();
      updateHeader();
      toast("Signed out");
      return;
    }

    if (target.closest("[data-account-edit]")) {
      state.accountEditing = true;
      renderAccount();
      return;
    }

    if (target.closest("[data-account-cancel]")) {
      state.accountEditing = false;
      renderAccount();
      return;
    }

    const pdStep = target.closest("[data-pd-step]");
    if (pdStep) {
      const product = state.currentProduct;
      if (!product) return;
      if (pdStep.dataset.pdStep === "inc" && state.pdQty < product.stock) state.pdQty += 1;
      if (pdStep.dataset.pdStep === "dec" && state.pdQty > 1) state.pdQty -= 1;
      renderProductDetail();
      return;
    }

    if (target.closest("[data-pd-add]")) {
      if (state.currentProduct) addToCart(state.currentProduct.id, state.pdQty);
      return;
    }

    if (target.closest("[data-breadcrumb-all]")) {
      jumpToCategory("all");
      return;
    }

    const breadcrumbCategory = target.closest("[data-breadcrumb-category]");
    if (breadcrumbCategory) {
      jumpToCategory(breadcrumbCategory.dataset.breadcrumbCategory);
      return;
    }

    const suggestion = target.closest("[data-suggest-id]");
    if (suggestion) {
      if (state.search.trim().length >= 2) trackSearch(state.search);
      hideSuggestions();
      openProduct(suggestion.dataset.suggestId);
      return;
    }

    if (target.closest("[data-search-all]")) {
      commitSearch({ scroll: true });
      return;
    }

    const openTarget = target.closest("[data-open-product]");
    if (openTarget) {
      openProduct(openTarget.dataset.openProduct);
      return;
    }
  });

  document.addEventListener("submit", (event) => {
    if (event.target === els.checkoutForm) handleCheckoutSubmit(event);
    else if (event.target === els.payForm) handlePaySubmit(event);
    else if (event.target === els.adminAddForm) handleAdminAddSubmit(event);
    else if (event.target.id === "accountForm") handleAccountSubmit(event);
  });

  document.addEventListener("change", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.name === "paymentMethod") {
      updateCheckoutTotals();
      return;
    }
    if (target.matches("[data-order-status]")) {
      handleOrderStatusChange(target);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!els.searchDropdown.hidden) {
        hideSuggestions();
        els.searchInput.blur();
        return;
      }
      if (els.payLayer.classList.contains("is-open")) {
        cancelPayment();
        return;
      }
      if (els.receiptLayer.classList.contains("is-open")) {
        closeLayer(els.receiptLayer);
        return;
      }
      if (els.productLayer.classList.contains("is-open")) {
        requestCloseProduct();
        return;
      }
      if (els.savedLayer.classList.contains("is-open")) {
        closeLayer(els.savedLayer);
        return;
      }
      if (els.accountLayer.classList.contains("is-open")) {
        closeLayer(els.accountLayer);
        return;
      }
      if (els.cartLayer.classList.contains("is-open")) {
        closeLayer(els.cartLayer);
        return;
      }
      if (els.adminView.classList.contains("is-open")) {
        closeAdmin();
        return;
      }
    }

    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const tag = String(event.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || event.target.isContentEditable) return;
      event.preventDefault();
      els.searchInput.focus();
      els.searchInput.select();
      return;
    }

    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target instanceof Element &&
      event.target.matches("[data-open-product][role='button']")
    ) {
      event.preventDefault();
      openProduct(event.target.dataset.openProduct);
    }
  });

  els.searchInput.addEventListener("input", handleSearchInput);
  els.searchInput.addEventListener("focus", () => {
    if (state.search.trim().length >= 2) renderSuggestions();
  });
  els.searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (els.searchDropdown.hidden) renderSuggestions();
      const items = $$("[data-suggest-id]", els.searchDropdown);
      if (!items.length) return;
      const next = state.suggestionIndex + 1 >= items.length ? 0 : state.suggestionIndex + 1;
      chooseSuggestion(next);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (els.searchDropdown.hidden) renderSuggestions();
      const items = $$("[data-suggest-id]", els.searchDropdown);
      if (!items.length) return;
      const next = state.suggestionIndex <= 0 ? items.length - 1 : state.suggestionIndex - 1;
      chooseSuggestion(next);
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (state.suggestionIndex >= 0) {
        const item = $$("[data-suggest-id]", els.searchDropdown)[state.suggestionIndex];
        if (item) {
          if (state.search.trim().length >= 2) trackSearch(state.search);
          hideSuggestions();
          openProduct(item.dataset.suggestId);
          return;
        }
      }
      commitSearch();
    } else if (event.key === "Escape") {
      hideSuggestions();
    }
  });

  els.searchClear.addEventListener("click", () => {
    els.searchInput.value = "";
    state.search = "";
    els.searchClear.hidden = true;
    hideSuggestions();
    renderProducts();
    els.searchInput.focus();
  });

  els.savedBtn.addEventListener("click", openSaved);
  els.accountBtn.addEventListener("click", openAccount);
  els.cartBtn.addEventListener("click", () => {
    renderCart();
    openLayer(els.cartLayer);
  });
  els.adminToggle.addEventListener("click", openAdmin);
  els.footerAdminLink.addEventListener("click", openAdmin);
  els.adminClose.addEventListener("click", closeAdmin);
  els.checkoutAccountBtn.addEventListener("click", openAccount);
  els.emptyReset.addEventListener("click", resetFilters);

  els.sortSelect.addEventListener("change", () => {
    state.sort = els.sortSelect.value;
    renderProducts();
  });

  els.shelfPrev.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.recShelf.scrollBy({ left: -430, behavior: reduce ? "auto" : "smooth" });
  });
  els.shelfNext.addEventListener("click", () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.recShelf.scrollBy({ left: 430, behavior: reduce ? "auto" : "smooth" });
  });

  els.fillTestCard.addEventListener("click", () => {
    els.cardNumber.value = "4084 0840 8408 4081";
    els.cardExpiry.value = "12/30";
    els.cardCvv.value = "408";
    clearPaymentErrors();
  });

  els.adminStockSearch.addEventListener("input", () => {
    state.adminStockQuery = els.adminStockSearch.value;
    renderAdminStock();
  });

  els.adminJumpAdd.addEventListener("click", () => {
    els.adminAddCard.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => els.newName.focus({ preventScroll: true }), 360);
  });

  window.addEventListener("popstate", routeFromHash);
  window.addEventListener("scroll", () => {
    els.siteHeader.classList.toggle("is-scrolled", window.scrollY > 6);
  }, { passive: true });

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  els.footerYear.textContent = String(new Date().getFullYear());
  renderProducts();
  renderRecommendations();
  renderCart();
  updateHeader();
  syncCategoryChips();
  syncFulfilmentUI();
  syncCheckoutFields(false);
  updateAdminClock();
  updatePayAmount();
  window.setInterval(updateAdminClock, 30000);

  window.lizzDeeOpenProduct = openProduct;
  window.lizzDeeOpenAdmin = openAdmin;

  if (location.hash.startsWith("#product/")) {
    routeFromHash();
  }
})();
