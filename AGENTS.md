# AGENTS.md

## Cursor Cloud specific instructions

### Product

**UbuntuWeb OS** is a single-file static web app ([`webos.html`](webos.html)): a browser-only Ubuntu/GNOME-style desktop with boot splash, login, window manager, and 15 apps. There are **no** `package.json`, Docker services, databases, or build step. See [README.md](README.md) for features and shortcuts.

### Dependencies

Nothing to install. The only runtime requirement is a modern browser (Chrome/Chromium recommended).

### Running locally

1. From the repo root, serve static files (HTTP is preferred over `file://` for consistent browser behavior):

   ```bash
   python3 -m http.server 8080
   ```

2. Open `http://127.0.0.1:8080/webos.html` in Chrome/Chromium.

3. At the login screen, press **Enter** (no password).

4. Use **Ctrl+Alt+T** to open the in-app Terminal (not the host shell). Commands like `echo test`, `neofetch`, and `help` run in the simulated filesystem inside the page.

### Lint / test / build

| Task   | Status |
|--------|--------|
| Lint   | Not configured in this repo |
| Tests  | Not configured; manual browser verification |
| Build  | None — edit `webos.html` directly |

### Gotchas

- **Google Fonts** load from the network for Ubuntu typography; offline use falls back to system fonts.
- **Camera** needs `getUserMedia` permission; **Firefox** app iframes may block many external sites (expected).
- Persistence uses **`localStorage`**; reset via Settings → Users → Reset OS.
- If a dev server was started in a previous session, check port **8080** before starting another `http.server`.
