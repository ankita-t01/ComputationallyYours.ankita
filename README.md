# Maya · The Signal Press

A contemporary secret messenger uses generative abstract artworks to carry coded information. The work combines color, marks, placement, and seeded variation.

Made for *Computationally Yours: Out of One's Place*, Srishti Manipal Institute, Interim 2026.

**The press:** https://ankita-t01.github.io/ComputationallyYours.ankita/

## The work

The press turns a situation and a short message into an abstract composition. Each character is represented by a stable sequence of marks, while the seed changes the surrounding carrier and interference patterns. A recipient who knows the visual key can read the message from the signal layer.

## Manifesto

See [manifesto.md](manifesto.md).

## How the system works

The settings are in `config/params.json`. `src/system.js` draws the artwork in millimetres using the seeded random generator in `press/pen.js`. The message marks do not depend on the seed, so changing seeds varies the composition without changing the encoded text. The codebook and drawing rules are described in [system.md](system.md) and [process.md](process.md).

## Parameters

| Parameter | What it controls | Range | The identity's reason |
| --- | --- | --- | --- |
| Situation | Selects the color family | Danger, Steady, Safe, Caution | Color signals the situation |
| Message | Text encoded into signal marks | Up to 32 Unicode code points | The marks carry information without printing plain text |
| Seed | Changes carrier and interference marks | Any entered seed | Reproduce a composition or explore a variation |

## Run it

Open the press link above. For local development, serve this folder over HTTP and open `index.html`; browser modules and configuration are loaded with `fetch`.

To render the default message and situation for seeds 1–20, run:

```sh
node press/render.mjs 1-20
```

The batch renderer writes SVG files to `outputs/digital/`. The web press exports SVG at the configured page size and PNG at the selected PPI. The current page is 44 × 44 inches; at 300 PPI the PNG is 13,200 × 13,200 pixels. Use the SVG as the preferred large-format print master. Large PNG exports depend on available browser memory and canvas limits.

## Files

- `manifesto.md`, `identity.md`, `references.md`: identity and research
- `config/params.json`, `src/system.js`: artwork inputs and drawing rules
- `press/`: interface, SVG engine and batch renderer
- `system.md`, `process.md`: encoding key and system explanation
- `outputs/`: exported digital and production artworks
