# Tasarım 2 · Editoryal — design reference

This is a design mockup created in a visual design tool, exported as a
standalone page. Treat it as a REFERENCE MOCKUP, not production code:
the markup and inline styles carry the design's precise values — colors,
font sizes, spacing, radii, shadows, layout — which an implementation
should replicate faithfully in its own components and styling system
rather than copy wholesale.

## Contents

- `index.html` — the home page (production page name). It is an exported
  Design Component: an `<x-dc>` template + a small logic class. The values
  live in its inline `style="…"` attributes and the `<helmet><style>` block.
- `dersler.html` — the Soul Akademi lesson detail page, using the same
  design language. Lesson images and filenames are described in
  `gorseller/OKUBENI.txt`.
- `Tasarim2.dc.html`, `Dersler.dc.html` — legacy URLs that redirect to
  `index.html` and `dersler.html` so old links keep working.
- `gorseller/` — lesson images used by the lesson page.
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
