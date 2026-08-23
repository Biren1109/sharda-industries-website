# Sharda Industries — React Website

This project has been updated against the supplied Flowstep redesign documentation.

## Included pages

- `/` — Homepage
- `/products` — Product catalogue with search, category filters, quote CTAs and FAQ
- `/about` — Company story, stats, values and timeline
- `/contact` — Quote request form, contact channels and map

## Design system

The implementation follows the supplied redesign direction:

- Primary blue `#1F3A93`
- Primary purple `#6B5FE6`
- Blue → purple gradients
- Fraunces + Inter + IBM Plex Mono typography
- Responsive mobile-first layouts
- Sticky navigation with active route state
- Product cards, trust indicators, stats, CTA sections and floating WhatsApp button
- Accessible form labels and interactive FAQ
- No extra runtime dependencies were introduced; routing uses the browser History API.

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  assets/
  components/
  pages/
  App.jsx
  data.js
  index.css
  main.jsx
docs/
  FLOWSTEP_DESIGN_OVERVIEW.md
  DESIGN_IMPROVEMENTS.md
  REACT_IMPLEMENTATION_GUIDE.md
  QUICK_CSS_IMPROVEMENTS.md
  SUMMARY_README.md
  GETTING_STARTED.md
```

## Notes

Existing Sharda Industries contact details and product imagery were retained from the supplied React project rather than replacing them with placeholder contact information from the design notes.
