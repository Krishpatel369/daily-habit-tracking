# 🌿 Habit & Sleep & Water Tracker

A single-page habit, sleep and water tracker. No build step, no backend, no account. Everything runs in the browser and your data stays on your device (localStorage). 🔒

## ✨ Features
- ✅ Daily habits (tap: done, skipped, clear) with a water glass counter
- 💧 Water, 👟 steps and 🌙 sleep habits with progress bars and − / + buttons
- 🎡 Habit wheel for the month, 📊 stats, weekly chart, 🔥 streaks and milestones
- 😴 Sleep (bedtime and wake up) and daily steps
- ◀️▶️ Month arrows on the wheel and stats to browse earlier months
- 🖼️ Tap the logo in the title to change it (also used on the PDF reports and plans)
- ✏️ Edit (✎) to rename, reorder or delete habits
- 🔄 Restart button: clear this month, erase history, restore the Nov & Dec 2026 data, or undo
- 📅 Pick any past date to log or fix
- 📄 PDF and CSV downloads: Daily, Weekly, Monthly, Custom, Today sheet
- 🖨️ Printable 30-day plans: Grid or Circle, Colour or Black & white
- 🌗 Light and dark theme, works offline 📴 and can be installed on a phone 📱

## 🗂️ File structure
```
daily-habit-tracking-main/
├── 📄 index.html              Page structure (header, 3 views, bottom dock)
├── 🎨 style.css               Styles, light/dark colours
├── 🧠 script.js               App logic: habits, wheel, stats, sleep, reports
├── 🗃️ data.js                 Default data (Nov and Dec 2026), loaded on first run
├── 🖨️ plan.js                 Printable 30-day plans (PDF)
├── 📲 install.js              Service worker registration + Install button
├── 📴 sw.js                   Offline cache (change VERSION when you edit files)
├── 📋 manifest.webmanifest    Home-screen install settings
├── 🖼️ favicon.svg, logo.svg, logo.png   Logo files
├── 📁 icons/                  App icons (192, 512, maskable, Apple touch)
├── 📁 .github/workflows/
│   └── static.yml             Deploys the site to GitHub Pages on every push
└── 📖 README.md               This file
```

| File | What it does |
| --- | --- |
| `index.html` | Page structure: header, the three views (Today, Stats, Sleep) and the bottom dock |
| `style.css` | Styles and light/dark colours |
| `script.js` | All app logic, the wheel, stats and the PDF reports |
| `data.js` | Default data (Nov and Dec 2026) loaded on first run; only fills days that are empty |
| `plan.js` | Printable 30-day plans |
| `install.js` | Service worker registration and the Install button |
| `sw.js` | Offline cache (change `VERSION` when you edit files) |
| `manifest.webmanifest`, `icons/` | Home-screen install settings and icons |
| `favicon.svg`, `logo.svg`, `logo.png` | Logo files |
| `.github/workflows/static.yml` | Deploys the site to GitHub Pages on every push to `main` |

## ⚙️ How the website works
1. 🌐 **The browser opens `index.html`.** It loads `style.css`, then the scripts in this order: `data.js`, `script.js`, `plan.js`, `install.js`.
2. 💾 **Your data is loaded** from the browser's localStorage (key `habitfolio-v2`) into one object, `S`. On the very first run, `data.js` fills in the default Nov and Dec 2026 days.
3. 🖥️ **Three views, one page.** The bottom dock switches between them using the URL hash:
   - `#today` ✅ Daily habits, habit wheel, goals, contract and reward
   - `#stats` 📊 Completion rate, weekly rings, streaks
   - `#sleep` 🌙 Sleep, daily steps and water
4. 👆 **Every tap changes `S`, saves it to localStorage and redraws the view.** There is no server, so nothing is ever uploaded.
5. 📄 **Reports and plans** are built in the browser with jsPDF (loaded from a CDN, so the first load needs internet) and downloaded straight to your device.
6. 📴 **Offline and install:** `install.js` registers `sw.js`, which caches the app files so it opens without internet. `manifest.webmanifest` lets you add it to your phone's home screen. Bump `VERSION` in `sw.js` whenever you change any file so phones pick up the update.
7. 🚀 **Hosting:** `.github/workflows/static.yml` publishes the folder to GitHub Pages on every push to `main`.

## ▶️ Run it
Open `index.html` in a browser, or host the folder on GitHub Pages (Settings > Pages > Source: GitHub Actions). 🌍

PDF reports use jsPDF from cdnjs, so the first load needs internet.

`All in one PDF` (Download > All) puts the daily, weekly, monthly and custom reports in a single PDF.
