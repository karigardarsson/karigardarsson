# Digitakt II · Patterns and songs

## Song Lab X1
Labels repeated Song patterns as 1/3, 2/3 and 3/3 without overwriting user row names. Emulator scrolling checks passed; labels are calculated rather than added to saved data.

## Song Morph
Sets track parameter start/end values over Song-row repeats while preserving step-lock precedence. Encoder handling and return to the native Song editor were checked in the emulator. Included in the personal builder.

### Song Morph example

Use A01 in three Song rows, then open a track filter over four repeats of the final row. A parameter lock that shuts the filter on one step still wins on that step. Song Lab's **1/3, 2/3, 3/3** labels show the other uses of the same pattern without making copies.

## Scenes
Four editable starting scenes can capture filter, volume, delay and reverb settings across two tracks. Song HOLD, starting scenes and undo have emulator evidence; earlier controls also have limited device observations.

## MIDI Machines
An external-synth phrase can extend over multiple Song rows, with transpose and MIDI changes. The first hardware editor failed; later playback/control checks passed in the emulator. External-synth restart behaviour remains unverified.

## Pattern LAB 02
Audition bass/lead variations and accept material as ordinary trigs. Initial FM-1 MIDI testing found over-sensitive mode, range, variation and root controls. The correction passed emulator tests and awaits physical control review.

## Pattern Garden
Offers groove, rhythm, note and sample variations for an existing part. In the combined firmware, H opens Pattern LAB and FUNC+H opens Garden; both entry routes were checked in the emulator.

## EucliLab
Distributes hits and fits a bass part into gaps. Capture, writing to an empty pattern, undo and playback passed emulator checks. Two-track and Sound setup remain workflow requirements.

## EuclMotion EVOLVE
Provides repeatable SOFT, GROOVE and WILD rhythm variations from a fixed starting state. Earlier EuclMotion has device-use observations; the numbered-variation build has software evidence.

### Repeatable rhythm variations

Variation **37** is derived from the selected starting setup, rather than whichever variation was heard last. This makes it possible to try many alternatives and return to the same numbered result.

EucliLab's recorded example places a fixed number of kick hits evenly on track 1, fits bass notes into the gaps on track 2, then captures the phrase into an empty pattern. Sound matching and two-track setup remain part of that workflow.

## Slice Instrument 01
ZONE assigns sample slices to evenly spaced keyboard ranges using first slice, root note and keys per zone. With four keys per zone, C–D♯ use one slice and E begins the next. Recordings must be ordered to match the spacing. Native waveform, markers, zoom and pan remain available; mapping is session-only. A double-transposition defect was corrected and pitch ratios passed software checks. Hardware evaluation remains open.

### Three piano recordings across a keyboard

With recordings of **C, E and G♯** in that order and four keys per ZONE, C–D♯ use the C recording, E–G use the E recording, and G♯ begins the third zone. A recorded E can therefore take over at its original pitch instead of continuing to transpose C upwards. Uneven sample spacing still needs manual preparation.

Includes work built on [DigiKit by Em D](https://github.com/ElekLabs/digikit).

[Projects](README.md) · [Profile](../README.md)
