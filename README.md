# SMN Pheonix Talent Sourcing LLP — Website

**"Building People… Empowering Businesses"**

Marketing website for SMN Pheonix Talent Sourcing LLP, an HR and workforce solutions
company with offices in Kalaburagi and Bengaluru, Karnataka.

Built with **React 19 + Vite**. Hand-written CSS in `src/index.css` (no CSS framework),
`framer-motion` for scroll and entrance animation, `lenis` for smooth scrolling, and one
self-hosted typeface for the whole site (Instrument Sans): only size and weight vary.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # production build → dist/
npm run preview    # preview the production build
npm run lint       # oxlint
```

## Project structure

```
src/
├── App.jsx                   # page composition and smooth scrolling
├── index.css                 # design tokens (colours, type) and all styles
├── data/
│   ├── content.js            # ALL site text: company, offices, services, customers, social links
│   └── nav.js                # navigation links
├── sections/                 # one file per page section
│   ├── Hero.jsx  About.jsx  Customers.jsx  Services.jsx  Industries.jsx
│   └── Verticals.jsx  Capabilities.jsx  Process.jsx  Asha.jsx  Contact.jsx
├── components/
│   ├── Header.jsx  Footer.jsx  Socials.jsx  Ticker.jsx  Badge.jsx
│   ├── Figure.jsx            # person cut-out on a flat colour field
│   ├── Illustrations.jsx     # one flat SVG illustration per industry, practice and service
│   ├── Icon.jsx              # inline stroke icon set
│   └── Fx.jsx                # animation helpers (line reveal, counter, scroll text)
├── lib/                      # shared easing curve and the smooth-scroll instance
└── assets/                   # logo, photos and customer logos supplied by the company
```

## Editing content

Text, phone numbers, email, office addresses, social links, services and the customer list
all live in `src/data/content.js`. The colour palette is the `:root` block at the top of
`src/index.css`.

To add a customer: put the logo in `src/assets/`, add an entry to `customers` in
`content.js`, and import the logo in `src/sections/Customers.jsx`.

## Content notes

- The "How we work" steps were written for the website, not taken from a company document.
- Three customer logos and the security team photo were supplied at low resolution;
  replace them with original files when available.

## Deploying

Hosted on Vercel. Any static host works: the build output is `dist/`.

Accessibility: respects `prefers-reduced-motion`; animations use transform and opacity only.
