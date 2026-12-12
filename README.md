# Soul Müzik – web sitesi

Soul Müzik Sanat Atölyesi için statik web sitesi. Ana sayfa `index.html`,
mağaza/satış sayfası `satis.html`. Site; enstrüman satışı, Instagram bağlantısı,
Google Maps konumu ve WhatsApp iletişim formu içerir.

## Contents

- `index.html` — the home page (production page name). It is an exported
  Design Component: an `<x-dc>` template + a small logic class. The values
  live in its inline `style="…"` attributes and the `<helmet><style>` block.
- `satis.html` — the store/sales page for pianos, guitars, violins and other
  instruments.
- `gorseller/` — product and store images used by the sales page:
  - `satis-hero.jpg` (4:5)
  - `satis-piyano.jpg` (4:3)
  - `satis-gitar.jpg` (4:3)
  - `satis-keman.jpg` (4:3)
  - `satis-magaza.jpg` (16:9)
  The matching `-480.jpg` and `-640.jpg` files serve smaller screens via `srcset`.
- `support.js`, `vendor/` — what the pages need to run in a browser; not part
  of the design.

## Google Fonts

Packed under `vendor/google-fonts/`, with their licenses in `LICENSES.txt` there: Inter, Space Grotesk.

## Viewing

Extract the .zip, then double-click `index.html`. What it links on the web
loads only while online. Files ending in .jsx need a compiler from the web, so
parts of the page built from them work only while online.

Opened that way, the page shows the design as it was exported. If part of it
stays blank, it may load module scripts, a script over 2 MB, or files of its
own. To see those, or your own edits to these files, open it through a local
web server: for example, run `python3 -I -m http.server --bind localhost` in
this folder and open http://localhost:8000/.

## Publishing

This is a static site. For GitHub Pages, open the repository settings, go to
**Pages**, choose **Deploy from a branch**, then select **main** and **/(root)**.
The included `.nojekyll` file keeps the folder structure intact. The site will
be available at `https://tunckurtuncu.github.io/soulmuzik/` after the first
deployment.

The application form opens WhatsApp with the entered name, phone, product and
optional note. A live internet connection is required for the Google Maps
embed and Instagram link.
