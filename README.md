# Negara dalam Angka — National Statistics Site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Rudhay863/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Rudhay863/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia and nine Asian countries, built for make.fun's "Make the best national statistics site" bounty. Real figures from the World Bank and BPS Statistics Indonesia (2015–2024), hand-drawn SVG charts, and a country explorer that lets visitors search, sort and compare countries side by side.

## What it covers

- **Overview** — Indonesia at a glance: population, GDP, life expectancy and unemployment, with a year selector (2015–2024), a ten-year population chart, a GDP chart with a bar/line toggle, and a GDP-by-sector donut.
- **Population** — age structure, the biggest provinces, and a filterable province table.
- **Economy** — GDP, inflation, unemployment and poverty over ten years, with an indicator selector and a bar/line chart toggle, plus a year-by-year table.
- **Health** — life expectancy trend and a ten-country ranking.
- **Education** — literacy trend and a ten-country ranking.
- **Country explorer** — search, sort and a compare picker (up to three countries) with a comparison chart.
- **Sources & methodology** — where every figure comes from and how it was rounded.

## How to run it

The site is plain static files under `app/` — no build step, no network requests. Serve `app/` with any static server:

```sh
node serve.ts
# then open http://localhost:8080
```

Or serve `app/` with Python, `npx serve`, or any static host. Open `app/index.html` in a desktop browser or on a phone; every page is reached from the navigation, and every control works.

## Figures

All figures are real and rounded, labelled with their year and source on the site: World Bank World Development Indicators and BPS Statistics Indonesia, 2015–2024. See the Sources &amp; methodology page in the site for the full list.

## Build your own entry

https://make.fun/r/xk7vph3j

## License

MIT — see [LICENSE](LICENSE).

---

Entered on [make.fun](https://make.fun/?ref=xk7vph3j&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards.
