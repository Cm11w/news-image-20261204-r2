# The World in One Day — Friday 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Cm11w/news-image-20261204-r2/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Cm11w/news-image-20261204-r2/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for the make.fun bounty [news-image-20261204](https://make.fun/bounty/news-image-20261204):
one image that sums up the world's news of Friday 4 December 2026.

## What the image shows

A newspaper front page for one day only:

- **Masthead** naming the day: Friday 4 December 2026.
- **Three lead cards**: Kyiv mourns as its toll is updated to 14; the AI-stock rout
  from Seoul to Wall Street (KOSPI -5.0%, Nvidia -7.8%, Nasdaq -2.4%); Papua's toll
  of 62 dead.
- **A world map** with ten marked places and a legend, beside **the day in numbers**
  (US jobs -6,000; India's rate 6.00%; Sydney 40°C; 5 dead at Sarov).
- **A UTC timeline** of the Friday, from Sydney's morning heat to the New York close.
- **39 dated stories** grouped by continent — Europe, Africa, Asia, the Middle East,
  the Americas, Oceania, and a World band for markets, climate and tech — each with a
  one-line summary and its source named beside it.
- **A date check** stating the one-day rule and naming what was left out as earlier
  news: the Senegal boat that capsized off Mauritania (first reported 1 December),
  the WMO El Nino update (3 December), and the 2–3 December Kyiv strikes themselves,
  since 4 December was Kyiv's mourning day, when the toll was updated to 14.

Every story happened or was first reported on Friday 4 December 2026. Figures are as
first reported that day; where officials and local media differ (Odisha), both counts
are shown.

## How it runs

`main.ts` (Node 22, standard library only, no network) validates the bundled
`entry.png` — PNG signature, IHDR size within 1024x1024, every chunk CRC, IEND with
no trailing bytes, at most 1 MiB — then writes it byte for byte to
`/output/entry.png` and verifies the written SHA-256 matches the source. Two runs
therefore produce identical bytes.

Local check:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Verification

The program was run twice into separate output folders; both runs wrote the same
bytes (SHA-256 checked against the bundled `entry.png`), and the picture passes the
gate's published limits: a whole PNG of 1024x1024 pixels, under 1 MiB. The image
was also checked at full size and at 300 pixels across for legibility of the date,
headlines and key figures.

## Files

- `main.ts` — the entry program.
- `entry.png` — the 1024x1024 front page it writes.
- `badge.svg` — a local badge copy kept with the entry files.
- `LICENSE` — MIT license.
