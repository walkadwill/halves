# Halves · user acceptance test (version 26.10.1)

Testers: open [uat.html](https://walkadwill.github.io/halves/uat.html) on your phone, mark each case, and send the copied results. This file is generated from `test/uat.json` by `bun build.ts`.

## Install and update

| ID | Case | Steps | Expected |
|---|---|---|---|
| A1 | Open Halves | 1. Open walkadwill.github.io/halves in Safari (iPhone, iPad) or Chrome (Android). | A black screen says TAP ANYWHERE, with a gear bottom left, a speaker next to it, and ⓘ bottom right. The guide opens on top. |
| A2 | Add to home screen | 1. iPhone or iPad: Share → Add to Home Screen → Add. Android: ⋮ menu → Add to home screen.<br>2. Open Halves from the new icon. | The Halves icon (circles on black) is on the home screen. The app opens full screen with no browser bar. |
| A3 | Version number | 1. Tap ⓘ (bottom right). | The info sheet shows Version 26.10.1. |
| A4 | Works offline | 1. Open Halves once with internet, then close it.<br>2. Turn on aeroplane mode.<br>3. Open Halves from the home screen icon. | Halves opens and you can draw. Turn aeroplane mode off afterwards. |
| A5 | Tester card | 1. Open walkadwill.github.io/halves/?test (or tap the tester-card link at the top of the tester page).<br>2. Read the case at the top, do it in the app, then tap Pass, Fail or Skip.<br>3. Swipe the card sideways, or use ‹ ›, to move between cases. Tap – to shrink it, tap the case name to open it again.<br>4. Tap ⋯, add your name and phone, then Copy results.<br>5. Close Halves and open it again (the home-screen icon too).<br>6. On an iPhone or iPad home-screen app: tap ⓘ, then tap the version number five times. | The card stays at the top over the app and the settings. Marking a case moves to the next one. Results copy as a list. The card comes back after reopening until you tap ⋯ → End testing twice. On iPhone and iPad the home-screen app keeps its own storage, so five taps on the version number turn the card on or off there (the page reloads). |

## Drawing

| ID | Case | Steps | Expected |
|---|---|---|---|
| B1 | Place shapes | 1. Close the guide.<br>2. Tap empty space in several places. | Each tap places a big shape. Two fit across, and the rows fill the screen: four on most phones, three on an iPad, two on a near-square folding screen. |
| B2 | Split a shape | 1. Tap a big shape.<br>2. Tap one of the new shapes, and keep going. | Each tap splits a shape into four smaller ones, each half as wide. After about eight sizes the dots stop splitting. |
| B3 | Swipe to split many | 1. Drag a finger slowly across several shapes. | Every shape the finger crosses splits, and each one makes a note (quieter than a tap), so a long swipe sounds like a run of notes. |
| B4 | Undo the last move | 1. Make a tap or swipe.<br>2. Tap the ↩ arrow at the bottom centre.<br>3. Look for the arrow again. | Only the last tap or swipe is undone. The arrow then disappears until your next move. |
| B5 | Turn the device | 1. Draw something.<br>2. Turn the phone or iPad sideways, then back. | Sideways, the rows become columns (four across and two down on most phones), with the same number of columns as there were rows. No new empty column appears; there may be plain margins either side. The picture is kept. |
| B6 | Several fingers | 1. Tap two different shapes with two fingers at the same moment, without moving them.<br>2. Then put two fingers down and spread them apart. | The quick two-finger tap splits both shapes, and one ↩︎ undoes both. Spreading the fingers zooms, and nothing splits. |
| B9 | No stray shape after a pinch | 1. Zoom in with two fingers, let go, and straight away tap with one finger as you would by accident.<br>2. Wait a second, then tap again. | The tap straight after the pinch does nothing. The tap a second later places or splits a shape as usual. |
| B7 | Back swipe from the edge (Edge guard) | 1. Draw something.<br>2. Swipe from the very left or right edge of the screen toward the middle, like the back gesture.<br>3. ⚙ → Draw → turn Edge guard off and try again, then turn it back on. | With Edge guard on, a back swipe leaves Halves open with the picture intact (do it twice, with a tap in between). With it off, a back swipe may leave the page (autosave brings the picture back). No web page can block the swipe up to the home screen, so that still leaves Halves. On the iPhone or iPad home-screen app there is no back swipe at all. |
| B8 | Folding phone | 1. On a Galaxy Z Fold or Flip, draw on one screen.<br>2. Fold or unfold to the other screen, then back. | The grid adapts to each screen shape. Shapes that do not fit the other screen reappear when you go back, nothing is lost. |

## Draw tab (⚙ → Draw)

| ID | Case | Steps | Expected |
|---|---|---|---|
| C1 | Recolour mode | 1. ⚙ → Draw → Tap and swipe behaviour → Recolour.<br>2. Close settings and tap a few shapes.<br>3. Switch back to Split. | In Recolour, a tap changes a shape's colour without splitting it. The hint under the buttons explains each mode. |
| C2 | Colour of new shapes | 1. Pick one colour swatch, then split some shapes.<br>2. Pick the mixed swatch (first one) and split again. | With one colour, new shapes all take that colour. With the mix, colours vary. |
| C3 | Colour hold | 1. Turn on Colour hold.<br>2. Split several shapes. | Each split keeps the colour of the shape it came from, with gentle shade changes if Shading is on. |
| C4 | Share a picture | 1. Draw something, then ⚙ → Draw → Share or keep.<br>2. Tap Share… and pick an app (or Save). | The Share screen opens on Picture with your whole picture shown. Share… opens the phone's share sheet with the image; Save downloads it; pressing and holding the picture also saves it. |
| C6 | Time-lapse GIF | 1. On the Share screen, tap 🎞 Time-lapse GIF and wait for it to finish.<br>2. Share or save it, and open it in another app. | A progress line counts up to 100%. The GIF plays your picture building itself, big shapes first, in the order you made it, holds on the finished picture, then loops. It is a few MB at most. |
| C7 | Video with sound | 1. On the Share screen, tap 🎬 Video with sound and wait about 12 seconds.<br>2. Play it, then share or save it. | The time-lapse plays on screen while it records, with your groove playing. The finished video plays the time-lapse with the sound. On iPhone it is an mp4; on Android it may be webm. Your sound settings are back as they were afterwards. While the finished video plays, the live groove fades out, and it comes back when you pause it or close the Share screen. |
| C8 | Sound clip | 1. On the Share screen, tap 🎵 Sound clip and wait 20 seconds.<br>2. Play it, then tap Share… and pick an app (or Save). | A countdown runs from 20. The clip is 20 seconds of your groove: an m4a (on some Android phones a WebM). It plays in the share target (Messages, WhatsApp, KakaoTalk). Playing it on the Share screen fades the live groove out, so only the clip is heard; pausing it brings the groove back. On Android, Share… opens the phone's share sheet. |
| C5 | Clear and undo clear | 1. ⚙ → Draw → Clear.<br>2. Tap the ↩ arrow. | Clear empties the screen and the draw mode goes back to Split, even if Recolour or Carve was on, so the first tap splits. Undo brings the whole picture back. |
| C9 | Play by itself | 1. Draw a picture of your own.<br>2. Open ⚙︎, Draw tab, and tap ▶ Play by itself. Watch for a minute or two.<br>3. Touch the screen.<br>4. While it plays, turn the phone sideways, then back. | Halves clears to a new look and draws on its own with the groove playing: big shapes, then a split in every cell so the whole canvas takes part, clusters of detail in different areas, a river of tiny shapes, sweeps of recolouring, a little carving, and some folding back. About every 90 seconds it starts a fresh picture in a new palette and shape. The screen does not dim. Your touch stops it at once and your own picture and settings come back exactly as they were, and that touch does not split anything. Turning the phone while it plays starts a fresh picture laid out for the new shape, and it keeps playing. |

## Colour and Shape tabs (⚙ → Colour, ⚙ → Shape)

| ID | Case | Steps | Expected |
|---|---|---|---|
| D1 | Colour comes first | 1. Open ⚙. | The Colour tab is open. Tabs read Colour · Shape · Sound · Draw. Your picture shows above the sheet, lightly dimmed but easy to see. |
| D2 | Palette cards | 1. Look at the palette cards, then tap a few: Mosaic, Celadon, Dusk, Paper, Reef, Ink, Greyscale. | Each card shows a little Halves picture in its palette. Tapping one repaints your real picture straight away and keeps its pattern. The chosen card has a white outline. There are nine palettes, including Shōwa (muted earth colours) and Op (bright op-art colours). |
| D3 | Shading | 1. Colour tab: pick Rich, then split some shapes.<br>2. Pick Flat and split some more. | Rich gives many shades of each colour. Flat uses exactly the palette colours. The palette cards update to match. |
| D4 | Shape tiles | 1. Shape tab: tap Circle, Square, Rounded and Quilt.<br>2. Under Spacing, try Even, In proportion, Hairline and None. | Each tile is a little picture in your palette. Every shape in your picture redraws in the new form. Quilt options appear only for Quilt. Spacing Hairline (the default for Circle, Square and Rounded) gives a 1 px line between shapes; Even gives the same thin gap between every shape; In proportion gives big shapes wide gaps and small ones narrow gaps; Hairline leaves a one-pixel line; None lets shapes touch edge to edge. Picking a shape sets its best spacing first: Tiles None, Nested and Blocks Hairline, the rest Even; you can still change it. The picture and the tiles change straight away, and the choice stays after reopening. |
| D5 | Background | 1. Colour tab: try each background, including Stone and White.<br>2. Tap the rainbow swatch at the end of the backgrounds and pick any colour. | The background changes, and so do the palette cards. On light backgrounds the corner icons turn dark so they stay visible. The rainbow swatch opens the phone's colour picker; your colour becomes the background, and it is still there after reopening. |
| D6 | Make your own on the wheel | 1. Colour tab: tap ＋ Make your own.<br>2. Tap a swatch, then drag on the colour wheel. Move the slider.<br>3. Tap Save palette. | The swatch and the preview change as you drag; the slider makes it lighter or darker. After saving, a “Mine 1” card appears, is chosen, and your picture uses it. |
| D7 | Paste colour codes | 1. Copy a palette's codes from Adobe Color or Coolors (for example #264653 #2A9D8F #E9C46A #F4A261 #E76F51).<br>2. ＋ Make your own, paste into the box, Save. | The swatches take the pasted colours in order. Any other text around the codes is ignored. |
| D8 | Edit and delete your palette | 1. Choose a Mine card. Tap Edit this palette, change a colour, Save.<br>2. Tap Delete, then tap again. | Edit changes that card and the picture. Delete removes the card and goes back to Mosaic. Your palettes survive closing and reopening Halves. |
| D9 | Tiles | 1. ⚙ → Shape → Tiles.<br>2. Under Inside each tile, try Circle, Square, Diamond and Mixed.<br>3. Split some shapes. | Every shape becomes a square tile with a circle, square or diamond inside it in a second palette colour (Mixed varies it per tile). Splits make smaller tiles, and each tile keeps its colours when the picture redraws. |
| D10 | Nested | 1. ⚙ → Shape → Nested.<br>2. Switch Squares and Circles, then Two deep and Three deep. | Every shape is drawn as two or three squares (or circles) one inside the other, in different palette colours. The line under the options explains the idea. |
| D11 | Blocks | 1. ⚙ → Shape → Blocks, then tap and drag across shapes.<br>2. Switch Edges to Black lines, then back to Gaps.<br>3. Switch Cut to Where you tap and cut a block near its edge.<br>4. Undo, zoom in on small blocks, carve one, and reopen Halves. | Each tap cuts a block into two rectangles across its longer side, at a third, a half or two thirds, so cuts alternate across and down. Black lines give a Mondrian look with blocks meeting at thin black lines. Where you tap puts the cut under your finger. Undo, zoom, carve, sound and Impermanence all work, and the blocks are still there after reopening. Switching to another shape keeps blocks as rectangles. |
| D12 | Buttons over white shapes | 1. Night background, Greyscale palette, pick the white swatch.<br>2. Fill the bottom row with white shapes. | The ⚙, ↩ and ⓘ buttons stay visible over the white shapes, with a fine shadow on their lines and no disc or background behind them. On plain black they look the same as before. |

## Palette from a photo

| ID | Case | Steps | Expected |
|---|---|---|---|
| E1 | Camera | 1. ⚙ → Colour → 📷 From a photo → Camera.<br>2. Allow the camera if asked.<br>3. Point at something colourful and tap the round shutter. | A live view from the back camera appears. After the shutter, the photo opens for colour picking and the camera turns off. |
| E2 | Pick colours by tapping | 1. Tap up to five spots on the photo.<br>2. Tap one of the swatches below to remove it, then tap another spot. | Each tap adds a swatch of that spot's colour, with a ring on the photo. Tapping a swatch removes it. |
| E3 | Auto colours | 1. Tap Auto. | Up to five main colours of the photo appear as swatches. |
| E4 | Use the palette | 1. Tap Use palette.<br>2. Close and reopen Halves, then open ⚙ → Colour. | The picture switches to the photo's colours. A Photo palette appears in the list and is still there after reopening. |
| E5 | Choose a photo and Recent | 1. Palette from a photo → Choose a photo, and pick one from your library.<br>2. Open Palette from a photo again. | Your library opens and the chosen photo comes up for colour picking. Photos you used appear under Recent in Halves (up to five). |

## Quilt

| ID | Case | Steps | Expected |
|---|---|---|---|
| F1 | Turn on Quilt | 1. ⚙ → Shape → Quilt. | Every shape becomes a pieced quilt block. A Quilt section with more options appears below Shape. |
| F2 | Block types | 1. Try Quartered circle, Drunkard's Path and Half-square triangles. | Quartered circle shows four-part circles on four-part squares. Drunkard's Path shows quarter-circle arcs in corners. Half-square triangles show pinwheels. |
| F3 | Fabric mix and value | 1. Try Scrappy, Controlled and Two-colour.<br>2. Try Light on dark, Dark on light and Mixed. | Scrappy uses many fabrics, Controlled fewer, Two-colour only two. Value swaps which pieces are light and which are dark. Each option responds straight away, even on a detailed quilt; on a very detailed one the blocks repaint over a moment rather than freezing the screen. |
| F4 | Lines and binding | 1. Try quilting lines None, Grid and Echo.<br>2. Pick a binding colour. | Grid adds stitched crosses, Echo stitched rings. No piece ever shows dots or stripes. A coloured border appears around the quilt. Quilting lines include Black seams: a thin solid black line round every piece. |
| F5 | Splitting in Quilt | 1. Tap and swipe on quilt blocks. | Blocks split into four smaller blocks, just like shapes, and each keeps its own fabrics when options change. |
| F6 | Quilt options stay after switching tabs | 1. Open ⚙︎ → Shape and pick Quilt.<br>2. Switch to the Sound tab, then back to Shape. | The quilt options (block, fabric mix, value, lines, binding) are still shown under Shape. |
| F7 | Quilt keeps up | 1. ⚙ → Shape → Quilt → Half-square triangles, Grid lines, with a groove playing.<br>2. Split quickly with taps and swipes, and try ▶ Play by itself for a minute. | New blocks grow smoothly in time with the music, with no stutter. Stitch lines appear as each block finishes growing. |

## Sound (⚙ → Sound)

| ID | Case | Steps | Expected |
|---|---|---|---|
| G1 | Notes on tap | 1. Make sure the phone is not on silent and the volume is up.<br>2. On a fresh install, tap and split shapes. | Each new shape plays a soft Kalimba note (a woody thumb piano) on the Tonic scale (plain major), with no groove until you switch it on. Big shapes are low, small ones high. |
| G2 | Scale and instrument | 1. ⚙ → Sound. Tap each Instrument card, then each Scale. | Each tap plays a short preview. The Instrument cards sit in two rows of four with no sideways scrolling: Warm pad, Felt piano, Glass, Kalimba, Air, Pluck, Steel pan, Saeri. Each has a mood line, and the chosen card is white. |
| G3 | Harmonic and Free | 1. With Groove on, listen for 20 seconds in Harmonic.<br>2. Switch to Free and listen again. | Harmonic: the groove moves slowly through four chords that belong together, a new chord every two bars, never a clash. Switching scale plays the scale's first two chords. Free lets notes clash. |
| G4 | Beats | 1. ⚙ → Sound → Beat: try Steady, Lo-fi, Saeri break, Liquid DnB, Prog Breaks and Trap. | The beats are in that order after Off. Picking one switches the groove on and the drums start within a second. Steady is a plain nod-along beat; Lo-fi is slower with a gentle swing; Trap is heavy, with a deep 808 bass, a clap and rolling hi-hats. |
| H10 | Beat generator | 1. Pick a beat, for example Trap.<br>2. Tap 🎲 New Trap pattern a few times.<br>3. Tap ↺ Original Trap.<br>4. Close and reopen Halves. | The buttons name the beat you picked. The line under them says whether the original beat or a new pattern (with its number) is playing. ↺ Original is greyed out while the original plays. The last pattern you chose is still there after reopening. |
| G5 | Pitch | 1. Pick Lower, tap shapes. Pick Higher, tap shapes. | Everything plays an octave lower, then an octave higher. |
| G6 | Leaving the app | 1. With sound playing, switch to another app, then come back.<br>2. Turn on Play in background and repeat. | Off: the music fades out over about a second and pauses; coming back, it fades in and carries on, with no doubled notes or beats. On: it keeps playing (iPhone and iPad may still pause it). |
| G7 | Sound off | 1. Tap Sound on to switch it off, then tap shapes. | Silence. |
| G9 | iPhone with the silent switch on | 1. On an iPhone, flip the ring/silent switch to silent (orange showing).<br>2. Turn the volume up, open Halves and tap a few shapes.<br>3. Try it in Safari and in Chrome. | You hear the notes even on silent. Turning Sound off in ⚙︎ stops them. |
| G10 | Busy drawing stays clean | 1. Sound tab: Glass, Japanese, groove on, beat Prog Breaks.<br>2. On a detailed picture, drag fast across the screen several times. | Notes follow your finger closely, with no crackle, distortion or growing delay. A very fast drag thins the notes rather than stacking them up. |
| G11 | Other music pauses (Android) | 1. Start music in Spotify or YouTube Music.<br>2. Open Halves with sound on and tap once.<br>3. Then turn Halves sound off (⚙ → Sound), start the music again and tap in Halves. | With Halves sound on, your music pauses on the first tap. With Halves sound off, the music keeps playing while you draw. |
| G12 | FX | 1. ⚙ → Sound → FX: tap Echo, Space, Gate and Dry in turn, tapping shapes after each.<br>2. With Gate on, turn on Groove and a Beat.<br>3. Close Halves and reopen it. | Echo is the original sound with soft repeats; Space is a bigger room with no repeats; Gate makes notes pulse in time with the beat (and in time with the groove when it plays); Dry is just the notes. The note under the buttons describes each. Your FX choice is kept after reopening, and Reset sound puts it back to Echo. |
| G13 | Mute button | 1. Turn Groove on (⚙ → Sound) and tap a few circles so music plays.<br>2. Tap the speaker next to the gear (bottom row).<br>3. Tap it again.<br>4. Mute, then close Halves and open it again. | The four bottom icons are evenly spaced. Mute fades the sound out smoothly with no click or sputter, and the speaker shows a cross. Tapping again fades the sound back in. ⚙ → Sound agrees with the button. Halves remembers mute after reopening. |
| G14 | Each instrument has its own partner | 1. Draw a busy picture and switch Groove on.<br>2. Tap through the Instrument cards, listening for 10 seconds on each. | The melody changes with the card, and so does the chord underneath it: for example Felt piano has a warm pad under it, Glass has a breathy Air chord, Kalimba has soft piano. No two cards sound alike. |
| G15 | Progressions | 1. ⚙ → Sound → Progression: swipe through the cards and tap a few.<br>2. Change Scale and look again. | Each card has a mood word (Melancholy, Pop anthem, Mist and so on). Chord names show only on the card you tap. Only progressions that fit the scale are shown, and the line under them says how many more appear with other scales. |
| G16 | Saeri voice and Saeri break | 1. Pick the Saeri card and the Saeri break beat, with Groove on, Minor scale, Melancholy progression.<br>2. Listen for a minute. | A sung synth voice that pulses in time with the beat, over a wobbly warbling chord. The beat is busy and tight, and every fourth bar ends in a short drum fill. No crackle. |
| G17 | Steel pan | 1. Pick the Steel pan card and tap shapes. | It sounds like a real steel drum, with a shimmering ring, not like a piano. |
| G18 | Sound quality | 1. ⚙ → Sound → Sound quality: read the note under the buttons.<br>2. Tap High on a phone, then Auto.<br>3. Pick High again, then Reset sound (tap twice). | Auto is chosen and the note says what it picked for this device (Standard or Light on a phone, High on a fast laptop). Picking a richer level than Auto chose adds a warning that you may hear crackling. Reset sound puts it back on Auto. |
| G19 | No crackle on busy beats | 1. With a detailed picture, groove on, try each instrument with Liquid DnB and Trap for 20 seconds each. | No crackling, clicks or dropouts. If anything crackles, note the instrument and beat. |

## Guide, autosave and updates

| ID | Case | Steps | Expected |
|---|---|---|---|
| H1 | Guide | 1. Step through the guide with Next and Back.<br>2. Untick Show this guide when Halves opens, tap Start.<br>3. Close and reopen Halves.<br>4. Tap ⓘ → Show the guide.<br>5. Step through the cards after the palettes. | The first step is “Pick your colours”, with nine palette cards that each show a little Halves picture: tapping one changes your picture straight away. Later steps cover the seven shapes (with picture tiles), taking away (Carve, press and hold, Impermanence), and Share or keep and Play by itself. The last card also has a link, “Halves is open source: see the code on GitHub”, that opens github.com/walkadwill/halves. After unticking, the guide no longer opens at start, but Show the guide brings it back. From the second card on, each card shows a little moving picture: a soft fingertip acting out the tip (tap, split and drag, undo, the gear, recolour, carve and gather, notes, Play by itself), on a loop, in your palette and background. |
| H4 | What's new after an update | 1. Open Halves for the first time since it updated to this version (if you were on 26.8 or earlier, this happens once by itself). | The guide opens on a What's new page that lists what changed since the version you last had, newest first, with a line inviting you to tap the version number 5 times for the test script. Next carries on into the guide, or Start closes it if you had the guide switched off. Close Halves and open it again: What's new does not come back. |
| H5 | What's new in the guide | 1. ⓘ → Show the guide. | The first page is What's new for this version only, then the usual guide pages. |
| H2 | Autosave | 1. Draw something and change a few settings.<br>2. Close Halves completely (swipe it away), then reopen. | The picture and your settings are exactly as you left them. |
| H3 | Update banner (next release) | 1. When Adam publishes a newer version, open Halves with internet. | A New version ready · Tap to update banner appears at the top. Tapping it updates without losing the picture, and ⓘ shows the new number. |

## Reset

| ID | Case | Steps | Expected |
|---|---|---|---|
| R1 | Reset look | 1. Change the palette, shape (try Quilt) and background.<br>2. Colour tab → tap Reset look, then tap again. | The first tap asks you to tap again; the second puts palette, shading, shape, quilt options and background back to the start. The picture stays. |
| R2 | Reset sound | 1. Change scale, voice and switch the groove on.<br>2. Sound tab → tap Reset sound twice. | Sound returns to Kalimba, Tonic scale, Royal road progression, Echo, groove and beat off, normal pitch, and Sound quality back on Auto. |
| R3 | Reset all settings | 1. Draw something, and change a few settings in every tab.<br>2. Draw tab → tap Reset all settings once and read the button and the note beside it.<br>3. Tap it again.<br>4. Tap the ↩ arrow. | The first tap changes the button to "Tap again to reset and clear", and the note says your picture will be cleared, so share or save it first. The second tap returns every setting to how Halves starts and clears the picture. ↩ brings the picture back. |
| R4 | Surprise me | 1. Open ⚙︎ and tap 🎲 Surprise me a few times. | Each tap gives a new palette, background, shading, shape (sometimes a quilt) and sound, named under the button; a short scale plays; your picture stays and takes on the new look. |

## Zoom and grow

| ID | Case | Steps | Expected |
|---|---|---|---|
| Z1 | Pinch to zoom in | 1. Make a picture and split one corner down to small dots.<br>2. Put two fingers on that corner and spread them apart. | The picture zooms in smoothly around your fingers; nothing new is placed or split by the pinch. A ⤢ button appears beside undo. |
| Z10 | Sharp while you pinch | 1. Split some shapes down small, then pinch slowly to zoom in about three times, and keep your fingers on the screen.<br>2. Hold still for a second, then keep pinching in. | Edges look crisp the whole way, not blurry or blocky until you let go. Holding still, the picture is exactly as sharp as after letting go. The pinch stays smooth, with no stutter. |
| Z2 | Split past the old limit | 1. Zoomed in, keep tapping the small shapes.<br>2. Pinch in further and keep going. | Shapes keep splitting down to twelve sizes. Shapes too small to see at the current zoom do not split until you zoom in. |
| Z3 | Move around while zoomed | 1. Zoomed in, slide two fingers together across the screen. | The view pans with your fingers; one finger still draws. |
| Z4 | Back to the whole picture | 1. Zoomed in, pinch your fingers back together to roughly the whole picture and let go.<br>2. Zoom in again, then close your fingers quickly, like a flick.<br>3. Zoom in again and tap the ⤢ button. | Each one glides back to the whole picture. While your fingers close, the ⤢ button glows softly, and the glow fades a moment after you let go. |
| Z5 | Grow the picture | 1. From the whole picture, pinch your fingers together slowly past the edges and watch.<br>2. Let go while the grey outline shows. | A faint grey dashed outline shows the bigger picture it would become, with Let go to grow. A light pinch springs back; let go while the outline shows and your picture shrinks into the top-left quarter of a bigger picture with three empty quarters to fill. |
| Z8 | Undo a grow you did not mean | 1. Grow the picture by mistake, then tap ↩.<br>2. Grow it again, then pinch back in on your picture without drawing in the new space.<br>3. Grow it again, then tap ⤢. | Each time the empty bigger picture goes away and you are back to your picture full screen. If you have drawn in the new space, pinching in keeps the grown picture. |
| Z9 | Bottom buttons evenly spaced | 1. Look at the bottom bar on a fresh picture, after a tap, and when zoomed in. | Whichever of 🔊, ↩ and ⤢ are showing sit evenly spaced between ⚙ and ⓘ, and glide to their new places when one appears or goes. |
| Z6 | Grown picture survives | 1. After growing, close Halves fully and reopen it.<br>2. Tap Keep picture in ⚙︎ → Draw. | The grown picture comes back the same, and the kept image shows the whole grown picture. |
| Z7 | Clear starts small again | 1. On a grown picture, tap Clear in ⚙︎ → Draw, then undo. | Clear gives an empty screen-sized picture; undo brings back the grown picture. |

## Subtract

| ID | Case | Steps | Expected |
|---|---|---|---|
| S1 | Carve | 1. ⚙︎ → Draw → Carve.<br>2. Tap a shape, then drag across several. | Each shape you touch fades to a faint shadow of itself, about a quarter as bright, and stays in place. Each one plays a soft low note. |
| S2 | Undo a carve | 1. Carve a shape, then tap ↩︎. | The shape comes back. |
| S3 | Bring a carved shape back | 1. Switch back to Split.<br>2. Tap a carved faded shape. | The faded shape comes back to full colour. |
| S4 | Gather | 1. On a split area, press and hold a small shape for about half a second without moving. | Its group folds back into the bigger shape it came from, with a soft note (and a small buzz on phones that support it). Keep holding and drag to gather more. Undo brings the group back. |
| S5 | Impermanence | 1. ⚙︎ → Draw → Impermanence on, speed Breath.<br>2. Make a detailed picture and leave part of it alone for a minute. | Untouched detail folds back into bigger shapes, smallest first, with soft low notes. Areas you keep tapping stay detailed. Shapes never fold below the first big ones. |
| S6 | Impermanence speeds | 1. ⚙ → Draw → Impermanence on. Try Breath, then Tide, then Seasons, reading the lines under the buttons.<br>2. Draw something, leave it alone, and watch. | Each pace explains itself. A live line says when the next fold comes or that folding is under way. Breath calms most of the picture within about a minute; Tide folds a little every few seconds after a minute's wait; Seasons waits half an hour and then folds one group every minute and a half. |
| S7 | Subtract survives | 1. Carve some holes and turn Impermanence on.<br>2. Close Halves fully and reopen. | Faded (carved) shapes, the Carve mode and the Impermanence setting all come back. |

## Languages

| ID | Case | Steps | Expected |
|---|---|---|---|
| L1 | Opens in the phone language | 1. Set your phone language to Korean, Japanese or French (or open Halves on a phone that already uses one).<br>2. Open Halves. | The guide, the TAP ANYWHERE prompt and every settings label are in that language. Phones in any other language get English. |
| L2 | Choose a language | 1. Open ⚙︎ → Draw tab → Language.<br>2. Tap 한국어, then 日本語, then Français, then English. | Each tap switches every label, hint and button at once, with no English left over (beat names such as Liquid DnB stay as they are). Your picture and settings are unchanged. |
| L3 | Language is remembered | 1. Choose 日本語 under Draw → Language.<br>2. Close Halves fully and open it again. | Halves opens in Japanese. Choosing Phone's language goes back to following the phone. |
| L4 | Nothing spills over | 1. In each language, open every settings tab, the guide (ⓘ → Show the guide), and Share or keep. | No text is cut off, overlaps a button, or runs off the screen. Korean breaks lines between words, not mid-word. |

## New in 26.10

| ID | Case | Steps | Expected |
|---|---|---|---|
| N1 | Clear asks first | 1. Draw a few shapes.<br>2. Open ⚙ → Draw and tap Clear once.<br>3. Wait 4 seconds, then tap Clear twice quickly. | The first tap changes the button to Tap again to clear and nothing is wiped; after 3 seconds it goes back to Clear. Two quick taps clear the picture, and ↩ brings it back. |
| N2 | Back closes a panel (Android) | 1. Tap ⓘ to open the info sheet.<br>2. Press the phone Back button (or swipe back).<br>3. Open ⚙, then press Back again. | Each time the panel closes and you stay in Halves with your picture. |
| N3 | Bottom icons over light shapes | 1. Pick a light palette (Paper or Greyscale) and fill the bottom of the screen with light shapes. | The gear, speaker, undo and ⓘ icons each sit on a soft dark circle and are easy to see. |
| N4 | Big picture notes | 1. Make a very detailed picture (a few thousand splits).<br>2. Close Halves fully and open it again.<br>3. Tap share (Picture). | While it opens, Opening your picture… shows in the middle. While the share preview builds, Making your picture… shows. Neither sits there with no message. |
| N5 | Leaving Blocks | 1. Pick Shape → Blocks and split some squares.<br>2. Switch to any other shape.<br>3. Switch back to Blocks. | On switching away, a note says Your block cuts are kept. Switch back to Blocks to see them. Back in Blocks, the cuts are all there. |
| N6 | What is new | 1. Update from 26.9.0 and open Halves. | The What is new page lists the five changes in this release and mentions the 5-tap tester script under ⓘ. |
| N7 | Skip the guide | 1. Tap ⓘ and open the guide (or reopen Halves with the guide tickbox on).<br>2. Tap Next twice, then tap Skip guide.<br>3. Open the guide again and press the phone Back button (Android). | Skip guide shows on every card except the last (which says Start) and closes the guide straight away. Back also closes it, and you stay in Halves. |
| N8 | Next stays put | 1. Open the guide (ⓘ → guide, or reopen Halves).<br>2. Rest your thumb on Next and tap through every card without moving it. | Every card is the same size, Next is under your thumb on every card, and the last tap (Start) closes the guide. |
