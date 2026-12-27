# MOLI
*Electronic musical instrument · Custom firmware for the M-VAVE FM-1*

I designed MOLI as a Christmas present for my nephew.

I wanted to give him an instrument he could explore independently, make musical decisions on and gradually grow into.

One of my earliest design requirements was to make the instrument easy for him to approach without limiting what he could do with it.

## Twelve sound worlds

MOLI contains **228 factory sounds** organised into **twelve distinct worlds**, each with its own visual identity.

Animated creatures and landscapes respond to the instrument, providing visual feedback as the player explores and modifies sounds.

Four primary controls give access to the underlying synthesis engines.

**Colour · Shape · Motion · Magic**

<a href="media/moli-worlds.png"><img src="media/moli-worlds.png" width="768" alt="MOLI screen comparison: Moon Garden at rest and with a held note, Beep Buddy Explorer, and animated modulation characters"></a>

*Existing development-screen composite. The home view keeps four macros available, Explorer exposes deeper controls, and LFO views give modulation a visual identity. These are software-rendered screens, not photographs of the FM-1.*

## Sound design

- Wavetable synthesis
- Physical modelling
- Granular synthesis
- Modulation and evolving textures
- User-editable sounds

## Musical exploration

MOLI includes a **16-pattern arpeggiator**, scale assistance, single-finger chords and a dedicated modulation environment.

**WAVE** is a **64-step composition workspace** where musical ideas can be recorded, rearranged and developed into variations.

The instrument also supports external MIDI control over USB and TRS.

<a href="media/moli-explorer-wave.png"><img src="media/moli-explorer-wave.png" width="752" alt="MOLI Explorer screens and WAVE composition views, from empty workspace to a ready and playing loop"></a>

*Existing development-screen composite: Explorer above, WAVE empty, ready and playing below. The screen evidence does not establish hardware validation of every later feature.*

## Designing for a particular musician

I spent a considerable amount of time deciding what information to leave off the screen, which controls needed immediate access and how much could be discovered simply by playing.

I wanted him to be able to make something he was proud of and know that he'd made it himself.

## Development and foundations

The original instrument has user playing evidence on the FM-1. Later MOLI NEXT work also has host and PI32-model checks; those checks are distinct from musical hardware testing.

MOLI builds on [fm1-base](https://github.com/charlesvestal/fm1-base) and the [Felucca BSP](https://github.com/hugelton/felucca-bsp) for the hardware platform. [Prysm](https://github.com/nicholaspratt/Prysm) was an additional development reference. Their authorship, licences and notices remain with the underlying projects.

This page presents the instrument and interface, without distributing firmware, source or factory sound data.

## Related work

[Musical Starting Surface](musical-starting-surface.md), [Discovery Lab](2600-lab.md) and [GRLAB](experiments/grlab.md) share an interest in learning through experimentation: start playing, change something meaningful and keep ownership of the result. They are separate instruments and tools, not parts of one software stack.

[Profile](README.md) · [Musical Starting Surface](musical-starting-surface.md) · [GRLAB](experiments/grlab.md)
