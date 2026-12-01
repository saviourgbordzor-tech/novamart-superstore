(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Constants & storage
     ------------------------------------------------------------------------ */

  const STORAGE = {
    products: "lizzdee_v2_products",
    orders: "lizzdee_v2_orders",
    cart: "lizzdee_v2_cart",
    user: "lizzdee_v2_user",
    saved: "lizzdee_v2_saved",
    affinity: "lizzdee_v2_affinity",
    fulfilment: "lizzdee_v2_fulfilment",
  };

  const DEAL_LIMIT = 50;
  const DELIVERY_FEE = 15;
  const WHATSAPP_NUMBER = "233201234567";
  const STORE_PHONE = "0201234567";
  const MAX_STOCK = 999;

  const CATEGORY_LABELS = {
    groceries: "Groceries & Grains",
    oils: "Cooking Oils & Canned",
    beverages: "Beverages",
    household: "Household & Laundry",
    personal: "Baby & Personal Care",
  };

  const AREAS = ["Ho Poly Road", "Barracks Road", "Dome", "Bankoe", "Sokode"];
  const ORDER_STATUSES = ["Pending", "Packed", "Delivered"];

  const SEED_PRODUCTS = [
    {
      id: "p-rice",
      name: "Royal Aroma Jasmine Rice",
      brand: "Royal Aroma",
      size: "5 kg premium bag",
      desc: "Fragrant long-grain jasmine rice that cooks light and separate — the everyday bag for jollof, fried rice and Sunday meals.",
      category: "groceries",
      price: 135,
      stock: 18,
      popular: 12,
      img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack size", "5 kg"], ["Grain", "Jasmine long grain"], ["Storage", "Cool, dry place"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-oil",
      name: "Frytol Vegetable Cooking Oil",
      brand: "Frytol",
      size: "2 litre bottle",
      desc: "Pure vegetable oil for frying, stews, sauces and everyday cooking. A dependable kitchen bottle for the whole family.",
      category: "oils",
      price: 78,
      stock: 11,
      popular: 13,
      img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=700&q=75",
      specs: [["Volume", "2 litres"], ["Type", "Refined vegetable oil"], ["Best for", "Frying, stews, sauces"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-milo",
      name: "Milo Activ-Go Chocolate Malt",
      brand: "Nestlé",
      size: "400 g tin",
      desc: "The familiar chocolate malt drink for breakfast, tea time and school mornings. Mix with hot or cold milk and water.",
      category: "beverages",
      price: 48,
      stock: 26,
      popular: 14,
      img: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=700&q=75",
      specs: [["Weight", "400 g"], ["Format", "Sealed tin"], ["Serving", "Hot or cold"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-ideal",
      name: "Ideal Evaporated Milk 6-Pack",
      brand: "Ideal",
      size: "6 × 160 g tins",
      desc: "Creamy evaporated milk for tea, coffee, porridge and cooking. A six-tin pack that keeps the kitchen stocked.",
      category: "groceries",
      price: 50,
      stock: 9,
      popular: 11,
      img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack", "6 tins"], ["Each tin", "160 g"], ["Type", "Evaporated milk"], ["Storage", "Cool, dry place"]],
    },
    {
      id: "p-indomie",
      name: "Indomie Chicken Flavour Noodles",
      brand: "Indomie",
      size: "Box of 40 packs",
      desc: "The family-favourite instant noodles in a bulk box — quick lunches, after-school bowls and pantry backup for busy weeks.",
      category: "groceries",
      price: 145,
      stock: 14,
      popular: 10,
      img: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack", "40 × 70 g"], ["Flavour", "Chicken"], ["Cooking", "3 minutes"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-water",
      name: "Bel-Aqua Mineral Water 12-Pack",
      brand: "Bel-Aqua",
      size: "12 × 750 ml bottles",
      desc: "Purified mineral water in handy 750 ml bottles. Keep a pack in the fridge and another in the car for Ho afternoons.",
      category: "beverages",
      price: 32,
      stock: 30,
      popular: 9,
      img: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack", "12 bottles"], ["Each bottle", "750 ml"], ["Type", "Purified water"], ["Storage", "Cool, out of sun"]],
    },
    {
      id: "p-ceres",
      name: "Ceres 100% Fruit Juice",
      brand: "Ceres",
      size: "1 litre bottle",
      desc: "Bright, fruity 100% juice with no added sugar. Serve chilled with breakfast or pack it for a picnic.",
      category: "beverages",
      price: 38,
      stock: 16,
      popular: 8,
      img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=700&q=75",
      specs: [["Volume", "1 litre"], ["Juice", "100% fruit"], ["Added sugar", "None"], ["Serve", "Chilled"]],
    },
    {
      id: "p-kleesoft",
      name: "Kleesoft Washing Powder",
      brand: "Kleesoft",
      size: "2 kg pack",
      desc: "Multi-purpose washing powder for a deep clean on hand wash and machine loads. Fresh scent, everyday value.",
      category: "household",
      price: 55,
      stock: 12,
      popular: 7,
      img: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=700&q=75",
      specs: [["Weight", "2 kg"], ["Use", "Hand & machine wash"], ["Scent", "Fresh clean"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-dettol",
      name: "Dettol Antiseptic Liquid",
      brand: "Dettol",
      size: "500 ml bottle",
      desc: "Trusted antiseptic for household cleaning, laundry and personal care. A small bottle that goes a long way.",
      category: "personal",
      price: 49,
      stock: 21,
      popular: 6,
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=75",
      specs: [["Volume", "500 ml"], ["Use", "Cleaning & first aid"], ["Dilute", "Follow label"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-diapers",
      name: "Softcare Baby Diapers Mega Pack",
      brand: "Softcare",
      size: "Mega pack · assorted size",
      desc: "Soft, absorbent diapers with a snug fit for day and night comfort. A practical mega pack for little ones.",
      category: "personal",
      price: 110,
      stock: 7,
      popular: 5,
      img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack", "Mega pack"], ["Fit", "Assorted baby size"], ["Feature", "Soft absorbent core"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-geisha",
      name: "Geisha Mackerel in Tomato Sauce",
      brand: "Geisha",
      size: "3 × 155 g tins",
      desc: "Rich mackerel in tomato sauce for a fast rice bowl, pasta or stew. Three tins ready for the pantry shelf.",
      category: "oils",
      price: 45,
      stock: 19,
      popular: 4,
      img: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack", "3 tins"], ["Each tin", "155 g"], ["Fish", "Mackerel"], ["Sauce", "Tomato"]],
    },
    {
      id: "p-ariel",
      name: "Ariel Machine & Hand Wash Detergent",
      brand: "Ariel",
      size: "1.5 kg pack",
      desc: "Powerful stain removal for machine and hand washing. Keeps school uniforms, workwear and family laundry bright.",
      category: "household",
      price: 68,
      stock: 10,
      popular: 3,
      img: "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=75",
      specs: [["Weight", "1.5 kg"], ["Use", "Machine & hand wash"], ["Feature", "Stain removal"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-nivea",
      name: "Nivea Nourishing Body Lotion",
      brand: "Nivea",
      size: "400 ml pump bottle",
      desc: "Everyday body lotion with a light, comforting finish. A pump bottle for the bedroom, bathroom or office desk.",
      category: "personal",
      price: 62,
      stock: 15,
      popular: 2,
      img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=75",
      specs: [["Volume", "400 ml"], ["Skin", "Normal to dry"], ["Format", "Pump bottle"], ["Sold by", "Lizz Dee, Ho"]],
    },
    {
      id: "p-gino",
      name: "Gino Tomato Paste 3-Pack",
      brand: "Gino",
      size: "3 × 70 g sachets",
      desc: "Rich, concentrated tomato paste for stews, rice and sauces. Three sachets to keep the kitchen ready.",
      category: "oils",
      price: 27,
      stock: 24,
      popular: 1,
      img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=700&q=75",
      specs: [["Pack", "3 sachets"], ["Each sachet", "70 g"], ["Type", "Tomato paste"], ["Sold by", "Lizz Dee, Ho"]],
    },
  ];

  const readJSON = (key, fallback) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const writeJSON = (key, value) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Storage full or blocked — the app still works for this session. */
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const esc = (value) =>
    String(value == null ? "" : value).replace(/[&<>"']/g, (char) => {
      const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
      return map[char];
    });

  const money = (value) => {
    const amount = Math.round((Number(value) || 0) * 100) / 100;
    const formatted = amount.toLocaleString("en-GH", {
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    });
    return `GHS ${formatted}`;
  };

  const icon = (name, className = "") =>
    `<svg class="ico${className ? ` ${className}` : ""}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

  const safeImage = (value) => {
    if (typeof value !== "string") return "";
    const url = value.trim();
    return /^https?:\/\/[^\s]+$/i.test(url) ? url.replace(/["'<>]/g, "") : "";
  };

  const initials = (name) =>
    String(name || "Lizz Dee")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0])
      .join("")
      .toUpperCase();

  const media = (image, name, className) => `
    <div class="${className}">
      <span class="media-fallback" aria-hidden="true">${esc(initials(name))}</span>
      ${image ? `<img src="${esc(image)}" alt="${esc(name)}" loading="lazy" decoding="async" />` : ""}
    </div>`;

  const normalizeDigits = (value) => String(value || "").replace(/\D/g, "");

  const isPhone = (value) => {
    const digits = normalizeDigits(value);
    return /^0\d{9}$/.test(digits) || /^233\d{9}$/.test(digits);
  };

  const normalizePhone = (value) => {
    const digits = normalizeDigits(value);
    if (/^233\d{9}$/.test(digits)) return `0${digits.slice(3)}`;
    return digits;
  };

  const stockInfo = (stock) => {
    if (stock <= 0) return { label: "Out of stock", className: "is-out" };
    if (stock <= 5) return { label: `${stock} left`, className: "is-low" };
    if (stock <= 15) return { label: `${stock} left`, className: "" };
    return { label: "In stock", className: "" };
  };

  const normalizeProduct = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const name = String(raw.name || "").trim().slice(0, 80);
    const category = Object.prototype.hasOwnProperty.call(CATEGORY_LABELS, raw.category)
      ? raw.category
      : "groceries";
    const price = Number(raw.price);
    const stock = Number(raw.stock);
    if (!name || !Number.isFinite(price) || price <= 0) return null;
    return {
      id: String(raw.id || `p-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`).slice(0, 60),
      name,
      brand: String(raw.brand || "Lizz Dee").trim().slice(0, 40) || "Lizz Dee",
      size: String(raw.size || "Each").trim().slice(0, 50) || "Each",
      desc: String(raw.desc || "").trim().slice(0, 220),
      category,
      price: Math.round(price * 100) / 100,
      stock: Number.isFinite(stock) ? Math.max(0, Math.min(MAX_STOCK, Math.floor(stock))) : 0,
      popular: Number.isFinite(Number(raw.popular)) ? Number(raw.popular) : 0,
      img: safeImage(raw.img),
      specs: Array.isArray(raw.specs)
        ? raw.specs
            .slice(0, 5)
            .map((row) => (Array.isArray(row) ? [String(row[0] || ""), String(row[1] || "")] : null))
            .filter(Boolean)
        : [],
    };
  };

  const loadProducts = () => {
    const stored = readJSON(STORAGE.products, null);
    if (!Array.isArray(stored) || !stored.length) return SEED_PRODUCTS.map((item) => ({ ...item }));
    const cleaned = stored.map(normalizeProduct).filter(Boolean);
    return cleaned.length ? cleaned : SEED_PRODUCTS.map((item) => ({ ...item }));
  };

  const loadAffinity = () => {
    const raw = readJSON(STORAGE.affinity, null);
    const empty = { searches: {}, categories: {}, products: {} };
    if (!raw || typeof raw !== "object") return empty;
    const cleanMap = (value, max = 50) => {
      if (!value || typeof value !== "object" || Array.isArray(value)) return {};
      return Object.fromEntries(
        Object.entries(value)
          .filter(([key, count]) => key && Number.isFinite(Number(count)) && Number(count) > 0)
          .slice(-max)
          .map(([key, count]) => [String(key).slice(0, 60), Math.min(30, Math.floor(Number(count)))])
      );
    };
    return {
      searches: cleanMap(raw.searches),
      categories: cleanMap(raw.categories),
      products: cleanMap(raw.products),
    };
  };

  const loadCart = (products) => {
    const raw = readJSON(STORAGE.cart, []);
    if (!Array.isArray(raw)) return [];
    const seen = new Set();
    return raw
      .map((row) => {
        const product = products.find((item) => item.id === row.id);
        if (!product || seen.has(product.id) || product.stock <= 0) return null;
        const qty = Math.max(1, Math.min(product.stock, Math.floor(Number(row.qty) || 0)));
        seen.add(product.id);
        return { id: product.id, qty };
      })
      .filter(Boolean);
  };

  const loadOrders = () => {
    const raw = readJSON(STORAGE.orders, []);
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((order) => order && typeof order === "object" && typeof order.id === "string")
      .slice(-150)
      .map((order) => ({
        ...order,
        items: Array.isArray(order.items) ? order.items : [],
        subtotal: Number(order.subtotal) || 0,
        deliveryFee: Number(order.deliveryFee) || 0,
        total: Number(order.total) || 0,
        status: ORDER_STATUSES.includes(order.status) ? order.status : "Pending",
        customer: order.customer && typeof order.customer === "object" ? order.customer : {},
        payment: order.payment && typeof order.payment === "object" ? order.payment : {},
      }));
  };

  const loadUser = () => {
    const raw = readJSON(STORAGE.user, null);
    if (!raw || typeof raw !== "object") return null;
    const name = String(raw.name || "").trim().slice(0, 60);
    const phone = normalizePhone(raw.phone);
    if (!name || !isPhone(phone)) return null;
    return {
      name,
      phone,
      area: AREAS.includes(raw.area) ? raw.area : "",
      address: String(raw.address || "").trim().slice(0, 120),
      createdAt: String(raw.createdAt || new Date().toISOString()),
    };
  };

  const loadSaved = (products) => {
    const raw = readJSON(STORAGE.saved, []);
    if (!Array.isArray(raw)) return [];
    return raw
      .map(String)
      .filter((id, index, list) => products.some((item) => item.id === id) && list.indexOf(id) === index)
      .slice(0, 60);
  };

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */

  const products = loadProducts();
  const orders = loadOrders();
  const saved = new Set(loadSaved(products));

  const state = {
    cart: loadCart(products),
    user: loadUser(),
    affinity: loadAffinity(),
    category: "all",
    search: "",
    sort: "popular",
    fulfilment: readJSON(STORAGE.fulfilment, "delivery") === "pickup" ? "pickup" : "delivery",
    suggestionIndex: -1,
    pdQty: 1,
    currentProduct: null,
    lastOrder: null,
    pendingCheckout: null,
    paymentTab: "momo",
    payBusy: false,
    adminFilter: "all",
    adminStockQuery: "",
    accountTab: "orders",
    receiptWhatsAppUrl: "",
  };

  const els = {
    searchInput: $("#searchInput"),
    searchClear: $("#searchClear"),
    searchDropdown: $("#searchDropdown"),
    searchWrap: $("#searchWrap"),
    savedBtn: $("#savedBtn"),
    savedCount: $("#savedCount"),
    accountBtn: $("#accountBtn"),
    adminToggle: $("#adminToggle"),
    cartBtn: $("#cartBtn"),
    cartCount: $("#cartCount"),
    cartTotal: $("#cartTotal"),
    siteHeader: $("#siteHeader"),
    categoryChips: $("#categoryChips"),
    recTitle: $("#recTitle"),
    recEyebrow: $("#recEyebrow"),
    recSub: $("#recSub"),
    recShelf: $("#recShelf"),
    shelfPrev: $("#shelfPrev"),
    shelfNext: $("#shelfNext"),
    productGrid: $("#productGrid"),
    catalogEmpty: $("#catalogEmpty"),
    resultCount: $("#resultCount"),
    sortSelect: $("#sortSelect"),
    emptyReset: $("#emptyReset"),
    footerAdminLink: $("#footerAdminLink"),
    cartLayer: $("#cartLayer"),
    cartDrawer: $("#cartDrawer"),
    cartItems: $("#cartItems"),
    cartEmpty: $("#cartEmpty"),
    checkoutForm: $("#checkoutForm"),
    cartSubtitle: $("#cartSubtitle"),
    cartSubtotal: $("#cartSubtotal"),
    cartFee: $("#cartFee"),
    cartGrandTotal: $("#cartGrandTotal"),
    feeLabel: $("#feeLabel"),
    fulfilmentNote: $("#fulfilmentNote"),
    fulfilmentHint: $("#fulfilmentHint"),
    placeOrderBtn: $("#placeOrderBtn"),
    placeOrderLabel: $("#placeOrderLabel"),
    customerName: $("#customerName"),
    customerPhone: $("#customerPhone"),
    customerArea: $("#customerArea"),
    customerAddress: $("#customerAddress"),
    deliveryFields: $("#deliveryFields"),
    pickupFields: $("#pickupFields"),
    checkoutAccountBtn: $("#checkoutAccountBtn"),
    productLayer: $("#productLayer"),
    productDetail: $("#productDetail"),
    accountLayer: $("#accountLayer"),
    accountBody: $("#accountBody"),
    savedLayer: $("#savedLayer"),
    savedBody: $("#savedBody"),
    payLayer: $("#payLayer"),
    payAmount: $("#payAmount"),
    payNowBtn: $("#payNowBtn"),
    payNowLabel: $("#payNowLabel"),
    payForm: $("#payForm"),
    momoPhone: $("#momoPhone"),
    cardNumber: $("#cardNumber"),
    cardExpiry: $("#cardExpiry"),
    cardCvv: $("#cardCvv"),
    fillTestCard: $("#fillTestCard"),
    receiptLayer: $("#receiptLayer"),
    receiptBody: $("#receiptBody"),
    adminView: $("#adminView"),
    adminClose: $("#adminClose"),
    adminStats: $("#adminStats"),
    adminOrders: $("#adminOrders"),
    adminOrdersEmpty: $("#adminOrdersEmpty"),
    adminFilters: $("#adminFilters"),
    adminStockList: $("#adminStockList"),
    adminStockEmpty: $("#adminStockEmpty"),
    adminStockSearch: $("#adminStockSearch"),
    adminAddForm: $("#adminAddForm"),
    newName: $("#newName"),
    newBrand: $("#newBrand"),
    newCategory: $("#newCategory"),
    newSize: $("#newSize"),
    newPrice: $("#newPrice"),
    newStock: $("#newStock"),
    newImage: $("#newImage"),
    newDesc: $("#newDesc"),
    adminJumpAdd: $("#adminJumpAdd"),
    adminAddCard: $("#adminAddCard"),
    adminClock: $("#adminClock"),
    toastStack: $("#toastStack"),
    footerYear: $("#footerYear"),
    storeView: $("#storeView"),
  };

  const findProduct = (id) => products.find((product) => product.id === id) || null;
  const cartQty = (id) => {
    const row = state.cart.find((item) => item.id === id);
    return row ? row.qty : 0;
  };
  const cartCount = () => state.cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = () =>
    state.cart.reduce((sum, item) => {
      const product = findProduct(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);

  const saveProducts = () => writeJSON(STORAGE.products, products);
  const saveOrders = () => writeJSON(STORAGE.orders, orders);
  const saveCart = () => writeJSON(STORAGE.cart, state.cart);
  const saveSaved = () => writeJSON(STORAGE.saved, Array.from(saved));
  const saveAffinity = () => writeJSON(STORAGE.affinity, state.affinity);

  /* ------------------------------------------------------------------------
     Toasts & header
     ------------------------------------------------------------------------ */

  const toast = (message, kind = "success", timeout = 3000) => {
    const node = document.createElement("div");
    node.className = `toast${kind === "warn" ? " is-warn" : kind === "error" ? " is-error" : ""}`;
    node.textContent = message;
    els.toastStack.appendChild(node);
    const remove = () => {
      if (!node.isConnected || node.classList.contains("is-leaving")) return;
      node.classList.add("is-leaving");
      window.setTimeout(() => node.remove(), 210);
    };
    const timer = window.setTimeout(remove, timeout);
    node.addEventListener("click", () => {
      window.clearTimeout(timer);
      remove();
    });
    while (els.toastStack.children.length > 3) {
      els.toastStack.firstElementChild?.remove();
    }
  };

  const updateHeader = () => {
    const count = cartCount();
    const subtotal = cartSubtotal();
    els.cartCount.textContent = String(count);
    els.cartTotal.textContent = money(subtotal);
    els.cartBtn.setAttribute("aria-label", `Open cart, ${count} item${count === 1 ? "" : "s"}, ${money(subtotal)}`);
    els.savedCount.textContent = String(saved.size);
    els.savedBtn.setAttribute("aria-label", `Saved items, ${saved.size} saved`);
    if (state.user) {
      els.accountBtn.setAttribute("aria-label", `Account and orders for ${state.user.name}`);
    } else {
      els.accountBtn.setAttribute("aria-label", "Account and orders");
    }
  };

  /* ------------------------------------------------------------------------
     Product card & catalog rendering
     ------------------------------------------------------------------------ */

  const matchesQuery = (product, query) => {
    if (!query) return true;
    const haystack = [
      product.name,
      product.brand,
      product.size,
      product.desc,
      CATEGORY_LABELS[product.category] || "",
      product.price <= DEAL_LIMIT ? "50 ghs deal under savers zone" : "",
    ]
      .join(" ")
      .toLowerCase();
    return query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .every((word) => haystack.includes(word));
  };

  const getVisibleProducts = () => {
    let visible = products.slice();
    if (state.category === "deals") {
      visible = visible.filter((product) => product.price <= DEAL_LIMIT);
    } else if (state.category !== "all") {
      visible = visible.filter((product) => product.category === state.category);
    }
    const query = state.search.trim();
    if (query) visible = visible.filter((product) => matchesQuery(product, query));
    if (state.sort === "price-asc") visible.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") visible.sort((a, b) => b.price - a.price);
    else if (state.sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name, "en"));
    else visible.sort((a, b) => b.popular - a.popular || a.name.localeCompare(b.name, "en"));
    return visible;
  };

  const cardControls = (product) => {
    const qty = cartQty(product.id);
    const isOut = product.stock <= 0;
    if (qty > 0 && !isOut) {
      return `
        <div class="qty-stepper" role="group" aria-label="Quantity of ${esc(product.name)}">
          <button type="button" data-cart-action="dec" data-id="${esc(product.id)}" aria-label="Remove one ${esc(product.name)}">${icon("minus")}</button>
          <b aria-live="polite">${qty}</b>
          <button type="button" data-cart-action="inc" data-id="${esc(product.id)}" aria-label="Add one more ${esc(product.name)}" ${qty >= product.stock ? "disabled" : ""}>${icon("plus")}</button>
        </div>`;
    }
    return `<button class="add-btn" type="button" data-cart-action="add" data-id="${esc(product.id)}" ${isOut ? "disabled" : ""} aria-label="Add ${esc(product.name)} to cart">${icon("plus")}${isOut ? "Sold out" : "Add"}</button>`;
  };

  const productCard = (product) => {
    const image = safeImage(product.img);
    const stock = stockInfo(product.stock);
    const isSaved = saved.has(product.id);
    const isDeal = product.price <= DEAL_LIMIT;
    return `
      <article class="product-card${product.stock <= 0 ? " is-out" : ""}" data-product-card="${esc(product.id)}">
        <div class="product-media" data-open-product="${esc(product.id)}" role="button" tabindex="0" aria-label="View ${esc(product.name)} details">
          <span class="media-fallback" aria-hidden="true">${esc(initials(product.name))}</span>
          ${image ? `<img src="${esc(image)}" alt="${esc(product.name)}" loading="lazy" decoding="async" />` : ""}
          ${isDeal ? `<span class="promo-tag">${icon("alert")}50 GHS deal</span>` : ""}
          <button class="wish-btn${isSaved ? " is-saved" : ""}" type="button" data-wish="${esc(product.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? "Remove" : "Save"} ${esc(product.name)}">${icon(isSaved ? "heart-fill" : "heart")}</button>
          <span class="stock-tag ${stock.className}">${esc(stock.label)}</span>
        </div>
        <div class="product-body">
          <span class="product-brand">${esc(product.brand)}</span>
          <h3 class="product-name" data-open-product="${esc(product.id)}">${esc(product.name)}</h3>
          <p class="product-size">${esc(product.size)}</p>
          <div class="product-bottom">
            <div class="product-price">${money(product.price)}<small>each</small></div>
            ${cardControls(product)}
          </div>
        </div>
      </article>`;
  };

  const renderProducts = () => {
    const visible = getVisibleProducts();
    const count = visible.length;
    const query = state.search.trim();
    if (query) {
      els.resultCount.textContent = `${count} result${count === 1 ? "" : "s"} for “${query}”`;
    } else if (state.category === "deals") {
      els.resultCount.textContent = `${count} product${count === 1 ? "" : "s"} at GHS ${DEAL_LIMIT} or under`;
    } else if (state.category !== "all") {
      els.resultCount.textContent = `${count} product${count === 1 ? "" : "s"} in ${CATEGORY_LABELS[state.category]}`;
    } else {
      els.resultCount.textContent = `Showing ${count} product${count === 1 ? "" : "s"}`;
    }
    els.productGrid.innerHTML = visible.map(productCard).join("");
    els.productGrid.hidden = count === 0;
    els.catalogEmpty.hidden = count !== 0;
  };

  /* ------------------------------------------------------------------------
     Recommendations engine
     ------------------------------------------------------------------------ */

  const hasAffinity = () => {
    const { searches, categories, products: viewed } = state.affinity;
    return (
      Object.keys(searches).length > 0 ||
      Object.keys(categories).length > 0 ||
      Object.keys(viewed).length > 0
    );
  };

  const recommendationScores = () => {
    const { searches, categories, products: viewed } = state.affinity;
    return products
      .map((product) => {
        let score = (Number(product.popular) || 0) * 2;
        score += (categories[product.category] || 0) * 12;
        if (categories.deals) score += product.price <= DEAL_LIMIT ? categories.deals * 9 : 0;
        score += (viewed[product.id] || 0) * 14;
        score += saved.has(product.id) ? 4 : 0;
        Object.entries(searches).forEach(([term, count]) => {
          if (matchesQuery(product, term)) score += 6 * count;
        });
        if (product.stock <= 0) score -= 60;
        score += Math.min(product.stock, 20) * 0.05;
        return { product, score };
      })
      .sort((a, b) => b.score - a.score || b.product.popular - a.product.popular);
  };

  const recCard = (product, index, personal) => {
    const image = safeImage(product.img);
    const isOut = product.stock <= 0;
    return `
      <article class="rec-card" data-product-card="${esc(product.id)}">
        <div class="rec-media" data-open-product="${esc(product.id)}" role="button" tabindex="0" aria-label="View ${esc(product.name)} details">
          <span class="rec-rank">${String(index + 1).padStart(2, "0")}</span>
          <span class="media-fallback" aria-hidden="true">${esc(initials(product.name))}</span>
          ${image ? `<img src="${esc(image)}" alt="${esc(product.name)}" loading="lazy" decoding="async" />` : ""}
        </div>
        <div class="rec-body">
          <span class="rec-brand">${esc(product.brand)}</span>
          <span class="rec-name" data-open-product="${esc(product.id)}">${esc(product.name)}</span>
          <div class="rec-foot">
            <span class="rec-price">${money(product.price)}</span>
            <button class="rec-add" type="button" data-cart-action="add" data-id="${esc(product.id)}" ${isOut ? "disabled" : ""} aria-label="Add ${esc(product.name)} to cart">${icon("plus")}</button>
          </div>
        </div>
      </article>`;
  };

  const renderRecommendations = () => {
    const personal = hasAffinity();
    const ranked = recommendationScores().slice(0, 8);
    const { searches, categories } = state.affinity;
    const topSearch = Object.entries(searches).sort((a, b) => b[1] - a[1])[0];
    const topCategory = Object.entries(categories).sort((a, b) => b[1] - a[1])[0];

    if (personal) {
      els.recTitle.textContent = "Recommended for you";
      els.recEyebrow.textContent = "Based on your Ho browsing";
      const bits = [];
      if (topSearch) bits.push(`“${topSearch[0]}”`);
      if (topCategory) {
        bits.push(topCategory[0] === "deals" ? "50 GHS deals" : CATEGORY_LABELS[topCategory[0]]);
      }
      els.recSub.textContent = bits.length
        ? `Picked up from your interest in ${bits.join(" and ")}.`
        : "Building a shelf from what you browse in Ho.";
    } else {
      els.recTitle.textContent = "Popular in Ho Today";
      els.recEyebrow.textContent = "Ho basket picks";
      els.recSub.textContent = "The essentials moving fastest at our Ho store.";
    }

    els.recShelf.innerHTML = ranked.map((entry, index) => recCard(entry.product, index, personal)).join("");
  };

  /* ------------------------------------------------------------------------
     Search suggestions
     ------------------------------------------------------------------------ */

  const hideSuggestions = () => {
    els.searchDropdown.hidden = true;
    els.searchInput.setAttribute("aria-expanded", "false");
    state.suggestionIndex = -1;
  };

  const renderSuggestions = () => {
    const query = state.search.trim();
    if (query.length < 2) {
      hideSuggestions();
      return;
    }
    const matches = products.filter((product) => matchesQuery(product, query)).slice(0, 6);
    if (!matches.length) {
      els.searchDropdown.innerHTML = `
        <div class="suggest-empty">
          <strong>No match for “${esc(query)}”</strong>
          Try “rice”, “Milo”, “oil” or clear the search.
        </div>`;
      els.searchDropdown.hidden = false;
      els.searchInput.setAttribute("aria-expanded", "true");
      return;
    }
    els.searchDropdown.innerHTML = `
      <div class="suggest-head"><span>Products</span><span>${matches.length} match${matches.length === 1 ? "" : "es"}</span></div>
      ${matches
        .map(
          (product, index) => `
        <button class="suggest-item" type="button" role="option" data-suggest-id="${esc(product.id)}" data-suggest-index="${index}" aria-selected="${index === state.suggestionIndex}">
          <span class="suggest-thumb"><span class="media-fallback" aria-hidden="true">${esc(initials(product.name))}</span>${product.img ? `<img src="${esc(safeImage(product.img))}" alt="" loading="lazy" />` : ""}</span>
          <span class="suggest-info"><strong>${esc(product.name)}</strong><span>${esc(product.brand)} · ${esc(product.size)}</span></span>
          <span class="suggest-price">${money(product.price)}</span>
        </button>`
        )
        .join("")}
      <button class="suggest-all" type="button" data-search-all>View all ${products.filter((product) => matchesQuery(product, query)).length} results ${icon("chevron-right")}</button>`;
    els.searchDropdown.hidden = false;
    els.searchInput.setAttribute("aria-expanded", "true");
    state.suggestionIndex = -1;
  };

  const chooseSuggestion = (index) => {
    const items = $$("[data-suggest-id]", els.searchDropdown);
    if (!items.length) return;
    const target = items[Math.max(0, Math.min(items.length - 1, index))];
    if (!target) return;
    state.suggestionIndex = Number(target.dataset.suggestIndex);
    items.forEach((item) => item.classList.toggle("is-active", item === target));
    target.scrollIntoView({ block: "nearest" });
  };

  const trackSearch = (term) => {
    const clean = term.trim().toLowerCase().replace(/\s+/g, " ").slice(0, 50);
    if (clean.length < 2) return;
    state.affinity.searches[clean] = Math.min(20, (state.affinity.searches[clean] || 0) + 1);
    const entries = Object.entries(state.affinity.searches).sort((a, b) => b[1] - a[1]).slice(0, 18);
    state.affinity.searches = Object.fromEntries(entries);
    saveAffinity();
    renderRecommendations();
  };

  const trackCategory = (category) => {
    if (!category || category === "all") return;
    state.affinity.categories[category] = Math.min(20, (state.affinity.categories[category] || 0) + 1);
    saveAffinity();
    renderRecommendations();
  };

  const trackProduct = (id) => {
    if (!id) return;
    state.affinity.products[id] = Math.min(20, (state.affinity.products[id] || 0) + 1);
    const entries = Object.entries(state.affinity.products).sort((a, b) => b[1] - a[1]).slice(0, 24);
    state.affinity.products = Object.fromEntries(entries);
    saveAffinity();
    renderRecommendations();
  };

  /* Expose a small read-only debug surface for store owners and testing. */
  window.lizzDee = {
    get products() {
      return products.map((product) => ({ ...product }));
    },
    get orders() {
      return orders.map((order) => ({ ...order }));
    },
    get cart() {
      return state.cart.map((item) => ({ ...item }));
    },
    get saved() {
      return Array.from(saved);
    },
    get user() {
      return state.user ? { ...state.user } : null;
    },
    money,
    openProduct: (id) => window.lizzDeeOpenProduct?.(id),
    openAdmin: () => window.lizzDeeOpenAdmin?.(),
  };
