// ============================================================
//  Helpers
// ============================================================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const rupee = n => "₹" + n.toLocaleString("en-IN");
const catById = id => CATEGORIES.find(c => c.id === id) || CATEGORIES[0];

// Simple drawn illustrations per category (replace with real photos later)
function productArt(cat, big = false) {
  const c = catById(cat).color;
  const shapes = {
    faucets: `<rect x="70" y="120" width="60" height="18" rx="4" fill="${c}"/><rect x="90" y="60" width="20" height="62" rx="6" fill="${c}"/><path d="M100 64 h55 a12 12 0 0 1 12 12 v14" stroke="${c}" stroke-width="14" fill="none" stroke-linecap="round"/><rect x="82" y="44" width="36" height="12" rx="6" fill="${c}" opacity=".7"/><circle cx="167" cy="104" r="3" fill="#7cc4dd"/><circle cx="167" cy="114" r="2.5" fill="#7cc4dd"/>`,
    showers: `<rect x="96" y="30" width="8" height="50" fill="${c}"/><rect x="55" y="78" width="90" height="16" rx="8" fill="${c}"/>${[...Array(9)].map((_, i) => `<line x1="${62 + i * 10}" y1="100" x2="${58 + i * 10}" y2="${130 + (i % 3) * 10}" stroke="#7cc4dd" stroke-width="3" stroke-linecap="round"/>`).join("")}`,
    basins: `<path d="M40 90 h120 q0 55 -60 55 q-60 0 -60 -55z" fill="${c}"/><ellipse cx="100" cy="90" rx="60" ry="10" fill="#fff" opacity=".35"/><rect x="94" y="60" width="12" height="28" rx="3" fill="${c}" opacity=".7"/>`,
    closets: `<rect x="60" y="40" width="80" height="45" rx="8" fill="${c}" opacity=".75"/><ellipse cx="100" cy="100" rx="52" ry="18" fill="${c}"/><path d="M60 102 q0 45 40 50 q40 -5 40 -50" fill="${c}"/><rect x="85" y="150" width="30" height="12" rx="3" fill="${c}"/>`,
    accessories: `<rect x="40" y="70" width="120" height="10" rx="5" fill="${c}"/><rect x="40" y="95" width="120" height="10" rx="5" fill="${c}"/><rect x="36" y="62" width="10" height="50" rx="4" fill="${c}" opacity=".7"/><rect x="154" y="62" width="10" height="50" rx="4" fill="${c}" opacity=".7"/><rect x="70" y="80" width="40" height="55" rx="4" fill="#d7c4a0"/>`,
    sinks: `<rect x="35" y="70" width="130" height="70" rx="10" fill="${c}"/><rect x="47" y="80" width="106" height="50" rx="8" fill="#fff" opacity=".3"/><circle cx="100" cy="120" r="6" fill="${c}"/><path d="M100 70 v-30 h30 v12" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`,
    pipes: `<rect x="30" y="85" width="80" height="22" fill="${c}"/><rect x="100" y="75" width="30" height="42" rx="5" fill="${c}" opacity=".8"/><rect x="108" y="30" width="22" height="50" fill="${c}"/><rect x="125" y="85" width="50" height="22" fill="${c}"/>`,
    tiles: [...Array(9)].map((_, i) => `<rect x="${45 + (i % 3) * 38}" y="${40 + Math.floor(i / 3) * 38}" width="34" height="34" rx="2" fill="${c}" opacity="${0.45 + (i % 4) * 0.15}"/>`).join("")
  };
  return `<svg viewBox="0 0 200 180" preserveAspectRatio="xMidYMid slice" class="art${big ? " big" : ""}" aria-hidden="true">
    <rect width="200" height="180" fill="#f3f6f8"/>${shapes[cat] || shapes.faucets}</svg>`;
}

function productImg(p, big) {
  return p.image ? `<img src="${p.image}" alt="${p.name}" loading="lazy">` : productArt(p.cat, big);
}

