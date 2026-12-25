# Uncharted

A website prototype for a surprise-trip company. You pick how far to go, a price tier and your limits. The destination stays sealed until departure day.

**[Try it](https://sushant-ships.github.io/uncharted/)**

Made for ENTR 200 at UMBC in Fall 2026, as part of a four-person team. This is a class prototype. There are no real bookings or payments.

## What's in it

- **A map built around Washington, DC.** The US map is projected from the city, so the 250, 750 and 1,500 mile rings are true circles.
- **A trip builder.** Distance, tier, home city and kind of place, with prices that match the team's financial model.
- **A sealed destination.** You only get clues until you seal the trip. If you change the distance afterwards, the trip unseals, so a sealed trip never switches cities without telling you.

## How it's built

- One self-contained page of HTML, CSS and JavaScript, generated from `build/template.html` by `node build/build.js`
- The map comes from `build/map.js`, which uses d3-geo and TopoJSON
- The waitlist form is set up to save to Supabase

Built with AI coding tools (Claude Code).
