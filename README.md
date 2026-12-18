# 🌿 Habit & Sleep & Water Tracker

A single-page habit, sleep, water and fasting tracker. No build step, no backend, no account. Everything runs in the browser and your data stays on your device (localStorage). 🔒

## ✨ Features
- ✅ Daily habits (tap: done, skipped, clear) with a water glass counter
- ⏳ **Fasting (16:8)**: a "Fast 16 hours" habit row plus a Fasting card on the Sleep tab. Enter your dinner time (default 9:30 PM) and the 16 hour fast counts down automatically, repeats every night and keeps a 7 night history
- ⏳ On the fasting habit row, **+** fills the capsule (1 hour more fasted) and **−** drains it; end a fast early (for example after 10 hours) with **End fast** on the Fasting card in the Sleep tab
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
├── 🎨 style.css               Styles, light/dark colours, fasting card
├── 🧠 script.js               App logic: habits, wheel, stats, sleep, fasting, reports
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
| `script.js` | All app logic, the wheel, stats, fasting and the PDF reports |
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
   - `#sleep` 🌙 Fasting card, sleep, daily steps and water
4. 👆 **Every tap changes `S`, saves it to localStorage and redraws the view.** There is no server, so nothing is ever uploaded.
5. ⏳ **Fasting:** the dinner time you enter becomes the start of the fast. A timer ticks every second and works out the elapsed and remaining time from the real clock, so it keeps counting correctly even if you close the app. When 16 hours pass, the fast is logged as hours fasted for that day, and the "Fast 16 hours" habit turns done. If "Repeat every night" is on, the next fast starts by itself at your dinner time.
6. 📄 **Reports and plans** are built in the browser with jsPDF (loaded from a CDN, so the first load needs internet) and downloaded straight to your device.
7. 📴 **Offline and install:** `install.js` registers `sw.js`, which caches the app files so it opens without internet. `manifest.webmanifest` lets you add it to your phone's home screen. Bump `VERSION` in `sw.js` whenever you change any file so phones pick up the update.
8. 🚀 **Hosting:** `.github/workflows/static.yml` publishes the folder to GitHub Pages on every push to `main`.

## ▶️ Run it
Open `index.html` in a browser, or host the folder on GitHub Pages (Settings > Pages > Source: GitHub Actions). 🌍

PDF reports use jsPDF from cdnjs, so the first load needs internet.

`All in one PDF` (Download > All) puts the daily, weekly, monthly and custom reports in a single PDF.
