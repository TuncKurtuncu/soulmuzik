# Soul Müzik – web sitesi

Soul Müzik Sanat Atölyesi için statik web sitesi. Ana sayfa `index.html`,
mağaza/satış sayfası `satis.html`. Site; enstrüman satışı, Instagram bağlantısı,
Google Maps konumu ve WhatsApp iletişim formu içerir.

## Contents

- `index.html` — the home page, including the WhatsApp enquiry form.
- `satis.html` — the store/sales page for pianos, guitars, violins and other
  instruments.
- `gorseller/` — product and store images used by the sales page:
  - `satis-hero.jpg` (4:5)
  - `satis-piyano.jpg` (4:3)
  - `satis-gitar.jpg` (4:3)
  - `satis-keman.jpg` (4:3)
  - `satis-magaza.jpg` (16:9)
  The pages use responsive WebP images with JPG fallbacks.
- `menu.js`, `popup.js` — mobile navigation and the opening announcement.
  Both pages serve their main content directly as HTML.

## Google Fonts

Packed under `vendor/google-fonts/`, with their licenses in `LICENSES.txt` there: Inter, Space Grotesk.

## Viewing

Double-click `index.html` to open the site from disk. To preview it over HTTP,
run `python3 -I -m http.server --bind localhost` from this folder and open
http://localhost:8000/.

## Publishing

This is a static site. For GitHub Pages, open the repository settings, go to
**Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**.
The included `.nojekyll` file keeps the folder structure intact. The site will
be available at `https://tunckurtuncu.github.io/soulmuzik/` after the first
deployment.

The application form opens WhatsApp with the entered name, phone, product and
optional note. A live internet connection is required for the Google Maps
embed and Instagram link.
