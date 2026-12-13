# Syntakt and the workbench

[All experiments](README.md) · [Digitakt sounds](digitakt-sounds.md) · [Patterns and songs](patterns-and-songs.md)

## SY PATCH

A semi-modular FM synth on the Syntakt. Two routing slots, 25 choices apiece. `E>FM` sends the decay envelope to FM depth. `L>P2` sends the LFO to the pitch of the second oscillator.

**Playing it**, I kept having to look up the abbreviations. Here’s what I wrote when we were discussing the layout.

> I’m fine with loads of options as long as I can learn my way around it and understand the connections.

I like learning a synth. I wanted to keep the routing possibilities and make the connections easier to read.

## Modular Synth Lab 01 · Digitakt II

For comparison, here’s how one of the connections reads on the other box.

**FILTER → Cutoff source → OSCILLATOR 2**

A selects the module, B selects the control, C changes it. Start with two sines and a mixer, then patch in a wavefolder, a filter and some movement.

**In the emulator** the panel and signal path both worked. I still want to find out how quickly I can make a patch I like with those three knobs.

## SY ANCESTOR

Playing a note changes the thresholds and connections inside twelve little switching cells. The next note gets the instrument the last note left behind. Turn RATE down to zero to keep it there.

**Software tests** covered inheritance, reset and recall. Whether the changes between notes sound musical or just crackle is still open.

## SY ORIGAMI

Two ringing strips. While a note is still going, join them into one loop, split them or feed them back into one another. The idea was to keep the energy already in the strips when the connections change.

**In the emulator** the held note survived the rewiring. The sound and the feel of turning that knob on the Syntakt are still open.

## SY SYMBIOSIS

Two neighbouring MATTER tracks excite each other’s resonators with their actual audio. There’s about two thirds of a millisecond of delay each way. Both tracks have to agree to this.

**Software tests** passed for the paired voices. I haven’t established how much else I can get away with running alongside them on the box.

## Song Mutations

Make another arrangement from the same patterns. Let me listen to a take before I decide whether to keep it.

**On my Syntakt** I generated TAKE A, started it and got a hi-hat that went on indefinitely. STOP did absolutely nothing. I had to switch the Syntakt off. Codex found a bug at the end of a song. We never established whether it caused the freeze. I parked that build.

[Where those last four came from](capitol-55.md)

## FM-1 DEV

A bank of eight resonances and four operators with all sixteen possible connections between them. The Windows version uses the same synthesis code as the instrument.

**On the FM-1** I heard both engines and checked note release on the phase network. The editor has 176 parameters, so there’s plenty left to try.

[What happened when we got to engine 49](engine-49.md)

## MUTANT · Bodies, strings and contact

What changes if the thing hitting a string is harder? What if I hit it a little further along, or let another string pick up the vibration?

**Seventeen comparisons on the computer.** There are also studies of bowing, material loss and lots of very small collisions. These were individual sound experiments. The [Syntakt machine with the same name](drum-mutants.md) has two moving rails.

## Where did frame five go?

An FM-1 update could lose the fifth message in a run of 32. It arrived between two checks, just in time for a part of the program that had never seen it to take it away.

**In the emulator** leaving late arrivals alone until the next pass got all 32 through the same cold reload.

## The restore tool

I had bits of experiments scattered all over the place. This puts the source files back together in a fresh folder and checks each one against the saved copy.

**Tried on 108 real files.** It restored them and refused to write over a folder that already existed.

---

The SY PATCH comment is translated from Icelandic. The Digitakt work uses [digikit by Em D](https://github.com/ElekLabs/digikit).

[Back to the lab](README.md) · [Digitakt sounds](digitakt-sounds.md)
