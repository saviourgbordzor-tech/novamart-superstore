
  /* ------------------------------------------------------------------------
     Overlay layers
     ------------------------------------------------------------------------ */

  const allLayers = () => $$(".layer");

  const syncBodyLock = () => {
    const layerOpen = allLayers().some((layer) => layer.classList.contains("is-open"));
    const adminOpen = els.adminView.classList.contains("is-open");
    document.body.classList.toggle("is-locked", layerOpen || adminOpen);
  };

  const openLayer = (layer) => {
    if (!layer || layer.classList.contains("is-open")) return;
    layer.classList.add("is-open");
    layer.setAttribute("aria-hidden", "false");
    syncBodyLock();
    const focusTarget = layer.querySelector(".modal-close, .icon-btn, input, select, textarea, button");
    if (focusTarget) {
      window.setTimeout(() => {
        try {
          focusTarget.focus({ preventScroll: true });
        } catch {
          focusTarget.focus();
        }
      }, 70);
    }
  };

  const closeLayer = (layer) => {
    if (!layer) return;
    layer.classList.remove("is-open");
    layer.setAttribute("aria-hidden", "true");
    syncBodyLock();
  };

  /* ------------------------------------------------------------------------
     Saved items
     ------------------------------------------------------------------------ */

  const savedProducts = () => products.filter((product) => saved.has(product.id));

  const savedGridMarkup = () => {
    const items = savedProducts();
    if (!items.length) {
      return `
        <div class="account-empty">
          <p>No saved items yet. Tap the heart on any product to keep it here for later.</p>
          <button class="btn btn-ghost" type="button" data-close-saved>Browse the aisles</button>
        </div>`;
    }
    return `
      <div class="saved-grid">
        ${items
          .map(
            (product) => `
          <div class="saved-card">
            ${media(product.img, product.name, "cart-thumb")}
            <div class="saved-card-info">
              <strong data-open-product="${esc(product.id)}">${esc(product.name)}</strong>
              <span>${money(product.price)}</span>
              <div class="saved-actions">
                <button type="button" data-saved-add="${esc(product.id)}" ${product.stock <= 0 ? "disabled" : ""}>${product.stock <= 0 ? "Sold out" : "Add"}</button>
                <button type="button" data-open-product="${esc(product.id)}">View</button>
                <button type="button" data-unsave="${esc(product.id)}">Remove</button>
              </div>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  };

  const renderSaved = () => {
    els.savedBody.innerHTML = savedGridMarkup();
  };

  const openSaved = () => {
    renderSaved();
    openLayer(els.savedLayer);
  };

  const toggleSaved = (id) => {
    const product = findProduct(id);
    if (!product) return;
    if (saved.has(id)) {
      saved.delete(id);
      toast(`Removed ${product.name} from saved`);
    } else {
      saved.add(id);
      toast(`Saved ${product.name}`);
    }
    saveSaved();
    updateHeader();
    renderProducts();
    renderRecommendations();
    if (els.savedLayer.classList.contains("is-open")) renderSaved();
    if (els.productLayer.classList.contains("is-open") && state.currentProduct?.id === id) {
      renderProductDetail();
    }
    if (els.accountLayer.classList.contains("is-open") && state.user && state.accountTab === "saved") {
      renderAccount();
    }
  };

  /* ------------------------------------------------------------------------
     Cart
     ------------------------------------------------------------------------ */

  const cartLineMarkup = (row) => {
    const product = findProduct(row.id);
    if (!product) return "";
    return `
      <div class="cart-item">
        ${media(product.img, product.name, "cart-thumb")}
        <div class="cart-item-main">
          <span class="cart-item-brand">${esc(product.brand)}</span>
          <p class="cart-item-name" data-open-product="${esc(product.id)}">${esc(product.name)}</p>
          <p class="cart-item-size">${esc(product.size)}</p>
          <div class="cart-item-controls">
            <div class="qty-stepper" role="group" aria-label="Quantity of ${esc(product.name)}">
              <button type="button" data-cart-action="dec" data-id="${esc(product.id)}" aria-label="Remove one ${esc(product.name)}">${icon("minus")}</button>
              <b aria-live="polite">${row.qty}</b>
              <button type="button" data-cart-action="inc" data-id="${esc(product.id)}" aria-label="Add one more ${esc(product.name)}" ${row.qty >= product.stock ? "disabled" : ""}>${icon("plus")}</button>
            </div>
            <button class="cart-remove" type="button" data-cart-action="remove" data-id="${esc(product.id)}" aria-label="Remove ${esc(product.name)} from cart">${icon("trash")}</button>
          </div>
        </div>
        <div class="cart-line-total">${money(product.price * row.qty)}</div>
      </div>`;
  };

  const syncFulfilmentUI = () => {
    const pickup = state.fulfilment === "pickup";
    $$("[data-fulfilment]").forEach((button) => {
      const active = button.dataset.fulfilment === state.fulfilment;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    els.deliveryFields.hidden = pickup;
    els.pickupFields.hidden = !pickup;
    els.feeLabel.textContent = pickup ? "Store pickup" : "Ho delivery";
    els.fulfilmentNote.textContent = pickup ? "Store pickup · free" : `Ho delivery · ${money(DELIVERY_FEE)}`;
    els.fulfilmentHint.textContent = pickup
      ? "Collect at our Ho store — we will call you when your basket is packed."
      : `Delivered anywhere in Ho for a flat ${money(DELIVERY_FEE)}.`;
    updateCheckoutTotals();
  };

  const updateCheckoutTotals = () => {
    const subtotal = cartSubtotal();
    const fee = state.fulfilment === "pickup" ? 0 : DELIVERY_FEE;
    const hasItems = state.cart.length > 0;
    els.cartSubtotal.textContent = money(subtotal);
    els.cartFee.textContent = fee ? money(fee) : "Free";
    els.cartGrandTotal.textContent = money(hasItems ? subtotal + fee : 0);
    const method = paymentMethodValue();
    els.placeOrderLabel.textContent = method === "whatsapp" ? "Send order to WhatsApp" : `Pay ${money(hasItems ? subtotal + fee : 0)} online`;
  };

  const renderCart = () => {
    const count = cartCount();
    const items = state.cart.map(cartLineMarkup).filter(Boolean);
    els.cartItems.innerHTML = items.join("");
    els.cartSubtitle.textContent = `${count} item${count === 1 ? "" : "s"} · ${state.fulfilment === "pickup" ? "Pickup" : "Ho delivery"}`;
    els.cartEmpty.hidden = count > 0;
    els.checkoutForm.hidden = count === 0;
    els.checkoutAccountBtn.textContent = state.user ? "Edit saved details" : "Sign in to autofill";
    if (state.user) syncCheckoutFields(false);
    updateCheckoutTotals();
  };

  const clampCartToStock = () => {
    let changed = false;
    const next = [];
    state.cart.forEach((row) => {
      const product = findProduct(row.id);
      if (!product) {
        changed = true;
        return;
      }
      const qty = Math.min(row.qty, product.stock);
      if (qty <= 0) {
        changed = true;
        return;
      }
      if (qty !== row.qty) changed = true;
      next.push({ id: row.id, qty });
    });
    if (changed) {
      state.cart = next;
      saveCart();
      renderCart();
      updateHeader();
    }
  };

  const addToCart = (id, amount = 1) => {
    const product = findProduct(id);
    if (!product) return;
    if (product.stock <= 0) {
      toast(`${product.name} is out of stock`, "warn");
      return;
    }
    const existing = state.cart.find((row) => row.id === id);
    const current = existing ? existing.qty : 0;
    const next = Math.min(product.stock, current + Math.max(1, Math.floor(amount)));
    if (existing) existing.qty = next;
    else state.cart.push({ id, qty: next });
    saveCart();
    updateHeader();
    renderProducts();
    renderRecommendations();
    renderCart();
    if (existing && next === current) {
      toast(`Only ${product.stock} of ${product.name} available`, "warn");
      return;
    }
    toast(`Added ${product.name} · ${money(product.price * (next - current))}`);
  };

  const changeCartQty = (id, delta) => {
    const product = findProduct(id);
    if (!product) return;
    const row = state.cart.find((item) => item.id === id);
    if (!row) {
      if (delta > 0) addToCart(id, delta);
      return;
    }
    const next = row.qty + delta;
    if (next <= 0) {
      state.cart = state.cart.filter((item) => item.id !== id);
      toast(`Removed ${product.name}`);
    } else if (next > product.stock) {
      toast(`Only ${product.stock} of ${product.name} available`, "warn");
      row.qty = product.stock;
    } else {
      row.qty = next;
    }
    saveCart();
    updateHeader();
    renderProducts();
    renderRecommendations();
    renderCart();
    if (els.productLayer.classList.contains("is-open") && state.currentProduct?.id === id) {
      renderProductDetail();
    }
  };

  const removeCartItem = (id) => {
    const product = findProduct(id);
    if (!state.cart.some((row) => row.id === id)) return;
    state.cart = state.cart.filter((row) => row.id !== id);
    saveCart();
    updateHeader();
    renderProducts();
    renderRecommendations();
    renderCart();
    if (product) toast(`Removed ${product.name}`);
  };

  /* ------------------------------------------------------------------------
     Checkout
     ------------------------------------------------------------------------ */

  const paymentMethodValue = () => {
    const checked = document.querySelector('input[name="paymentMethod"]:checked');
    return checked ? checked.value : "paystack";
  };

  const setFieldError = (id, message) => {
    const input = document.getElementById(id);
    if (!input) return;
    const field = input.closest(".field");
    const error = document.querySelector(`[data-error-for="${id}"]`);
    if (field) field.classList.toggle("has-error", Boolean(message));
    if (error) error.textContent = message || "";
  };

  const clearCheckoutErrors = () => {
    ["customerName", "customerPhone", "customerArea", "customerAddress"].forEach((id) => setFieldError(id, ""));
  };

  const syncCheckoutFields = (force = false) => {
    if (!state.user) return;
    const pairs = [
      [els.customerName, state.user.name],
      [els.customerPhone, state.user.phone],
      [els.customerArea, state.user.area],
      [els.customerAddress, state.user.address],
    ];
    pairs.forEach(([input, value]) => {
      if (!input || !value) return;
      if (force || !String(input.value || "").trim()) input.value = value;
    });
  };

  const validateCheckout = () => {
    clearCheckoutErrors();
    const errors = {};
    const name = els.customerName.value.trim();
    const phone = normalizePhone(els.customerPhone.value);
    const area = els.customerArea.value;
    const address = els.customerAddress.value.trim();

    if (name.length < 2) errors.customerName = "Enter the full name for this order.";
    if (!isPhone(phone)) errors.customerPhone = "Enter a valid Ghana number, e.g. 024 123 4567.";
    if (state.fulfilment === "delivery") {
      if (!AREAS.includes(area)) errors.customerArea = "Choose the Ho area for delivery.";
      if (address.length < 4) errors.customerAddress = "Add a landmark or short address.";
    }

    const keys = Object.keys(errors);
    keys.forEach((key) => setFieldError(key, errors[key]));
    if (keys.length) {
      const first = document.getElementById(keys[0]);
      if (first) first.focus();
      return null;
    }
    return {
      name,
      phone,
      area: state.fulfilment === "delivery" ? area : "",
      address: state.fulfilment === "delivery" ? address : "",
    };
  };

  const makeOrderId = () => {
    const now = new Date();
    const stamp = `${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
    return `LD-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
  };

  const buildDraft = (customer) => {
    const items = state.cart
      .map((row) => {
        const product = findProduct(row.id);
        if (!product) return null;
        return {
          id: product.id,
          name: product.name,
          brand: product.brand,
          size: product.size,
          price: product.price,
          qty: row.qty,
        };
      })
      .filter(Boolean);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = state.fulfilment === "pickup" ? 0 : DELIVERY_FEE;
    return {
      id: makeOrderId(),
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      fulfilment: state.fulfilment,
      customer,
    };
  };

  const finalizeOrder = (draft, payment) => {
    const items = [];
    draft.items.forEach((line) => {
      const product = findProduct(line.id);
      if (!product) return;
      const qty = Math.min(line.qty, product.stock);
      if (qty <= 0) return;
      product.stock -= qty;
      items.push({ ...line, qty });
    });
    if (!items.length) {
      toast("Those items just sold out. Please check your basket.", "error");
      return null;
    }
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const deliveryFee = draft.fulfilment === "pickup" ? 0 : DELIVERY_FEE;
    const order = {
      id: draft.id,
      createdAt: new Date().toISOString(),
      items,
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      fulfilment: draft.fulfilment,
      customer: draft.customer,
      payment,
      status: "Pending",
    };

    products.forEach((product) => {
      if (product.stock < 0) product.stock = 0;
    });
    orders.unshift(order);
    if (orders.length > 150) orders.length = 150;
    state.cart = [];
    state.pendingCheckout = null;
    state.lastOrder = order;

    saveProducts();
    saveOrders();
    saveCart();
    updateHeader();
    renderProducts();
    renderRecommendations();
    renderCart();
    if (els.productLayer.classList.contains("is-open") && state.currentProduct) renderProductDetail();
    if (els.adminView.classList.contains("is-open")) renderAdmin();
    if (els.accountLayer.classList.contains("is-open")) renderAccount();
    return order;
  };

  const handleCheckoutSubmit = (event) => {
    event.preventDefault();
    if (!state.cart.length) return;
    const customer = validateCheckout();
    if (!customer) {
      toast("Check the highlighted delivery details", "warn");
      return;
    }
    const draft = buildDraft(customer);

    if (paymentMethodValue() === "whatsapp") {
      const reference = `WA-${Date.now().toString(36).toUpperCase()}`;
      const order = finalizeOrder(draft, {
        method: "WhatsApp",
        channel: "Chat order",
        status: "Awaiting chat confirmation",
        reference,
      });
      if (!order) return;
      closeLayer(els.cartLayer);
      renderReceipt(order);
      openLayer(els.receiptLayer);
      toast("Order saved · opening WhatsApp");
      window.setTimeout(() => {
        window.open(whatsappUrlFor(order), "_self");
      }, 650);
      return;
    }

    state.pendingCheckout = draft;
    openPayment();
  };

  /* ------------------------------------------------------------------------
     Paystack test checkout
     ------------------------------------------------------------------------ */

  const clearPaymentErrors = () => {
    ["momoPhone", "cardNumber", "cardExpiry", "cardCvv"].forEach((id) => setFieldError(id, ""));
  };

  const setPayTab = (tab) => {
    state.paymentTab = tab === "card" ? "card" : "momo";
    $$("[data-pay-tab]").forEach((button) => {
      const active = button.dataset.payTab === state.paymentTab;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    $("#momoPane").hidden = state.paymentTab !== "momo";
    $("#cardPane").hidden = state.paymentTab !== "card";
  };

  const updatePayAmount = () => {
    const amount = state.pendingCheckout ? state.pendingCheckout.total : 0;
    els.payAmount.textContent = money(amount);
    els.payNowLabel.textContent = `Pay ${money(amount)}`;
  };

  const openPayment = () => {
    if (!state.pendingCheckout) return;
    clearPaymentErrors();
    updatePayAmount();
    if (!els.momoPhone.value.trim()) els.momoPhone.value = state.pendingCheckout.customer.phone;
    setPayTab(state.paymentTab);
    closeLayer(els.cartLayer);
    openLayer(els.payLayer);
  };

  const cancelPayment = () => {
    if (state.payBusy) return;
    closeLayer(els.payLayer);
    state.pendingCheckout = null;
    updatePayAmount();
    toast("Payment cancelled — your basket is still saved", "warn");
    openLayer(els.cartLayer);
  };

  const setPayBusy = (busy) => {
    state.payBusy = busy;
    els.payNowBtn.disabled = busy;
    els.payNowBtn.classList.toggle("is-loading", busy);
    if (busy) {
      els.payNowLabel.textContent = "Processing…";
    } else {
      updatePayAmount();
    }
  };

  const validatePayment = () => {
    clearPaymentErrors();
    const errors = {};
    if (state.paymentTab === "momo") {
      if (!isPhone(els.momoPhone.value)) {
        errors.momoPhone = "Enter the mobile money number, e.g. 024 123 4567.";
      }
    } else {
      const digits = normalizeDigits(els.cardNumber.value);
      if (digits.length !== 16) errors.cardNumber = "Enter the 16-digit test card number.";
      const match = /^(\d{2})\s*\/?\s*(\d{2})$/.exec(els.cardExpiry.value.trim());
      if (!match || Number(match[1]) < 1 || Number(match[1]) > 12) {
        errors.cardExpiry = "Use MM/YY.";
      } else {
        const year = 2000 + Number(match[2]);
        const month = Number(match[1]);
        const now = new Date();
        const expired = year < now.getFullYear() || (year === now.getFullYear() && month < now.getMonth() + 1);
        if (expired) errors.cardExpiry = "This test card has expired.";
      }
      if (!/^\d{3,4}$/.test(els.cardCvv.value.trim())) errors.cardCvv = "Enter the 3-digit CVV.";
    }
    const keys = Object.keys(errors);
    keys.forEach((key) => setFieldError(key, errors[key]));
    if (keys.length) {
      document.getElementById(keys[0])?.focus();
      return false;
    }
    return true;
  };

  const finishPaystack = () => {
    const draft = state.pendingCheckout;
    if (!draft) {
      setPayBusy(false);
      return;
    }
    const channel =
      state.paymentTab === "card"
        ? "Card"
        : document.querySelector('input[name="network"]:checked')?.value || "MTN MoMo";
    const payment = {
      method: "Paystack",
      channel,
      status: "Paid (test)",
      reference: `PSK-${Date.now().toString(36).toUpperCase()}`,
    };
    closeLayer(els.payLayer);
    const order = finalizeOrder(draft, payment);
    setPayBusy(false);
    if (order) {
      renderReceipt(order);
      openLayer(els.receiptLayer);
      toast(`Payment received · ${money(order.total)}`);
    } else {
      openLayer(els.cartLayer);
    }
  };

  const handlePaySubmit = (event) => {
    event.preventDefault();
    if (state.payBusy) return;
    if (!validatePayment()) return;
    setPayBusy(true);
    window.setTimeout(finishPaystack, 900);
  };

  /* ------------------------------------------------------------------------
     Receipts
     ------------------------------------------------------------------------ */

  const orderDate = (iso) => {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "Just now";
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const whatsappUrlFor = (order) => {
    const lines = order.items
      .map((item) => `• ${item.name} (${item.size}) × ${item.qty} — ${money(item.price * item.qty)}`)
      .join("\n");
    const fulfilment =
      order.fulfilment === "pickup"
        ? "Store pickup at Lizz Dee, Ho"
        : `Delivery to ${order.customer.area}\nLandmark: ${order.customer.address}`;
    const payment = `${order.payment.method}${order.payment.channel ? ` · ${order.payment.channel}` : ""}`;
    const text = [
      "Hello Lizz Dee Ho,",
      `I have placed order ${order.id}.`,
      "",
      lines,
      "",
      `Subtotal: ${money(order.subtotal)}`,
      `${order.fulfilment === "pickup" ? "Pickup" : "Delivery"}: ${order.deliveryFee ? money(order.deliveryFee) : "Free"}`,
      `Total: ${money(order.total)}`,
      "",
      `Name: ${order.customer.name}`,
      `Phone: ${order.customer.phone}`,
      fulfilment,
      `Payment: ${payment}`,
      `Reference: ${order.payment.reference || order.id}`,
    ].join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const renderReceipt = (order) => {
    state.lastOrder = order;
    state.receiptWhatsAppUrl = whatsappUrlFor(order);
    const pickup = order.fulfilment === "pickup";
    const viaWhatsApp = order.payment.method === "WhatsApp";
    const sub = viaWhatsApp
      ? "Your order is saved on this device. Continue on WhatsApp to confirm the basket with our Ho store."
      : pickup
      ? "We will call you when your basket is packed. Collect at Lizz Dee, Ho."
      : `Our rider will call before delivery${order.customer.area ? ` in ${order.customer.area}` : ""}.`;
    els.receiptBody.innerHTML = `
      <div class="receipt-wrap">
        <span class="receipt-icon">${icon("check")}</span>
        <h2 class="receipt-title" id="receiptTitle">Order confirmed</h2>
        <p class="receipt-sub">${esc(sub)}</p>

        <div class="receipt-meta">
          <div><span>Order</span><strong>#${esc(order.id)}</strong></div>
          <div><span>Placed</span><strong>${esc(orderDate(order.createdAt))}</strong></div>
          <div><span>Customer</span><strong>${esc(order.customer.name)} · ${esc(order.customer.phone)}</strong></div>
          <div><span>Payment</span><strong>${esc(order.payment.method)}${order.payment.channel ? ` · ${esc(order.payment.channel)}` : ""}</strong></div>
        </div>

        <div class="receipt-items">
          ${order.items
            .map(
              (item) => `
            <div class="receipt-line">
              <span class="receipt-line-qty">${item.qty}×</span>
              <span>${esc(item.name)} <span class="receipt-line-size">· ${esc(item.size)}</span></span>
              <strong>${money(item.price * item.qty)}</strong>
            </div>`
            )
            .join("")}
        </div>

        <div class="receipt-totals">
          <div class="receipt-total-row"><span>Subtotal</span><span>${money(order.subtotal)}</span></div>
          <div class="receipt-total-row"><span>${pickup ? "Store pickup" : "Ho delivery"}</span><span>${order.deliveryFee ? money(order.deliveryFee) : "Free"}</span></div>
          <div class="receipt-total-row grand"><span>Total</span><span>${money(order.total)}</span></div>
        </div>

        <div class="receipt-ref">Reference <strong>${esc(order.payment.reference || order.id)}</strong> · ${esc(order.payment.status)}</div>

        <div class="receipt-actions">
          <button class="btn btn-ghost" type="button" data-receipt-close>Keep shopping</button>
          <button class="btn btn-whatsapp" type="button" data-whatsapp-receipt>${icon("whatsapp")}Send on WhatsApp</button>
        </div>
        <p class="receipt-note">${state.user ? "This receipt is saved under Account / Orders on this device." : "Sign in to keep this receipt in your order history on this device."}</p>
      </div>`;
  };