// ============================================================
//  Cart (saved in browser)
// ============================================================
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; } },
  save(items) { try { localStorage.setItem("cart", JSON.stringify(items)); } catch {} updateCartCount(); },
  add(id, qty = 1) {
    const items = this.get(); const f = items.find(i => i.id === id);
    f ? f.qty += qty : items.push({ id, qty });
    this.save(items); toast("Added to cart ✓");
  },
  setQty(id, qty) {
    let items = this.get();
    items = qty <= 0 ? items.filter(i => i.id !== id) : items.map(i => i.id === id ? { ...i, qty } : i);
    this.save(items);
  },
  count() { return this.get().reduce((s, i) => s + i.qty, 0); }
};

function updateCartCount() { $$(".cart-count").forEach(el => { const n = Cart.count(); el.textContent = n; el.style.display = n ? "grid" : "none"; }); }

function toast(msg) {
  let t = $("#toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
}

// ============================================================
//  Header & Footer (shared on every page)
// ============================================================
function renderHeader() {
  const catLinks = CATEGORIES.map(c => `<a href="products.html?cat=${c.id}">${c.name}</a>`).join("");
  $("#site-header").innerHTML = `
  <div class="topbar"><div class="wrap">
    <span>📞 ${SITE.phone}</span>
    <nav><a href="contact.html#locator">Store Locator</a><a href="products.html">Catalogue</a><a href="contact.html">Service & Support</a><a href="about.html">About Us</a></nav>
  </div></div>
  <header class="mainbar"><div class="wrap">
    <button class="burger" aria-label="Menu">☰</button>
    <a href="index.html" class="logo"><span class="logo-mark">${SITE.brand.charAt(0)}</span><span><b>${SITE.brand}</b><small>${SITE.tagline}</small></span></a>
    <nav class="menu">
      <div class="has-drop"><a href="products.html">Explore by Category ▾</a><div class="drop">${catLinks}</div></div>
      <div class="has-drop"><a href="#">Explore by Space ▾</a><div class="drop"><a href="products.html?space=bathroom">Bathroom</a><a href="products.html?space=kitchen">Kitchen</a></div></div>
      <a href="products.html?tag=New">New Arrivals</a>
      <a href="index.html#sustainable">Sustainable</a>
      <a href="contact.html">Contact</a>
    </nav>
    <form class="search" action="products.html"><input name="q" placeholder="Search products..." aria-label="Search"><button>🔍</button></form>
    <a href="cart.html" class="cart-btn" aria-label="Cart">🛒<span class="cart-count">0</span></a>
  </div></header>`;
  $(".burger").onclick = () => $(".menu").classList.toggle("open");
  $$(".has-drop > a").forEach(a => a.addEventListener("click", e => { if (innerWidth < 900) { e.preventDefault(); a.parentElement.classList.toggle("open"); } }));
}

function renderFooter() {
  const col = (title, links) => `<div><h4>${title}</h4>${links.map(([t, h]) => `<a href="${h}">${t}</a>`).join("")}</div>`;
  $("#site-footer").innerHTML = `
  <footer class="footer"><div class="wrap grid-foot">
    <div class="foot-about">
      <a href="index.html" class="logo light"><span class="logo-mark">${SITE.brand.charAt(0)}</span><span><b>${SITE.brand}</b><small>${SITE.tagline}</small></span></a>
      <p>${SITE.address}</p><p>📞 ${SITE.phone}<br>✉️ ${SITE.email}<br>🕘 ${SITE.hours}</p>
    </div>
    ${col("Explore by Category", CATEGORIES.slice(0, 6).map(c => [c.name, "products.html?cat=" + c.id]))}
    ${col("Explore by Space", [["Bathroom", "products.html?space=bathroom"], ["Kitchen", "products.html?space=kitchen"], ["New Arrivals", "products.html?tag=New"], ["Bestsellers", "products.html?tag=Bestseller"]])}
    ${col("Customer Support", [["Service & Support", "contact.html"], ["Contact Us", "contact.html"], ["Warranty & Returns", "about.html#policy"], ["Bulk / Contractor Orders", "contact.html"]])}
    ${col("Other Links", [["About Us", "about.html"], ["Blogs", "index.html#blogs"], ["Privacy Policy", "about.html#policy"], ["Terms & Conditions", "about.html#policy"]])}
  </div>
  <div class="copy"><div class="wrap">© ${new Date().getFullYear()} ${SITE.brand}. All rights reserved.
    <span class="socials"><a href="#" aria-label="Facebook">f</a><a href="#" aria-label="Instagram">◎</a><a href="#" aria-label="YouTube">▶</a></span></div></div>
  </footer>
  <a class="wa-float" href="https://wa.me/${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">
    <svg viewBox="0 0 32 32" width="30" height="30"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.5 6.5 0 0 0 1.3 3.4 14.8 14.8 0 0 0 5.7 5c2.1.9 2.9 1 4 .8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.2-.3-.3-.6-.4z"/></svg>
  </a>`;
}

// ============================================================
//  Product card
// ============================================================
function productCard(p) {
  const off = Math.round((1 - p.price / p.mrp) * 100);
  return `<article class="card">
    <a href="product.html?id=${p.id}" class="card-img">${productImg(p)}${p.tag ? `<span class="badge ${p.tag === "New" ? "new" : ""}">${p.tag}</span>` : ""}</a>
    <div class="card-body">
      <small class="muted">${catById(p.cat).name}</small>
      <h3><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="price"><b>${rupee(p.price)}</b> <s>${rupee(p.mrp)}</s> <em>${off}% off</em></div>
      <button class="btn small" onclick="Cart.add(${p.id})">Add to Cart</button>
    </div></article>`;
}

// ============================================================
//  Page: Home
// ============================================================
function initHome() {
  // hero slider
  const slides = $$(".slide"), dots = $(".dots");
  let i = 0;
  dots.innerHTML = slides.map((_, n) => `<button aria-label="Slide ${n + 1}"></button>`).join("");
  const show = n => { i = (n + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle("active", k === i)); $$("button", dots).forEach((d, k) => d.classList.toggle("active", k === i)); };
  $$("button", dots).forEach((d, k) => d.onclick = () => show(k));
  $(".prev").onclick = () => show(i - 1); $(".next").onclick = () => show(i + 1);
  show(0); setInterval(() => show(i + 1), 5000);

  $("#cat-grid").innerHTML = CATEGORIES.map(c => `
    <a class="cat-tile" href="products.html?cat=${c.id}">${productArt(c.id)}<span>${c.name}</span></a>`).join("");

  const tabs = $$(".tabs button");
  const renderArrivals = tag => $("#arrivals").innerHTML = PRODUCTS.filter(p => p.tag === tag).slice(0, 8).map(productCard).join("");
  tabs.forEach(b => b.onclick = () => { tabs.forEach(x => x.classList.remove("active")); b.classList.add("active"); renderArrivals(b.dataset.tag); });
  renderArrivals("New");

  $("#blogs-grid").innerHTML = BLOGS.map(b => `
    <article class="blog">${productArt(b.cat)}<div><small class="muted">${b.date}</small><h3>${b.title}</h3><p>${b.text}</p><a href="#" class="link">Read more →</a></div></article>`).join("");

  $("#gallery").innerHTML = [...CATEGORIES, CATEGORIES[0]].map(c => `<a href="products.html?cat=${c.id}">${productArt(c.id)}</a>`).join("");
}

// ============================================================
//  Page: Products listing
// ============================================================
function initProducts() {
  const params = new URLSearchParams(location.search);
  const state = { cat: params.get("cat") || "", space: params.get("space") || "", tag: params.get("tag") || "", q: (params.get("q") || "").toLowerCase(), sort: "" };

  $("#filter-cats").innerHTML = `<label><input type="radio" name="cat" value="" ${!state.cat ? "checked" : ""}> All Products</label>` +
    CATEGORIES.map(c => `<label><input type="radio" name="cat" value="${c.id}" ${state.cat === c.id ? "checked" : ""}> ${c.name}</label>`).join("");
  $$("#filter-cats input").forEach(r => r.onchange = () => { state.cat = r.value; state.space = ""; state.tag = ""; render(); });
  $("#sort").onchange = e => { state.sort = e.target.value; render(); };
  if (state.q) $(".search input").value = state.q;

  function render() {
    let list = PRODUCTS.filter(p =>
      (!state.cat || p.cat === state.cat) &&
      (!state.space || catById(p.cat).space === state.space) &&
      (!state.tag || p.tag === state.tag) &&
      (!state.q || (p.name + " " + p.desc + " " + catById(p.cat).name).toLowerCase().includes(state.q)));
    if (state.sort === "low") list.sort((a, b) => a.price - b.price);
    if (state.sort === "high") list.sort((a, b) => b.price - a.price);
    const title = state.q ? `Search: "${state.q}"` : state.cat ? catById(state.cat).name : state.space ? state.space[0].toUpperCase() + state.space.slice(1) : state.tag ? state.tag + (state.tag === "New" ? " Arrivals" : "s") : "All Products";
    $("#list-title").textContent = title;
    $("#crumb-current").textContent = title;
    $("#count").textContent = list.length + " products";
    $("#product-grid").innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">No products found. <a href="products.html" class="link">View all</a></p>`;
  }
  render();
}

// ============================================================
//  Page: Single product
// ============================================================
function initProduct() {
  const id = +new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  const c = catById(p.cat);
  document.title = p.name + " | " + SITE.brand;
  const off = Math.round((1 - p.price / p.mrp) * 100);
  const waMsg = encodeURIComponent(`Hi, I want to enquire about: ${p.name} (${rupee(p.price)})`);
  $("#product-detail").innerHTML = `
    <nav class="crumbs"><a href="index.html">Home</a> / <a href="products.html?cat=${c.id}">${c.name}</a> / <span>${p.name}</span></nav>
    <div class="pd">
      <div class="pd-img">${productImg(p, true)}</div>
      <div class="pd-info">
        <small class="muted">${c.name}</small>
        <h1>${p.name}</h1>
        <div class="price big"><b>${rupee(p.price)}</b> <s>${rupee(p.mrp)}</s> <em>${off}% off</em></div>
        <small class="muted">Inclusive of all taxes</small>
        <p>${p.desc}</p>
        <div class="qty"><button type="button" id="minus">−</button><input id="q" value="1" inputmode="numeric" aria-label="Quantity"><button type="button" id="plus">+</button></div>
        <div class="pd-actions">
          <button class="btn" id="add">Add to Cart</button>
          <a class="btn outline" target="_blank" rel="noopener" href="https://wa.me/${SITE.whatsapp}?text=${waMsg}">Enquire on WhatsApp</a>
        </div>
        <ul class="perks"><li>✔ Genuine product with warranty</li><li>✔ Free delivery in city on orders above ₹5,000</li><li>✔ Installation support available</li></ul>
      </div>
    </div>
    <h2 class="section-title">Similar Products</h2>
    <div class="grid products">${PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4).map(productCard).join("") || PRODUCTS.slice(0, 4).map(productCard).join("")}</div>`;
  const q = $("#q");
  $("#minus").onclick = () => q.value = Math.max(1, (+q.value || 1) - 1);
  $("#plus").onclick = () => q.value = (+q.value || 1) + 1;
  $("#add").onclick = () => Cart.add(p.id, Math.max(1, +q.value || 1));
}

// ============================================================
//  Page: Cart
// ============================================================
function initCart() {
  function render() {
    const items = Cart.get().map(i => ({ ...i, p: PRODUCTS.find(p => p.id === i.id) })).filter(i => i.p);
    if (!items.length) { $("#cart").innerHTML = `<div class="empty"><p>Your cart is empty.</p><a href="products.html" class="btn">Shop Now</a></div>`; return; }
    const total = items.reduce((s, i) => s + i.p.price * i.qty, 0);
    const mrp = items.reduce((s, i) => s + i.p.mrp * i.qty, 0);
    const msg = encodeURIComponent("Hi, I want to order:\n" + items.map(i => `• ${i.p.name} x ${i.qty} = ${rupee(i.p.price * i.qty)}`).join("\n") + `\nTotal: ${rupee(total)}`);
    $("#cart").innerHTML = `
      <div class="cart-list">${items.map(i => `
        <div class="cart-row">
          <a href="product.html?id=${i.id}" class="thumb">${productImg(i.p)}</a>
          <div class="grow"><a href="product.html?id=${i.id}"><b>${i.p.name}</b></a><br><small class="muted">${rupee(i.p.price)} each</small></div>
          <div class="qty small"><button data-id="${i.id}" data-d="-1">−</button><span>${i.qty}</span><button data-id="${i.id}" data-d="1">+</button></div>
          <b class="line">${rupee(i.p.price * i.qty)}</b>
          <button class="remove" data-id="${i.id}" aria-label="Remove">✕</button>
        </div>`).join("")}</div>
      <aside class="summary">
        <h3>Order Summary</h3>
        <p><span>Total MRP</span><span>${rupee(mrp)}</span></p>
        <p class="save"><span>Discount</span><span>− ${rupee(mrp - total)}</span></p>
        <p class="tot"><span>Total</span><span>${rupee(total)}</span></p>
        <a class="btn full" target="_blank" rel="noopener" href="https://wa.me/${SITE.whatsapp}?text=${msg}">Order on WhatsApp</a>
        <a class="btn outline full" href="tel:${SITE.phone.replace(/\s/g, "")}">Call to Order</a>
      </aside>`;
    $$(".qty button", $("#cart")).forEach(b => b.onclick = () => { const it = Cart.get().find(x => x.id === +b.dataset.id); Cart.setQty(+b.dataset.id, it.qty + +b.dataset.d); render(); });
    $$(".remove").forEach(b => b.onclick = () => { Cart.setQty(+b.dataset.id, 0); render(); });
  }
  render();
}

// ============================================================
//  Page: Contact
// ============================================================
function initContact() {
  $$(".fill-phone").forEach(e => e.textContent = SITE.phone);
  $$(".fill-email").forEach(e => e.textContent = SITE.email);
  $$(".fill-address").forEach(e => e.textContent = SITE.address);
  $$(".fill-hours").forEach(e => e.textContent = SITE.hours);
  $("#map").src = "https://www.google.com/maps?q=" + encodeURIComponent(SITE.mapQuery) + "&output=embed";
  $("#contact-form").onsubmit = e => {
    e.preventDefault();
    const f = new FormData(e.target);
    const msg = encodeURIComponent(`Name: ${f.get("name")}\nPhone: ${f.get("phone")}\nRequirement: ${f.get("type")}\nMessage: ${f.get("message")}`);
    window.open(`https://wa.me/${SITE.whatsapp}?text=${msg}`, "_blank");
  };
}

// ============================================================
//  Boot
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  renderHeader(); renderFooter(); updateCartCount();
  $$(".fill-brand").forEach(e => e.textContent = SITE.brand);
  $$("[data-art]").forEach(el => el.innerHTML = productArt(el.dataset.art, true));
  const page = document.body.dataset.page;
  ({ home: initHome, products: initProducts, product: initProduct, cart: initCart, contact: initContact }[page] || (() => {}))();
});
