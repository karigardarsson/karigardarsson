# GRLAB

*Digitakt II · 31 October – 18 November 2026*

One of my favourite things to do with GRLAB is load a piano loop and see how much I can get out of one little bit of it.

GRLAB is a granular synth I made for the Digitakt II. It takes little bits of a sample (grains) and plays them back. I got a lot of mileage out of making those bits quite big.

## Ambient Bloom

We made 32 presets for GRLAB. I let Codex design them, which turned out to be a bit of a mistake. It treated FLUX like a conventional granular synth.

FLUX had other ideas.

The only preset I ended up using was Ambient Bloom, the one I’d dialled in myself.

The version we saved in slot 01 has **SIZE** at 200 ms and **DENSITY** at 5×.

With guitar and piano samples, I remember using much longer grains, around 600 or even 1000 ms, with the density down around 0.8 to 1.2×. You get these odd little jumps between notes. You can still hear perfectly well that it’s a piano. I love that sound for lo-fi hip hop.

**DENSITY** is the amount of overlap. With jitter and size variation off, a 600 ms grain at a density of 1 gives me a new grain every 600 ms. A little below 1 and there’s a gap. A little above 1 and the next grain starts before the last one finishes. I spent a lot of time either side of that point.

I’d normally have to sit there chopping up a recording to get those jumps. Here I could turn **POSITION** a little and find another one. And I’d barely moved through the loop.

Shorten the grains and bring the density up far enough and you can play it as a steady tone on the keyboard.

## SMART POSITION

**AUTO** skips the silence at the start and end of a sample. I get the full range of the **POSITION** knob to explore the part I can actually hear, without having to trim the sample first.

On some recordings that gave me back about 70% of the knob’s travel.

The Digitakt’s ColdFire processor scans both channels in the background and sends the start and end points to the SHARC. It leaves about a tenth of a second on either side to catch quiet attacks and reverb tails. Any gaps between notes stay exactly where they are.

The scan and the random spread of grain starting points use the same range. A grain that’s already playing can carry on past the end of it.

The original sample stays untouched. Switch to **FULL** and I’m back to the whole recording.

<details>
<summary>Twelve presets went very quiet. That was a different problem.</summary>

Some of them were also ridiculously low in pitch. Changing samples didn’t fix it.

The pitch table had thirteen entries, one for each semitone from unison to the octave. In the actual SHARC build, the two ends of the table contained the bit patterns for the integers 1 and 2 where the DSP expected floating-point 1.0 and 2.0. Read as floats, both numbers are very, very close to zero.

The same code worked on the PC. Our earlier DSP tests started with grains already playing, which neatly skipped the bit where a new grain looked up its pitch.

Writing those two numbers explicitly as `1.0f` and `2.0f` changed five bytes in the DSP image. The pitch test passed across all twelve presets.

</details>

## I kept the first one

There was one sound I could never quite get out of the original GRLAB. Those really soft, dreamy clouds you get from Mutable Instruments.

I wanted to know what they were doing differently, so we went through the source code for Clouds and Beads.

One of the things we looked at was how the read heads moved through the sample. Each grain has a read head. Think of it as the needle on a record. With FLUX, the pitch I played also affected where the next needle landed. The starting points could step further and further ahead of the scanning playhead, then jump back and start over.

I took a snapshot of GRLAB and we started pulling the other copy apart.

In CLOUD each grain starts at the current scan position, with **POS SPR** letting me scatter the starting points around it. **SPEED** moves the scan through the recording. Pitch controls how fast each needle travels once it’s down.

We also went from calculating a new audio sample every other frame to doing it at the full 48 kHz. When a lot of grains overlap, CLOUD uses their fade curves to work out how much to turn the sum down.

Doing all that twice, once for each side of a stereo sample, got quite expensive on the SHARC. We ended up processing both channels in a single pass with a shared pool of 32 grains per track.

Eventually I got the sound I was after.

Then I went back to the piano loop, made the grains really long again and turned the density right down.

Still pretty smooth.

I’d grown quite fond of the way the old one played the piano.

