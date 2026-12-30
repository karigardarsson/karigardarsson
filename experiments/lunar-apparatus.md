# LUNAR APPARATUS

*An ongoing collection of instruments and DSP experiments built around a Daisy Seed.*

I have a habit of making a sound I really like about thirty seconds before deciding I should probably be recording something.

I wanted an instrument that would remember what I'd just played.

## GRAIN

The hardware is fairly modest. A Daisy Seed, a small resistive touchscreen, stereo audio I/O, DIN MIDI and a physical button.

The first version continuously recorded incoming audio into a circular buffer in external SDRAM. I could move my finger across the screen to change the playback position and grain size.

Everything worked.

I'd made a fairly generic granular noise machine.

I wanted to be able to take something I'd just heard and turn it into a playable instrument. There was a particular sound somewhere in that recording that had made me want to capture it in the first place, and I'd quite like to keep some of it.

The next version displayed a rolling waveform. I could drag across it to select a region, which would then be copied into a separate buffer and become the source for a four-voice granular synthesizer.

This was considerably more interesting.

It also meant I was racing a fucking waveform across a touchscreen.

### The button

I removed the selection handles and added a physical capture button.

Pressing it takes a snapshot of approximately the last ten seconds of stereo audio. The recording continues independently in the background.

I can now take as long as I like finding the part I'm interested in.

The horizontal position of my finger determines where the instrument reads from. MIDI notes play the captured material, with independent envelopes and granular playback voices. I can adjust grain density, size, pitch and stereo spread, scan through the recording or leave the playback position under my finger.

I can also switch between the original recording and the granular instrument using the same captured source.

That last part became particularly useful during development.

Sometimes the original recording was considerably better.

## Voices

I spent a fair amount of time trying to make the Daisy talk.

There were several different approaches to this. Formant synthesis, FOF, VOSIM-style synthesis, combinations of the three, and eventually a separate instrument for analysing and resynthesising recorded voices.

For the latter I kept an unprocessed recording alongside PSOLA, spectral, harmonic-plus-noise and LPC versions of the same material.

I wanted to be able to play the different interpretations of a voice from a MIDI keyboard and hear what each method retained, what it lost and what it did to the character of the person speaking.

I was particularly interested in the point where a voice stops sounding entirely human but still sounds like somebody.

Some of the technically quite different approaches sounded remarkably similar.

I also developed COMPUTER, a separate speech instrument based on the speech synthesis work in Mutable Instruments' Plaits and SAM.

This one didn't need a recording.

## Things that worked

I built a 20-band vocoder using the processing from Mutable Instruments' Warps.

It worked.

I didn't particularly like it.

I tried the modal resonator from Rings. The struck sounds landed somewhere in a fairly familiar collection of bells, plucks and FM territory. Sustaining the resonator produced considerably less pleasant results.

I moved on.

There were experiments with independent pitch and time manipulation, wavetable synthesis and a rolling memory choir that could build related voices from recent incoming audio.

One of the more enjoyable instruments to come out of all this was **STUTTER**.

It captures a short phrase and repeatedly catches, releases and moves through fragments of it. Three controls determine how aggressively it interrupts itself, how much audio it grabs and how far it wanders.

**TREMOR · BITE · DRIFT**

I made the sequence of interruptions repeatable when triggered over MIDI.

I like accidents. I also like being able to put them in a song.

## MONSTA

Eventually I wanted a synthesizer.

By this point I'd developed several instruments on essentially identical hardware and had become thoroughly bored with getting the same MIDI input, audio routing and display working again every time I started another one.

I built a shared firmware foundation to handle those parts.

MONSTA grew out of that work.

It's a two-part synthesizer with six voices per part and two independently configurable oscillators per voice. Each oscillator can use virtual analogue, wavetable or two-operator FM synthesis.

I can combine a wavetable oscillator with an FM oscillator, detune two virtual analogue oscillators or use two independent FM pairs in the same voice.

The instrument includes a modulation matrix, external audio processing, ring modulation, a patch browser and a real-time spectrum display.

The interface is black and amber. I have fairly strong opinions about instrument interfaces.

### The display

At one point the screen would freeze under MIDI load.

Audio continued to work. MIDI continued to work. Touch continued to work.

I could still operate the synthesizer if I remembered where everything was.

After several rounds of instrumentation, recovery attempts and video analysis of an LED, I tested a change to the display's SPI timeout.

From two milliseconds to five.

The freeze stopped reproducing.

## TUNGL

One of the ideas from MONSTA eventually found its way into another instrument of mine.

I was quite fond of combining virtual analogue, wavetable and FM synthesis. When I started developing SLÁTRARINN, I had considerably more processing power available and a much larger touchscreen.

I put the three synthesis methods in the corners of a triangle.

You can move between them with one finger.

The instrument is called TUNGL.

Icelandic for moon.

## The hardware

| | |
|---|---|
| Processor | Daisy Seed · STM32H7 |
| Audio | 48 kHz stereo |
| Memory | External SDRAM for audio capture |
| Display | ILI9341 · 320 × 240 |
| Input | Resistive touch · Physical capture button |
| MIDI | DIN MIDI input |

## Development

Lunar Apparatus is my embedded instrument workshop. Some of these experiments became instruments I genuinely enjoyed playing. Others answered a question and were left where they were.

GRAIN, STUTTER, COMPUTER and MONSTA have all run on the physical hardware at various stages of development. The individual experiments remain separate firmware projects, with a shared foundation developed for the multi-engine work.

This repository documents the instruments, design decisions and research. Development sources and firmware remain private.

The project builds on libDaisy and incorporates or studies existing open-source DSP work, including Mutable Instruments' Plaits, Warps and Rings, with attribution and applicable licences retained in the development tree.
