# Syntakt

[Original MAX 1.0](#original-max-10) · [My OS 1.42 setup](#my-os-142-setup) · [QoL](syntakt-qol.md) · [LUMEN](lumen.md#syntakt)

## Original MAX 1.0

**OS 1.41 · Windows 11 x64 · Experimental release**

On SY CHORD, try turning WAVE from **72** through **76** to **80**. Those are FM Bright, FM Glass and FM Wood. You can stop anywhere between them. I put together a bank of 31 waves for MAX, each with its own picture on the Syntakt.

[Windows builder on GitHub Releases](https://github.com/karigardarsson/Synthack-OS/releases/tag/syntakt-max-v1.0) · [Installation](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/tools/max/release_1_0/INSTALL.md) · [Recovery](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/RECOVERY.md)

The builder needs your own Elektron **OS 1.41** file. Back up your projects first. Sounds that use the replaced waves will sound different. WAVE 0 stays the same.

### What else is in the build?

- **FX3** adds a third send. Turn up SND3 on a track and go to the second FX REVERB page to choose chorus, flanger, phaser or crusher.
- **Beat Repeat** loops steps across all tracks, including the analogue ones. Hold 13 or 14 on the FX track and release to drop back into the pattern.
- **Déjà Vu** gives the LFO a repeating sequence of random values. Try DV-T with SPH at 64 to restart the sequence on each note.
- **Master compressor** puts the controls and gain reduction meter on FX SYN. You also get separate levels for the two mono inputs and parameter values in Hz, dB and ms.

I brought together mods from Angelo-politek and the SyntHack contributors with Bezronczek’s Déjà Vu and SY CHORD work, put together the wave bank and built the Windows app.

[Source](https://github.com/karigardarsson/Synthack-OS/tree/syntakt-max-release) · [All 31 waves](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/tools/max/release_1_0/RELEASE_NOTES.md) · [Credits and licences](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/tools/max/release_1_0/ATTRIBUTION.md)

## My OS 1.42 setup

These are from my own builds on OS 1.42. The MAX 1.0 download above runs on 1.41 and doesn't include them.

### [Modular+](modular-plus.md#syntakt)

[Highway](https://github.com/laikrodiz/syntakt) added Scenes and the arpeggiator in later versions. I wanted the blend between two scenes to follow the song. When I select Song Morph in my builder, it adds Scenes automatically.

<a href="media/modular-syntakt.png"><img src="media/modular-syntakt.png" width="510" alt="Song Morph selected with Scenes added automatically"></a>

### [Syntakt QoL](syntakt-qol.md)

Hold TRK and the keys show track colours. Go to pattern selection and the same keys show pattern colours. Both are optional, along with 14 other settings under Personalize.

<a href="media/track.png"><img src="media/track.png" width="256" alt="Set Track Color"></a> <a href="media/pattern.png"><img src="media/pattern.png" width="256" alt="Set Pattern Color"></a>

### [LUMEN](lumen.md#syntakt)

I can split the trig keys into groups and give each group its own colour, speed and movement. Here’s the layer editor I use for the Syntakt.

<a href="media/lumen-syntakt.png"><img src="media/lumen-syntakt.png" width="440" alt="Syntakt light layers in LUMEN"></a>
