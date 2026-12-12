# Pixel Passport

A dark world map where you click the countries you have been to.

![A dark world map with fourteen countries lit in green and a sidebar with totals and a list per continent](./docs/screenshot.png)

Live: https://nataliamw.github.io/pixel-passport/

Click a country to mark it visited. The sidebar counts countries, the share of the world and a breakdown by continent. When you are done, the Share button draws a 1200x630 card you can download or copy.

![The share card dialog: "14 Countries Explored, 7.2% of the world" over a mini map](./docs/share-card.png)

## Details

- Your countries are saved in `localStorage`, so they survive a reload. Nothing is sent anywhere.
- The map data is bundled (`world-atlas`, 110m countries), so it works offline and makes no requests to other sites.
- The percentage divides by 195 countries. Some map shapes, like Antarctica, count as places you can mark but are not in that 195.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm test`, `npm run lint`, `npm run build` (static export into `out/`).

The screenshots show a sample set of countries picked by a script, not a real travel history.

## What I would do next

Add a date to each country so the share card can say when, not only where.

Built by Natalia Mawyin in Guayaquil.

## License

MIT
