# F103 Mutant

*Standalone digital wavetable synthesizer and generative sequencer*

I had an STM32F103C8T6.

It has 64 KB of flash, 20 KB of RAM and a 72 MHz processor.

I wanted to see how much synthesizer I could get out of it.

## The instrument

Four potentiometers, a rotary encoder, a button and a 1.44-inch colour display.

The four pots control pitch, wavetable position, decay and tone. I wanted to be able to switch it on and immediately start making sounds without connecting anything other than power and an audio cable.

It has its own sequencer.

I can also play it from a MIDI keyboard or sequence it from my Digitakt.

The audio output is PWM.

## Somewhere between a synthesizer and a fairly serious digital malfunction

I wanted a pleasant little wavetable synthesizer at one end of the controls and something considerably less well behaved at the other.

The oscillator bank contains 32 wavetables with continuous movement between them. Sines, triangles, hollow sounds, organs, formants, reeds, metallic structures and various increasingly questionable digital constructions.

A second oscillator can be mixed in, detuned, transposed, synchronised to the first or used for phase modulation.

There's a square-wave sub oscillator, noise, phase distortion, wavefolding, ring modulation and XOR.

Bit depth goes down to two bits.

I spent quite a bit of time making sure it sounded nice with all of that switched off.

## A small sequencer

I particularly like instruments that can give me something to work with before I've decided what I'm going to play.

The sequencer runs from two to 32 steps. I can choose a scale, octave range and pattern, then introduce probability, accents, swing, ratchets and mutation.

WALK moves through the selected scale one step at a time, occasionally changing its mind.

SPACE has a predetermined distribution of notes and rests.

Mutation can move individual notes away from the original pattern while keeping them within the selected scale.

I can leave it running and work on the sound.

## The ratchets

At some point during development I lost the ratchets.

The display said x2, x3 and x4. The sequencer was generating the correct number of retrigger events at the correct intervals.

I could hear one note.

The new amplitude envelope was dropping to zero and coming straight back up again. At a sample rate of 31,250 Hz, the amount of time it actually spent at zero was approximately 32 microseconds.

The filter was still ringing.

I changed the transition to ramp down, stay low for a short period and attack again. Short gate lengths also needed to be prevented from cancelling the retrigger halfway through.

The fix cost 64 bytes.

## The display

128 × 128 pixels.

<a href="media/f103-osc.png"><img src="media/f103-osc.png" width="202" alt="Performance view with the wavetable, step pattern, scale and tempo."></a> <a href="media/f103-seq.png"><img src="media/f103-seq.png" width="202" alt="The sequencer pattern set to SPACE."></a> <a href="media/f103-lfo.png"><img src="media/f103-lfo.png" width="202" alt="A triangle in the LFO shape editor."></a>

*Software captures from the V16 display code, enlarged 4×.*

I wrote a compact display driver and used a small bitmap font. Only the parts of the screen that need updating are redrawn.

I wanted to be able to see what I was doing while listening to the result.

I also wanted every parameter to come with a short description of what it actually did.

For example, the sample-rate reduction control explains itself in two lines.

<a href="media/f103-rate.png"><img src="media/f103-rate.png" width="230" alt="SAMPLE DIV. LOWERS UPDATE RATE. ADDS ALIASING."></a>

I had a similar rule for MIDI implementation.

If I could change a sound-design parameter over MIDI, I wanted to be able to reach it from the instrument itself.

I was quite happy to spend flash on that.

## Getting more out of what was already there

By V15 I had a proper amplitude envelope, a separate modulation envelope, a resonant state-variable filter, hard sync, phase modulation, MIDI and patch storage.

There were 12,832 bytes of flash left.

One of the first things I looked at was the filter.

The low-pass filter was already calculating the low, band and high states internally. I was using one of them.

I added band-pass, high-pass and notch modes.

The effects section uses a single 1,024-sample buffer shared between chorus, flanger and short delay. The modulation matrix runs at control rate, outside the audio interrupt.

The audio engine uses integer and fixed-point arithmetic.

At 31.25 kHz the processor gets 32 microseconds to deal with each new sample.

It also has a synthesizer to run, a display to update and a fairly unreasonable number of things to remember.

## V16

I called the development branch `v16-max-out`.

The original brief included the following instruction.

> Do not preserve large unused flash merely for comfort.

I added a second LFO, a four-slot modulation matrix, per-note random modulation, additional envelope modes, phase warp, an expanded wavetable bank, effects, channel pressure, selectable pitch bend range and note priority.

I also wanted patch morphing.

## Eight patches

The board has a 512-byte EEPROM.

That gives me eight slots of 64 bytes each.

A V16 sound patch occupies 61 bytes, including identification, version information and a checksum. Several settings and modulation routes are packed together.

Older V15 patches can still be loaded.

For morphing, I load two patches into RAM and move between them. Continuous parameters interpolate, while discrete settings change halfway through.

I can spend as long as I like moving between two sounds without writing anything to the EEPROM.

Saving is a separate, deliberate action.

## Final build

| Resource | Used | Available |
|---|---:|---:|
| Flash | 62,524 bytes | 65,536 bytes |
| Static RAM | 4,148 bytes | 20,480 bytes |
| EEPROM per patch | 61 bytes | 64 bytes |
| Display | 128 × 128 pixels | |

The V16 firmware was built and software-tested, including MIDI parsing, modulation routing, patch storage, morphing and ratchet timing. Earlier versions were tested on the physical instrument. Full musical validation of the final V16 feature set remains outstanding.

The development hardware and firmware are private.

## Power on

I had one fairly specific requirement for the startup sound.

A short, quiet note.

I wanted to know that the synthesizer had switched on.

I didn't need to hear everything it could do.
