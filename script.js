(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     Constants & storage
     ------------------------------------------------------------------------ */

  const STORAGE = {
    products: "novamart_v2_products",
    orders: "novamart_v2_orders",
    cart: "novamart_v2_cart",
    user: "novamart_v2_user",
    saved: "novamart_v2_saved",
    affinity: "novamart_v2_affinity",
    fulfilment: "novamart_v2_fulfilment",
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2014_uncooked_Thai_jasmine_rice.jpg/960px-2014_uncooked_Thai_jasmine_rice.jpg",
      specs: [["Pack size", "5 kg"], ["Grain", "Jasmine long grain"], ["Storage", "Cool, dry place"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bottle_1_liter_Sunflower_refined_oil.jpg/960px-Bottle_1_liter_Sunflower_refined_oil.jpg",
      specs: [["Volume", "2 litres"], ["Type", "Refined vegetable oil"], ["Best for", "Frying, stews, sauces"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Milo_tin_circa_2004.jpg/960px-Milo_tin_circa_2004.jpg",
      specs: [["Weight", "400 g"], ["Format", "Sealed tin"], ["Serving", "Hot or cold"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Evaporated_Milk_and_Sweetened_Condensed_Milk_at_Wellcome_Supermarket_Possession_Street_shop.jpg/960px-Evaporated_Milk_and_Sweetened_Condensed_Milk_at_Wellcome_Supermarket_Possession_Street_shop.jpg",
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Cooking_two_packs_of_Indomie_noodles.jpg/960px-Cooking_two_packs_of_Indomie_noodles.jpg",
      specs: [["Pack", "40 × 70 g"], ["Flavour", "Chicken"], ["Cooking", "3 minutes"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/BEL-AQUA.jpg/960px-BEL-AQUA.jpg",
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Close-up_of_a_glass_bottle_of_Ribbon_orange_juice%2C_2016.jpg/960px-Close-up_of_a_glass_bottle_of_Ribbon_orange_juice%2C_2016.jpg",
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Plastic_spoon_n_Laundry_detergent_n_Washing_powder_in_white.jpg/960px-Plastic_spoon_n_Laundry_detergent_n_Washing_powder_in_white.jpg",
      specs: [["Weight", "2 kg"], ["Use", "Hand & machine wash"], ["Scent", "Fresh clean"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Dettol_products_to_review.jpg/960px-Dettol_products_to_review.jpg",
      specs: [["Volume", "500 ml"], ["Use", "Cleaning & first aid"], ["Dilute", "Follow label"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Disposable_Diapers_at_Kroger.jpg/960px-Disposable_Diapers_at_Kroger.jpg",
      specs: [["Pack", "Mega pack"], ["Fit", "Assorted baby size"], ["Feature", "Soft absorbent core"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/20250817_can_mackerel_fillets.jpg/960px-20250817_can_mackerel_fillets.jpg",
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Ariel_White.jpg/960px-Ariel_White.jpg",
      specs: [["Weight", "1.5 kg"], ["Use", "Machine & hand wash"], ["Feature", "Stain removal"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Nivea_Lotion.jpg/960px-Nivea_Lotion.jpg",
      specs: [["Volume", "400 ml"], ["Skin", "Normal to dry"], ["Format", "Pump bottle"], ["Sold by", "NovaMart Superstore, Ho"]],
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
      img: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Sachets_of_tomato_paste_in_Ghana.jpg/960px-Sachets_of_tomato_paste_in_Ghana.jpg",
      specs: [["Pack", "3 sachets"], ["Each sachet", "70 g"], ["Type", "Tomato paste"], ["Sold by", "NovaMart Superstore, Ho"]],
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
    String(name || "NovaMart")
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
      brand: String(raw.brand || "NovaMart").trim().slice(0, 40) || "NovaMart",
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
          ${image ? `<img src="${esc(image)}" alt="${esc(product.name)}" loading="eager" decoding="async" />` : ""}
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
          ${image ? `<img src="${esc(image)}" alt="${esc(product.name)}" loading="eager" decoding="async" />` : ""}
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
  window.novaMart = {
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
    openProduct: (id) => window.novaMartOpenProduct?.(id),
    openAdmin: () => window.novaMartOpenAdmin?.(),
  };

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
    return `NM-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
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
        ? "Store pickup at NovaMart Superstore, Ho"
        : `Delivery to ${order.customer.area}\nLandmark: ${order.customer.address}`;
    const payment = `${order.payment.method}${order.payment.channel ? ` · ${order.payment.channel}` : ""}`;
    const text = [
      "Hello NovaMart Superstore Ho,",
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
      ? "We will call you when your basket is packed. Collect at NovaMart Superstore, Ho."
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
          ["Sold by", "NovaMart Superstore, Ho"],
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
            <div class="pd-spec-row"><span>Pickup</span><strong>Free at NovaMart Superstore, Ho</strong></div>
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
      const nextState = { novaMartProduct: product.id };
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
    if (hashOpen && history.state && history.state.novaMartProduct) {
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
      brand: brand || "NovaMart",
      category,
      size: size || "Each",
      price,
      stock,
      desc,
      img: image,
      popular: 0,
      specs: [
        ["Aisle", CATEGORY_LABELS[category]],
        ["Sold by", "NovaMart Superstore, Ho"],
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

  /* Broken photos fall back to their monogram; healthy photos never wait for hover. */
  document.addEventListener(
    "error",
    (event) => {
      const img = event.target;
      if (!(img instanceof HTMLImageElement)) return;
      const frame = img.closest(
        ".product-media, .rec-media, .pd-media, .suggest-thumb, .cart-thumb, .fbt-thumb, .admin-stock-thumb"
      );
      if (frame) frame.classList.add("img-failed");
    },
    true
  );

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

  window.novaMartOpenProduct = openProduct;
  window.novaMartOpenAdmin = openAdmin;

  if (location.hash.startsWith("#product/")) {
    routeFromHash();
  }
})();
