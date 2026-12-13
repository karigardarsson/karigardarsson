# Digitakt II · Patterns and songs

[All experiments](README.md) · [Digitakt sounds](digitakt-sounds.md) · [Syntakt and the workbench](workbench.md)

I use Song Mode a lot. I’d like to get through a verse and a chorus with the same pattern and still have the bass line go somewhere different the second time round.

## Song Lab X1

Where else did I use this pattern? If A01 turns up three times in a song, the empty label spaces get **1/3**, **2/3** and **3/3**. My own labels take priority.

**In the emulator** the numbers followed the rows during scrolling. They’re drawn on the screen. There’s nothing extra to save.

## Song Morph

I want the filter to open slowly across all the repeats of a row. I also want that one step where I deliberately shut it to stay shut. The parameter lock wins.

**In my builder.** The first version had an encoder problem. The repaired editor passed the emulator checks, including giving me the ordinary Song editor back without changing the field underneath it.

## Scenes

Pick two tracks and make four starting points from their filter, volume, delay and reverb settings. I can edit them, move between them and let the song hold the last scene until the next cue.

**On my Digitakt** I tried the early scene controls. The later version with four starting scenes, undo and Song HOLD passed in the emulator.

## MIDI Machines

Same pattern in the verse and the chorus, with a different transposition or a different movement on a synth hooked up over MIDI. A clip can run across several song rows.

**Mixed results.** An early editor build failed on my Digitakt. The later composition build passed playback and control tests in emulation. I still need to hear the external synth come back in the right state after a restart.

## Pattern LAB 02

Give me a starting phrase, a bass line or a lead. Let me listen to it and keep the bits I want to edit as ordinary trigs.

**I tried BASS over MIDI on the FM-1.** The knobs for mode, range, variation and root were much too sensitive. The fix passed in the emulator. That tells me the numbers change correctly. I need the knobs to tell me how it feels.

## Pattern Garden

I already have a track I like. Give me variations on its groove, rhythm, notes or samples.

**In my builder** alongside Pattern LAB. Both wanted the [H button](mr-modular.md), obviously. We went with H for LAB and FUNC+H for Garden. Both opened correctly in the emulator.

## EucliLab

Let a Euclidean kick run on track 1. Fit a bass part into the gaps on track 2, capture a phrase and write it into an empty pattern I can edit.

**In the emulator** we got through capture, write, undo and playback. My problem with it was the setup. I had to prepare two tracks and then match both sounds in a second pattern just to keep a phrase. That’s a lot of work for a bass line.

## EuclMotion EVOLVE

Pick a starting setup and try SOFT, GROOVE or WILD. Variation 37 always comes from the original, so I can go through another hundred and still get 37 back.

**I used the earlier EuclMotion on my Digitakt.** Knowing my way around LFO routing helped, but the setup took too long for my liking. The numbered variations reached a software-tested build.

## Slice Instrument 01

I wanted to play a chain of piano or guitar notes across the keyboard. I was quite adamant about keeping the waveform in front of me. Each zone starts on a new slice at its recorded pitch, then transposes it until the next zone.

**Test build.** We kept the Digitakt’s own slice editor, markers, zoom and pan. Caught an early version transposing the note twice. The corrected pitch ratios passed in software. You still have to put the recordings in the right order yourself.

---

Digitakt II OS 1.17 · Includes work built on [digikit by Em D](https://github.com/ElekLabs/digikit).

[Syntakt and the workbench →](workbench.md) · [Back to the lab](README.md)
