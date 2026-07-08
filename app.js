/* ==========================================================================
   RJS — REAL JERSEY STORE · APP LOGIC
   ==========================================================================
   HOW TO EDIT THIS FILE
   ---------------------
   Everything you're most likely to change lives in SECTION 1 (STORE DATA):
     • productCatalog  — your products (name, price, sale price, reviews)
     • marqueeItems    — the scrolling announcement messages
     • navItems        — the menu links
     • categoryTiles   — the "Shop by Category" tiles on the home page
     • flashProducts   — the deals on the Flash Sales page
     • filterGroups    — the filter sidebar on the category page
     • trustStats / accordionDefs / reviews — smaller content blocks

   SECTION 2 is page state, SECTION 3 is the URL router, SECTION 4 builds
   each page's HTML, SECTION 5 wires up clicks, SECTION 6 runs the countdown.
   You normally won't need to touch anything below SECTION 1.
   ========================================================================== */

/* ==========================================================================
   SECTION 1 · STORE DATA — EDIT YOUR CONTENT HERE
   ========================================================================== */

/* ---- PRODUCTS ------------------------------------------------------------
   Each product needs a unique key (p1, p2, ...) and:
     name       – product title shown everywhere
     category   – label shown on the product page (above the title)
     club       – small label shown on product cards
     price      – current price in dollars (number only)
     compareAt  – original price for the strikethrough; use null for no sale
     reviewCount– number shown next to the stars
     imageLabel – placeholder text; when you have real photos, add an
                  `image: 'photos/my-shirt.jpg'` field and swap the
                  placeholder in productCardHtml() below for an <img> tag. */
const productCatalog = {
  p1: { id: 'p1', name: 'England Home Jersey 26/27', category: 'Country Jerseys', club: 'England', price: 94, compareAt: 110, reviewCount: 214, imageLabel: 'Product shot — Home kit, front' },
  p2: { id: 'p2', name: 'Real Madrid Home Jersey 26/27', category: '26/27 Club Jerseys', club: 'Real Madrid', price: 99, compareAt: null, reviewCount: 388, imageLabel: 'Product shot — Home kit, front' },
  p3: { id: 'p3', name: "Arsenal Away Jersey '03 Retro", category: 'Retro Jerseys', club: 'Arsenal', price: 84, compareAt: 105, reviewCount: 156, imageLabel: 'Product shot — Retro away kit' },
  p4: { id: 'p4', name: 'Brazil Away Jersey 26/27', category: 'Country Jerseys', club: 'Brazil', price: 96, compareAt: null, reviewCount: 302, imageLabel: 'Product shot — Away kit, front' },
  p5: { id: 'p5', name: 'Concept Kit — Tokyo Nights', category: 'Concept Jerseys', club: 'Concept', price: 89, compareAt: null, reviewCount: 61, imageLabel: 'Product shot — Concept design' },
  p6: { id: 'p6', name: 'Barcelona Home Jersey 26/27', category: '26/27 Club Jerseys', club: 'Barcelona', price: 99, compareAt: null, reviewCount: 421, imageLabel: 'Product shot — Home kit, front' },
  p7: { id: 'p7', name: "France '98 Retro Home Jersey", category: 'Retro Jerseys', club: 'France', price: 88, compareAt: 108, reviewCount: 197, imageLabel: 'Product shot — Retro home kit' },
  p8: { id: 'p8', name: 'Ladies Fit — Portugal Home', category: 'Ladies Collection', club: 'Portugal', price: 92, compareAt: null, reviewCount: 74, imageLabel: 'Product shot — Ladies fit, front' },
};

/* ---- SCROLLING ANNOUNCEMENT BAR (top of every page) ---------------------- */
const marqueeItems = [
  'FREE WORLDWIDE SHIPPING OVER $80',
  'VERIFIED AUTHENTIC KITS',
  '26/27 SEASON NOW LIVE',
  '30-DAY RETURNS',
];

/* ---- MAIN MENU -----------------------------------------------------------
   page: 'category' or 'flash' — which screen the link opens.
   accent: true = orange highlight (used for Flash Sales). */
