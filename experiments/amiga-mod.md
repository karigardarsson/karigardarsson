# Amiga MOD
*Digitakt II · ProTracker · Native DSP playback*

The Digitakt II already has a perfectly good sequencer.

So I put another one on track 8.

<a href="../media/wire-riot-comparison.png"><img src="../media/wire-riot-comparison.png" width="1100" alt="Actual WIRE RIOT four-channel 64-row tracker data on the left; verified A01 track 8 on the right with only one red trig at step 1"></a>

**[▶ Listen — WIRE RIOT, emulator capture](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/wire-riot-emulator.wav)** · [audio file / download](../media/wire-riot-emulator.wav) · [full-size comparison](../media/wire-riot-comparison.png)

*Data visualization of the original MOD and the verified A01 Project, not a device screenshot. The 6.4-second song is in the unchanged 6.44-second DAC listening file, including its short captured tail. This is the emulator capture, not the reference renderer.*

I wanted to see whether I could run a four-channel Amiga MOD player directly on the Digitakt II's audio processor and trigger an entire tracker arrangement from a single step.

## A tracker inside a sampler

The playback engine interprets MOD pattern data, handles sample playback, channel timing, pitch, volume and a selection of classic tracker effects.

The module itself resides in the firmware and plays through the instrument's existing audio processing chain.

- Four independent tracker channels
- Native SHARC DSP execution
- ProTracker-compatible pattern data
- Tempo, volume, portamento and retrigger commands
- Stereo playback
- Integration with the Digitakt sequencer and transport

## WIRE RIOT

A four-bar composition developed specifically to test the playback engine.

| | |
|---|---|
| Module size | 6,012 bytes |
| Channels | 4 |
| Pattern length | 64 rows |
| Tempo | 150 BPM |
| Duration | 6.4 seconds |
| Digitakt tracks required | 1 |
| Digitakt trigs required | 1 |

The bass enters alone, followed by a chip melody and a closing stereo drum fill using ProTracker retrigger commands.

In the audio: the retriggers occur at **5.25 s** and **5.65 s**, followed by the closing stereo hit at **6.10 s**. The Digitakt Project itself is at 112 BPM; the resident MOD sets its own tracker tempo to 150 BPM.

## Verification

I tested the complete firmware build in emulation against an independent MOD playback implementation, pocketmod.

All 384 tracker ticks and all four channel pitch sequences matched the reference. The resulting audio achieved approximately **0.997 absolute correlation per channel**; the signed values were −0.99686 and −0.99756, indicating opposite polarity.

Physical playback of this particular composition remains to be verified.

Technically, I could have just sampled the damn thing.

But then I wouldn't have an Amiga MOD player in my Digitakt.

*Experimental firmware · Personal Modular+*

The audio is the existing stereo DAC listening capture with its recorded shared gain of 3.000; it has not been newly rendered or replaced by the reference. The track and its five sample waveforms were authored specifically for this experiment.

The native integration builds on [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit), with its original attribution and licence obligations retained. pocketmod was used as an independent verification reference. No MOD, Project, source code or firmware is distributed on this page.

[Projects](README.md) · [Digitakt sounds](digitakt-sounds.md) · [Profile](../README.md)
