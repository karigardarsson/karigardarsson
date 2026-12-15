# Synths, effects and patches

[Korg NTS-3](#korg-nts-3) · [UNO Synth PRO X](#uno-synth-pro-x) · [FM-1](#fm-1) · [Teensy](#teensy-41) · [STM32](#stm32) · [Digitakt II](#digitakt-ii) · [Syntakt](#syntakt)

These are notes on my own builds and patches. Most of them still live on my computer.

## Korg NTS-3

I’ve got 15 separate effects for the NTS-3. Three of them are called NEBULA.

| Effect | What it does |
| --- | --- |
| **Afterimage** | Tracks up to 28 partials. Stop playing and it carries on synthesizing the frequencies it picked up. |
| **Clock Garden** | Catches six bits of what you play and uses them to put together a 16-step accompaniment. |
| **Reverse Bloom** | Lets the pick attack through, records the note and brings it back in reverse. |
| **Gravity Well** | Changes the speed at which it travels through the last bit of audio, matching up short stereo fragments as it goes. |
| **Impossible Space** | Keeps the attack and bass close to where they started while the reflections move around them. |
| **Phantom Voices** | Follows the pitch of a single line and adds three voices with their own articulation. |
| **Prism** | Splits the upper part of the sound into three bands. The level in one band affects what happens to another. |
| **Packet Loss** | Cuts the incoming audio into packets, then rearranges or repairs them. |
| **Borrow Tone** | Learns the tonal balance of one sound and applies it to another with a twelve-band EQ. |
| **Brownout** | Play harder and the simulated power supply starts to sag. RECOVER sets how long it takes to come back. |
| **Sideband Drive** | Each time the sound feeds back it goes through the frequency shifter again. A single note can keep climbing or falling. |
| **Phase Sculpt** | Delays some frequencies more than others. Try it on a short pluck and spread the attack out across the stereo field. |

### NEBULA

I gave each version its own ID so I could load all three side by side and play the same synth part through each one.

**NEBULA · 0.1.2**

X controls grain density and Y spreads the pitch. In TOUCH mode I can freeze a bit of whatever I’m playing and let it go by lifting my finger.

**NEBULA CLOUD · 0.2.0**

I wanted to hold an FM chord, take my hands off the keys and let the chord keep moving. Slide right for a denser cloud. Slide up to bring in extra voices at different intervals.

**NEBULA ONE · 0.3.0**

With SMART capture I can drag my finger around while it records. Once it’s got a couple of seconds of audio, holding still for a second freezes it. The grains can still drift, change pitch and run backwards.

I tried the original NEBULA on my NTS-3. CLOUD and ONE passed the software tests.

## UNO Synth PRO X

**UNDIRGÖNG** · 64 patches for a night shift. Inn á vakt, Kaffipása, Svartmiðnætti and Út af vakt.

| Patch | Try this |
| --- | --- |
| Flúorljós | Hold an open fifth until you hear the hum between the notes. |
| Blaut steypa | Play a low D, A and E and let them run into each other. |
| Starfsmannainngangur | Change the top note while the bottom two stay put. |

**PLASTVEISLA** · 64 more. Rubbery basses, short FM plucks, bells, dry disco stabs, a few bright pads and, according to my notes, some sounds with the confidence of a doorbell.

**UNO 256 PLAY** · A playing guide for all 256 slots, with a tempo, pattern length and something to try on each sound.

## FM-1

**FM-1 DEV** · Eight resonators in one engine and four operators with sixteen possible connections in the other. The Windows editor uses the same synthesis code. I played both engines on the FM-1.

**Strange Body** · I put three controls on the front of the resonator engine. BODY moves the upper resonances away from the harmonic series. HIT changes what strikes them. LIFE changes how long they ring. The eight bars on the screen show which ones are still moving.

**MOSAIC** · 48 engines, a preset breeder and eventually [engine 49](engine-49.md).

## Teensy 4.1

**Mutant Resonator** · Six voices and four pots for exciter, body, decay and damping. I tried feeding energy into the resonators while the note was held. I particularly liked what that did to bass notes with SPACE turned up.

**Multi-synth** · Eight voices, a small OLED and a PCM5102A audio output. The preset work covered FM, chip sounds, virtual analogue, wavetable, formant and resonator engines. After trying the patches on the hardware I had five very quiet ones to sort out. The next bank added 39 more patches.

**[MIDI Swiss Army Knife](https://github.com/karigardarsson/midi-swiss-army-knife)** · A controller I use with the Digitakt II.

## STM32

**F103 Mutant** · A mono wavetable synth and a 32-step sequencer on an STM32F103. By V16 I’d got 32 wavetables, two LFOs, a four-slot modulation matrix, patch morphing and a choice of chorus, flange or delay. A patch takes 61 bytes.

## Digitakt II

**Sample Workshop** · Open a sample from the +Drive, change the attack and sustain, tilt the EQ, add drive, reverse or normalize it. Push F to compare the two. Save the result as a new sample and optionally add it to the pool. I’ve got a test build with the revised controls.

**PCM Phase 01** · A sample from the project pool modulates the phase of a sine wave. I can play the sine wave up the keyboard and leave the sample running at its original speed. In one-shot mode the note settles back to a plain sine when the sample ends. Tested in software.

**Ensemble** · A stereo effect on the Chorus page with depth, motion, tone and width. I could hear the motion control working on the Digitakt.

**Harmonic Echo** · Two delay taps with independent pitch and timing. The computer tests caught the echoes where I expected them. I ran into trouble with the Q4 build on the Digitakt and left that version unresolved.

[More Digitakt sounds](digitakt-sounds.md) · [Patterns and songs](patterns-and-songs.md) · [SampleLAB](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/samplelab.md)

## Syntakt

**SY Relay** · Three oscillators. While I hold a note the connections between them move from parallel to a chain and back through feedback paths. I kept a frozen firmware build.

**SY DNA Graph** · The Syntakt version of [Synthesis DNA](https://github.com/karigardarsson/synthesis-dna). An editor for changing the connections between oscillators on the box. I tried it on the Syntakt. I’m still checking which routing changes I can actually hear.

**SY Paradox** · A travelling wave and a resonator keep changing each other’s motion. I liked it on the Syntakt and kept that build. [The other mutants](drum-mutants.md)

[More Syntakt work](workbench.md) · [All experiments](README.md)

Digitakt II work includes mods built on [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit).
