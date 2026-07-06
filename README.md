# 7-Day Reboot Tracker

A lightweight, client-side web app for tracking **Gustavo's 7-Day Reboot, Reset & Detox Program — "The Power of Us"** (a low-fat, whole-food, plant-based week). Vanilla HTML/CSS/JavaScript, **zero dependencies**, with all progress saved in your browser's `localStorage`.

> Unofficial personal companion tracker. Program concept, recipes, and materials belong to their respective owners (Gustavo Tolosa / Katherine Lawrence / Food Saved Me Institute — see [plantemus.com](https://plantemus.com)). This repository is a self-tracking tool, not official program content.

## Features

- **Daily view** — meal plan (choose-one options with recipe links), program-rule checklist, food journal, morning weigh-in, and notes for the Prep day + Days 1–7
- **Recipes** — searchable reference across Breakfast, Soups, Salads, Mains, Snacks, and Basics
- **Shopping & Prep** — grocery and prep-ahead lists
- **Guide** — WFPB rules, greens list, and the "Beauty & The Feast" skin-health reference
- **Progress** — completion stats and a weight-trend chart
- Twice-daily live-session reminders, special-day banners (Veggie Day, 80/20, fasting), and custom habit tracking

## Run locally

No build step. Any static file server works:

```bash
python3 -m http.server 8123
# then open http://localhost:8123
```

Or just open `index.html` directly in a browser.

## Structure

- `index.html` — app shell (fixed header, 5 views)
- `data.js` — all program content (meal plan, recipes, guide, shopping)
- `app.js` — application logic and rendering
- `style.css` — theming and layout

## Data & privacy

Everything you enter stays in your browser (`localStorage` key `plantemus-tracker`). Nothing is sent anywhere. Use **Progress → Export** to download your data as JSON.
