# Digitakt II · Patterns and songs

[All experiments](README.md) · [Digitakt sounds](digitakt-sounds.md) · [Syntakt and the workbench](workbench.md)

I like writing in Song Mode. I get sick of copying patterns.

Say I’ve got a bass line in A01. It comes in under the drums, disappears for a bit and comes back near the end. This time I want the filter to open over four repeats. Then I decide one of the bass notes is wrong.

How many copies of A01 do I have to go and fix?

I wanted to see how much of a song I could arrange with a handful of patterns. The first thing we did was put a number in an empty box.

## Song Lab X1

If three rows use A01, Song Lab marks them **1/3**, **2/3** and **3/3**. Now I can see where else I’m about to change that bass note. If I’ve named a row myself, the name stays.

I checked the scrolling in the emulator. The numbers stayed with the right rows. They’re worked out on the fly so there’s nothing extra to save.

## Song Morph

On that last row I can pick a track, set the start and end values for the filter and let it open over all four repeats. There’s one step where I’ve locked the filter shut. I still want that little hole in the bass line on the fourth pass. The lock wins.

This one’s in my builder. We fixed an encoder problem and checked in the emulator that I could go back to the regular Song editor without accidentally changing the value under the cursor.

## Scenes

Sometimes I want to change the sound of two tracks together and leave them that way until the next section.

I can take the filter, volume, delay and reverb settings from two tracks and get four scenes to start with. I can edit those, move between them and have the song hold a scene until the next cue.

I tried the early controls on my Digitakt. The version with four starting scenes, undo and Song HOLD passed in the emulator.

## MIDI Machines

I wanted to transpose an external synth for the chorus or change what I was sending it over MIDI. One clip can run across several song rows.

The first editor I tried failed on my Digitakt. Playback and the controls worked in a later build in the emulator. I still need to check what the external synth does when I restart.

## Pattern LAB 02

I wanted a quick way to get a bass line or a lead going. Listen to a few variations, keep the bits I like and edit them as ordinary trigs.

I tried BASS with the FM-1 over MIDI. The knobs for mode, range, variation and root were way too sensitive. The fix passed in the emulator. I still have to try the knobs again on the box.

## Pattern Garden

By the time I get to Garden I’ve already got a part I like. The question is what could happen next. I can try changing the groove, rhythm, notes or samples.

I went back to this a few weeks later because I was starting to forget where I’d put half my own mods.

> I want to come across my mod when I’m already doing the thing it helps me with.

For Song Morph that’s when I’m arranging the rows. For Scenes it’s while a pattern is playing. For Garden it’s when I’ve got that bass line going and I’m wondering what to do with it on the next pass.

I originally gave both tools the same shortcut. In my combined firmware, pressing knob **H** opens Pattern LAB and **FUNC + H** opens Garden. I checked both shortcuts in the emulator.

## EucliLab

I can spread a set number of kick hits evenly across track 1 and fit a bass part into the gaps on track 2. When I hear a phrase I like I can capture it and write it to an empty pattern.

Capture, write, undo and playback all worked in the emulator. What bugged me was having to set up two tracks and then match both sounds in a second pattern just to keep the phrase. That’s a lot of work for a bass line.

## EuclMotion EVOLVE

EuclMotion generates variations on a rhythm. I pick a starting setup and try SOFT, GROOVE or WILD. Variation 37 always comes from that starting setup, so I can try another hundred and still get 37 back.

I’d tried the earlier EuclMotion on my Digitakt. Even knowing my way around the LFOs it took too long to set up. The build with numbered variations passed the software tests.

## Slice Instrument 01

Say I’ve got a recording of somebody playing C, E and G♯ on a piano, with a bit of space between the notes. I put a slice marker at the start of each one.

I could play the whole keyboard using just the C. By the time I get to E I’m pitching that C up four semitones. I’ve got a perfectly good E sitting right next to it.

In **ZONE** I can set the first slice, the root note and how many keys each slice covers. With four keys per zone, C through D♯ play the first slice. On E the next recording takes over at its original pitch.

G♯ brings in the third. The zones are evenly spaced, so I have to put the recordings in the right order and match the spacing myself.

> Don’t give me a blind slice editor.

I want to zoom in on that E and see exactly where I put the marker. We kept the Digitakt’s own waveform, markers, zoom and pan. The mapping lasts for the session.

An early version transposed each note twice. We fixed that and checked the pitch ratios in software. I still need to try it on the Digitakt.

---

Digitakt II OS 1.17 · Includes work built on [digikit by Em D](https://github.com/ElekLabs/digikit).

[Syntakt and the workbench →](workbench.md) · [Back to the lab](README.md)