const navItems = [
  { label: 'Country Jerseys', page: 'category' },
  { label: 'Retro Jerseys', page: 'category' },
  { label: '26/27 Club Jerseys', page: 'category' },
  { label: 'Flash Sales', page: 'flash', accent: true },
  { label: 'Concept Jerseys', page: 'category' },
  { label: 'Official Club Merchandise', page: 'category' },
  { label: 'Ladies Collection', page: 'category' },
];

/* ---- HOME PAGE "SHOP BY CATEGORY" TILES ---------------------------------- */
const categoryTiles = [
  { name: 'Country Jerseys', count: 128, tag: 'INTL', page: 'category' },
  { name: 'Retro Jerseys', count: 76, tag: 'ARCHIVE', page: 'category' },
  { name: '26/27 Club Jerseys', count: 214, tag: 'NEW', page: 'category' },
  { name: 'Flash Sales', count: 42, tag: 'SALE', page: 'flash' },
  { name: 'Concept Jerseys', count: 33, tag: 'CONCEPT', page: 'category' },
  { name: 'Ladies Collection', count: 58, tag: 'LADIES', page: 'category' },
];

/* ---- FLASH SALES PAGE DEALS ----------------------------------------------
   productId links the card to a product above (clicking opens that product).
   stockPct drives the width of the little stock bar (0–100). */
const flashProducts = [
  { name: "Arsenal Away Jersey '03 Retro", club: 'Arsenal', price: 63, compareAt: 105, discount: 40, stockLeft: 4, stockPct: 18, imageLabel: 'Product shot — Retro away kit', productId: 'p3' },
  { name: "France '98 Retro Home Jersey", club: 'France', price: 68, compareAt: 108, discount: 37, stockLeft: 7, stockPct: 30, imageLabel: 'Product shot — Retro home kit', productId: 'p7' },
  { name: 'England Home Jersey 26/27', club: 'England', price: 77, compareAt: 110, discount: 30, stockLeft: 11, stockPct: 45, imageLabel: 'Product shot — Home kit, front', productId: 'p1' },
  { name: 'Italy Away Jersey 24/25', club: 'Italy', price: 58, compareAt: 96, discount: 40, stockLeft: 3, stockPct: 12, imageLabel: 'Product shot — Away kit, front', productId: 'p1' },
  { name: 'Bayern Munich Home 24/25', club: 'Bayern Munich', price: 71, compareAt: 102, discount: 30, stockLeft: 9, stockPct: 38, imageLabel: 'Product shot — Home kit, front', productId: 'p2' },
  { name: "Netherlands '96 Retro Home", club: 'Netherlands', price: 62, compareAt: 99, discount: 37, stockLeft: 5, stockPct: 20, imageLabel: 'Product shot — Retro home kit', productId: 'p7' },
  { name: 'Juventus Away Jersey 24/25', club: 'Juventus', price: 66, compareAt: 100, discount: 34, stockLeft: 6, stockPct: 24, imageLabel: 'Product shot — Away kit, front', productId: 'p6' },
  { name: 'Portugal Home Jersey 26/27', club: 'Portugal', price: 79, compareAt: 112, discount: 29, stockLeft: 13, stockPct: 52, imageLabel: 'Product shot — Home kit, front', productId: 'p8' },
];

/* ---- CATEGORY PAGE FILTER SIDEBAR (visual only for now) ------------------ */
const filterGroups = [
  { title: 'Club', options: ['Real Madrid', 'Barcelona', 'Arsenal', 'Bayern Munich', 'Juventus'] },
  { title: 'Country', options: ['England', 'Brazil', 'France', 'Portugal', 'Netherlands'] },
  { title: 'Price', options: ['Under $70', '$70 – $100', '$100 – $130', '$130+'] },
  { title: 'Size', options: ['S', 'M', 'L', 'XL', 'XXL'] },
];

/* ---- HOME PAGE TRUST STATS ("The RJS Standard" section) ------------------ */
const trustStats = [
  { value: '40K+', label: 'Kits Shipped' },
  { value: '4.8★', label: 'Avg. Rating' },
  { value: '120+', label: 'Clubs & Countries' },
];

