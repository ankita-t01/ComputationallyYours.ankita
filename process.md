# How the work is made

## The position
Maya is a contemporary secret messenger who uses abstract artworks to carry information. The compositions keep the message out of plain text while giving its marks and colors a specific role.

## The system in one paragraph
The press takes a situation, a short message, and a seed. It maps the situation to a color family, turns each message character into a fixed code pattern, then draws seeded carrier bands and interference marks around that signal. The same message and seed reproduce the same SVG; changing the seed changes the surrounding composition without changing the signal layer.

## Inputs
- **Situation:** Danger, Steady, Safe, or Caution. This selects a palette.
- **Message:** Up to 32 Unicode code points. The system normalizes the text to NFC and uppercase before encoding.
- **Seed:** A text or numeric value used by the deterministic random generator for carrier and interference marks.

## Rules
1. Every character becomes a 21-bit code point pattern: a short stroke means 1, and an open circle means 0. The code bits are placed left to right in fixed character cells.
2. The situation selects a color family for the composition.
3. The seed changes the fragmented carrier bands, blocks, and specks. It does not change the message pattern.
4. The signal is drawn above the carrier and interference layers so later variation does not remove it.

The character code pattern follows “Every mark must carry intent” and “Every placement must hold meaning.” Seeded carrier and interference variation follows “Variation must never erase the message.” The codebook is written in [system.md](system.md).

## Parameters
The press exposes a situation selector and a message field. The seed field is separate from these controls. Page dimensions and background are set in `config/params.json`.

## Chance
All composition randomness comes from the seeded generator in `press/pen.js`. No randomness is used to choose or alter message characters. A fixed message and seed reproduce the same artwork.

## From screen to material
The SVG uses millimetres for its physical page size and is the preferred large-format print master. The configured page is 44 × 44 inches (1,117.6 × 1,117.6 mm). The PNG control calculates pixel dimensions from that physical size and the selected PPI, and writes the corresponding resolution into the PNG metadata. At 300 PPI this is 13,200 × 13,200 pixels. Browser memory and canvas limits may affect PNG export at that size, so confirm the file in the intended print workflow.

## Reproduction
Use the same situation, message, and seed to reproduce a composition. The batch renderer currently produces seeds 1–20 with the default situation and message.