Both versions had the same controls and took the same values. I wanted to be able to sit on one spot in a sample and switch the engine underneath it. We checked what that would cost on the DSP and it turned out we could fit both.

I hadn’t realised quite how different they were until I could do that.

If I hold a note and switch engines, the incoming engine starts at **POSITION**. The SHARC takes 192 frames (4 ms at 48 kHz) to fade from the last output value into the new engine. Only one engine has to run at a time. I don’t have to hit the note again.

<a href="media/grlab-flux-orbit.png"><img src="media/grlab-flux-orbit.png" width="304" alt="FLUX on the guitar sample at 35% position with ORBIT selected, white on black"></a> &nbsp; <a href="media/grlab-cloud-orbit.png"><img src="media/grlab-cloud-orbit.png" width="304" alt="CLOUD at the same position with the same guitar and ORBIT settings, black on white"></a>

*Same guitar, same spot, same settings. FLUX on the left, CLOUD on the right.*

By then they felt like two individuals to me. I thought they each deserved their own screen. Drawing a second interface was going to be a pain, so we dropped it.

Then it occurred to me I could just invert the colours.

Obviously CLOUD got the white one.

## Can I see the grains?

> **Me**<br>
> This just looks like a spreadsheet. A list of letters and numbers. Not exactly inviting.

I was looking at **SIZE** and **DENSITY**. We’re talking about grains. Why can’t I have a little spray of pixels that get bigger and more densely packed as I turn the knobs?

Then I wanted to see position and speed too. I liked the circle. It got ridiculously crowded. At one point I was asking for bigger pixels and then trying to explain that I didn’t mean *that* big.

<a href="media/grlab-flux-spread.png"><img src="media/grlab-flux-spread.png" width="304" alt="FLUX with a guitar sample. SPREAD is set to 25% and the description reads Companion separation."></a> &nbsp; <a href="media/grlab-cloud.png"><img src="media/grlab-cloud.png" width="304" alt="CLOUD on the same guitar sample. FIELD is set to FOLD and the grains fan out from the centre."></a>

*SPREAD on FLUX and FOLD on CLOUD.*

**B** picks an effect and **C** changes it. I can go back and forth between those two without my hands getting in the way of the screen. **D** still opens the Digitakt’s sample pool. I wanted the description to stay in the same place on the right, whichever effect I picked.

The one thing I still want to get out of that list is the engine switch. I’d like to try pressing **H** to go straight from FLUX to CLOUD and back.

## FIELD

I’d had the grains playing in tune. Then I wanted to hear the pitch move freely between notes. I tried random pitch and jitter. I kept coming back to **FIELD**, particularly ORBIT and FOLD.

The best way I could explain it at the time was that they danced with the grains. With FOLD I could barely make out a pattern sometimes, but they were still on the same dance floor.

One thing that helps explain what I was hearing is that FIELD advances when a new grain starts. So when I turn up **DENSITY** I’m also changing how fast the pitch moves.

## HIGH and LOW

With some samples, especially when I turned up **SPREAD**, the whole thing sounded gorgeous apart from the occasional tiny grain that went way too high and hurt my ears.

I wanted to put a ceiling on it. That’s where **HIGH** came from.

I never had a problem in the other direction. Codex insisted on **LOW**.

I’d played GRLAB for dozens of hours by then. I could sit down at the box and dial in a bunch of sounds I knew by heart. What I wanted to do next was go through them with different samples and see how far I could bring HIGH down before I started losing something I liked.

If I could find a value that worked across the lot, I’d put it in the code and take the control off the screen.

That’s one way I get to hard-code something myself.

---

> **Me, 09:03**<br>
> And who the fuck decided it should be called GRLAB?

> **Me, 09:05**<br>
> GRLAB is actually great. SampleLAB and GRLAB shipping together.

*Screens from later emulator builds. Conversation excerpts translated from Icelandic. Modified firmware derived from [digikit by Em D](https://github.com/ElekLabs/digikit).*

[Back to the lab](README.md) · [Resonant Grafting](resonant-grafting.md)
