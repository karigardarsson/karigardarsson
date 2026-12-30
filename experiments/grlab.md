# GRLAB

*Granular synthesis on the Elektron Digitakt II.*

[▶ Listen to the original recordings and GRLAB](https://karigardarsson.github.io/karigardarsson/#grlab)

GRLAB is a synthesizer I developed for the Digitakt II. It uses the instrument's existing sample pool, keyboard, sequencer, parameter locks and modulation system.

There are two synthesis engines, FLUX and CLOUD. I can switch between them in the middle of a held note.

<a href="media/grlab-flux-orbit.png"><img src="media/grlab-flux-orbit.png" width="304" alt="FLUX on the guitar sample at 35% position with ORBIT selected, white on black"></a> &nbsp; <a href="media/grlab-cloud-orbit.png"><img src="media/grlab-cloud-orbit.png" width="304" alt="CLOUD at the same position with the same guitar and ORBIT settings, black on white"></a>

*The same guitar recording at 35% position with ORBIT selected. Emulator captures.*

<details>
<summary>Technical notes from the earlier builds · Ambient Bloom, Smart Position, DSP and FIELD</summary>

## Ambient Bloom

The earlier build had a bank of 32 editable presets. Ambient Bloom in slot 01 uses **SIZE 200 ms** and **DENSITY 5×**. Longer guitar/piano grains around 600–1000 ms with density around 0.8–1.2× provide a different low-overlap sound.

**DENSITY** controls overlap. With jitter and size variation off, a 600 ms grain at density 1 starts a new grain every 600 ms. Below 1 there is a gap; above 1 grains overlap. **POSITION** selects the source region. Shorter grains and greater density can produce a sustained keyboard tone.

<details>
<summary>Long-grain settings and what density means</summary>

For melodic recordings, **600–1000 ms** grains around **0.8–1.2×** density can retain the piano or guitar's identity while changing the relationship between notes.

With jitter and size variation off:

| SIZE | DENSITY | Result |
|---|---|---|
| 600 ms | Below 1× | A gap between grains |
| 600 ms | 1× | One new grain every 600 ms |
| 600 ms | Above 1× | Overlapping grains |

Shorten the grains and raise density to move towards a sustained keyboard tone. This is a different starting point from treating every preset as a dense cloud.

</details>

## SMART POSITION

**AUTO** excludes leading and trailing silence without modifying the sample. ColdFire scans both channels in the background and sends boundaries to SHARC, leaving approximately 0.1 seconds at each end for quiet attacks and tails. Internal gaps remain unchanged. Some tested recordings recovered about 70% of POSITION travel.

The scan and random grain-position spread use the same range. An already playing grain may continue past its boundary. **FULL** restores access to the complete recording.

## FLUX and CLOUD

FLUX pitch also affects subsequent grain origins, which can advance beyond the scan playhead before wrapping. In CLOUD each grain starts around the current scan position; **POS SPR** scatters origins, **SPEED** advances the scan and pitch sets each grain's read speed.

CLOUD reconstructs audio at 48 kHz and uses grain-window overlap to adjust the sum. Stereo is processed in one pass with a shared pool of 32 grains per track.

An engine change during a held note starts the incoming engine at POSITION and transitions from the previous output over 192 frames, or 4 ms at 48 kHz. Only one engine runs at a time. FLUX uses a dark palette and CLOUD a light palette.

### Same sample, two renderers

Both engines use the same controls and stored values. Switching the engine beneath a held note permits a direct comparison at the same POSITION without retriggering it. CLOUD development included studying the behaviour of Mutable Instruments' Clouds and Beads; the comparison focused on read-head origins, reconstruction and overlap.

FLUX uses white graphics on black; CLOUD reverses the palette. The colours identify the engine rather than a different sample.

<details>
<summary>The pitch-table failure that PC tests missed</summary>

The table held thirteen semitone entries from unison to the octave. Its endpoints contained integer bit patterns for 1 and 2 where SHARC expected floating-point values. Interpreted as floats, both were close to zero.

Earlier PC tests began with grains already running and skipped the new-grain lookup. Explicit floating-point constants corrected five bytes in the DSP image; the twelve-preset pitch test then passed.

</details>

## Controls and display

**B** selects an effect and **C** edits it. **D** opens the native sample pool. The display relates POSITION, SIZE and DENSITY and keeps the effect description in a consistent location. These graphics show settings, not live grain telemetry.

<a id="field-settings"></a>

## FIELD controls

HIGH provides a ceiling for extreme upward grains when SPREAD is increased; LOW supplies the corresponding lower bound. These are pitch bounds, not sample trims.

DRIFT, ORBIT and FOLD provide continuous pitch motion between notes. FIELD advances when a grain starts, so DENSITY also affects the motion's rate in time. **SPREAD** separates related pitch paths; **HIGH** and **LOW** bound their pitch offsets.

## Native interface

<a href="media/grlab-flux-spread.png"><img src="media/grlab-flux-spread.png" width="304" alt="FLUX with a guitar sample. SPREAD is set to 25% and the description reads Companion separation."></a> &nbsp; <a href="media/grlab-cloud.png"><img src="media/grlab-cloud.png" width="304" alt="CLOUD on the same guitar sample. FIELD is set to FOLD and the grains fan out from the centre."></a>

*SPREAD on FLUX and FOLD on CLOUD. Emulator captures from experimental builds. These screens show the interface. Hardware results apply to the builds I tested.*

</details>

*Modified firmware derived from [DigiKit by Em D](https://github.com/ElekLabs/digikit).*

---

<a id="i-kept-the-first-one"></a>
<a id="can-i-see-the-grains"></a>
<a id="high-and-low"></a>
<a id="a-very-short-piano-loop"></a>

## The piano loop

One of my favourite things to do with GRLAB is load a piano loop and see how much I can get out of one little bit of it.

With grains somewhere around 600–1000 ms and the density around 0.8–1.2, I get these little skips and repetitions. You can still clearly hear that it's a piano. It sounds quite a bit like something I'd normally sit down and chop up by hand for a lo-fi hip-hop track.

Move the position slightly and there's another groove.

Then there's the random position of each grain, variations in grain length, jitter, the probability of a grain playing backwards. I can spend quite a while on a few notes.

If I shorten the grains and increase the density, eventually I've got a fairly conventional pitched sound that I can play across the keyboard.

I'm still in the same part of the recording.

[▶ Piano — original and GRLAB](https://karigardarsson.github.io/karigardarsson/#grlab-piano-original)

## The other GRLAB

By early November, GRLAB was my favourite synth.

There was one thing I couldn't quite get out of it. I wanted those really soft, dreamy textures I'd heard from Mutable Instruments.

I was curious about how they'd done it. Some of the source code was available, so I started looking into Clouds and Beads and comparing how the grains were being handled.

I made a copy of my GRLAB before doing anything else.

One of the more interesting differences was what happened to the individual read heads. Think of each grain as having its own needle on a record.

In my original engine, changing the pitch could also affect where the next needle landed. The grains could gradually get ahead of the position I was scanning through, wrap around and start again.

In the second engine, each grain starts relative to the current scan position. Pitch determines how quickly the needle travels once it's down.

I also changed how the stereo signal was processed and how overlapping grains were mixed.

Eventually I got the sound I was after.

Then I went back to the piano loop, made the grains really long again and turned the density right down.

Still pretty smooth.

I'd grown quite fond of the way the old one played the piano.

## FLUX and CLOUD

Both versions had essentially the same controls and took the same values. Most of the instrument was identical.

I wanted to know what it would cost to keep both synthesis engines on the Digitakt and switch between them.

There was room for both. Only one needed to be running at a time.

I hadn't fully appreciated how different they were until I could sit at exactly the same position in a sample, hold down a note and switch the engine underneath it.

Sometimes one would barely pick up a sound that the other was happily playing.

I tend to use FLUX for longer stretches of guitar and piano recordings, evolving drones, glitchy percussion and quite a lot of the ambient and IDM stuff I enjoy making.

CLOUD surprised me with how good it was at some fairly conventional synth sounds. I got some lovely Moog-like sounds out of it. It also does a really good stab.

I wanted them to look different. By then I thought of them as two individuals and it seemed a bit unfair to reduce one of them to a setting in the other's menu.

I'd become particularly attached to the original GRLAB. It was a bit odd. I could relate.

Designing a second interface and maintaining two sets of graphics on the Digitakt seemed like a lot of work.

Then I wondered how expensive it would be to just invert the display.

<a href="media/grlab-flux-engine-active.png"><img src="media/grlab-flux-engine-active.png" width="304" alt="FLUX selected on the black ENGINE screen."></a> <a href="media/grlab-cloud-engine-active.png"><img src="media/grlab-cloud-engine-active.png" width="304" alt="CLOUD selected on the inverted ENGINE screen."></a>

CLOUD got the white one.

## Where the music teacher came in

I'd been experimenting with letting individual grains play at different pitches. There was already a small selection of scales in GRLAB, but I wanted to explore the idea properly.

I wanted a fairly ridiculous number of options to play with at this stage.

If I tried six scales and hated all six of them, I could quite easily end up throwing away a perfectly good idea that would have worked beautifully with the seventh.

HARM Playground ended up with 21 pitch structures, several distribution shapes, adjustable intervals and six different motion behaviours.

I sat down with the Digitakt and spent nearly two hours trying to get something out of it.

Everything sounded like a piano.

It was doing pretty much what I'd asked for. It just sounded like a music teacher had got hold of my synth over the weekend.

I started thinking about microtuning, introducing imperfections into the scales, bending them, putting a ceiling on the upper notes and generally trying to make the scales less like scales.

At some point I realised I'd spent most of the morning redesigning scales.

A scale is still a scale.

## FIELD

What I'd originally had in my head was something moving.

I wanted a behaviour I could recognise and reproduce, without necessarily knowing which pitch the next grain would land on.

I kept picturing little particles dancing around in a magnetic field. Something was holding them there, but there was still quite a lot of uncertainty about what any individual particle was going to do.

That's where DRIFT, ORBIT and FOLD came from.

<a href="media/grlab-cloud-field-drift.png"><img src="media/grlab-cloud-field-drift.png" width="304" alt="CLOUD with FIELD set to DRIFT for continuous pitch movement."></a> <a href="media/grlab-cloud-field-rate.png"><img src="media/grlab-cloud-field-rate.png" width="304" alt="The RATE control sets the speed of that movement per grain."></a>

The pitch can move continuously within a range. There is inertia, movement in different directions and different ways of interacting with the boundaries.

One of the decisions I made was to have FIELD advance when a new grain is born.

That means DENSITY also affects how quickly the pitch moves. Change the rate at which grains appear and you change the behaviour of the field they're moving through.

I've always imagined ORBIT and FOLD as dancing with the grains.

I'd already tried random pitch and jitter. This was much closer to what I'd been looking for.

I still have HARM Playground somewhere. There's probably a perfectly good instrument in there.

It just doesn't belong in this one.

## Designing with the thing in my hands

While I'm developing an instrument I like having access to as much of the underlying behaviour as possible.

This can make for some fairly awful menus.

For instance, I had a problem with SPREAD. Occasionally a tiny grain would escape into a particularly unpleasant part of the upper register and stick out of an otherwise lovely pad.

I wanted a ceiling. I needed to be able to move it around while listening to different sounds, so I added a control for it.

Once I'd found where I wanted that ceiling, I had very little use for the control.

With FIELD, on the other hand, I wanted to keep both LOW and HIGH. The range that worked well on one sample could be completely wrong for another.

Quite a few of the controls in GRLAB were effectively a way for me to make decisions about the code with my ears.

The same thing happened with diffusion.

I'd spent dozens of hours playing both engines by then. I knew what I wanted them to sound like.

FLUX gets no diffusion. CLOUD gets 90%.

Codex suggested one more listening test before we committed to those values.

> **Me**
>
> No, it has to be like this. That's what gives each of them its character.

## Twenty-seven things in a menu

In December I finally sat down with the Digitakt to go through the GRLAB menu and decide what was staying.

There were 27 items on it.

I knew exactly which four I wanted at the front. Position spread, random grain size, reverse probability and jitter.

I wanted to be able to get to those quickly while playing. B selects the parameter and C changes its value. I can use both without getting my hands in the way of the display. The description always appears in the same place.

The sample pool was already accessible through D. I'd also wanted the engine selection out of the menu for quite some time.

Now I press D to switch engines.

When I switch to CLOUD, the scan freezes. When I go back to FLUX, it starts moving again. I can override either behaviour by pressing E.

I borrowed the encoder behaviour from another project of mine, SampleLAB. I can move through a long recording quickly, slow down when I hear something interesting and make very small adjustments to the position.

The menu was down to nine items. Eleven if I was using FIELD.

I got rid of the presets.

I also finally got rid of the speed indicator. I never liked that thing.

## 2px down, please

I wanted the name of the active engine on the main screen, directly above the encoder that switched between them.

I had a few different typefaces drawn up.

<a href="media/grlab-type-trials.png"><img src="media/grlab-type-trials.png" width="624" alt="FLUX and CLOUD lettering side by side. The original is at the top, followed by designs A through D. D is angular, B is rounded."></a>

*Lettering trials on the FLUX and CLOUD screens.*

I picked D for FLUX and B for CLOUD.

I actually thought B looked better on FLUX as well, but it didn't suit him.

The sphere needed a little more room, so I asked for everything below it to be moved down two pixels.

On December 18th, at 1:54 in the morning, I finally froze GRLAB.

A minute later we had this conversation.

> **Codex**
>
> You can just play it now. And if the sphere is two pixels too far down, so be it.
>
> **Me**
>
> It was everything BELOW the sphere that moved down 2px, for fuck's sake.
>
> **Codex**
>
> Right. The sphere didn't move a single pixel. And that's exactly why you need to be involved in the design.
>
> **Me**
>
> Involved in the design? I fucking designed it, man.

---

[Projects](README.md) · [Profile](../README.md) · [Resonant Grafting](resonant-grafting.md)
