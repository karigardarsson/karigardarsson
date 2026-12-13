# GRLAB

*Digitakt II · 31 October – 18 November 2026*

> **Me, 09:03**\
> And who the fuck decided it should be called GRLAB?

> **Me, 09:05**\
> GRLAB is actually great. SampleLAB and GRLAB shipping together.

## Can I see the grains?

GRLAB is a granular synth for the Digitakt II. It plays tiny pieces of a sample, called grains, on top of each other. The first CLOUD screen showed every value I needed.

> **Me**\
> This just looks like a spreadsheet. A list of letters and numbers. Not exactly inviting.

If I turn up **SIZE**, make the dots bigger. If I turn up **DENSITY**, give me more dots. I wanted to see what the grains were doing.

<a href="media/grlab-flux-spread.png"><img src="media/grlab-flux-spread.png" width="304" alt="FLUX with a guitar sample. SPREAD is set to 25% and the description reads Companion separation."></a> &nbsp; <a href="media/grlab-cloud.png"><img src="media/grlab-cloud.png" width="304" alt="CLOUD on the same guitar sample. FIELD is set to FOLD and the grains fan out from the centre."></a>

*Same guitar, both engines. FLUX in black with SPREAD selected, CLOUD in white with FIELD set to FOLD.*

Then I wanted to see the position and speed as well. I still had to fit the labels and values for eight knobs on there.

I liked the circle. It got ridiculously crowded though. At one point I was asking for bigger pixels and then trying to explain that I didn’t mean *that* big.

## Pitch

I kept using the same guitar sample to see how far I could take it and still hear the guitar.

GRLAB has two grain engines, FLUX and CLOUD. I got the grains playing in tune, then I wanted to move the pitch around without snapping every grain to a note on a scale.

With **FIELD** I can set the pitch range and choose how the grains move around in it. They can drift, orbit or fold back on themselves.

That’s what “Continuous pitch field / No scales” means on the screen.

## Why B and C?

On both screens, knob **B** picks the effect and **C** changes its value or switches it on and off. I can move between those two knobs without covering the screen with my hands. **D** still opens the sample pool.

I wanted the description on the right to stay in the same place for every effect. Getting some of those to fit was a pain in the arse.

When I played it, I had to scroll through the effects just to switch between FLUX and CLOUD. I wanted to try switching engines by pressing knob H and moving the effects I used most to the top of the list.

## The knob I wanted to get rid of

I’d tried random pitch and jitter. I liked what ORBIT and FOLD did a lot more.

> **Me, 23:36**\
> I suspect Codex went home tired quite a few times on this project. He kept having to rearrange the physics way down in the DSP … and sometimes put it all back again haha.

Every now and then, especially with SPREAD, one grain would come out absurdly high. I wanted to turn that one down and leave the others alone.

We added **HIGH** to set an upper limit on grain pitch. Codex suggested a lower limit too. I don’t think I ever needed **LOW**.

The plan was to try a bunch of samples, find the highest setting that still sounded good, then leave it there and get rid of the knob.

> **Me, 00:05**\
> And this is also a way for me to hard-code something, because I’m not exactly the one writing the code. […] I’d been waiting to show you this but I couldn’t really do it without showing you the process.

I need the knob so I can find the number.

*These emulator captures show a later version than the one I first played. Modified firmware derived from [digikit by Em D](https://github.com/ElekLabs/digikit).*

[Back to the lab](README.md) · [Resonant Grafting](resonant-grafting.md)
