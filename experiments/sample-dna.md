# Sample DNA

*Digitakt II × Syntakt · Elektron Crossbreed*

As part of [Capitol 55](capitol-55.md), I asked a Codex agent for the simplest useful way to connect my Digitakt II and Syntakt in Song Mode.

It came back with a perfectly sensible way to use the Digitakt to move the filter on the Syntakt. One cable. No firmware changes.

> **Me**\
> Think much bigger. DSP level if possible.

## One pattern, five samples

I wanted to record a glass on the Digitakt and get MATTER, a synth on the Syntakt, to ring like that glass. Halfway through a song I wanted to switch to a kalimba without changing a single note.

We tried five sounds on the computer.

**Glass → kalimba → metal → guitar chord → speech**

Same notes, rhythm and attack each time. MATTER generated all the audio. We used the recordings to work out which frequencies should ring and how fast they should die away.

Each sound took **68 bytes**. With speech, that captured the resonances of a single instant. That’s enough to model the resonances at that moment, but it leaves out how they change as someone speaks.

With Sample DNA switched off, all five tests produced identical audio.

## Where I left it

We got as far as a Syntakt firmware build with a MIDI receiver. All the tests were offline.

The Digitakt still needs to analyse the samples, send the results over MIDI and save them with the right project.

[Back to the lab](README.md) · [Resonant Grafting on Digitakt II](resonant-grafting.md)
