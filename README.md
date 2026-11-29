# Halves

Tap a circle and it splits into four, each half as wide. Eight sizes, from big discs down to dust. Every shape is a note, and the picture plays its own groove.

An homage to a little circle-splitting toy from the early iPad years.

## Play

Open the page on a phone or tablet. On an iPhone or iPad, tap **Share → Add to Home Screen** in Safari and Halves gets its own icon, runs full screen, and works offline.

## How it works

- **Tap empty space** to place a circle. Six fit the screen, two by three.
- **Tap a circle** to split it into four. **Drag** to split everything your finger crosses.
- **↩︎ (bottom centre)** undoes your last tap or stroke.
- **⚙︎ (bottom left)** holds the settings:
  - **Palette**: Mosaic, Celadon, Dusk, Paper, Reef, Ink.
  - **Colour**: a mixed palette or one colour; **Colour hold** makes every split keep its parent's colour.
  - **Background** and **Shape** (circle, square, rounded).
  - **Sound**: eight scales (Pentatonic, Minor, Tonic, Dorian, Japanese, Hirajoshi, Egyptian, Hijaz) and four voices (Pad, Pluck, Bells, Arpeggio).
  - **Keep picture** gives you an image to press and save.

## Sound

Size sets the octave and colour picks the note from the chosen scale, so nothing clashes. A groove reads the whole picture once a bar: big shapes carry the bass, middle sizes the chords, small ones the plucks, and the dust a shimmer. Everything is synthesised in the browser with the Web Audio API; there are no sound files.

## Under the hood

One HTML file, no build step, no dependencies. Settled shapes are painted once onto a background layer and only the shapes still growing redraw each frame, so a picture of twenty thousand dots plays as smoothly as one of six. `sw.js` caches the app for offline play.

## Licence

MIT. See `LICENSE`.
