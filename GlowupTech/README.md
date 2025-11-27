# Glow Up Tech - Assignment 5
**Student:** Joel Cato
**Live URL:** https://assignment5-jcato.netlify.app/

## 1. Frameworks & Libraries
*   **HTML/CSS Framework:** Tailwind CSS (v3.4) via CDN. Selected for utility-first styling and responsive grid layouts.
*   **JS Library:** AOS (Animate On Scroll) via CDN. Used for scroll-triggered fade animations.
*   **Fonts:** Google Fonts (Inter).

## 2. CDN Provider & Configuration
*   **Provider:** Netlify Edge Network (Global CDN).
*   **Asset Hosting:** All static assets (Images, CSS, JS) are served globally.
*   **Cache-Control:** A custom `_headers` file was created to set `Cache-Control: public, max-age=31536000` for images and CSS, ensuring long-term browser caching.
*   **Form Handling:** Uses Netlify’s built-in serverless form handling (`data-netlify="true"`).

## 3. Performance Metrics
*   **Tool:** Google Lighthouse (Mobile Navigation).
*   **Optimization:** Implemented `loading="lazy"` on images, used specific image dimensions to prevent layout shifts, and minified CDN assets.
*   **Result:** High performance score (Green) achieved on mobile networks.

## 4. Accessibility & SEO
*   **A11y:** Semantic HTML5 tags (`<nav>`, `<main>`, `<article>`), ARIA labels on buttons, and high-contrast text colors.
*   **SEO:** Unique `<title>` and meta descriptions on all pages. `robots.txt` and `sitemap.xml` included in root.
