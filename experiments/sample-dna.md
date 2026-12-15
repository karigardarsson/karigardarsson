# Sample DNA

*Digitakt II × Syntakt · Elektron Crossbreed*

As part of [Capitol 55](capitol-55.md), I asked a Codex agent for the simplest useful way to connect my Digitakt II and Syntakt in Song Mode.

It came back with a perfectly sensible way to use the Digitakt to move the filter on the Syntakt. One cable. No firmware changes.

> **Me**\
> Think much bigger. DSP level if possible.

## What would I actually send?

Say I tap a glass and record it on the Digitakt. I want to play a bass line on the Syntakt and have it ring like that glass. Halfway through the song I want to switch to a kalimba. Same bass line, same attack.

I already had a way of picking apart the ringing sound on the Digitakt for [Resonant Grafting](resonant-grafting.md). On the Syntakt I had **MATTER**, a synth with six resonances. What would happen if I let the recording pick those six?

For each one we needed three things. How high is it relative to the root note? How loud is it? How long does it take to die away?

That’s six bytes per resonance. All six fit in 36 bytes. Even with the root pitch, an ID for the recording and the rest of the packet, the whole thing came to **68 bytes**.

## One pattern, five samples

We ran the Digitakt analysis code and the Syntakt’s MATTER engine on the computer.

**Glass → kalimba → metal → guitar chord → speech**

MATTER played the same pattern five times. All the audio came from the synth. Switch Sample DNA off and the five runs match exactly.

Speech is where it gets interesting. Those six resonances describe one instant. Try saying *ah* and slowly closing your mouth to *oo*. Which bit do you keep?

I wanted to try taking a series of snapshots and moving between them as the note plays. That part is still on paper.

## Two boxes and a MIDI cable

I want to save the song, turn both boxes off and come back tomorrow. When the kalimba part comes round, it should still be a kalimba. If I copy the project and change the sound in the copy, I want the original left alone.

We got as far as a Syntakt firmware build with a MIDI receiver. The five-sound comparison was offline. Getting the Digitakt to analyse and send the profiles, then recalling the right one with the right project on both machines, is still open.

[Back to the lab](README.md) · [Resonant Grafting on Digitakt II](resonant-grafting.md)
