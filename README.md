# Console (Visual) — v1.2.0

![Console screenshot](./image.png)

Console is a companion display for **Talko / Kraftor / Emy**.
It receives text over **Serial** (Web Serial) or **MIDI** information and displays it in real time, driven by the speech / text stream coming from those tools.

It can also use your **audio input** as a live source for visual effects and animations (Scope, Hydra, and other effects).

## New in 1.2.0 — Video Synth

**Console is designed for desktop and laptop computers.** Use Chrome or Edge
on a computer for USB communication via Web Serial. Phones and tablets are
outside the supported and tested targets. Video Synth requires WebGL 2.

On the `phosphore` branch, download **[Console.html](./Console.html)** and open
it locally. The public GitHub Pages site may still show the main release.

1. Choose **Video Synth → Enable Video Synth**. The first scene is Rutt-Etra.
   The new layer sits above Hydra and behind Scope, the heads and text.
   Lower **Opacity** for a subtler background. For captions over a head,
   choose **Text Input → String → Spoken labels (bottom)**.
2. Select **Lissajous** for two independent visual sine generators. Try
   X ×3, Y ×2 and 45°, or ×1 on both axes with 90° for a circle at rest.
   **Live audio** lets a single mono input change the phase and shape.
   The generators produce no sound. **Audio reactivity** adjusts modulation.
3. For a direct waveform plot, use **Voice XY** with **Live audio**. The same
   mono input drives both axes with an adjustable **XY delay** of 0–10 ms.
   With live input off, this scene shows a synthetic preview.
4. Choose **Phoneme** and **Play demo** for a silent preview. For hardware,
   select SC-01, SC-02, S.A.M. or Talko Monk and use **Serial → Connect Port**.
   The model is shared with the heads. Phonemes work with the heads off.
   Incoming phonemes take over from the demo. In this mode a pause lets
   the trace fade. **Phoneme reactivity** also works in the other scenes.

The other scenes are Tunnel, Mandala, Halftone, Degauss and Vortex. Choose a
P31, P7, P4 or P22 tube. **Persistence** sets the afterglow time and **Feedback**
recirculates the image. Changing modes recalls the scene defaults while keeping
opacity and XY delay. The last settings are remembered. Video Synth and its live
input start off on each load. Live input shares the browser audio source and
**Scope → Gain** with the other visual layers.

