# SLÁTRARINN
*The Butcher · Standalone multi-engine electronic instrument*

At some point I got tired of counting bytes.

I had a growing collection of synthesis ideas that wouldn't fit inside the Digitakt II or Syntakt. So I decided to build my own instrument.

[![SLÁTRARINN in its handmade enclosure, with touchscreen, four physical knobs and connections to the surrounding instruments](media/slatrarinn/cover.png)](media/slatrarinn/cover.png)

SLÁTRARINN brings eight sound engines into a Raspberry Pi instrument with a touchscreen, physical controls and external MIDI. Some grew from my Elektron experiments. Others were developed for this platform.

**[SVIFRYK](#svifryk) · [ÓMBÚKUR](#ómbúkur) · [TUNGL](#tungl) · [ÁGRÆÐSLA](#ágræðsla) · [LITRÓF](#litróf) · [FYRIRBOÐI](#fyrirboði) · [ÁT](#át) · [MÓTUN](#mótun) · [POOL](#pool)**

## Eight ways into a sound

[![The SLÁTRARINN engine selector showing all eight instruments and their current sound names](media/slatrarinn/engines.png)](media/slatrarinn/engines.png)

Each engine has its own working surface. Four physical knobs serve eight assignable controls in pairs: A/B, C/D, E/F and G/H. I can keep the controls I need close to hand and reach further into an engine when I want to.

## SVIFRYK
*Granular synthesis · GRLAB*

[![SVIFRYK showing a loaded sample waveform, individual grains and controls for Position, Density, Position Spread and Reverse](media/slatrarinn/svifryk.png)](media/slatrarinn/svifryk.png)

Take a recording apart and decide how it comes back together. Position chooses where grains begin; size and density change whether I hear fragments, gaps or a continuous texture. Playback speed moves through the recording independently of pitch.

FLUX and CLOUD offer different approaches to the same sample. Freeze holds the automatic scan while other movement remains available. Harmony and FIELD add relationships between grain pitches, including DRIFT, ORBIT and FOLD.

This is a separate implementation for SLÁTRARINN, developed around the musical behaviour of [GRLAB on the Digitakt II](experiments/grlab.md).

## ÓMBÚKUR
*Coupled strings · Counterbody*

[![ÓMBÚKUR with four vibrating strings, the UNREAL material, STRIKE excitation and controls for Strike, Decay, Damping and Width](media/slatrarinn/ombukur.png)](media/slatrarinn/ombukur.png)

Four strings share a resonating body. I can pluck, bow, strike, rub or strum them, change their material and adjust how strongly they affect one another. Decay and damping shape what remains after the initial gesture.

The connection to SVIFRYK is direct: capture the recent sound of the strings and use it as granular material. A physically modelled sound becomes something I can freeze, scatter and play again.

[Counterbody experiment](experiments/counterbody.md)

## TUNGL
*Lunar · Three-way synthesis*

[![TUNGL's triangular VA, WT and FM blend, with three source waveforms and the resulting output waveform](media/slatrarinn/tungl.png)](media/slatrarinn/tungl.png)

Drag a point between virtual analogue, wavetable and FM synthesis. Moving towards a corner brings that source forward; the space between them blends their characters.

Shape changes the sources themselves. The triangle lets me explore the relationship between them without treating each oscillator as a separate menu.

## ÁGRÆÐSLA
*Sample-driven resonant synthesis · Resonant Grafting*

[![ÁGRÆÐSLA with A EXCITE sample A6_f1, B BODY sample G4, a waveform feeding a resonator profile and controls for Position, Decay, Air and Living](media/slatrarinn/agraedsla.png)](media/slatrarinn/agraedsla.png)

One recording provides the excitation. Another supplies the resonant character. I can change the speed of the excitation without retuning the resonators, or blend between harmonic resonance and the profile analysed from the BODY sample.

Living adds linked movement to the resonances. Air, damping and decay give me other ways to change how the sound is excited and how it hangs around afterwards.

POOL supplies A EXCITE and B BODY separately, with a preview before I apply a new source. The instrument continues the design of [Resonant Grafting on the Digitakt II](experiments/resonant-grafting.md) in a separate implementation for this platform.

## LITRÓF
*Spectral Canvas · Additive synthesis*

[![LITRÓF showing 32 drawable partials, four spectral frames A through D and controls for Morph, Blur, Attack and Width](media/slatrarinn/litrof.png)](media/slatrarinn/litrof.png)

Draw a spectrum instead of choosing a waveform. Thirty-two partials form each of four editable frames. Morph moves between them, while Blur softens the differences between neighbouring partials and Tilt changes the balance across the spectrum.

The shape is editable while notes are held. I can hear what a small change to one part of the spectrum does to the whole sound.

## FYRIRBOÐI
*Future Echo · Anticipatory resonance*

[![FYRIRBOÐI showing Dm7 moving towards a scheduled G9 chord, with Anticipation, Decay, Attack and Width controls](media/slatrarinn/fyrirbodi.png)](media/slatrarinn/fyrirbodi.png)

What if a sound could start leaning towards the next chord before it arrived?

FYRIRBOÐI uses a known, scheduled chord change to steer the resonance of notes already sounding. Anticipation sets how far ahead the movement begins; Pull changes its strength. Decay controls how much of the previous sound remains.

The next chord has to be supplied by the scheduled phrase. It doesn't guess what I'm about to play from ordinary live MIDI.

[Future Echo experiment](experiments/future-echo.md)

## ÁT
*IN / 2600 · External sound processing*

ÁT takes an external mono input through drive, wavefolding and tone shaping. Drive pushes the incoming signal; Fold changes the distortion character; Tone and Mix bring it back into balance with the original.

It gives an external instrument a place inside SLÁTRARINN's sound-processing environment. The input is explicitly enabled before processing. ÁT appears in the engine overview above and the POOL source selector below.

## MÓTUN
*Six-operator FM synthesis*

[![MÓTUN's six-operator routing graph, operator tone controls, A/B comparison and TRY controls, with Index, Attack, Feedback and Width below](media/slatrarinn/motun.png)](media/slatrarinn/motun.png)

Six operators, eight routing graphs and direct access to the connections between them. Tap a link to bypass it, select an operator and adjust its tuning, envelope or feedback.

I can compare two versions of a sound with A/B. TRY changes one setting on the other side; UNDO lets me return. KEEP saves the version I want to continue with. It gives me room to experiment without losing the sound I started from.

## POOL
*Samples, recording and reuse*

[![POOL showing a selected sample waveform, sample sources, SVIFRYK and A EXCITER/B BODY destinations, plus Listen, Name, Save Copy and To Svifryk](media/slatrarinn/pool.png)](media/slatrarinn/pool.png)

POOL is the shared sample workspace. Browse stored samples, load a file or record from the input or the active engine. Choose a region, listen, name it and save a new copy.

The same workspace sends material to SVIFRYK or to either source in ÁGRÆÐSLA. It makes recording, synthesis and resampling parts of the same process rather than separate projects.

## Alongside the other instruments

My Digitakt II remains at the centre of my sequencing setup. The [STJÓRINN → SLÁTRARINN → Digitakt II → SLÁTRARINN workflow](stjorinn.md) has been tested for USB note recording and playback, velocity, note length and Project recall.

SLÁTRARINN is still in active development. These are photographs of the physical instrument and its screen, not emulator captures. Screen photographs have been straightened and lightly adjusted for readability; no interface elements were recreated. They document the instrument, rather than claiming every engine and combination has completed hardware testing.

*Private development project. This page shares the instrument and its interface; source code and builds remain private.*

[Back to my projects](README.md#instruments)
