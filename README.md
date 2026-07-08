# RJS — Real Jersey Store

A fast, dependency-free e-commerce storefront for authentic football jerseys.
Pure HTML + CSS + JavaScript — no build step, no frameworks. Open `index.html`
in a browser and it works.

## Screens

| URL | Screen |
|---|---|
| `#/home` | Homepage — hero, flash-sale countdown, categories, best sellers, newsletter |
| `#/category` | Product listing — filters, sort, product grid |
| `#/product/p1` … `p8` | Product detail — gallery, sizes, quantity, accordion, reviews |
| `#/flash` | Flash sales — countdown, discount cards with stock bars |

Fully responsive: bottom tab bar + hamburger menu on phones, top navigation +
search bar on desktop.

## Files & where to edit

| File | Edit this for |
|---|---|
| `index.html` | SEO text (title, description, social share cards), footer links |
| `styles.css` | Colors & fonts — all defined once in the `:root` block at the top |
| `app.js` | **Products, prices, menus, deals, reviews — all in Section 1 at the top** |

Every file starts with a "HOW TO EDIT" guide, and each section is labelled
with banner comments.

## Before you launch

1. **Domain** — replace the placeholder `https://www.realjerseystore.com/` in
   `index.html` (canonical, Open Graph and JSON-LD tags) with your real domain.
2. **Product photos** — image areas are placeholder blocks. Add an `image`
   field to each product in `app.js` and swap the placeholder for an `<img>`
   tag (instructions are next to `productCardHtml()` in `app.js`).
3. **Social share image** — replace `og-image.jpg` in `index.html` with a real
   1200×630 image.

## Deploy on GitHub Pages

1. Push this folder's contents to a GitHub repository.
2. Repository **Settings → Pages → Source: Deploy from a branch**, pick
   `main` and `/ (root)`, save.
3. Your store is live at `https://<username>.github.io/<repo>/`.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```
