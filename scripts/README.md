# Demo recording

Automated highlights reel for UbuntuWeb OS (~17s).

**Requirements:** Node.js, Playwright (`npm install playwright && npx playwright install chromium`), local server on port 8765.

```bash
python3 -m http.server 8765 --directory ..
./scripts/record-demo.sh   # headed, for screen capture on DISPLAY :1
node scripts/demo-record.mjs   # same flow; use Playwright `recordVideo` for viewport-only capture
```

**Highlights shown:** boot → login → Terminal (`neofetch`) → Activities → System Monitor → Settings (purple accent) → Files.
