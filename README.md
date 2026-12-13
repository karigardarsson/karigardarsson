# Hey, I'm Kári

I'm from Iceland. I make music and mods for the Digitakt II and Syntakt.

[Digitakt II](#digitakt-ii) · [Syntakt](#syntakt) · [LUMEN](lumen.md) · [Modular+](modular-plus.md) · [Instruments](#instruments) · [More projects](#more-projects) · [Experiments](experiments/README.md)

## Digitakt II

### [Sample Editing Pack](https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing)

[SmartSlice](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/smartslice.md) found 11 slices in this two-second drum fill. It adds **SMART** to CREATE SLICE GRID. You can still move the markers in the usual editor.

<a href="https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/smartslice.md"><img src="media/rockfill.png" width="256" alt="SmartSlice on a drum fill"></a> <a href="https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/samplelab.md"><img src="media/samplelab.gif" width="256" alt="SampleLAB SmartChop and trim"></a>

*Emulator screens. I used the drum recording to supply the waveform for the SmartSlice screen.*

If I want the snare on its own, [SampleLAB](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/samplelab.md) lets me trim it and save it to the **+Drive** or the project’s **sample pool**.

[Universal Zoom](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/zoom.md) goes up to 64×. [CFADE](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/cfade.md) smooths out the loop point.

[Windows and Mac downloads](https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing) · [All controls](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/docs/HOW_TO.md)

### [Digitakt II QoL](https://github.com/karigardarsson/digitakt-ii-research/tree/main/qol)

I can see which steps have parameter locks, check where a paste will land and compare a value with the one I saved. There are 18 options I can switch on individually.

<img src="media/saved-now.png" width="256" alt="Digitakt II showing saved and current sample start values">

### [All-in-One](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/ALL_IN_ONE_v0.3.0.md)

I added [Musical WAVE](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/musical-wave.md) so I could tune WAVE to a scale. This Windows beta also includes Déjà Vu, [Plaits and four DX7 banks](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/plaits.md).

[Digitakt II releases](https://github.com/karigardarsson/digitakt-ii-research/releases) · [Credits](https://github.com/karigardarsson/digitakt-ii-research/blob/main/all-in-one/THIRD_PARTY_NOTICES.md)

## Syntakt

### [Syntakt MAX](syntakt.md)

MAX was my first public firmware project. I put together a collection of community mods, worked on the 31-wave bank for SY CHORD and made a Windows app for building the firmware.

[Highway](https://github.com/laikrodiz/syntakt) later joined in and added the arpeggiator and Scenes. I've kept working on my own branch too.

[MAX 1.0 for OS 1.41](syntakt.md#original-max-10) · [My OS 1.42 setup](syntakt.md#my-os-142-setup) · [Credits](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/tools/max/release_1_0/ATTRIBUTION.md)

### [Syntakt QoL](syntakt-qol.md)

I can colour-code the tracks and patterns, see which pages have trigs and jump to another pattern on the next step.

<a href="syntakt-qol.md"><img src="media/syntakt-qol.png" width="384" alt="Syntakt QoL options and colour editors"></a>

[All 16 options and the colour controls](syntakt-qol.md)

## [LUMEN](lumen.md)

I wanted to be able to tell which page I was editing and which one was playing just by looking at the lights. In this Digitakt theme I'm editing page 2 in red while page 3 plays in green.

<a href="lumen.md"><img src="media/lumen-pattern.gif" width="448" alt="LUMEN pattern preview with amber notes, a magenta playhead, page 2 red and page 3 green"></a>

I built LUMEN on Windows to design LED themes for my Digitakt II and Syntakt. I can give the empty steps a white glow, make a row of buttons breathe together or send a wave across the panel.

[Inside LUMEN Studio](lumen.md)

## [Modular+](modular-plus.md)

I made a Windows firmware builder for each box. I can save the combination of mods I use every day, try a different set and see what fits.

<a href="modular-plus.md#digitakt-ii"><img src="media/modular-digitakt.png" width="286" alt="Digitakt II Modular+"></a> &nbsp; <a href="modular-plus.md#syntakt"><img src="media/modular-syntakt.png" width="286" alt="Syntakt Modular+"></a>

[Digitakt II builder](modular-plus.md#digitakt-ii) · [Syntakt builder](modular-plus.md#syntakt)

## Instruments

### [GRLAB](experiments/grlab.md)

A granular synth for the Digitakt II. The first screen looked like a spreadsheet. I wanted to see the grains get bigger and the cloud get denser as I turned the knobs.

<a href="experiments/grlab.md"><img src="experiments/media/grlab-cloud.png" width="256" alt="GRLAB CLOUD with a guitar sample"></a>

### [Resonant Grafting](experiments/resonant-grafting.md)

On the Digitakt II, I load a recording of a piece of metal into **BODY**. It picks out twelve frequencies where the metal rings. I can then use a kick, a click or a rimshot from another sample to play those resonances.

<a href="experiments/resonant-grafting.md"><img src="experiments/media/rg-metal-grit.png" width="256" alt="Resonant Grafting with METAL GRIT loaded"></a>

### [Counterbody](experiments/counterbody.md)

A synth I play in the browser. Each note gets its own string. All the strings share one body, so the next note depends on what I just played.

## More projects

[2600 Discovery Lab](https://karigardarsson.github.io/discovery-2600/?discovery) - Open it next to a Behringer 2600. It shows you which fader to move or where to plug in a cable, then what to listen for. [Íslenska](https://karigardarsson.github.io/discovery-2600/?discovery&lang=is)

[MIDI Swiss Army Knife](https://github.com/karigardarsson/midi-swiss-army-knife) - A Teensy-based MIDI controller I built around the Digitakt II. In MIX LAB I can start with a kick, browse rhythm variations and send the one I want to a track.

[Lunar Apparatus](https://github.com/karigardarsson/lunar-apparatus) - An instrument I'm building around a Daisy Seed, with a touchscreen, live sampling and resynthesis.

[+Drive Browser](drive-browser.md) - I can browse samples on my Digitakt II, send WAVs from Windows and save samples back to the PC. The app reads each upload back to check the audio.

[Pattern LAB, Garden and Song Mode](experiments/patterns-and-songs.md) - I use Song Mode a lot. If A01 comes up three times, Song Lab marks the rows 1/3, 2/3 and 3/3 wherever I haven't put a label.

## Experiments

[Engine 49](experiments/engine-49.md) - I tried breeding synth engines on the FM-1. One of the presets is still called Nurgle.

[Drum Mutants](experiments/drum-mutants.md) - Six drum synths for the Syntakt, including a shaker made of colliding particles and a drum that cracks a bit more every time I hit it hard enough.

[The blind trial](experiments/blind-trial.md) - I gave three Codex agents the same starting code and the same prompt to see if they'd build the same synth.

[Project Darwin](experiments/darwin.md) - Two Codex sessions, a Mutator and a Parasite. Each had to work with whatever the other one left behind.

[Capitol 55](experiments/capitol-55.md) - Eight Codex experiments and the one that changed how I test my firmware.

> I sent eight agents into the mines to waste some tokens.
>
> One of them came back with regulatory authority.

[Browse all the experiments](experiments/README.md)

---

I use ChatGPT to bounce ideas around and Codex for much of the research, programming and testing. Much of my Digitakt II work builds on [DigiKit by Em D](https://github.com/ElekLabs/digikit). Individual projects have their own credits and licences.
