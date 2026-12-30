# Mutant Resonator

*Teensy 4.1 · Physical modelling · Embedded synthesis*

I started with six voices and four potentiometers.

EXCITER. BODY. DECAY. DAMP.

What am I hitting, what am I hitting it with, and how long does it take to shut up?

I've spent a considerable amount of time exploring variations of those questions since.

In my original design document, dated September 4th, I included a list of things this instrument was specifically not supposed to become.

A granular synthesizer was one of them.

I eventually added seven more sound engines.

The eighth was granular.

## The hardware

I built Mutant around a Teensy 4.1, a PCM5102A stereo DAC, an optoisolated DIN MIDI input and a small 128 × 64 OLED.

Four potentiometers and a momentary button.

The button hits things.

I used my Syntakt and later my Digitakt II to play, sequence and control the instrument over MIDI.

## What am I hitting?

I was interested in the relationship between the thing making a sound and whatever caused it to start vibrating.

A string behaves differently depending on whether you pluck it, strike it or continuously feed energy into it. A piece of metal has its own set of frequencies at which it's particularly willing to make a noise.

I wanted to be able to change both sides of that relationship.

The original signal path was fairly simple.

**Exciter → Resonant body → Filter and amplitude → Character → Stereo output**

The EXCITER control moved through tonal, FM and impulse-based excitation. BODY moved between string-like behaviour, hybrid structures and modal resonators.

DECAY and DAMP controlled how the sound died away.

I could play a chord, release the keys and leave the resonators ringing. Striking a note again introduced energy into a voice that could still be vibrating from the previous strike.

That was already quite an enjoyable instrument.

I wanted to know what else I could make it do.

## The little tst

At one point I was working on getting a convincing clean string sound.

I'd managed to get rid of a particularly annoying *brr-brr* sound, but there was still a little *tst* underneath the attack.

The interesting thing was that when I played more quietly, the string got quieter and the *tst* didn't.

By the time I was playing very softly, it was quite a substantial part of the instrument.

I stopped adjusting the filters and went looking for which part of the excitation was ignoring velocity.

I have some remarkably detailed development notes concerning the words *brr-brr* and *tst*.

## FEED

What happens if you keep exciting the body for as long as the key is held?

I added a pitch-tracking excitation source with its own envelope and a MIDI control for the amount of energy being introduced into the resonator.

CC36.

I tried 0, 64 and 127.

Absolutely fuck all.

I eventually routed the raw excitation signal directly to the right audio output so I could hear what was actually being fed into the instrument.

It was clearly audible and responded perfectly to CC36.

I removed the diagnostic routing.

The entire synthesizer went silent.

Once I had the audio back and the excitation working properly, I found something I really liked in the lower register. Particularly with the bass voicing and SPACE turned up.

Further up the keyboard, moving BODY towards the modal end produced an absolutely piercing scream.

I was quite attached to the bass sound by this point.

The correction went into the high-register modal excitation, leaving the low end alone.

## Materials

I spent some time studying different approaches to modelling resonant structures.

Fractional delay lines, stiff strings, modal banks, coupled resonances, excitation position, contact time and the relationship between the material of an object and the way its individual frequencies decay.

I looked into the work behind Mutable Instruments' Elements and Rings, the Synthesis ToolKit and published research on modal synthesis.

I put together seventeen comparison experiments before revisiting the resonator design.

There were also several attempts at changing the way energy entered the body.

One involved adding a second exciter tuned to a different ratio. Both exciters were fed into the same resonator.

I could change the ratio and the relative level of the second exciter.

The resonator had fairly strong opinions about which frequencies it was going to let me hear.

## September 10th

I started wondering whether the hardware I'd built could accommodate an entirely different type of synthesizer.

I went back through the architecture and separated the resonator from the parts of the instrument responsible for MIDI, controls, presets and audio output.

MUTANT became the instrument.

RESONATOR became its first engine.

My notes from 03:10 that morning include the following instruction.

> DO NOT ADD ENGINE #2

At 03:45 I started work on the FM engine.

## Eight engines

Once I could switch between the resonator and a separate FM synthesizer on the same hardware, I had a reasonably good foundation for experimenting with other synthesis methods.

| Engine | |
|---|---|
| RESONATOR | Excitation, strings, resonant structures and material behaviour |
| FM | Phase modulation and evolving harmonic relationships |
| CHIP | Pulse waves, stepped oscillators, digital logic and noise |
| VA SHAPER | Virtual analogue synthesis and waveshaping |
| FORMANT | Vocal and vowel-like spectral shaping |
| WAVETABLE | Wavetable synthesis and timbral movement |
| PERC MACHINE | Synthesized percussion and physical events |
| GRANULAR | Four voices and 24 grains |

