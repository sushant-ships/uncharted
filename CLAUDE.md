# Uncharted demo site

Class prototype for ENTR 200 (UMBC), Team D: Stuthi, Frankie, Sushant, Ini. Final pitch is Dec 9, 2026.
Uncharted is a surprise-trip company: you pick distance, tier, and limits; the destination stays sealed until departure day.

- Live: https://sushant-ships.github.io/uncharted/ (GitHub Pages, `main` branch, root). Pushing to `main` redeploys in about a minute.
- Restore points: `/v1/index.html` is the first pitch-ready version. `/v2/index.html` is the site as of Dec 1, 2026, before the v3 polish pass (also tagged `v2-restore`). Do not edit either.

## How it is built
- `index.html` is the whole site: one self-contained file (inline CSS and JS, Google Fonts only). It is generated.
- Edit `build/template.html`, then run `node build/build.js` to regenerate `index.html`. Commit both. `python build/build.py` does the same job if Node is not installed.
- `build/map.js` generates `build/map.json` (US map projected around Washington, DC so the distance rings are true circles). Only rerun it if the home city or ring distances change (`cd build && npm install && node map.js`).

## Source of truth for numbers
The team's financial model (Uncharted_Financial_Model.xlsx). The site must match it:
- Home: DC area. Bands: up to 250 mi (3 days, 2 nights), 250 to 750 mi (4 days, 3 nights), 750 to 1,500 mi (5 days, 4 nights).
- Prices per person, two sharing a room. Silver / Gold / Platinum: 589 / 1269 / 2549, 1019 / 1889 / 3619, 1439 / 2489 / 4699.
- Price = cost / (1 - 3% card fee - 25% margin), rounded up to end in 9. Cost inputs are in the `COST` object in the template.
- In the JS these live in `RINGS`, `TIERS`, `PRICE`, `COST`, `DEST`.
- No solo room charge. The team's Canva deck ("Uncharted Final") says revenue is one inclusive price per person per trip, set by tier and distance. The site total is price x travelers, nothing added. Keep the site matching that deck.
- Sample trips: 18 in `DEST`, six per ring. `big: true` marks cities, `big: false` marks small towns, parks, and cabins (half and half). The builder's "Kind of place" choice (`S.place`) filters on it. Each trip has `eats` (three real, long-running restaurants) and may have `stay` (a cabin or inn that replaces the tier hotel wording).
- Home base: Baltimore flies from BWI, every other home from Reagan National (`HOMES`, `AIRPORTS`). Rings are still measured from DC.

## Rules
- Never show a destination name before a trip is sealed. Sample envelopes give clues only. The reveal happens only after "Seal this trip". City Pick (traveler chooses the city) is the one exception.
- The hero map is the one other place names show: hovering or tapping a dot shows that city's name (`#maptip`). It shows the whole pool of places, never which one a trip got. The team asked for this.
- "Build my trip" and "Or surprise me in one tap" both call `resetBuilder()` first, so the builder always starts clean.
- No fake reviews, press logos, or traveler counts. Keep the footer line saying it is a class prototype with no real bookings.
- No em dashes in copy. Plain, short sentences.
- Colors come from CSS tokens in `:root`. `deck` is the default, set with `data-scheme="deck"` on `<html>`. It matches the team's Canva deck (cream, sand, dark teal, coral). A temporary "Colors" picker in the corner switches between seven: `deck`, `tuscan` (Sushant's palette: 264653, 2a9d8f, e9c46a, f4a261, e76f51), `bloom` (off-white, indigo, raspberry, with pastel pink, blue, butter, mint, lavender), `reef` (Sushant's second palette: 001219, 005f73, 0a9396, 94d2bd, e9d8a6, ee9b00, ca6702, bb3e03, ae2012, 9b2226; Sushant asked for the yellows, e9d8a6 and ee9b00, to be left out), `chart` (light), `midnight` (dark), and `evergreen`, and remembers the choice per browser. A link ending in `#deck`, `#tuscan`, `#bloom`, `#reef`, `#chart`, `#midnight`, or `#evergreen` opens that scheme. Once one is chosen, remove the picker. `sunset` and `electric` are still defined as tokens but are not offered.
- The waitlist saves real emails to the Supabase project `uncharted` (table `public.waitlist`, insert only, no public read). `WAITLIST_URL` and `WAITLIST_KEY` in the template hold the endpoint and the publishable key. The success message says it is a class prototype with no real trips. Keep that.
- In the `deck`, `tuscan`, `bloom`, and `reef` schemes only, sections get pastel bands and cards get a thick outline with a hard offset shadow (the block marked "Deck scheme: pastel" at the end of the CSS).
- Avoid generic class names that can collide (a `.route` clash once broke the ticket, and `.band` and `.hint` clashes once hid the labels on the sample envelopes).
- The envelope letter (`#l-name` and friends) is only filled once a trip is sealed. Keep it that way so the name is never in the page early.
- Changing the ring, or any price cell, after sealing unseals the trip (`unseal()`). A sealed trip never changes destination silently.

## Invented features the team still needs to confirm
Trusted contact, one free swap, pay in 4, gift flow, 24-hour sealed proposal, 14-day cancellation, the eighteen sample destinations, itineraries, and restaurant picks (check the restaurants are still open before a real launch), the three clues per destination (`c1`, `clue`, `c3` in `DEST`), "4 minutes" to build a trip.