/* ---- PRODUCT PAGE ACCORDION TEXT ----------------------------------------- */
const accordionDefs = [
  { title: 'Material & Fit', body: '100% recycled polyester engineered mesh. Athletic cut true to size with stretch side panels for freedom of movement.' },
  { title: 'Authenticity & Sourcing', body: 'Sourced directly from licensed manufacturers and verified partner suppliers. Every unit is hand-inspected before shipping.' },
  { title: 'Shipping & Returns', body: 'Ships within 24 hours. Free worldwide tracked shipping on orders over $80. 30-day hassle-free returns.' },
];

/* ---- PRODUCT PAGE REVIEWS ------------------------------------------------- */
const reviews = [
  { name: 'Marcus O.', stars: '★★★★★', body: 'Fit is spot on and the fabric feels genuinely premium. Arrived in 2 days, packaging was excellent.' },
  { name: 'Priya S.', stars: '★★★★★', body: 'Bought this as a gift — recipient confirmed it matches the authentic retail version perfectly.' },
  { name: 'Daniel K.', stars: '★★★★☆', body: 'Great quality overall, sizing runs slightly large so consider going down one size.' },
];

/* ---- SIZES / GALLERY LABELS / MOBILE TABS --------------------------------- */
const sizeList = ['S', 'M', 'L', 'XL', 'XXL', 'XXXL'];        // size buttons on the product page
const thumbLabels = ['Front', 'Back', 'Detail — crest', 'On model']; // gallery placeholder labels
const bottomTabs = [                                            // mobile bottom bar (max 5 tabs)
  { label: 'Home', page: 'home', shape: '4px' },
  { label: 'Shop', page: 'category', shape: '50%' },
  { label: 'Search', page: null, shape: '50%' },  // page: null = decorative for now
  { label: 'Sales', page: 'flash', shape: '2px' },
  { label: 'Account', page: null, shape: '50%' },
];

/* ==========================================================================
   SECTION 2 · PAGE STATE (current screen + product page selections)
   ========================================================================== */
const state = {
  page: 'home',            // which screen is showing: home | category | product | flash
  activeProductId: 'p1',   // which product the detail page shows
  qty: 1,                  // quantity picker value
  selectedSize: 'M',       // default selected size
  accordionOpen: 0,        // which accordion section starts open (0 = first, -1 = none)
  activeImageIndex: 0,     // which gallery thumb is active
  /* Flash sale countdown start: hours, minutes, seconds.
     EDIT the numbers below to change where the timer starts. */
  secondsLeft: 6 * 3600 + 42 * 60 + 18, // = 6h 42m 18s
};

/* ==========================================================================
   SECTION 3 · ROUTER (hash-based URLs)
   ==========================================================================
   The site uses URL hashes so every screen is linkable & the browser back
   button works:
     #/home         → homepage        #/category      → product listing
     #/flash        → flash sales     #/product/p2    → product detail
   ========================================================================== */
const app = document.getElementById('app');
const VALID_PAGES = ['home', 'category', 'product', 'flash'];

/* build a link href for a page (used by all templates) */
function href(page, productId) {
  return page === 'product' ? `#/product/${productId || state.activeProductId}` : `#/${page}`;
}

/* read the current URL hash and show the matching screen */
function applyRoute() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const page = VALID_PAGES.includes(parts[0]) ? parts[0] : 'home';

  // when opening a product page, reset its selections
  if (page === 'product') {
    const pid = productCatalog[parts[1]] ? parts[1] : state.activeProductId;
    if (pid !== state.activeProductId || state.page !== 'product') {
      state.qty = 1;
      state.activeImageIndex = 0;
    }
    state.activeProductId = pid;
  }

  state.page = page;
  document.getElementById('mobileMenu').classList.remove('open'); // close mobile menu on navigate
  render();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

window.addEventListener('hashchange', applyRoute);

/* ==========================================================================
   SECTION 4 · PAGE TEMPLATES (build each screen's HTML)
   ========================================================================== */

/* countdown boxes — shared by home banner & flash page (large = flash page) */
function countdownHtml(large) {
  const t = state.secondsLeft;
  const pad = n => String(n).padStart(2, '0');
  const units = [
    { value: pad(Math.floor(t / 3600)), label: 'Hrs', key: 'hrs' },
    { value: pad(Math.floor((t % 3600) / 60)), label: 'Min', key: 'min' },
    { value: pad(t % 60), label: 'Sec', key: 'sec' },
  ];
  return `<div class="countdown" role="timer" aria-label="Sale ends in">${units.map(u => `
    <div class="cd-unit${large ? ' lg' : ''}">
      <div class="cd-value" data-cd="${u.key}">${u.value}</div>
      <div class="cd-label">${u.label}</div>
    </div>`).join('')}</div>`;
}