I developed a common MIDI and preset system, with individual parameter definitions for each engine, two independently addressable parts and a shared stereo output stage.

The performance layer grew to include an arpeggiator, LFOs, envelopes, random modulation, step sequences and scenes.

At one point I counted 1,044 entries in the factory preset library.

Finding a sound had become a project of its own.

<a href="media/mutant-chip.jpg"><img src="media/mutant-chip.jpg" width="202" alt="CHIP on the external display with the MODEM preset selected."></a> <a href="media/mutant-detune.jpg"><img src="media/mutant-detune.jpg" width="202" alt="DIVIDE BASS. Detune at minus nine cents."></a> <a href="media/mutant-release.jpg"><img src="media/mutant-release.jpg" width="202" alt="DIVIDE BASS. Release at 6.9 seconds."></a>

*CHIP on a separate TFT display driven by an Arduino Uno. September 2026.*

## Beyond percussion

I enjoyed developing the percussion engine considerably more than I'd expected.

Once I had the usual kick, snare, toms and hi-hats, I started thinking about the other end of the keyboard.

What else constitutes a percussive event?

I wanted a membrane that collapsed almost immediately after being struck. A piece of metal that behaved a little like rubber. An impact followed by a smaller secondary impact. A spring with several increasingly unfortunate rebounds.

Some of the resulting MIDI assignments are still in the instrument.

| Note | Sound |
|---|---|
| 68 | CHORD PLATE |
| 70 | SCRAPE EVENT |
| 71 | MEM COLLAPSE |
| 72 | AFTERSHOCK |
| 73 | STEREO SHATTER |
| 76 | LIQUID BELL |
| 77 | RUBBER METAL |
| 80 | BROKEN SPRING |
| 83 | IMPOSS GONG |

## Granular

The granular engine gave me a problem I would encounter again on other instruments.

A parameter could have a perfectly respectable numerical range, reach the correct part of the DSP and make very little audible difference.

Position was particularly uncooperative. Motion had a tendency to interfere with pitch, and the stereo width control initially achieved remarkably little in the way of stereo width.

I ended up separating the position within the timbral source from the phase used to read it, experimenting with phase-aligned regions and giving the stereo channels different read positions.

Some of those changes worked considerably better than others.

I was still interested in the same problem when I started developing [GRLAB](grlab.md) for the Digitakt II.

## Apparently I wasn't finished with resonators

Looking back through the original Mutant design documents, I found this list of possible sources of excitation.

> - tonal oscillator  
> - impulse/pluck  
> - FM/harmonic excitation  
> - wavetable  
> - sample  
> - external audio

I also found a list of resonant bodies I wanted to explore.

> - string / comb  
> - hollow cavity / tube-ish structures  
> - modal object  
> - glass / bell  
> - metal  
> - coupled/hybrid bodies  
> - physically impossible resonant materials

I've since built **Strange Body** on the FM-1, where I can change the relationship between the resonances, what strikes them and how long they live.

With [Resonant Grafting](resonant-grafting.md) on the Digitakt II, I started extracting the resonant characteristics of one recording and exciting them with another.

[Counterbody](counterbody.md) took me further into the interaction between strings and a shared resonating body.

Some of the architecture developed for Mutant also informed the multi-engine work on [Lunar Apparatus](https://github.com/karigardarsson/lunar-apparatus).

And on SLÁTRARINN I eventually built ÓMBÚKUR, an instrument with four coupled strings and a choice of five materials.

Wood, metal, glass, skin and Unreal.

I hadn't read that original document in quite some time.

---

### Technical notes

- Teensy 4.1
- PCM5102A stereo audio output
- DIN MIDI input
- SSD1306-compatible OLED
- Two MIDI parts
- Eight synthesis engines
- Engine-specific patches and MIDI mappings
- Shared performance and output processing

The original resonator and several subsequent engines were developed and auditioned on the physical instrument. Later additions include software-tested and experimental features, with some performance modulation work still awaiting hardware validation.

The project draws on existing DSP research and open-source work, including Mutable Instruments, the Synthesis ToolKit and DaisySP. The resonator implementation includes frequency ratios adapted from STK's BandedWG Tibetan bowl model.

This page documents my own development hardware and experiments.
