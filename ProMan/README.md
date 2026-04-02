# ProMan — Personal Portfolio (Static HTML/CSS/JS)

A static personal portfolio website built with Bootstrap, Font Awesome, and a few small JS libraries (WOW, Isotope, Owl Carousel, Lightbox). This repository contains the template and assets for Prince Larbi Wireko's personal portfolio.

## What this project contains

- `index.html` — main site HTML
- `css/` — Bootstrap and custom styles (`style.css`)
- `js/` — page scripts (`main.js`) and third-party libs
- `img/` — images, videos and other media assets
- `lib/` — third-party library sources (animate, lightbox, owlcarousel, etc.)
- `LICENSE.txt` — project license

## Quick preview (local)

This is a static site. The simplest way to preview it is to open `index.html` in your browser, but running a local web server is recommended so relative paths and some browser behaviors work correctly.

Using PowerShell (if you have Python installed):

```powershell
# From the repository root (c:\Users\princ\Downloads\ProMan\ProMan)
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

If you prefer Node.js, you can install a simple server like `serve`:

```powershell
npm install -g serve
serve -s . -l 8000
```

## Video modal behavior and Loom links

The site uses a modal iframe to play videos (see `js/main.js`). A few important notes:

- Local mp4 files (placed in `img/`) are embedded into the modal and autoplay when the modal opens.
- Loom "share" links cannot be framed (Loom sets `X-Frame-Options: deny`). The site detects Loom share URLs and opens Loom's embed URL in a new browser tab instead of trying to show it in the modal to avoid the browser frame refusal error.
  - If you want to add a Loom video, set the button's `data-src` to the Loom share URL (e.g. `https://www.loom.com/share/<id>`). The script will open `https://www.loom.com/embed/<id>` in a new tab.
- For best results, avoid spaces in media filenames; this repo already renames `Chat App REact.mp4` → `Chat-App-React.mp4` and `main.js` uses `encodeURI` defensively.

If you'd prefer a different UX (for example, showing an in-modal message with a link to open Loom instead of opening a new tab), I can update the modal behavior accordingly.

## How to add a new project video

1. Put the video file in `img/` (recommended: use kebab-case filenames, e.g. `project-demo.mp4`).
2. Add a portfolio item in `index.html` with a `.btn-play` button and `data-src` pointing to the video path, e.g.:

```html
<button
  type="button"
  class="btn btn-play btn-lg-square btn-outline-secondary"
  data-src="img/project-demo.mp4"
  data-bs-toggle="modal"
  data-bs-target="#videoModal"
>
  <i class="fas fa-eye"></i>
</button>
```

Or, provide a Loom share link in `data-src` and the site will open the embed in a new tab (see above).

## Accessibility & Styling

- Buttons and icons have `aria-label` and `aria-hidden` where appropriate. The site uses Bootstrap utilities and a small custom CSS file (`css/style.css`) for layout and visual polish.
- If you want larger or more prominent icons, edit `.btn-play i` in `css/style.css`.

## Development notes

- Main script: `js/main.js` — handles typed text, navbar scroll, video modal handling, isotope filtering, and testimonial carousel.
- If you add new third-party libs, place them under `lib/` and reference them from `index.html`.

## Troubleshooting

- "Refused to display ... in a frame because it set 'X-Frame-Options' to 'deny'": this happens when trying to load Loom share URLs directly into an iframe. The code opens Loom embeds in a new tab instead.
- If icons don't show, ensure the Font Awesome CSS is loaded (the template uses CDN links in `index.html`). Hard-refresh (Ctrl+F5) to clear cached assets.

## Contributing

Feel free to open issues or submit PRs. Small improvements I'd welcome:

- Replace any leftover absolute Windows paths with relative paths
- Normalize icon classes to `fas`/`far` consistently (Font Awesome version dependent)
- Add a tiny CI check that validates there are no absolute paths in `index.html`

## License

See `LICENSE.txt` in the repository root.

## Contact

For quick questions, contact via email in the site footer (or open an issue in this repository).
