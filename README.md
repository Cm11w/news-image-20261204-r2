# Friday 4 December 2026 — one day of world news in one picture

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Cm11w/news-image-20261204-r2/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Cm11w/news-image-20261204-r2/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for the make.fun bounty [news-image-20261204](https://make.fun/bounty/news-image-20261204):
one image that sums up the world's news of Friday 4 December 2026.

## What the image shows

A newspaper front page for one day only, redrawn for the third revision
after the second revision's live result was compared with the leaderboard's
top ten once more:

- **Masthead** naming the day in full: Friday 4 December 2026, with 39 stories,
  six continents and 15 illustrated cards.
- **Friday in numbers**: 13 mourned in Kyiv, 62 dead in Papua, KOSPI -5.0%,
  US jobs -6,000, India's repo rate 6.00%, 23 migrants drowned off Tunisia,
  and 41.7°C heat in Sydney, plus a UTC timeline of the day.
- **Three lead cards** with taller, richer drawn scenes: Kyiv mourns 13
  killed by Russian strikes (a skyline behind thirteen glowing candles); a
  US F-16 goes down near the Strait of Hormuz and its pilot is rescued (the
  jet over the strait at sunset, the drone boat below); Papua's unrest toll
  climbs to 62 dead (layered mountains over smoking village roofs). Each
  lead carries a WHY IT MATTERS line, its source and a status chip.
- **Twelve numbered story cards** (4–15) in four columns of taller cards:
  US payrolls, the AI-stock sell-off, India's rate hike, Gaza hospital
  oxygen, the Tunisia migrant boat, Yoon's sentence cut, Bolton's six
  months, Italy's general strike, Sydney's heatwave, Shiveluch ash, leaflets
  over Havana and the Sarov accident.
- **A bright world map** with pins for stories 1–15 beside **ALSO ON FRIDAY
  4 DECEMBER**, 24 further dated briefs (stories 16–39), each with its outlet.
- **An editor's note and a date check**: every story happened or was first
  reported on Friday 4 December 2026. Left out as earlier news: the 2–3
  December Kyiv strikes themselves (Friday was the mourning day), Jensen
  Huang's Senate hearing (3 December) and the Senegal boat first reported
  on 1 December.

Status chips mean: OFFICIAL = the authority's own figures; CONFIRMED = two
or more outlets; REPORTED = one source's account. Drawings are illustrations,
not photographs. Figures are as first reported that day; disputed claims are
attributed to their source in the card text.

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
was also checked at full size and at 512 pixels across for legibility of the date,
headlines and key figures, and compared side by side with the previous revision.

## Files

- `main.ts` — the entry program.
- `entry.png` — the 1024x1024 front page it writes.
- `badge.svg` — a local badge copy kept with the entry files.
- `LICENSE` — MIT license.
