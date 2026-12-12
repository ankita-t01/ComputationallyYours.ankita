# MAYA — Where Signals Flow

*An interactive computational press that conceals confidential messages within generative abstract compositions.*

Made by Ankita Tadipatri  
Computationally Yours: Out of One's Place  
Srishti Manipal Institute · Interim 2026

**[Interactive Press](https://ankita-t01.github.io/ComputationallyYours.ankita/)** | **[AR Decoder](https://ankita-t01.github.io/Maya-decoder/)**

## The Identity

Maya is a contemporary secret messenger who communicates confidential information through abstract artworks. In a world where information is constantly visible, she conceals meaning within colour, geometric marks, repetition and spatial arrangements.

Her artworks exist simultaneously as visual compositions and instruments of communication. What appears abstract to an ordinary observer becomes a transmission when accessed through her decoder.

## The Work

*Where Signals Flow* is a computational system that generates abstract visual transmissions using geometric symbols, flowing patterns, colour and seeded variation.

The final collection consists of 20 A4 portrait artworks, each associated with a unique confidential message. Through a browser-based AR decoder, viewers can scan the physical artworks using their phones and reveal their concealed messages without installing an application.

## Manifesto

Every mark must carry intent.  
Every placement must hold meaning.  
Variation must never erase the message.  
Nothing must reveal itself at first glance.

Read the complete [manifesto](manifesto.md).

## How the System Works

The interactive press uses seeded procedural generation to create abstract compositions on a black background. Geometric marks are distributed through flowing structures, producing variations in density, placement, scale and rhythm.

The situation parameter determines the colour palette and establishes the category of information being communicated. Changing the seed generates a different composition while retaining the selected situation.

The AR decoder recognises individual artworks through image tracking and reveals their corresponding confidential messages. Together, the press and decoder establish a visual communication system in which information is concealed through abstraction.

## Parameters

| Parameter | Function | Identity's reason |
|---|---|---|
| Situation | Controls the colour palette | Communicates the condition of a transmission |
| Seed | Generates a reproducible composition | Gives each transmission a distinct visual identity |
| Resolution | Controls PNG export resolution | Supports digital viewing and physical production |

## Visual Communication System

| Colour | Situation | Artwork numbers | Quantity |
|---|---|---|---|
| Red | Danger — Critical threat | 001–007 | 7 |
| Yellow | Caution — Potential threat | 008–011 | 4 |
| Olive Green | Safe — Secure conditions | 012–016 | 5 |
| Tan | Steady — Stable conditions | 017–020 | 4 |

Colour establishes the category of information, while each individual composition acts as a recognition key for its associated message.

## The AR Decoder

The decoder extends the computational press into a physical interactive experience.

1. Access the decoder through a web browser.
2. Allow camera access.
3. Point the camera towards a physical Maya artwork.
4. Reveal the associated confidential transmission.

The decoder uses MindAR image recognition and A-Frame. Each of the 20 artworks is registered as an individual image target and associated with a unique message.

No application installation or registration is required.

The messages are concealed through visual abstraction and image-based recognition rather than cryptographic encryption.

**[Access the AR Decoder](https://ankita-t01.github.io/Maya-decoder/)**

**[AR Decoder Source Code](https://github.com/ankita-t01/Maya-decoder)**

## Final Production Outputs

- 20 unique generative artworks
- A4 portrait — 210 × 297 mm
- 300 PPI PNG exports
- Four colour-coded communication categories
- 20 individually associated confidential messages
- Interactive browser-based decoding experience

The production folder contains the final artworks intended for physical printing.

## Run the Press

Open the interactive press, select a situation, choose a seed and generate a composition.

Artworks can be exported in SVG or PNG format. The contact sheet allows multiple seed variations to be explored before selecting a final composition.

## Codebase

| File | Purpose |
|---|---|
| `index.html` | Interactive press interface |
| `src/system.js` | Generative artwork rules |
| `config/params.json` | Parameters, canvas dimensions and defaults |
| `press/press.js` | Interactive controls and export functionality |
| `press/core.js` | Rendering and computational utilities |
| `press/press.css` | Interface styling |
| `manifesto.md` | Maya's computational manifesto |

---

Not everything meant to be seen is meant to be understood.

*Computationally yours,*  
**Maya.**
