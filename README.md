# Shree Sanitary – Website

A ready-to-host website for a sanitary ware & hardware shop (plain HTML/CSS/JS, no build needed).

## Pages
- `index.html` – Home (slider, categories, new arrivals, promos, blogs, gallery)
- `products.html` – All products with category filter, search and sort
- `product.html?id=1` – Single product page
- `cart.html` – Cart (orders go to WhatsApp)
- `contact.html` – Contact form, store locator map
- `about.html` – About, warranty & policies

## How to change things
- **Shop name, phone, WhatsApp, address:** edit `SITE` at the top of `js/data.js`
- **Products / prices:** edit `PRODUCTS` in `js/data.js`
- **Real photos:** put photos in an `images/` folder and add `image: "images/photo.jpg"` to a product
- **Colors:** change `--primary` and `--accent` at the top of `css/style.css`
- Also update the shop name in each page's `<title>` tag

## Host free on GitHub Pages
1. Create a new repository on GitHub and push these files (index.html must be in the root)
2. Go to **Settings → Pages**
3. Source: **Deploy from a branch** → Branch: `main` / `(root)` → Save
4. Site will be live at `https://YOUR-USERNAME.github.io/REPO-NAME/` in 1–2 minutes
