# System

## Inputs

The press uses a situation, a message of up to 32 Unicode code points, and a seed. The situation selects one of four color families. The message is normalized to NFC and converted to uppercase before drawing.

## Signal key

Each character is encoded as its Unicode code point in 21 bits, read least-significant bit first:

- A short vertical stroke means **1**.
- An open circle means **0**.
- Each character occupies one horizontal cell.
- Cells run from left to right. The signal follows a shallow wave; its position is fixed by the number and order of characters.
- A larger geometric mark anchors each character cell. The binary marks carry the code point.

To read the text, identify the 21-mark cluster in each cell, record strokes as 1 and circles as 0 from left to right, then convert the 21-bit value to a Unicode character. Apply the same uppercase and NFC convention. The situation palette is a separate signal and may be visible to a viewer who recognizes its color key.

## Seed and variation

The seed controls the carrier bands, color blocks, and interference specks. The signal cells do not use random values, so the same message remains encoded across seeds. Reusing the situation, message, and seed reproduces the same composition.

## Output

The renderer creates SVG in millimetres. The web press exports the complete artwork with its configured background. PNG export converts the same SVG to pixels at the selected PPI and writes the PPI into the PNG resolution metadata. The configured print page is 1,117.6 × 1,117.6 mm, equal to 44 × 44 inches.
