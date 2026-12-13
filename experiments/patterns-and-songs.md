# Digitakt II · Patterns and songs

[All experiments](README.md) · [Digitakt sounds](digitakt-sounds.md) · [Syntakt and the workbench](workbench.md)

I use Song Mode a lot. Each row tells the Digitakt which pattern to play and how often to repeat it. I wanted to see where I’d reused a pattern and change what happens on each repeat.

## Song Lab X1

Where else did I use this pattern? If A01 turns up three times in a song, the empty label spaces get **1/3**, **2/3** and **3/3**. My own labels take priority.

I checked the scrolling in the emulator. The numbers stayed with the right rows. They’re worked out on the fly so there’s nothing extra to save.

## Song Morph

I want the filter to open slowly as a row repeats. If I’ve locked it shut on one step, it should stay shut on that step every time.

This one’s in my builder. We fixed an encoder problem and checked in the emulator that I could go back to the regular Song editor without accidentally changing the value under the cursor.

## Scenes

I can take the filter, volume, delay and reverb settings from two tracks and get four scenes to start with. I can edit those, move between them and have the song hold a scene until the next cue.

I tried the early controls on my Digitakt. The version with four starting scenes, undo and Song HOLD passed in the emulator.

## MIDI Machines

I wanted to transpose an external synth for the chorus or change what I was sending it over MIDI. One clip can run across several song rows.

The first editor I tried failed on my Digitakt. Playback and the controls worked in a later build in the emulator. I still need to check what the external synth does when I restart.

## Pattern LAB 02

I wanted a quick way to get a bass line or a lead going. Listen to a few variations, keep the bits I like and edit them as ordinary trigs.

I tried BASS with the FM-1 over MIDI. The knobs for mode, range, variation and root were way too sensitive. The fix passed in the emulator. I still have to try the knobs again on the box.

## Pattern Garden

Garden starts with a track I already like. I can try variations on the groove, rhythm, notes or samples.

I originally gave both tools the same shortcut. In my combined firmware, pressing knob **H** opens Pattern LAB and **FUNC + H** opens Garden. I checked both shortcuts in the emulator.

## EucliLab

I can spread a set number of kick hits evenly across track 1 and fit a bass part into the gaps on track 2. When I hear a phrase I like I can capture it and write it to an empty pattern.

Capture, write, undo and playback all worked in the emulator. What bugged me was having to set up two tracks and then match both sounds in a second pattern just to keep the phrase. That’s a lot of work for a bass line.

## EuclMotion EVOLVE

EuclMotion generates variations on a rhythm. I pick a starting setup and try SOFT, GROOVE or WILD. Variation 37 always comes from that starting setup, so I can try another hundred and still get 37 back.

I’d tried the earlier EuclMotion on my Digitakt. Even knowing my way around the LFOs it took too long to set up. The build with numbered variations passed the software tests.

## Slice Instrument 01

I wanted to play a chain of piano or guitar notes across the keyboard and see the waveform the whole time. Each zone starts on a new slice at its recorded pitch. Play higher and it transposes until you hit the next slice.

We kept the Digitakt’s slice editor, markers, zoom and pan. An early version transposed each note twice. We fixed that and checked the pitch ratios in software. You still have to put the recordings in the right order yourself.

---

Digitakt II OS 1.17 · Includes work built on [digikit by Em D](https://github.com/ElekLabs/digikit).

[Syntakt and the workbench →](workbench.md) · [Back to the lab](README.md)