The embedded WebGL 2 engine and eight original scenes are adapted from
[Phosphor FM by PerplexOn](https://github.com/PerplexOn/phosphor-fm/blob/b721149b4b8117dd9c45f6564ca26fb340bce572/docs/beam.html)
(GPL-3.0-only). Console adds the shared inputs, voice modulation, Phoneme scene
and layer controls. No FM-1 is required. See **Video Synth → Info / credits**.
Run `node tests/video_synth_test.cjs` to check the geometry, mono input mapping
and phoneme routes.

## Licence

Copyright © 2025–2026 Jean-Luc Deladrière.

Polaxis Console is free software. You can redistribute and modify the original
Console code under the [GNU General Public License, version 3 only](LICENSE)
(`GPL-3.0-only`). Console comes without any warranty, including the implied
warranties of merchantability and fitness for a particular purpose.

The full licence is also available offline in **About → Console licence**.
The [source repository](https://github.com/deladriere/Console) includes the
editable HTML, asset sources, build scripts and tests.

Third-party components retain their own terms.

- CHIMERA and Three.js use the MIT licence. See the [CHIMERA](assets/chimera/LICENSE-CHIMERA.txt)
  and [Three.js](assets/chimera/LICENSE-THREE.txt) notices included in the HTML.
- The MakeHuman head mesh and facial targets are [CC0](assets/head3d/CC0-1.0.txt).
- Console loads [hydra-synth 1.3.29](https://cdn.jsdelivr.net/npm/hydra-synth@1.3.29/)
  ([GNU AGPLv3](https://cdn.jsdelivr.net/npm/hydra-synth@1.3.29/LICENSE)),
  [VFX-JS](https://github.com/fand/vfx-js) (MIT) and Google Fonts externally.
- The legacy Robomouth artwork in `mouthBitmapAssets` (22 mouth images and
  four faces) is outside the GPL grant. Its redistribution rights remain
  unverified. Check permissions before redistributing those images, including
  as part of the standalone HTML.

## New in 1.1.4

TRON Bit accepts OUI and NON as well as YES and NO. Each answer starts a one-second display timer. Words → Pulse and Zoom-in keep the last spoken word visible across a standalone STOP from older firmware.

## New in 1.1.3

**Text Input → String → Spoken labels (bottom)** adds readable captions under
Chimera or any head, including fullscreen. Selecting this mode enables the text
display. It shows the spoken word or phrase and holds it until the next label;
phonemes, pauses, STOP and timing reports do not replace it. Turn **Enable Display**
off to hide captions, or choose another text mode to return to the existing displays.
The phoneme/mapping debug panel is hidden while this mode is enabled. Captions use
the existing Text Style font, size, fill color and outline settings.

Robotrax 0.9.1 sends plain labels such as COMPUTER from bank 8. Older Robotrax
PLAY reports are also supported. Framed captions use `RS + CAP: + label + US`
or the existing VAX format. Phoneme events still animate the head on the same
connection. Individual phoneme-bank selections do not produce captions.
A plain label that is also a phoneme name (including STOP) is ambiguous and is
ignored; use a framed caption or a PLAY label when that is the intended word.
A disconnect clears the last caption. No firmware update is required for bank 8.

Run `node tests/labels_test.cjs` for split streams, caption filtering and routing.

## New in 1.1.2

Numeric modes recognize the German digits NULL, EINS, ZWEI, DREI, VIER,
FUENF (or FÜNF), SECHS, SIEBEN, ACHT and NEUN, including Robotrax bank C
PLAY labels. Playback phoneme events continue to animate the heads independently.

## Fixed in 1.1.1

Numeric modes now use Robotrax's spoken label rather than its one-based menu
item number. SEVEN selects 7, and phoneme suffixes or diagnostic counters no
longer produce intermediate numbers or reset the display to zero.

## New in 1.1

- **Chimera:** anatomical head animation driven by SC-01, SC-02, S.A.M. and
  Talko Monk phoneme labels, with view controls, previews and a silent demo.
- **TRON Bit:** YES/NO animation using the shared serial connection, with
  coloured test-button feedback and a source reference under About.
- **Robotrax:** playback-stream validation for phonemes, repeated answers,
  pauses and gate cuts. Source credits and licence notices accompany the assets.

## Download / install

- Download **`Console.html`** (that’s all you need).
- `README.md` and `image.png` are only for documentation/screenshot.

## Run it

**[Open Polaxis Console online](https://deladriere.github.io/Console/)**

The site root opens `Console.html` automatically through `index.html`.
The downloadable `Console.html` remains the complete application.

### Browser requirements

- **Serial** requires a browser that supports **Web Serial** (typically Chromium-based browsers like Chrome / Edge).


### Opening the HTML file

- You can open `Console.html` directly (double-click).
- If you have trouble running it locally (or Serial does not work), use the hosted version:
  - [Open Polaxis Console](https://deladriere.github.io/Console/)


## Connect Serial

1. Open **Serial → Connect Port**
2. Choose the device/port.
3. When connected, the red dot becomes **green**.

Incoming text/numbers are displayed live (Numbers modes / Words mode).

### Robotrax number display

Choose **Text Input → Numbers → Row 0–9** for the full digit row, or another
Numbers mode for a single value. Console accepts complete newline-terminated
numeric values and spoken number labels. It also reads Robotrax's
`PLAY bank=4 item=8 label="SEVEN" mode=speech` report as **7**: `item=8` is the
menu position, with ZERO at item 1. The same rule applies to every bank.

Supported spoken labels are ZERO, ONE, TWO, THREE, FOUR, FIVE, SIX, SEVEN,
EIGHT, NINE, TEN, ELEVEN, TWELVE, THIRTEEN, FOURTEEN, FIFTEEN, SIXTEEN,
SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY, THIRTY, FORTY, FIFTY, SIXTY, SEVENTY,
EIGHTY, NINETY, HUNDRED and THOUSAND.

The last valid number stays selected until another number arrives. STOP,
phoneme names such as EH1/PA0, identity messages and RESULT counters do not
change it. Numeric input waits for a full line so USB chunk boundaries cannot
turn a partial diagnostic into a digit. Mouth and Bit still receive their
normal input. No Robotrax firmware update is needed for this Console fix.

Run `node tests/numbers_test.cjs` for a recorded Robotrax digit stream,
arbitrary chunk boundaries and the numeric-mode regression checks.

## VAX full sentences

Use **Text Input → String → Full sentence**, then **Serial → Connect Port**.
With the caption-enabled VAX firmware, MIDI triggers and Designer auditions
show the whole sentence. Console removes DECtalk commands and phoneme/pause
blocks, wraps the text, and ignores terminal prompts and diagnostic messages.
Existing text styles, effects, audio input, Numbers and Words modes remain available.

This displays a caption when speech is submitted; it does not track individual
word timing. Phoneme-only input needs a separate readable transcript and is
not converted back into words. USB MIDI can remain connected in VAX Designer
while Console uses serial; close other serial terminals first.

Caption frames use `RS + VAX: + native text + US + CRLF` (RS = byte 30,
US = byte 31). Only complete frames are displayed. An interrupted frame is
discarded when the next caption starts. Captions are best effort: busy or
disconnected serial, rapid replacements, or a FRAM listing may drop them.

### Word slicing

Choose **Text Input → String → Word slicing** to split a complete VAX caption
into words and display them one at a time. The first word appears immediately;
the last word stays on screen. A new caption replaces the running sequence.
Selecting the mode also slices the latest received caption, so you can switch
between the full sentence and sliced words without triggering VAX again.

The pace comes from the last DECtalk `[:ra ...]` or `[:rate ...]` command in the
caption (150 words/minute if absent, within 75-600). This is an approximate
display pace; it does not follow audio or account for individual word durations
and pauses. Disconnecting, hiding text or changing modes stops the sequence.
The existing **Words → Pulse / Zoom-in** modes still display incoming words
directly and do not slice sentences. No firmware change is needed.

Run `node tests/sentence_test.cjs` to check captions and word slicing.

## TRON Bit

Enable **TRON Bit → Enable TRON Bit** and connect the shared serial port. Talko
Robotrax has a dedicated **bank A**: SOUND left = YES, right = NO. The neutral
cyan shape floats and pulses; YES becomes amber and NO becomes a red-orange
spiked form. With MEA8000 bank n, OUI triggers the amber shape and NON the red-orange shape.

The display accepts this simple protocol from **any speech engine**:

```text
OUI
NON
```

Send YES, NO, OUI or NON on its own line when the answer starts. Each answer
gets half a second on screen, and each repeat restarts the timer. For devices
that send a STOP event, the Bit can return to neutral earlier. The serial
connection is shared with the other Console displays (115200 baud for Talko).

Current Robotrax firmware sends those words for all named YES/NO selections (banks 4, 7, A),
suppressing their SC-01 phoneme labels. Its `stream=words` PLAY diagnostics do
not trigger a second animation. Robotrax 0.3 PLAY/phoneme streams and exact VAX
YES/NO captions remain supported. The display does not infer a word from
arbitrary phoneme streams. It uses Talko's audio, with no copied movie
sound effects. Silent previews are available through the menu and Y/N keys.
The current state highlights its test button (cyan Neutral, amber YES, red NO).
Timed previews return the highlight to Neutral; incoming serial states use the
same feedback. Buttons also provide hover, press and keyboard-focus feedback.
Typing fields keep normal keyboard behavior. Size/drift are remembered, while
the display starts off on each load. Space requests fullscreen, Escape exits.
Choosing 3D Head/2D Mouth and Bit switches between the displays.

The visual reference is [BIT-GPT 1.1 by Chrismofer](https://editor.p5js.org/Chrismofer/full/B7St2wq1v),
also linked under **About → TRON Bit sources**.
The Console implementation builds its own mathematical meshes and has no new
runtime dependency. Reference attribution and mesh provenance are in
`assets/tronbit/provenance.json`. Run `node tests/bit_test.cjs` for geometry and
stream checks, and `node tests/robotrax_stream_test.cjs` for the actual Talko
hardware capture. Existing mouth, caption, head and detail tests remain valid.

## Talko Robotrax SC-01 mouth

Talko Robotrax emits one exact SC-01 label per serial line while each phoneme
plays, including repeated phones, PA0/PA1 and STOP. Named YES/NO answers instead
send word/STOP events for Bit; other entries retain their phoneme stream. Firmware banks 6–9 add 128
curated Votrax dictionary words; banks 0–5 retain their selections (MY NAME IS pronunciation is corrected).

1. Enable **3D Head** or **2D Mouth**.
2. Choose **Phoneme model → SC-01**.
3. Use **Serial → Connect Port**, select the installed **Talko 2 Robotrax** version, at 115200 baud.
4. On Talko, choose bank 5, SOUND fully left, to play HELLO; banks 6–9 provide
   the new dictionary selections.

The wire format is the existing Votrax protocol (`H`, `EH`, `L`, `L`, `O`,
`STOP`, each on its own line). PLAY/RESULT diagnostics do not animate the mouth.
The firmware queues labels against consumed audio samples, sends silence on a
cut, and sends the current pose after reconnecting. No renderer/map change is
needed; both head and mouth share the SC-01 input model. Use one serial
connection: close a firmware bench/monitor before connecting Console.

Run `node tests/robotrax_stream_test.cjs` after the hardware sweep to check the
actual captured Talko stream against Console's parser, including arbitrary USB
chunk boundaries, repeated labels, pauses, end silence and ignored diagnostics.
An alternate firmware folder can be supplied as the first command argument.

## Talko S.A.M. lip sync

1. Enable **3D Head**, or press **D** and enable **2D Mouth**.
2. In the same menu, choose **Phoneme model → S.A.M.**
3. Use **Serial → Connect Port** and choose the Talko USB port.
4. On Talko, use **bank 7** for vowels and diphthongs or **bank 8** for
   consonants. Turn **SOUND** and press **GATE** to try each sound.
   **Bank 3** (single words) is a quick way to try a phoneme sequence.

Talko S.A.M. 0.6 sends phoneme changes as speech plays in all banks, along
with a pause at the end or on gate cutoff. The head holds its current shape
during an ERROR stutter. Choose **Text Input → Words** to display the spoken
labels alongside the mouth. With 0.5, individual phoneme labels from banks 7
and 8 give a brief mouth preview. Use 0.6 for continuous lip sync.

Console requests the stream with `RS + SAM + US`. Speech events use
`RS + SAM: + phoneme code + US`, with `-` for silence. Console routes those
events to the selected mouth model and keeps the plain labels available for
text display. Close any other serial monitor before connecting Console.

## Talko Monk vowel display

1. Enable **3D Head**, or press **D** and enable **2D Mouth**.
2. Choose **Phoneme model → Talko Monk** in that menu.
3. Use **Serial → Connect Port** and select Talko's USB port.
4. Play a note and turn SOUND, or hold ERROR to follow its vowel movements.

The Talko Monk model offers its five vowel labels in SOUND order:
**UW** (oo), **OH** (oh), **AA** (ah), **EH** (eh), **IY** (ee), plus
**-** for silence. Its preview and demo use those six mouth shapes.
**Text Input → Words** can show the labels alongside the mouth.

The model uses the existing framed vowel stream internally. A sustained
vowel holds the mouth open until another vowel or silence arrives. The
selected model is shared by 2D Mouth and 3D Head and saved for the next visit.
Close other serial monitors before connecting Console.

## Audio input (microphone)

Some modes use the microphone as a live source:

- **Scope**: oscilloscope / frequency bars.
- **Hydra**: audio-reactive background patterns.

Your browser may ask for microphone permission when enabling these features.

## Keyboard shortcuts

- **Space**: toggle fullscreen when 2D Mouth or 3D Head is active; otherwise hide/show the top menu bar
- **Escape**: exit fullscreen
- **D**: toggle developer mode (shows extra menus: 2D Mouth, MIDI, Hydra, …)

**Help** is always available under **About → Help**.


## Experimental 2D Mouth (developer mode)

Press **D** to reveal **2D Mouth**, then select **Enable 2D Mouth**.
This migrates the former `Visual/Robovox_mouth` app into Console, sharing
**Serial → Connect Port** at 115200 baud; it does not open a second port.

- **Renderer:** new animated vector robot, or original bitmap mouth images.
- **Phoneme model:** Votrax SC-01, Votrax SC-02, S.A.M. or Talko Monk.
- **View:** full head or mouth only. Bitmap mode retains all four original faces.
- **Show phoneme / mapping:** code, IPA, viseme ID and input source.
- **Space:** enter / exit actual browser fullscreen for the active vector or bitmap
  display. The head grows to fit the screen, the debug label is hidden, and Scope
  stays visible behind it. **Escape** exits fullscreen; disabling Mouth or
  developer mode also exits.
  Text fields, selects, buttons and modified keyboard shortcuts retain their
  normal keyboard behavior. Exiting restores the previous menu visibility.
- **Preview / test:** choose a phoneme, type an exact code, or play the silent demo.
  An incoming valid serial phoneme stops the demo and takes over immediately.

In a Votrax model, serial input expects one exact Votrax label per line (for example `M`, `AH`,
`SCH`, `PA` for SC-02; `PA0` for SC-01). Split serial chunks are buffered.
Unknown lines and VAX caption frames do not animate the mouth. This works
even when Text Input display is off or is using Full sentence / Word slicing.
No audio analysis, text-to-phoneme conversion, or VAX lip sync is performed.
Animation follows received events; precise alignment with hardware audio is
not guaranteed. Send pause/silence explicitly to close the mouth.

The display starts disabled on every load. Renderer, model, view, face and debug
preferences are retained. Leaving developer mode hides the display and stops
the demo; disconnecting or hiding the page resets to silence. The SVG eyes blink
and mouths interpolate; reduced-motion preferences disable those animations.

`Console.html` remains a single-file app: the 22 original PNG mouths and four
face bitmaps are embedded without conversion. Its existing external fonts and
Hydra dependency are unchanged. Viseme images and mapping provenance are inherited
from Robomouth; see [Microsoft viseme documentation](https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-speech-synthesis-viseme).
This migration does not establish additional rights to the original bitmap assets.

Run `node tests/mouth_test.cjs` for mapping preservation, embedded asset integrity,
stream framing and lifecycle regression checks, and `node tests/sentence_test.cjs`
for the existing captions / word slicing behavior.

## Experimental 3D Head

Open **3D Head → Enable 3D Head** (always in the main menu; no developer mode needed).
**Style → Wireframe / Solid (shaded)** chooses between blue mesh lines and a
smoothly shaded human face. Both modes use the same ready-made MakeHuman hm08
head with its original anatomical proportions and 22 supplied mouth targets.
They share Console's SC-01, SC-02, S.A.M. and Talko Monk phoneme mappings, serial input and silent demo.
The former procedural head has been replaced. Original vector and bitmap modes
remain in **2D Mouth** (developer mode); only one head renderer is active at a time.

- Drag the head, use arrow keys while it is focused, or adjust **View angle**.
- **Head size** scales the display from 50% to 160% (Reset view returns to 100%).
- **Face width** broadens the head from 100% to 140% along its own X axis in
  both styles and at every mesh detail level. It follows rotation and facial
  animation; solid lighting follows the wider surface. The preference is saved,
  and Reset view retains the chosen width. 100% restores the original proportions.
- **Mesh detail** has five settings for both 3D styles: 100% uses the original
  4,786 polygons; 75%, 50%, 25% and 10% use 3,500, 2,400, 1,500 and 1,249 polygons.
  Move toward **Robotic** for larger, more angular polygons. Reduced solid heads
  use flat polygon normals; 100% retains the original smooth shading and wire grid.
  The preference is saved across reloads; Reset view retains the selected detail.
- Choose **Wire colour** in Wireframe style or **Head colour** in Solid style.
  The two colours are saved independently. Head colour changes the shaded surface;
  eyes, teeth and tongue retain their original materials.
- Enable **Auto rotate**, or **Reset view**.
- **Mouth close-up** zooms into the source mesh's lips and jaw.
- The head canvas is transparent outside the mesh, so Scope and Hydra stay visible
  around it. The face itself is an opaque silhouette, so the waveform does not cut
  through the wires. Fullscreen keeps Scope/Hydra running behind the head.
- **Enable 3D Head** uses the same toggle switch style as Scope / Hydra.
- **Space** toggles true fullscreen (document-level, so Scope stays visible);
  **Escape** exits. Input controls retain their normal keyboard behavior.
  Click the head after editing a field to use Space.
- Both 3D styles blink naturally at irregular 3–7 second intervals. Eyelid movement
  blends independently with speech, with quick closure and gentler reopening.
- Reduced-motion preferences disable automatic blinks, auto rotation and mouth interpolation.
  Animation stops when the page or renderer is hidden.

The embedded model contains 4,858 vertices, 4,786 faces and all 22 CC0 viseme
shapes. Original quads provide the wire lines without triangulation diagonals.
WebGL renders depth-tested hidden lines or smooth shaded surfaces. No new library,
model download or network request is needed at runtime; `Console.html` remains
self-contained for all head assets. A WebGL-capable browser is required for 3D.
The existing hardware speech timing limitations still apply.

Reduced meshes use baked edge collapses referencing original source vertices, so
the same 22 mouth targets and independent eyelid targets animate every level.
The source model and its checksum are unchanged. Lip landmarks, fast-moving
eyelid rims, symmetry seams and open boundaries are protected during reduction.
The 10% minimum gives a strongly faceted head; 50% is a useful first comparison.
Regenerate the embedded reduced topologies with
`python3 tools/build_head_detail.py Console.html` after changing the source model.
No simplification runs during playback.

Run `node tests/head3d_test.cjs` to verify the actual mesh, normals, morph targets,
source metadata, embedded asset integrity and interpolation. Existing phoneme /
bitmap and VAX caption tests remain `tests/mouth_test.cjs` and
`tests/sentence_test.cjs`.
Run `node tests/head_detail_test.cjs` for reduced topology, exact boundaries,
connected components and source-exact facial animation at every detail level.

## Chimera anatomical head

**Chimera → Enable Chimera** opens Jameson Hodge's CHIMERA anatomical 3D head.
The menu is visible without developer mode, alongside **3D Head**. Only one of
Chimera, 3D Head, 2D Mouth or TRON Bit is active at a time. Displays start off on
reload; visual preferences are retained.

- Choose **Phoneme model → SC-01 / SC-02 / S.A.M. / Talko Monk** to match the
  firmware. The existing serial parser and S.A.M./Monk framed stream are shared.
- Labels map through their existing IPA entries to CHIMERA jaw, tongue, lips and
  soft-palate poses. Compound sounds advance through their component poses;
  silence returns to a closed resting pose. These are visual approximations.
- Choose a **Phoneme** for manual preview, or **Play demo** for a silent sequence.
  A valid incoming serial phoneme stops the demo and takes over immediately.
- Drag to turn, use arrow keys with the head focused, or adjust **View angle**.
  Enable **Auto rotate** for the same gentle side-to-side motion as 3D Head.
  Manual view changes and **Reset view** turn it off; the setting is remembered.
  **Head size**, **Smooth transitions**, **Reset view** and **Show phoneme / mapping**
  are available in the menu. **Space** enters/exits fullscreen; **Esc** exits.
- Natural blinks are independent of speech. Reduced-motion preferences disable
  blinks, auto rotation and pose interpolation. Rendering pauses when hidden or disabled.

The original CHIMERA `Anatomy3D` renderer and geometry helpers are adapted in
`assets/chimera/`. Anatomy frames are baked from the upstream geometry engine;
the Console interpolates those display frames and articulation presets. No
CHIMERA audio synthesizer, WebAssembly, dictionary, microphone or acoustic
telemetry runs in this mode. Pressure/airflow and pitch-driven expressions are
not displayed. All head data and the Three.js renderer are embedded in
`Console.html`, so opening it directly with `file://` needs no new runtime download.
A browser with WebGL 2 is required for Chimera.

**Licence:** CHIMERA is MIT, copyright (c) 2026 Jameson Hodge; Three.js 0.186.1 is
also MIT. Both full notices are preserved in the HTML bundle and
`assets/chimera/LICENSE-CHIMERA.txt` / `LICENSE-THREE.txt`. Reuse, modification,
redistribution and commercial use are permitted with those notices retained.
See **About → Chimera sources / licence** and `assets/chimera/provenance.json`.
The renderer source is pinned to `6259e880f5d0108b862e98cefd930aa8c5bc0dc5`.
Geometry was generated from the upstream deployed WebAssembly asset retrieved
on 2026-11-11; its binary revision is not advertised, so it is recorded separately
with its URL and SHA-256 rather than attributed to that renderer commit.

To rebuild, use Node 20+ with `esbuild@0.27.0` and `three@0.186.1` installed in a
build folder, then run `node tools/build_chimera.cjs --modules /path/to/node_modules`.
This reuses the embedded pose data. Add `--wasm /path/to/chimera.wasm` to regenerate
geometry using the upstream CHIMERA JSON API. The build tool updates the embedded
bundle and provenance hashes; build dependencies are not needed for playback.
Run `node tests/chimera_test.cjs` to verify every model's IPA mapping, finite
geometry, internal articulator differences, compound sounds, notices and hashes.

## 3D Head sources and license

These sources are also available in **About → 3D Head sources**.

- **Head:** MakeHuman Community, hm08 base mesh.
  [Pinned mesh source](https://raw.githubusercontent.com/makehumancommunity/makehuman/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/makehuman/data/3dobjs/base.obj),
  revision `a8bc2d54ff0ac92e78ff71431b1023eda42bf482`.
- **22 mouth shapes:** [Visemes 01](https://static.makehumancommunity.org/assets/assetpacks/visemes01.html)
  by **Mika Suominen**. Each target is explicitly marked CC0 in the pack metadata.
  [Original target pack](https://files.makehumancommunity.org/functional/visemes01.zip).
- **Eyelid blinks:** left/right blink targets from [Faceunits 01](https://static.makehumancommunity.org/assets/assetpacks/faceunits01.html)
  by **Mika Suominen**, explicitly CC0 in the pack metadata.
  [Original target pack](https://files.makehumancommunity.org/functional/faceunits01.zip).
- **Asset license:** [CC0 1.0 Universal](https://static.makehumancommunity.org/about/license.html).
  The mesh, viseme and eyelid data may be used, modified and redistributed, including
  in public GitHub repositories. The full upstream legal text is in
  `assets/head3d/CC0-1.0.txt`. Asset URLs, author names, revision and SHA-256
  checksums are in `assets/head3d/provenance.json` and the embedded model metadata.
- **Adaptation:** head/neck extraction, original vertex ID remapping, translation
  and a clean display cut at the neck. Facial proportions and source mouth targets
  are preserved. The renderer, loader, solid shading and viseme interpolation are
  Console code. No MakeHuman application code is incorporated; its application
  software license is separate from the CC0 asset license.

To reproduce the embedded data, download the three checksum-pinned assets above and run:

```sh
python3 tools/build_head_asset.py --base base.obj --visemes visemes01.zip --faceunits faceunits01.zip --output head.json
```

The source and license statements here cover the replacement 3D assets. Existing
bitmap assets retain their previously documented provenance.
