# Syntakt and the workbench

[All experiments](README.md) · [Digitakt sounds](digitakt-sounds.md) · [Patterns and songs](patterns-and-songs.md)

## SY PATCH

A semi-modular FM synth on the Syntakt. Two routing slots with 25 options each. `E>FM` sends the decay envelope to FM depth. `L>P2` sends the LFO to the pitch of the second oscillator.

I kept having to look these up while I was playing.

> I’m fine with loads of options as long as I can learn my way around it and understand the connections.

## Modular Synth Lab 01 · Digitakt II

Here’s what a connection looks like on the Digitakt experiment.

**FILTER → Cutoff source → OSCILLATOR 2**

A picks the module, B picks the control and C changes it. I can start with two sine waves and a mixer and patch in a wavefolder, a filter and some modulation.

The controls and audio routing worked in the emulator. I’d like to see how fast I can patch something up with those three knobs on the Digitakt.

## SY ANCESTOR

Each note changes the thresholds and connections in twelve switching cells. The next note starts with whatever the last one did to them. Set RATE to zero to keep a sound you like.

We tested that in software along with reset and recall. I still want to hear if the changes sound any good or if it just crackles.

## SY ORIGAMI

Two vibrating strips. While a note’s playing I can join them into a loop, split them or feed them back into each other. I wanted them to keep ringing while I did that.

The note kept going in the emulator. I still need to try it on the Syntakt.

## SY SYMBIOSIS

I can route the audio from two neighbouring MATTER tracks into each other’s resonators. Both tracks have to agree to this. I switch it on for each one separately. The audio takes about two thirds of a millisecond to travel each way.

The pair worked in software. I don’t know how much else I can run alongside them on the Syntakt yet.

## Song Mutations

I wanted to try different arrangements of the same patterns and hear each take before deciding whether to keep it.

On my Syntakt I generated TAKE A, started it and got a hi-hat that went on indefinitely. STOP did absolutely nothing. I had to switch the Syntakt off.

Codex found a bug at the end of a song. We never established whether it caused the freeze. I parked that build.

[How these four Syntakt experiments started in Capitol 55](capitol-55.md)

## FM-1 DEV

A bank of eight resonances and four operators with all sixteen possible connections between them. The Windows version uses the same synthesis code as the instrument.

I heard both engines on the FM-1 and checked note release on the phase network. The editor has 176 parameters, so there’s plenty left to try.

[What happened when we got to engine 49](engine-49.md)

## MUTANT · Bodies, strings and contact

What happens if I hit a string with something harder? Or hit it further along? How much of that can I get a second string to pick up?

I ran seventeen comparisons on the computer. I also tried bowing, damping and lots of tiny collisions. The [Syntakt machine with the same name](drum-mutants.md) is a separate experiment with two moving rails.

## FM-1 updates · the missing fifth message

An FM-1 update could lose message 5 out of 32. It arrived between two checks and got cleared before the code waiting for it saw it.

We left late messages for the next pass. All 32 got through on the same cold reload in the emulator.

## The restore tool

I use this tool to collect the source files for an experiment from several folders, restore them in a fresh folder and check each one against the saved copy.

I tried it with 108 files. It restored the lot and refused to overwrite an existing folder.

---

The SY PATCH comment is translated from Icelandic. The Digitakt work uses [digikit by Em D](https://github.com/ElekLabs/digikit).

[Back to the lab](README.md) · [Digitakt sounds](digitakt-sounds.md)
