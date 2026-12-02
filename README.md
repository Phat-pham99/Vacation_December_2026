# Đà Lạt · 17–20.12.2026

An interactive bilingual travel planner for two. Vite, React and TypeScript. Static frontend only: no backend, database, authentication service or runtime API.

## Development

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open Vite's URL with `/Vacation_December_2026/`.

```sh
npm test
npm run build
npm run preview
```

## Features

- Vietnamese / English; light / dark theme; reduced-motion support.
- Four-day timeline and itinerary table, search, category filters and Google Maps links.
- December calendar, preparation dates and a four-day hourly calendar.
- Afternoon / night return switch with next-day arrival for the night bus.
- Completion, booking statuses and packing checklist with cat illustrations and original meme captions.
- Original budget ranges, midpoint, actual spending, adjustable reserve, forecast and VND 12 million target.
- Local browser storage, validated JSON import/export and UTF-8 CSV budget export.

The itinerary is fixed. Only statuses, actual costs, reserve and preferences are editable. Empty actual fields are unrecorded; zero is explicitly recorded. Variance compares recorded items only. Forecast substitutes midpoint estimates for unrecorded categories, then adds reserve. All prices are for two people and are estimates, not quotes.

## GitHub Pages

Repository: `Phat-pham99/Vacation_December_2026`.

Expected published URL: https://phat-pham99.github.io/Vacation_December_2026/

1. Open repository **Settings > Pages**, select **GitHub Actions** as Source.
2. Commit the application files and push to `main`. Do not include the private original plan.
3. **Deploy to GitHub Pages** installs dependencies, runs tests, builds and publishes only `dist/`.
4. Check **Actions** for the deployment result. A manual run is also available.

Vite base: `/Vacation_December_2026/`. Update it if the repository is renamed. No path router is used, so refreshing the project URL does not require a server fallback. No custom deployment secrets are needed.

## Privacy And Sources

GitHub Pages is public. The app contains only names, dates, places and non-sensitive planning data. The original `PLAN.md` is preserved locally and ignored by Git because it contains private work and application details. No personal photos, booking references, identity numbers or payment details are included. Check staged files before publishing.

Changes are saved on the current browser/device only, not synchronized. Export JSON to keep a backup or share a snapshot. Import requires confirmation and replaces local state; invalid files leave it unchanged. Exports include statuses and spending, so share deliberately. Map/booking links open third-party websites; Google Fonts provides typography. No live weather/pricing requests are made.

Stay: [Miền Sương Khói, Ngô Thì Sỹ branch](https://miensuongkhoi.com/trang-chu/chi-nhanh-ngo-thi-sy). Views, check-in/out, luggage storage, transport coverage, business hours, flight/bus times, prices and Flower Festival dates must be confirmed directly. Cloud chasing is optional; the stay is not represented as a verified cloud-chasing location.

Photo: [Hồ Xuân Hương](https://commons.wikimedia.org/wiki/File:Ho_Xuan_Huong_-_Huy_Phuong_2.jpg), **Trần Huy Phương**, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Resized to 1920px by Wikimedia; display crop. The image remains under CC BY-SA 3.0 and does not depict the homestay. Cats use Lucide icons; meme captions are original.