/* one product card — used on home, category page and "You May Also Like".
   TO USE REAL PHOTOS: replace the .pc-image inner placeholder divs with
   <img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;"> */
function productCardHtml(p, extraClass) {
  return `
  <a class="product-card ${extraClass || ''}" href="${href('product', p.id)}" aria-label="View ${p.name}">
    <div class="pc-image" role="img" aria-label="${p.imageLabel}">
      <div class="stripes"></div>
      <div class="img-label">${p.imageLabel}</div>
      ${p.compareAt ? '<div class="pc-sale-badge">SALE</div>' : ''}
    </div>
    <div class="pc-body">
      <div class="pc-club">${p.club}</div>
      <div class="pc-name">${p.name}</div>
      <div class="pc-price-row">
        <span class="pc-price">$${p.price}</span>
        ${p.compareAt ? `<span class="pc-compare">$${p.compareAt}</span>` : ''}
      </div>
    </div>
  </a>`;
}

/* ---- HOMEPAGE ------------------------------------------------------------ */
function renderHome() {
  const products = Object.values(productCatalog);
  return `
  <div data-screen-label="Homepage">

    <!-- HERO — edit the headline & tagline right here -->
    <section class="hero" aria-label="New season hero">
      <div class="stripes"></div>
      <div class="hero-annotation">HERO IMAGE — Home kit, studio shot, model</div>
      <div class="hero-inner">
        <div class="hero-badge">New Season Drop</div>
        <h1>26/27 Jerseys<br>Out Now</h1>
        <p>Authentic club and country kits for the new campaign. Engineered fits, verified authenticity, worldwide shipping.</p>
        <div class="hero-ctas">
          <a class="btn-primary" href="${href('category')}">Shop New Arrivals</a>
          <a class="btn-outline" href="${href('flash')}">Flash Sales</a>
        </div>
      </div>
    </section>

    <!-- FLASH SALE BANNER with live countdown -->
    <div class="flash-banner-wrap">
      <a class="flash-banner" href="${href('flash')}">
        <div class="flash-banner-left">
          <div class="pulse-dot"></div>
          <div>
            <div class="flash-banner-title">Flash Sale — Up to 40% Off Retro Kits</div>
            <div class="flash-banner-sub">Selected stock only, while supplies last</div>
          </div>
        </div>
        ${countdownHtml(false)}
      </a>
    </div>

    <!-- SHOP BY CATEGORY tiles -->
    <section class="container" style="padding-top: 72px; padding-bottom: 20px;" aria-label="Shop by category">
      <div class="section-head"><h2>Shop by Category</h2></div>
      <div class="category-grid">
        ${categoryTiles.map(cat => `
        <a class="cat-tile" href="${href(cat.page)}">
          <div class="stripes"></div>
          <div class="cat-tag">${cat.tag}</div>
          <div class="cat-shade"></div>
          <div class="cat-info">
            <div class="cat-name">${cat.name}</div>
            <div class="cat-count">${cat.count} items</div>
          </div>
        </a>`).join('')}
      </div>
    </section>

    <!-- BEST SELLERS carousel (first 6 products from the catalog) -->
    <section class="container" style="padding-top: 64px; padding-bottom: 20px;" aria-label="Best sellers">
      <div class="section-head" style="margin-bottom: 24px;">
        <h2>Best Sellers</h2>
        <a class="view-all" href="${href('category')}">View All →</a>
      </div>
      <div class="h-scroll">
        ${products.slice(0, 6).map(p => productCardHtml(p, 'carousel')).join('')}
      </div>
    </section>

    <!-- BRAND STORY + trust stats -->
    <section class="container" style="padding-top: 88px; padding-bottom: 88px;" aria-label="About RJS">
      <div class="story-grid">
        <div>
          <div class="eyebrow">The RJS Standard</div>
          <h2>Built for collectors.<br>Trusted by fans.</h2>
          <p>Every jersey we ship is verified for authenticity and inspected by hand. From current club kits to rare retro archive pieces, RJS sources directly and stands behind every stitch — no exceptions.</p>
          <div class="stats">
            ${trustStats.map(s => `
            <div>
              <div class="stat-value">${s.value}</div>
              <div class="stat-label">${s.label}</div>
            </div>`).join('')}
          </div>
        </div>
        <div class="story-image" role="img" aria-label="Brand imagery — packaging and authenticity detail">
          <div class="stripes"></div>
          <div class="img-label">Brand imagery — packaging &amp; authenticity detail</div>
        </div>
      </div>
    </section>

    <!-- NEWSLETTER sign-up -->
    <section class="newsletter" aria-label="Newsletter sign-up">
      <div class="newsletter-inner">
        <h2>Join the RJS List</h2>
        <p>Early access to drops, restocks and member-only pricing.</p>
        <form class="newsletter-form" onsubmit="return false;">
          <input type="email" placeholder="you@email.com" aria-label="Email address">
          <button type="submit" class="btn-accent">Subscribe</button>
        </form>
      </div>
    </section>
  </div>`;
}

