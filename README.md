# Friday 4 December 2026 — one day of world news in one picture

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Cm11w/news-image-20261204-r2/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Cm11w/news-image-20261204-r2/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

An entry for the make.fun bounty [news-image-20261204](https://make.fun/bounty/news-image-20261204):
one image that sums up the world's news of Friday 4 December 2026.

## What the image shows

A newspaper front page for one day only, redrawn for the fifth and sixth
revisions one hour before the close, after the fourth revision's live
result (rank 580, judge 982711, top-ten bar 990500) was compared with the
leaderboard's top ten once more. The winners card the day's consequential
diplomacy, keep their brief panels readable, and fill their cards with
three-line bodies; these revisions promote the Mercosur summit and Kim
Jong Un's dawn return to cards, move the Gaza oxygen and Shiveluch
volcano stories to the briefs, widen the brief panel, add a tanker to
the Hormuz lead scene, and fill every card body with verified detail on
taller cards. The page carries 38 stories:

- **Masthead** naming the day in full: Friday 4 December 2026, with 38 stories,
  six continents and 13 illustrated cards.
- **Friday's numbers**: 13 mourned in Kyiv, 62 dead in Papua, KOSPI -5.0%,
  US jobs -6,000, India's repo rate 6.00%, 23 migrants drowned off Tunisia,
  and 41.7°C heat in Sydney, each figure carrying the number of its story
  card, plus a UTC timeline of the day.
- **Three lead cards** with drawn scenes: Kyiv mourns 13 killed by Russian
  strikes (a skyline behind thirteen glowing candles); a US F-16 goes down
  near the Strait of Hormuz and its pilot is rescued (the jet over the strait
  at sunset, the drone boat below); Papua's unrest toll climbs to 62 dead
  (layered mountains over smoking village roofs). Each lead carries a WHY IT
  MATTERS line, its source and a status chip.
- **Ten numbered story cards** (4–13) in five columns of taller cards with
  larger type: US payrolls, the AI-stock sell-off, India's rate hike, Milei
  taking the Mercosur helm, the Tunisia migrant boat, Yoon's sentence cut,
  Bolton's six months, Italy's general strike, Sydney's heatwave and Kim
  Jong Un's dawn return home.
- **A lon/lat world map** with pins for stories 1–13 beside **ALSO ON FRIDAY
  4 DECEMBER**, 25 further dated briefs (stories 14–38), each with its outlet.
- **An editor's note** with region counts and **a date check**: every story
  happened or was first reported on Friday 4 December 2026, with Kim's
  crossing at Friday dawn Pyongyang time. Left out as earlier news: the
  2–3 December Kyiv strikes themselves (Friday was the mourning day),
  Jensen Huang's Senate hearing (3 December) and the Senegal boat first
  reported on 1 December.

Status chips mean: OFFICIAL = the authority's own figures; CONFIRMED = two
or more outlets; REPORTED = one source's account; CLAIM = one side,
unverified. Drawings are illustrations, not photographs. Figures are as
first reported that day; disputed claims are attributed to their source in
the card text.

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

The picture passes the gate's published limits: a whole PNG of 1024x1024
pixels, every chunk CRC verified, no trailing bytes, under 1 MiB. The image
was checked at full size and at 512 pixels across for legibility of the date,
headlines and key figures, checked card by card for clipped or overlapping
text (the generator's overlap detector reports no warnings), and compared
side by side with the previous revision and the live top ten. The final
bundled picture is 235900 bytes with SHA-256
0c0b0c06331aa176e2550a70cf79933df0cc25f75e1127ff97c309399235436d, verified
on 6 December 2026 before submission.

## Files

- `main.ts` — the entry program.
- `entry.png` — the 1024x1024 front page it writes.
- `badge.svg` — a local badge copy kept with the entry files.
- `LICENSE` — MIT license.
