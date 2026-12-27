# MOLI
### A synthesizer for my nephew

This was, without a doubt, the hardest design project I've ever taken on.

I was making a synthesizer for my nephew.

<table>
<tr>
<td><a href="media/moli/lfo-alien.png"><img src="media/moli/lfo-alien.png" width="220" alt="MOLI LFO World with a green alien and Rate, Depth, Wave and destination controls"></a></td>
<td><a href="media/moli/beep-buddy.png"><img src="media/moli/beep-buddy.png" width="220" alt="MOLI Beep Buddy robot with Colour, Shape, Motion and Magic controls"></a></td>
<td><a href="media/moli/explorer.png"><img src="media/moli/explorer.png" width="220" alt="MOLI Explorer showing attack, decay, sustain and release controls"></a></td>
</tr>
</table>

*Existing software-rendered MOLI screens, not photographs of the FM-1. Click a screen for its original resolution.*

MOLI is custom firmware for the M-VAVE FM-1. It started as a Christmas present and eventually turned into a fairly serious exercise in instrument design, accessibility and understanding how someone else might experience sound.

## I made the wrong instrument first

At one point during development, I had a version called MOLI NEXT.

I'd gone pretty far down the rabbit hole. More sound processing, more features, more control over the synthesis engine. I kept finding interesting things I could do with the hardware and, naturally, I kept putting them in.

It was turning into a pretty damn interesting little synthesizer.

For me.

Somewhere along the way I'd started designing the instrument I wanted to play.

I had to take a step back and reconsider almost every decision I'd made.

## The woblowbloelbo guy

<a href="media/moli/lfo-alien.png"><img src="media/moli/lfo-alien.png" width="420" alt="The MOLI LFO alien above its modulation trace, with Rate, Depth, Wave and destination controls"></a>

*Software-rendered MOLI LFO World.*

One of the things I spent a considerable amount of time thinking about was how my nephew might remember something he'd discovered.

Say he's sitting on the couch, pressing buttons, turning knobs and accidentally making a wonderful, ridiculous noise.

A week later, he wants to do it again.

He's probably not going to remember that he was adjusting the depth of a low-frequency oscillator.

He's going to remember the little alien that made the *woblowbloelbo* sound.

**How does he get back to that guy?**

That question influenced a surprising amount of the design.

I started thinking about visual recognition, navigation, the relationship between a character and a sound, how much information he would have to retain between sessions and how easily he could retrace his steps.

I wanted him to be able to recognise his way around the instrument before he understood the terminology behind it.

## Taking things away

I went through MOLI NEXT systematically, removing features, simplifying the signal processing and reconsidering what actually deserved a place on the instrument.

Some of that was surprisingly difficult. I'd spent a considerable amount of time getting certain things to work, and I was rather fond of them.

But every additional feature had a cost. Another decision to make, another place to get lost, another thing to remember.

I tried to keep menu diving to an absolute minimum and make the relationship between an action and its audible result as immediate as possible.

There was a balance I was quite stubborn about getting right. I wanted the instrument to be approachable without underestimating his curiosity or intelligence.

He could discover what an LFO does long before he ever needed to know what the hell an LFO was.

## Designing for the second day

It's relatively easy to get someone to press a button and laugh at a funny sound.

What interested me much more was what might happen on an ordinary afternoon, long after Christmas, when the novelty had worn off and there was nobody sitting next to him explaining how things worked.

Would he pick it up?

Would he remember where his favourite sounds lived?

Would he feel comfortable enough to venture a little further and discover something new?

That was the instrument I was trying to build.

And somewhere in the middle of making a Christmas present, I ended up reconsidering quite a few things about how I design instruments for adults as well.

## Twelve sound worlds

MOLI contains **228 factory sounds** organised into **twelve distinct worlds**, each with its own visual identity.

Animated creatures and landscapes respond to the instrument, providing visual feedback as the player explores and modifies sounds.

Four primary controls give access to the underlying synthesis engines.

**Colour · Shape · Motion · Magic**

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

## Development and foundations

The original instrument has user playing evidence on the FM-1. Later development also has host and PI32-model checks; those checks are distinct from musical hardware testing.

MOLI builds on [fm1-base](https://github.com/charlesvestal/fm1-base) and the [Felucca BSP](https://github.com/hugelton/felucca-bsp) for the hardware platform. [Prysm](https://github.com/nicholaspratt/Prysm) was an additional development reference. Their authorship, licences and notices remain with the underlying projects.

This page presents the instrument and interface, without distributing firmware, source or factory sound data.

## Related work

[Musical Starting Surface](musical-starting-surface.md), [Discovery Lab](2600-lab.md) and [GRLAB](experiments/grlab.md) share an interest in learning through experimentation: start playing, change something meaningful and keep ownership of the result. They are separate instruments and tools, not parts of one software stack.

[Profile](README.md) · [Musical Starting Surface](musical-starting-surface.md) · [GRLAB](experiments/grlab.md)
