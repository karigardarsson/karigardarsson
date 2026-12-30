# MOLI
<a id="a-synthesizer-for-my-nephew"></a>

*A synthesizer for my nephew · Custom M-VAVE FM-1 firmware*

<table>
<tr>
<td><a href="media/moli/lfo-alien.png"><img src="media/moli/lfo-alien.png" width="220" alt="MOLI LFO World with a green alien and Rate, Depth, Wave and destination controls"></a></td>
<td><a href="media/moli/beep-buddy.png"><img src="media/moli/beep-buddy.png" width="220" alt="MOLI Beep Buddy robot with Colour, Shape, Motion and Magic controls"></a></td>
<td><a href="media/moli/explorer.png"><img src="media/moli/explorer.png" width="220" alt="MOLI Explorer showing attack, decay, sustain and release controls"></a></td>
</tr>
</table>

*BEEP BUDDY in LFO World, Robots and Explorer. All three software renders show the same sound.*

## Twelve sound worlds

MOLI contains **228 factory sounds** organised into **twelve distinct worlds**, each with its own visual identity.

Animated creatures and landscapes respond to the instrument, providing visual feedback as the player explores and modifies sounds.

Four primary controls give access to the underlying synthesis engines.

**Colour · Shape · Motion · Magic**

**[Read the story — I made the wrong instrument first](#i-made-the-wrong-instrument-first)**

<details>
<summary>Sound design, WAVE and MIDI</summary>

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

</details>

<details>
<summary>Development, credits and related work</summary>

## Development and foundations

The original instrument has user playing evidence on the FM-1. Later development also has host and PI32-model checks; those checks are distinct from musical hardware testing.

MOLI builds on [fm1-base](https://github.com/charlesvestal/fm1-base) and the [Felucca BSP](https://github.com/hugelton/felucca-bsp) for the hardware platform. [Prysm](https://github.com/nicholaspratt/Prysm) was an additional development reference. Their authorship, licences and notices remain with the underlying projects.

This page presents the instrument and interface, without distributing firmware, source or factory sound data.

## Related work

[Musical Starting Surface](musical-starting-surface.md), [Discovery Lab](2600-lab.md) and [GRLAB](experiments/grlab.md) share an interest in learning through experimentation: start playing, change something meaningful and keep ownership of the result. They are separate instruments and tools, not parts of one software stack.

</details>

---

## I made the wrong instrument first

This was, without a doubt, the hardest design project I've ever taken on.

I was making a synthesizer for my nephew.

At one point during development, I had a version called MOLI NEXT.

I kept discovering things I could do with the hardware and, naturally, I kept putting them in.

I wanted more control over the synthesis engine, more modulation possibilities and more ways to manipulate the sound. I could quite happily spend an entire evening exploring what I could do with a single oscillator.

It was turning into a pretty damn interesting little synthesizer.

For me.

I started over.

## The woblowbloelbo guy

<a href="media/moli/lfo-alien.png"><img src="media/moli/lfo-alien.png" width="420" alt="The MOLI LFO alien above its modulation trace, with Rate, Depth, Wave and destination controls"></a>

*Software-rendered MOLI LFO World.*

One of the things I spent a considerable amount of time thinking about was how my nephew might remember something he'd discovered.

Say he's sitting on the couch, pressing buttons, turning knobs and accidentally making a wonderful, ridiculous noise.

A week later, he wants to do it again.

He's probably not going to remember that he was adjusting the depth of a low-frequency oscillator.

He's going to remember the little alien that made the *woblowbloelbo* sound.

**How does he get back to that guy?**

## Taking things away

I went through MOLI NEXT systematically, removing features, simplifying the signal processing and reconsidering what actually deserved a place on the instrument.

Some of that was surprisingly difficult. I'd spent a considerable amount of time getting certain things to work, and I was rather fond of them.

But every additional feature had a cost. Another decision to make, another place to get lost, another thing to remember.

I tried to keep menu diving to an absolute minimum and make the relationship between an action and its audible result as immediate as possible.

There was one thing I was quite stubborn about. I didn't want to underestimate his curiosity or intelligence.

He could discover what an LFO does long before he ever needed to know what the hell an LFO was.

## Designing for the second day

It's relatively easy to get someone to press a button and laugh at a funny sound.

What interested me much more was what might happen on an ordinary afternoon, long after Christmas, when the novelty had worn off and there was nobody sitting next to him explaining how things worked.

Would he pick it up?

Would he remember where his favourite sounds lived?

Would he feel comfortable enough to venture a little further and discover something new?

That was the instrument I was trying to build.

And somewhere in the middle of making a Christmas present, I ended up reconsidering quite a few things about how I design instruments for adults as well.

## A few days after Christmas

MOLI was the last present he opened on Christmas Eve.

The volume was low, I couldn't get his headphones working and he was thoroughly unimpressed with the fact that they were *kids' headphones*.

He put MOLI down on the couch and went off to play chess with his grandfather.

I was actually delighted by his interest in chess.

By this point he'd opened all his presents and was completely amped up and practically sloshing with dopamine. I hadn't really expected him to appreciate what I'd made in the middle of all that Christmas chaos.

I was hoping for a little smile, though.

Maybe a bit more.

I'd spent a ridiculous amount of time making this thing.

Later, I remember saying that I was fairly certain he'd be more likely to discover what MOLI was about on an ordinary afternoon, sitting on the couch under a blanket.

I also said that if he forgot about it altogether, that was fine. I'd thoroughly enjoyed making it.

A few days later, while I was working on this very GitHub profile, someone sent me an eighteen-second video.

There he was.

Sitting on the couch, under a blanket, in his pyjamas. The television was on in the background. He was turning a knob with his left hand, playing notes with his right thumb and browsing through the little characters I'd made for him.

---

[Profile](README.md) · [Musical Starting Surface](musical-starting-surface.md) · [GRLAB](experiments/grlab.md)
