# Muhammad Atif Khan — AI Engineer Portfolio

A premium, responsive one-page portfolio website built with **pure HTML5, CSS3,
JavaScript (ES6+), Bootstrap 5, Bootstrap Icons, and AOS**. It is a static site —
no build system, no backend, no framework.

## ⚠️ Important: Serve over HTTP (do not open `index.html` via `file://`)

The site uses **ES Modules** (`<script type="module">`). Opening the file directly
(`file://...`) blocks these modules with a CORS error, so **you must run a local HTTP
server**. Use either method below.

## Option A — VS Code Live Server (recommended)

1. Open the project folder in **VS Code**.
2. Install the recommended extension (VS Code will prompt, or install manually):
   [Live Server — ritwickdey.LiveServer](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
3. Right-click **`portfolio/index.html`** → **"Open with Live Server"**.

   The site loads at: **http://localhost:5500**

   > The `.vscode/settings.json` already sets Live Server to use port `5500` and the
   > `portfolio/` folder as root, so paths resolve exactly as in production.

## Option B — Python HTTP Server

With Python 3 installed, from the project root:

```bash
cd portfolio
python -m http.server 8000
```

Then open: **http://localhost:8000**

> Keep the terminal open while you work. Press `Ctrl+C` to stop the server.

## Verify it works

- Open the site via `http://localhost:5500` **or** `http://localhost:8000`.
- You should see the Hero section (name, typed role, CTAs, profile image) with **no
  console errors** (F12 → Console).
- All CSS, JavaScript, Bootstrap, Bootstrap Icons, AOS, and Typed.js assets load from
  the local `vendor/` folder — no CDN, no network needed.

## Project structure

```text
portfolio/
├── index.html            # Single page (Hero → About → Skills → Projects →
│                         # Experience → Education → Learning → Contact → Footer)
├── css/                  # style.css, components.css, responsive.css, animations.css
├── js/                   # ES6 modules (main, navigation, scroll, typing,
│                         # animations, contact, utilities)
├── assets/
│   ├── images/           # hero/profile placeholder
│   ├── resume/           # resume PDF (add yours here)
│   └── favicon/          # favicon.ico
└── vendor/               # Bootstrap 5, Bootstrap Icons, AOS, Typed.js (local)
```

## Notes

- **ES Modules are required** for the architecture — they are not removed.
- This is a **pure static site**: no npm, no Vite, no webpack, no build step.
- The real **resume PDF** belongs at `assets/resume/` (see the "Download Resume"
  button target) — until then the button shows a graceful "unavailable" message.
