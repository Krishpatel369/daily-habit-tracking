# Habit & Sleep & Water Tracker

A single-page habit, sleep and water tracker. No build step, no backend, no account. Everything runs in the browser and your data stays on your device (localStorage).

## Features
- Daily habits (tap: done, skipped, clear) with a water glass counter
- Habit wheel for the month, stats, weekly chart, streaks and milestones
- Sleep (bedtime and wake up) and daily steps
- Month arrows on the wheel and stats to browse earlier months
- Tap the logo in the title to change it (also used on the PDF reports and plans)
- Edit (✎) to rename or delete habits
- Restart button: clear this month, erase history, restore the Nov & Dec 2026 data, or undo
- Pick any past date to log or fix
- PDF and CSV downloads: Daily, Weekly, Monthly, Custom, Today sheet
- Printable 30-day plans: Grid or Circle, Colour or Black & white
- Light and dark theme, works offline and can be installed on a phone

## Files
| File | What it does |
| --- | --- |
| `index.html` | Page structure |
| `style.css` | Styles and light/dark colours |
| `script.js` | App logic, wheel, stats and the PDF reports |
| `data.js` | Default data (Nov and Dec 2026) loaded on first run; only fills days that are empty |
| `plan.js` | Printable 30-day plans |
| `install.js` | Service worker registration and the Install button |
| `sw.js` | Offline cache (change `VERSION` when you edit files) |
| `manifest.webmanifest`, `icons/` | Home-screen install settings and icons |
| `favicon.svg`, `logo.svg`, `logo.png` | Logo files |
| `.github/workflows/pages.yml` | Deploys the site to GitHub Pages on every push to `main` |

## Run it
Open `index.html` in a browser, or host the folder on GitHub Pages (Settings > Pages > Source: GitHub Actions).

PDF reports use jsPDF from cdnjs, so the first load needs internet.

`All in one PDF` (Download > All) puts the daily, weekly, monthly and custom reports in a single PDF.
