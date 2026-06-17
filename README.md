# SAGAN Group – Corporate Website

A complete, production-ready corporate website for **SAGAN Group** built with:

- ⚛️ **React 18** + **Vite 5**
- 🎨 **Tailwind CSS 3**
- 🧭 **React Router v6**
- 🖋️ **Playfair Display + DM Sans** (Google Fonts)

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
sagan-group/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx          # Apple-style sticky navbar + mega menu
│   │   │   └── Footer.jsx          # Dark footer with division links
│   │   ├── sections/
│   │   │   ├── HomeSections.jsx    # Hero, Overview, Divisions, WhyUs, Gallery, Stats, Testimonials, CTA
│   │   │   └── ContactSection.jsx  # Full contact form + info + map
│   │   └── ui/
│   │       └── index.jsx           # Reveal, Counter, SectionHead, TagPill, Stars, Breadcrumb, PageHero
│   ├── data/
│   │   └── divisions.js            # All SAGAN data: divisions, products, stats, testimonials, gallery
│   ├── hooks/
│   │   └── index.js                # useReveal, useCounter, useScrolled
│   ├── pages/
│   │   ├── HomePage.jsx            # Full homepage
│   │   ├── AboutPage.jsx           # Company story, timeline, leadership, values
│   │   ├── BusinessesPage.jsx      # All 5 divisions overview
│   │   ├── BusinessDetailPage.jsx  # Individual division deep-dive
│   │   ├── ProductsPage.jsx        # All products with filter tabs
│   │   ├── ProductDetailPage.jsx   # Division-specific product catalogue with viewer
│   │   └── OtherPages.jsx          # Contact page + 404 page
│   ├── utils/
│   │   └── ScrollToTop.jsx         # Route-change scroll + back-to-top button
│   ├── App.jsx                     # Router setup
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Tailwind + global component classes
├── index.html                      # SEO meta tags
├── tailwind.config.js
├── vite.config.js
├── postcss.config.js
└── package.json
```

---

## 🗺️ Routes

| Route                        | Page                          |
|-----------------------------|-------------------------------|
| `/`                         | Homepage                      |
| `/about`                    | About SAGAN Group             |
| `/businesses`               | All 5 divisions               |
| `/businesses/:id`           | Division detail (dairy, sweets, foods, guesthouse, garments) |
| `/products`                 | Full product catalogue        |
| `/products/:divisionId`     | Division products + viewer    |
| `/contact`                  | Contact form + map            |

---

## 🏢 Business Divisions

| Division              | Slug         | Products |
|----------------------|--------------|----------|
| 🥛 SAGAN Dairy        | `dairy`      | Milk, Paneer, Ghee, Curd, Butter |
| 🧁 SAGAN Sweets       | `sweets`     | Cakes, Traditional Sweets, Bakery, Snacks, Fast Food |
| 🌾 SAGAN Foods        | `foods`      | Mustard Oil, Atta, Haldi, Spices, Grocery |
| 🏨 SAGAN Guest House  | `guesthouse` | Rooms, Suite, Banquet, Conference, Events |
| 👔 SAGAN Garments     | `garments`   | Men's, Women's, Kids', Uniforms |

---

## 🎨 Design System

### Colors
- **Blue (Primary):** `#2563EB`
- **Text:** `#0F172A`
- **Muted:** `#64748B`
- **Background:** `#F5F6FA`
- **Border:** `#E2E8F0`

### Typography
- **Display/Headings:** Playfair Display (serif)
- **Body:** DM Sans (sans-serif)
- **Mono:** DM Mono

### Key CSS Classes
- `.btn-primary` — Blue filled button with hover lift
- `.btn-outline` — Bordered button
- `.btn-ghost` — Text-only button
- `.card` — White card with border + shadow
- `.card-hover` — Card with lift on hover
- `.form-input` — Styled form input
- `.section-label` — Section overline label
- `.reveal` — Scroll reveal trigger class

---

## 🔧 Customisation

1. **Update company info** → `src/data/divisions.js`
2. **Change colors** → `tailwind.config.js` + `index.css`
3. **Add/edit products** → `DIVISIONS` array in `divisions.js`
4. **Connect contact form** → `ContactSection.jsx` handleSubmit function
5. **Add Google Maps** → Replace map placeholder in `ContactSection.jsx`
6. **Add analytics** → `index.html` or `main.jsx`

---

## 📦 Backend Integration

The contact form in `ContactSection.jsx` is ready for API connection:

```js
// Replace the setTimeout with your API call:
const response = await fetch('/api/contact', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(form)
})
```

---

© 2024 SAGAN Group. All rights reserved.
