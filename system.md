# System · Where Signals Flow

## Inputs and constraints
The press takes a situation and a seed. The configured canvas is A4 portrait (210 × 297 mm), with a 12 mm margin and black background. The situation selects a palette; the seed drives reproducible variation.

| Situation | Palette | Final print numbers |
| --- | --- | --- |
| Danger | Red | 001–007 |
| Caution | Yellow | 008–011 |
| Safe | Olive green | 012–016 |
| Steady | Tan | 017–020 |

## Generative rules
1. Select the palette for the situation.
2. Generate five to eight curved bands of geometric fragments. Seeded variation controls their position, spacing, curvature, density and omissions.
3. Use six mark types: filled rectangles, outlined rectangles, paired rectangles, crosses, circles and diagonal crosses.
4. Add 28 short rectangular accents.
5. Select an internal phrase from the situation's phrase list. Character values influence mark positions, sizes, types and colours; four low-order bits per character produce short strokes or circles. No plaintext is drawn.
6. Add 220 sparse texture strokes.

The same seed and settings reproduce the same composition. The situation remains fixed when the seed changes; the internal phrase may change. Not every mark individually represents a recoverable message.

## Decoding layer
The 20 selected artworks are registered as MindAR image targets. The separate browser decoder uses A-Frame and image recognition to display an assigned message and category when a target is found, and hides it when tracking is lost. The final print numbering is mapped to the original compiled target order.

The 20 exhibition messages are distinct from the internal phrases used by the generator. The decoder retrieves associated text; it does not reconstruct text from individual marks. This is a fictional visual communication system, not encryption or access control.

## Outputs and implementation
The press supports SVG and PNG exports and a twenty-seed contact sheet. Final production consists of 20 A4 portrait PNG artworks at approximately 300 PPI.

- [Generative rules](src/system.js)
- [Parameters](config/params.json)
- [Rendering engine](press/core.js)
- [Interactive controls](press/press.js)
- [Decoder source](https://github.com/ankita-t01/Maya-decoder)
- [Live decoder](https://ankita-t01.github.io/Maya-decoder/)
