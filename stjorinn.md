# STJÓRINN
*Custom MIDI controller firmware · M-VAVE SMK-37 PRO*

I developed STJÓRINN around the way I work with multiple hardware synthesizers and the Digitakt II as my central sequencer.

I wanted to be able to select an instrument, play it from a keyboard, record the performance into the Digitakt and immediately continue working within the Elektron sequencing environment.

## Controller design

- 37 velocity-sensitive keys
- Direct MIDI channel selection using 16 pads
- Independent USB and TRS MIDI routing
- Pitch bend and modulation
- Octave control and MIDI panic
- Active output monitoring
- Note management across channel changes and reconnections

These describe the controller implementation. The complete USB performance route below has its own hardware evidence; TRS, pitch bend and CC1 were not confirmed across that route.

## Hardware integration

The controller has been tested in a three-device configuration consisting of the SMK-37 PRO, SLÁTRARINN and Digitakt II.

```mermaid
flowchart LR
  K["STJÓRINN / SMK-37 PRO"] -->|"USB notes"| S["SLÁTRARINN / MIDI bridge"]
  S -->|"Record into active MIDI track"| D["Digitakt II"]
  D -->|"USB sequence playback"| V["SLÁTRARINN / sound engine"]
```

*The observed MIDI workflow, not a diagram of every physical cable or audio output.*

User hardware testing on **25 December 2026** confirmed note recording and playback, velocity, note duration, STOP behaviour, pattern switching, Song Mode and Project reload. The test included A01 → A02 → A01 and returning to the saved Project.

A live sound alone was not enough to establish the route: notes had to appear in the Digitakt recording and play back from SLÁTRARINN without continuing to play the keyboard.

Pitch bend and modulation over the complete route, and the independent TRS paths, remain outside that hardware result.

## Foundations

The firmware builds on **Vector37 0.3.2 by genkigenki**, with a dedicated controller implementation developed for this workflow.

[Vector37](https://github.com/genkigenki/Vector37) is GPL-3.0-only. Its platform lineage includes SLOOP/Felucca by Leo Kuroshita / Hugelton Instruments and SMK/Vector37 by M. Geisler. Existing notices and the Terminus font's OFL licence are retained in the development project.

This is a project and workflow showcase, without firmware, source, device backups or a flash package.

## Related work

[SLÁTRARINN](README.md#slátrarinn) supplies the sound engine and bridge in the tested setup, while [Digitakt II](README.md#digitakt-ii) records and sequences the performance.

[Musical Starting Surface](musical-starting-surface.md) takes a different route: inspect an idea and recreate it manually on a sequencer. It is not the MIDI bridge shown above.

[MOLI](moli.md) is a separate FM-1 instrument, using related platform foundations for a different purpose.

[Profile](README.md) · [SLÁTRARINN](README.md#slátrarinn) · [Digitakt II](README.md#digitakt-ii)
