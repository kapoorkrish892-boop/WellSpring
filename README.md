# WellSpring Family Clinic — ICT502 Assessment 2

Multi-page, responsive website built with semantic HTML5, CSS3, and vanilla JS.

## Pages
- Home (`index.html`), Services, BMI Calculator, Appointment, About, Contact.

## Key Features
- **Responsive** layout (mobile-first) with accessible navigation.
- **Scroll animations** via IntersectionObserver (`assets/js/scroll.js`).
- **BMI calculator** with unit handling and ARIA-live output.
- **Appointment & Contact forms** with HTML5 + custom validation and client-side email via EmailJS.

## Run locally
1. Open folder in VS Code.
2. Use **Live Server** (port 5500).
3. Navigate to `http://localhost:5500/index.html`.

## Configure EmailJS
- Create an EmailJS account, set **Service** + **Templates**.
- Put your keys in `assets/js/email.js` (`PUBLIC_KEY`, `SERVICE_ID`, template IDs).
- Ensure form field names match your template variables.

## Deploy
- GitHub Pages or Netlify.
- Update `robots.txt` & `sitemap.xml` with your live URL.

## Accessibility & SEO
- Alt text for images, labels for inputs, `aria-live` for BMI result.
- Descriptive titles, meta descriptions, sitemap, robots.

