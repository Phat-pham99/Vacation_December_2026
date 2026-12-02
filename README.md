# Đà Lạt · 16–20.12.2026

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
- Three days exploring and two nights at homestays, with departure on 16 December and return on the morning of 20 December.
- Timeline and itinerary table, search, category filters and Google Maps links.
- December calendar, preparation dates and a five-date, 24-hour calendar with both overnight buses split across midnight.
- Miền Sương Khói, Thùy Dương, ZooDoo, lakeside walks and cat care from the revised workbook.
- Completion, booking statuses and packing checklist with cat illustrations and original meme captions.
- Itemized VND 5,540,000 estimate, actual spending, adjustable reserve, forecast and VND 6,080,000 target.
- Local browser storage, validated JSON import/export and UTF-8 CSV budget export.

The itinerary is fixed. Only statuses, actual costs, reserve and preferences are editable. Empty actual fields are unrecorded; zero is explicitly recorded. Variance compares recorded items only. Forecast substitutes estimates for unrecorded categories, then adds reserve. Prices are estimates, not quotes; the workbook does not allocate all costs per person. Equal splitting is a reference only.

The detailed workbook rows total VND 5,540,000, while its cover says VND 6,080,000. The app preserves the entered rows, flags that mismatch and uses the cover amount as the budget target. The default 10% reserve produces VND 6,094,000, or VND 14,000 over target. The 300k arrival charge at Miền Sương Khói may duplicate its room charge; it is retained pending confirmation. Thùy Dương's 250k late-checkout surcharge and room use until 23:00 on 19 December are unconfirmed. The calendar's 21:00 return activity includes checkout, station transfer and the overnight journey, not a confirmed 21:00 bus departure.

## GitHub Pages

Repository: `Phat-pham99/Vacation_December_2026`.

Expected published URL: https://phat-pham99.github.io/Vacation_December_2026/

1. Open repository **Settings > Pages**, select **GitHub Actions** as Source.
2. Commit the application files and push to `main`. Do not include the private original plan.
3. **Deploy to GitHub Pages** installs dependencies, runs tests, builds and publishes only `dist/`.
4. Check **Actions** for the deployment result. A manual run is also available.

Vite base: `/Vacation_December_2026/`. Update it if the repository is renamed. No path router is used, so refreshing the project URL does not require a server fallback. No custom deployment secrets are needed.

## Privacy And Sources

GitHub Pages is public. The app contains only names, dates, places and non-sensitive planning data. The original `PLAN.md` and revised workbook under `plan/` are preserved locally and ignored by Git. Home pickup details, private work information, booking references, identity numbers and payment details are not published. User-supplied cat photos are public assets. Check staged files before publishing.

Changes are saved on the current browser/device only, not synchronized. Export JSON to keep a backup or share a snapshot. Import requires confirmation and replaces local state; invalid files leave it unchanged. Exports include statuses and spending, so share deliberately. Map/booking links open third-party websites; Google Fonts provides typography. No live weather/pricing requests are made.

The revised plan uses version 2 snapshots and a separate localStorage key. Version 1 progress and spending remain untouched but are not applied to the changed itinerary; old JSON snapshots are rejected rather than assigning costs or bookings to different activities.

Stays: [Miền Sương Khói, Ngô Thì Sỹ branch](https://miensuongkhoi.com/trang-chu/chi-nhanh-ngo-thi-sy) on 17 December, then Thùy Dương on 18 December. The exact Thùy Dương property is not confirmed; its link is a Maps search, not an official booking page. Confirm checkout times, luggage storage, scooter return, ZooDoo's round-trip shuttle, cat-care billing and opening hours, bus times and all prices directly.

Photo: [Hồ Xuân Hương](https://commons.wikimedia.org/wiki/File:Ho_Xuan_Huong_-_Huy_Phuong_2.jpg), **Trần Huy Phương**, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Resized to 1920px by Wikimedia; display crop. The image remains under CC BY-SA 3.0 and does not depict the homestay. Cat photos were supplied by the user; icons use Lucide and meme captions are original.
