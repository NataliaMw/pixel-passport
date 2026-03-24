# Pixel Passport

An interactive travel map built with Next.js, D3.js, and Tailwind CSS. Track the countries you've visited on a stunning dark-themed world map, view your travel statistics, and generate shareable summary cards.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![D3.js](https://img.shields.io/badge/D3.js-7-orange?style=flat-square&logo=d3.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)

## Features

- **Interactive World Map** - Click any country to toggle its visited status. Countries light up in emerald with a glow effect when marked as visited.
- **Real-time Statistics** - See your total countries visited, percentage of the world explored, and a breakdown by continent with progress bars.
- **Shareable Card** - Generate a beautiful PNG summary card showing your travel stats overlaid on a mini world map. Download or copy it to your clipboard.
- **Persistent Storage** - Your travel data is saved to localStorage so it persists across sessions.
- **Dark Theme** - A deep navy/black background with teal and emerald accents for a premium feel.
- **Responsive Design** - Collapsible sidebar and responsive map that adapts to any screen size.
- **Hover Tooltips** - See country names, continents, and visited status on hover.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Map Rendering | D3.js + TopoJSON |
| Map Data | [world-atlas](https://github.com/topojson/world-atlas) via unpkg CDN |
| Storage | Browser localStorage |

## Project Structure

```
src/
  app/
    layout.tsx        # Root layout with dark theme
    page.tsx          # Main page orchestrating map + sidebar
    globals.css       # Global styles and custom scrollbar
  components/
    WorldMap.tsx      # D3-powered interactive world map
    TravelStats.tsx   # Statistics sidebar with continent breakdowns
    ShareCard.tsx     # Canvas-based shareable image generator
  lib/
    types.ts          # TypeScript types and continent mapping
    storage.ts        # localStorage persistence layer
```

## License

MIT