/* ---- CATEGORY / LISTING PAGE ---------------------------------------------- */
function renderCategory() {
  const products = Object.values(productCatalog);
  return `
  <div data-screen-label="Category page">
    <div class="container" style="padding-top: 28px;">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a class="crumb-link" href="${href('home')}">Home</a> / <span class="crumb-current">Club Jerseys</span></nav>
      <div class="page-title-row">
        <h1>26/27 Club Jerseys</h1>
        <div class="product-count">${products.length} products</div>
      </div>
    </div>

    <div class="rjs-category-layout">
      <!-- FILTER SIDEBAR (desktop only — hidden on mobile, matches design) -->
      <aside class="rjs-filters" aria-label="Product filters">
        <div class="rjs-filter-toggle">
          <span class="filter-title">Filters</span>
          <span class="filter-toggle-label">Hide</span>
        </div>
        <div class="filter-groups">
          ${filterGroups.map(grp => `
          <div>
            <div class="filter-group-title">${grp.title}</div>
            <div class="filter-options">
              ${grp.options.map(opt => `
              <label class="filter-option">
                <span class="filter-box"></span>
                ${opt}
              </label>`).join('')}
            </div>
          </div>`).join('')}
        </div>
      </aside>

      <!-- PRODUCT GRID + SORT -->
      <div>
        <div class="sort-row">
          <label class="sort-inner">
            Sort by
            <select aria-label="Sort products">
              <option>Best Selling</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
            </select>
          </label>
        </div>
        <div class="product-grid">
          ${products.map(p => productCardHtml(p)).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

/* ---- PRODUCT DETAIL PAGE --------------------------------------------------- */
function renderProduct() {
  const p = productCatalog[state.activeProductId] || productCatalog.p1;
  const related = Object.values(productCatalog).filter(x => x.id !== p.id).slice(0, 4);
  return `
  <div data-screen-label="Product detail page">
    <div style="max-width: 1280px; margin: 0 auto; padding: 28px 20px 0;">
      <nav class="breadcrumb" aria-label="Breadcrumb"><a class="crumb-link" href="${href('home')}">Home</a> / <a class="crumb-link" href="${href('category')}">Club Jerseys</a> / <span class="crumb-current">${p.name}</span></nav>
    </div>

    <div class="rjs-pdp-layout">
      <!-- LEFT: image gallery -->
      <div>
        <div class="pdp-main-image" role="img" aria-label="${p.imageLabel}">
          <div class="stripes"></div>
          <div class="img-label">Product shot — ${thumbLabels[state.activeImageIndex]}</div>
          <div class="zoom-pill">🔍 Zoom</div>
        </div>
        <div class="pdp-thumbs">
          ${[0, 1, 2, 3].map(i => `
          <button class="pdp-thumb${state.activeImageIndex === i ? ' active' : ''}" data-thumb="${i}" type="button" aria-label="View image: ${thumbLabels[i]}">
            <div class="stripes"></div>
          </button>`).join('')}
        </div>
      </div>

      <!-- RIGHT: product info & purchase controls -->
      <div>
        <div class="pdp-category">${p.category}</div>
        <h1 class="pdp-name">${p.name}</h1>
        <div class="pdp-rating">
          <div class="pdp-stars" aria-label="Rated 5 out of 5">★★★★★</div>
          <span class="pdp-review-count">${p.reviewCount} reviews · Verified authentic</span>
        </div>
        <div class="pdp-price-row">
          <span class="pdp-price">$${p.price}</span>
          ${p.compareAt ? `<span class="pdp-compare">$${p.compareAt}</span>` : ''}
        </div>

        <!-- SIZE PICKER -->
        <div style="margin-bottom: 24px;">
          <div class="size-head">
            <span class="field-label">Size</span>
            <span class="size-guide">Size Guide</span>
          </div>
          <div class="size-options" role="group" aria-label="Choose size">
            ${sizeList.map(sz => `
            <button class="size-box${state.selectedSize === sz ? ' selected' : ''}" data-size="${sz}" type="button">${sz}</button>`).join('')}
          </div>
        </div>

        <!-- QUANTITY -->
        <div class="qty-row">
          <span class="field-label">Qty</span>
          <div class="qty-stepper">
            <button class="qty-btn" data-qty="dec" type="button" aria-label="Decrease quantity">−</button>
            <div class="qty-value">${state.qty}</div>
            <button class="qty-btn" data-qty="inc" type="button" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <!-- ADD TO CART (total updates automatically with quantity) -->
        <div class="pdp-cta-row">
          <button class="btn-accent add-to-cart" type="button">Add to Cart — $${p.price * state.qty}</button>
          <button class="wish-btn" type="button" aria-label="Add to wishlist">♡</button>
        </div>

        <div class="trust-strip">
          <div class="trust-check">✓</div>
          <span>Authenticity verified · Ships in 24h · Free returns within 30 days</span>
        </div>

        <!-- ACCORDION — text comes from accordionDefs in Section 1 -->
        <div class="accordion">
          ${accordionDefs.map((acc, i) => `
          <div class="accordion-item">
            <div class="accordion-head" data-accordion="${i}" role="button" aria-expanded="${state.accordionOpen === i}">
              ${acc.title}
              <span>${state.accordionOpen === i ? '−' : '+'}</span>
            </div>
            ${state.accordionOpen === i ? `<div class="accordion-body">${acc.body}</div>` : ''}
          </div>`).join('')}
        </div>
      </div>
    </div>

    <!-- RELATED PRODUCTS -->
    <section class="pdp-section" aria-label="Related products">
      <h2>You May Also Like</h2>
      <div class="h-scroll" style="padding-bottom: 8px;">
        ${related.map(rp => productCardHtml(rp, 'related')).join('')}
      </div>
    </section>

    <!-- REVIEWS — edit the entries in Section 1 → reviews -->
    <section class="reviews-section" aria-label="Customer reviews">
      <h2>Reviews</h2>
      <div class="reviews-list">
        ${reviews.map(rv => `
        <div class="review">
          <div class="review-head">
            <div class="review-stars">${rv.stars}</div>
            <span class="review-name">${rv.name}</span>
            <span class="review-verified">Verified Buyer</span>
          </div>
          <p>${rv.body}</p>
        </div>`).join('')}
      </div>
    </section>
  </div>`;
}

/* ---- FLASH SALES PAGE ------------------------------------------------------ */
function renderFlash() {
  return `
  <div data-screen-label="Flash sales page">
    <section class="flash-header" aria-label="Flash sale countdown">
      <div class="flash-header-inner">
        <div>
          <div class="eyebrow">Limited-Time Only</div>
          <h1>Flash Sales</h1>
          <p>Prices this good don't last — stock is limited per size.</p>
        </div>
        ${countdownHtml(true)}
      </div>
    </section>

    <div class="container" style="padding-top: 44px; padding-bottom: 80px;">
      <div class="flash-grid">
        ${flashProducts.map(p => `
        <a class="flash-card" href="${href('product', p.productId)}" aria-label="View deal: ${p.name}">
          <div class="pc-image" role="img" aria-label="${p.imageLabel}">
            <div class="stripes"></div>
            <div class="img-label">${p.imageLabel}</div>
            <div class="fp-discount">-${p.discount}%</div>
          </div>
          <div class="fp-body">
            <div class="fp-club">${p.club}</div>
            <div class="fp-name">${p.name}</div>
            <div class="fp-price-row">
              <span class="fp-price">$${p.price}</span>
              <span class="fp-compare">$${p.compareAt}</span>
            </div>
            <div class="fp-stock-bar"><div class="fp-stock-fill" style="width: ${p.stockPct}%;"></div></div>
            <div class="fp-stock-note">Only ${p.stockLeft} left in stock</div>
          </div>
        </a>`).join('')}
      </div>
    </div>
  </div>`;
}

/* ---- MAIN RENDER — swaps the current screen into <main id="app"> ----------- */
function render() {
  const pages = { home: renderHome, category: renderCategory, product: renderProduct, flash: renderFlash };
  app.innerHTML = (pages[state.page] || renderHome)();
  renderBottomNav();
}

/* mobile bottom tab bar — highlights the tab for the current screen */
function renderBottomNav() {
  document.getElementById('bottomNav').innerHTML = bottomTabs.map(tab => {
    const active = tab.page === state.page ? ' active' : '';
    const inner = `
      <div class="bottom-tab-icon" style="border-radius: ${tab.shape};"></div>
      <span>${tab.label}</span>`;
    return tab.page
      ? `<a class="bottom-tab${active}" href="${href(tab.page)}">${inner}</a>`
      : `<div class="bottom-tab">${inner}</div>`;
  }).join('');
}

/* ==========================================================================
   SECTION 5 · STATIC SHELL + CLICK HANDLING
   ========================================================================== */

/* fill the marquee (list is doubled so the loop is seamless) */
document.getElementById('marqueeTrack').innerHTML =
  [...marqueeItems, ...marqueeItems].map(m => `<span>${m}</span>`).join('');

/* fill the desktop menu and the mobile slide-down menu from navItems */
document.getElementById('desktopNav').innerHTML = navItems.map(item =>
  `<a class="nav-link${item.accent ? ' accent' : ''}" href="${href(item.page)}">${item.label}</a>`).join('');

document.getElementById('mobileMenu').innerHTML = navItems.map(item =>
  `<a class="mobile-menu-item${item.accent ? ' accent' : ''}" href="${href(item.page)}">${item.label}</a>`).join('');

/* hamburger opens/closes the mobile menu */
document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('mobileMenu').classList.toggle('open');
});

/* one delegated click handler for the interactive (non-link) controls */
document.body.addEventListener('click', e => {
  /* product page: pick a size */
  const size = e.target.closest('[data-size]');
  if (size) { state.selectedSize = size.dataset.size; render(); return; }

  /* product page: quantity + / − */
  const qty = e.target.closest('[data-qty]');
  if (qty) {
    state.qty = qty.dataset.qty === 'inc' ? state.qty + 1 : Math.max(1, state.qty - 1);
    render(); return;
  }

  /* product page: gallery thumbnails */
  const thumb = e.target.closest('[data-thumb]');
  if (thumb) { state.activeImageIndex = Number(thumb.dataset.thumb); render(); return; }

  /* product page: accordion open/close */
  const acc = e.target.closest('[data-accordion]');
  if (acc) {
    const i = Number(acc.dataset.accordion);
    state.accordionOpen = state.accordionOpen === i ? -1 : i;
    render(); return;
  }

  /* category page: toggle a filter checkbox (visual only) */
  const filter = e.target.closest('.filter-option');
  if (filter) { filter.classList.toggle('checked'); return; }
});

/* ==========================================================================
   SECTION 6 · FLASH SALE COUNTDOWN (ticks once per second)
   ========================================================================== */
setInterval(() => {
  if (state.secondsLeft > 0) state.secondsLeft--;
  const t = state.secondsLeft;
  const pad = n => String(n).padStart(2, '0');
  const vals = { hrs: pad(Math.floor(t / 3600)), min: pad(Math.floor((t % 3600) / 60)), sec: pad(t % 60) };
  /* update the numbers in place — no full page re-render needed */
  document.querySelectorAll('[data-cd]').forEach(el => { el.textContent = vals[el.dataset.cd]; });
}, 1000);

/* ==========================================================================
   BOOT — show the screen for the current URL (defaults to home)
   ========================================================================== */
applyRoute();
