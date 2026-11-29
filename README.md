# Halves

![A Halves picture: circles of every size in red, blue, yellow and green, split down from big discs to dust](docs/hero.png)

Tap a circle and it splits into four, each half as wide. Twelve sizes, from big discs down to dust, and a pinch takes you deeper or grows the picture outward. Every shape is a note, and the picture plays its own groove.

An homage to a little circle-splitting toy from the early iPad years.

**▶ [Play Halves](https://walkadwill.github.io/halves/)** on your phone or tablet. No install, no account, works offline.

## Gallery

Every picture below was drawn by the app itself, one tap at a time.

| | | |
|:-:|:-:|:-:|
| <img src="docs/sample-mosaic.png" width="240" alt="Mosaic palette circles"> | <img src="docs/sample-ink.png" width="240" alt="Ink palette circles with rich shading"> | <img src="docs/sample-celadon.png" width="240" alt="Celadon palette rounded squares"> |
| **Mosaic** · circles | **Ink** · rich shading | **Celadon** · rounded |
| <img src="docs/sample-dusk.png" width="240" alt="Dusk palette squares"> | <img src="docs/sample-quilt.png" width="240" alt="Quilt mode, quartered circles with prints"> | <img src="docs/sample-quilt2.png" width="240" alt="Quilt mode, two-colour Drunkard's Path with binding"> |
| **Dusk** · squares | **Quilt** · quartered circles, prints | **Quilt** · two-colour Drunkard's Path, binding |

## Play

Open the page on a phone or tablet. On an iPhone or iPad, tap **Share → Add to Home Screen** in Safari and Halves gets its own icon, runs full screen, and works offline.

## How it works

- **Tap empty space** to place a shape. Two fit across and the rows fill the screen (four on most phones, three on iPad, two on near-square folding screens).
- **Subtract** as well as add: switch a tap to **Carve** to remove shapes and leave holes the background shows through (tap a hole in Split to fill it), and **press and hold** to gather a group back into the shape it came from. **Impermanence** (Draw tab) lets untended detail slowly fold back into calm shapes, smallest first, at Breath, Tide or Seasons pace; whatever you keep touching stays.
- **Pinch with two fingers** to zoom in and keep splitting, down twelve sizes; slide two fingers to look around, and tap **⤢** beside undo to see the whole picture again. **Pinch out past the edge** and your picture becomes the top-left quarter of a bigger one, with three empty quarters to fill. On a computer, the mouse wheel zooms.
- **Tap a circle** to split it into four. **Drag** to split everything your finger crosses. Switch a tap to **Recolour** to change colours without splitting.
- A short **guide** opens at the start; untick its box to skip it, and reopen it from ⓘ.
- **↩︎ (bottom centre)** undoes your last tap or stroke.
- **Edge guard** (Draw tab, on by default) catches an accidental back-swipe so it does not leave Halves. Web pages cannot switch the system back gesture off; on iPhone and iPad the home-screen app has none.
- **⚙︎ (bottom left)** holds the settings:
  - **🎲 Surprise me** at the top picks a whole random look and sound in one tap, for diving straight in.
  - Three tabs. **Draw**: tap and swipe behaviour (Split or Recolour), colour of new shapes, colour hold, Keep picture and Clear. **Look**: palette (Mosaic, Celadon, Dusk, Paper, Reef, Ink, Greyscale, or your own from a photo: use the live camera, choose a photo or reopen one of the last five used, then tap up to five colours or press Auto; photos stay on the device), shading (Flat, Subtle, Rich: each shape drifts in hue and lightness around its palette colour), shape (Circle, Square, Rounded, Quilt) and background. **Quilt** turns every shape into a pieced block, with options for block (Quartered circle, Drunkard's Path, Half-square triangles), fabric mix (Scrappy, Controlled, Two-colour), value (Light on dark, Dark on light, Mixed), quilting lines (None, Grid, Echo), prints and binding. **Sound**: everything below.
  - **Colour**: a mixed palette or one colour; **Colour hold** makes every split keep its parent's colour.
  - **Background** and **Shape** (circle, square, rounded).
  - **Sound**: Harmonic (every note fits one shared chord) or Free, eight scales (Pentatonic, Minor, Tonic, Dorian, Japanese, Hirajoshi, Egyptian, Hijaz) and four voices (Pad, Pluck, Bells, Arpeggio).
  - **Pitch**: Lower, Normal or Higher shifts every note an octave.
  - **Beat**: Off, Liquid DnB (174 bpm two-step, pads at half time) or Prog Breaks (130 bpm), synthesised in the browser.
  - **Play in background**: off by default, so the music fades out and pauses when Halves is hidden.
  - **Keep picture** gives you an image to press and save.
- Your picture and settings **autosave** on the device, so they survive closing the app, restarts and updates.
- When a new version is published, a **New version ready · Tap to update** banner appears; the version number is in ⓘ.

## Sound

Size sets the octave and colour picks the note from the chosen scale. In Harmonic mode the groove plays one chord at a time, built inside the scale and rooted on the picture's leading colours, and every note (taps included) snaps to it, so nothing clashes. Big shapes carry the bass, middle sizes the chord pad, small ones the plucks, and the dust a shimmer. Free mode lets every note keep its own pitch. Everything is synthesised in the browser with the Web Audio API; there are no sound files.

## Under the hood

One HTML file, no build step, no dependencies. Settled shapes are painted once onto a background layer and only the shapes still growing redraw each frame, so a picture of twenty thousand dots plays as smoothly as one of six. `sw.js` caches the app for offline play.

## Licence

MIT. See `LICENSE`.

## Versions

New features raise the main number (15, 16, …). Fixes and small refinements to a release raise the middle number (15.1.0, 15.2.0, …). The number shows in ⓘ and in the update banner check.
