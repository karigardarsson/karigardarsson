# SLÁTRARINN

*The Butcher*

An electronic instrument I built around a Raspberry Pi 5, an 800 × 480 touchscreen and four rotary encoders.

[![SLÁTRARINN in its handmade enclosure, with touchscreen, four physical knobs and connections to the surrounding instruments](media/slatrarinn/cover.png)](media/slatrarinn/cover.png)

**[SVIFRYK](#svifryk) · [ÓMBÚKUR](#ómbúkur) · [TUNGL](#tungl) · [ÁGRÆÐSLA](#ágræðsla) · [LITRÓF](#litróf) · [FYRIRBOÐI](#fyrirboði) · [ÁT](#át) · [MÓTUN](#mótun) · [POOL](#pool)**

[Development and design](slatrarinn-story.md)

I wanted somewhere to develop synthesis ideas without having to negotiate with the memory map of an existing instrument every time I thought of something.

SLÁTRARINN currently has eight engines. Each has its own interface, sound generation and set of controls. I can play it directly, connect a MIDI controller or sequence it from another instrument.

[![The SLÁTRARINN engine selector showing all eight instruments and their current sound names](media/slatrarinn/engines.png)](media/slatrarinn/engines.png)

## SVIFRYK
*Granular synthesis*

[![SVIFRYK showing a loaded sample waveform, individual grains and controls for Position, Density, Position Spread and Reverse](media/slatrarinn/svifryk.png)](media/slatrarinn/svifryk.png)

This is where GRLAB ended up when I gave it considerably more room.

FLUX and CLOUD are both here, along with FIELD, independent playback speed, freeze and control over the individual grains.

I can load a recording, capture sound from an input or take something I've just played on one of the other engines and start pulling it apart.

There's also a small spaceship.

## ÓMBÚKUR
*Physical modelling · Counterbody*

[![ÓMBÚKUR with four vibrating strings, the UNREAL material, STRIKE excitation and controls for Strike, Decay, Damping and Width](media/slatrarinn/ombukur.png)](media/slatrarinn/ombukur.png)

Four strings share a resonating body.

I can pluck them, bow them, strike them, rub them or run something across all four. The material and coupling determine how much of what happens on one string finds its way into the others.

The available materials include wood, metal, glass, skin and Unreal.

I can capture the sound I've just made and take it straight into SVIFRYK.

## TUNGL
*Lunar · VA, wavetable and FM synthesis*

[![TUNGL's triangular VA, WT and FM blend, with three source waveforms and the resulting output waveform](media/slatrarinn/tungl.png)](media/slatrarinn/tungl.png)

On Lunar MONSTA I could independently assign virtual analogue, wavetable or FM synthesis to either of two oscillators.

I wanted to be able to move freely between all three.

So I put them in the corners of a triangle.

Moving a finger around the triangle changes how much of each one I'm hearing. I can also change the shape of the sources themselves and see the resulting waveform.

I particularly like the places somewhere between the corners.

*Earlier work · [Lunar Apparatus](https://github.com/karigardarsson/lunar-apparatus)*

## ÁGRÆÐSLA
*Resonant Grafting*

[![ÁGRÆÐSLA with A EXCITE sample A6_f1, B BODY sample G4, a waveform feeding a resonator profile and controls for Position, Decay, Air and Living](media/slatrarinn/agraedsla.png)](media/slatrarinn/agraedsla.png)

Two recordings. One provides the resonant body and the other excites it.

I can move through the excitation sample, change its playback speed, adjust the individual character of the resonances and move between a harmonic structure and one measured from the recording.

This is a separate implementation of the instrument I developed on the Digitakt II.

Living BODY made it back in.

## LITRÓF
*Spectral Canvas · Additive synthesis*

[![LITRÓF showing 32 drawable partials, four spectral frames A through D and controls for Morph, Blur, Attack and Width](media/slatrarinn/litrof.png)](media/slatrarinn/litrof.png)

The original version of Spectral Canvas used sixteen trig keys on the Digitakt to edit thirty-two partials.

I have a touchscreen now.

I can draw the spectrum of a sound with my finger while holding a note. There are four editable frames, with continuous movement between them, spectral tilt and control over how much neighbouring partials bleed into each other.

It's quite interesting how much damage you can do with one finger.

*Earlier work · [Spectral Canvas on Digitakt II](https://github.com/karigardarsson/karigardarsson/blob/main/experiments/digitakt-sounds.md#spectral-canvas)*

## FYRIRBOÐI
*Future Echo*

[![FYRIRBOÐI showing Dm7 moving towards a scheduled G9 chord, with Anticipation, Decay, Attack and Width controls](media/slatrarinn/fyrirbodi.png)](media/slatrarinn/fyrirbodi.png)

I originally developed this idea on the Digitakt II.

A sequencer knows what you're about to play. I was interested in whether I could do anything useful with that information before it happened.

Given a scheduled chord progression, FYRIRBOÐI starts pulling the resonances of the current sound towards the upcoming harmony.

I can decide how early that starts, how strongly the new chord pulls and how much of the previous one hangs around afterwards.

It needs to know what's coming.

*Earlier work · [Future Echo](https://github.com/karigardarsson/karigardarsson/blob/main/experiments/future-echo.md)*

## ÁT
*External audio processing*

An external mono input with drive, wavefolding, tone and wet/dry controls.

I have a Behringer 2600.

## MÓTUN
*Six-operator FM synthesis*

[![MÓTUN's six-operator routing graph, operator tone controls, A/B comparison and TRY controls, with Index, Attack, Feedback and Width below](media/slatrarinn/motun.png)](media/slatrarinn/motun.png)

I've wanted a proper FM synthesizer for quite some time. I also wanted to understand what the hell I was doing with it.

MÓTUN has six operators, eight routing configurations and individual control over tuning, envelopes, feedback and velocity.

I can touch a connection between two operators to disconnect it, play a note and put it back.

There's an A/B workspace and a button called TRY. It changes one thing on the other side, leaving the sound I'm working on alone.

I can hear the difference, find out what changed and decide whether I want to keep it.

## POOL
*Recording and sampling*

[![POOL showing a selected sample waveform, sample sources, SVIFRYK and A EXCITER/B BODY destinations, plus Listen, Name, Save Copy and To Svifryk](media/slatrarinn/pool.png)](media/slatrarinn/pool.png)

I wanted the different instruments to have access to each other's sounds.

POOL lets me record the active engine or an external source, select a region, listen to it and save a copy. I can send that recording into SVIFRYK or either side of ÁGRÆÐSLA.

A sound I made by bowing four imaginary strings can become the thing I hit a piece of metal with.

---

[How I ended up building SLÁTRARINN](slatrarinn-story.md) · [STJÓRINN](stjorinn.md)
