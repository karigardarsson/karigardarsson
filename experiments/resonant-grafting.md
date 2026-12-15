# Resonant Grafting

*Digitakt II · November 2026*

Resonant Grafting (RG) is a synth I built for the Digitakt II. It uses one sample to set up twelve resonators and another to play them.

> **Me**\
> I’ve basically crammed twelve slightly wonky resonators into a box with a load of samples.

This started with some early wavetable experiments. I’d have a hard time telling you exactly when it turned into this.

## Two samples

Say I like the way a piece of metal rings. I put that recording on **BODY** and RG listens for the frequencies that ring out. Then I put a short click on **EXCITE** and use it to play those resonances.

The bit I was trying to get across when I first showed this to someone was that you can put *anything* on either side. And even if I leave both samples alone, I’m nowhere near done.

<a href="media/rg-metal-grit.png"><img src="media/rg-metal-grit.png" width="304" alt="METAL GRIT on EXCITE. A vertical line marks the position in the waveform."></a> &nbsp; <a href="media/rg-metal-grit-func.png"><img src="media/rg-metal-grit-func.png" width="304" alt="The same METAL GRIT waveform with the FUNC controls visible and TIME at 0.50x."></a>

*Same sample on both screens. C changes from POSITION to TIME when I hold FUNC.*

## What RG keeps from the metal

There’s a lot going on in the first few milliseconds of a metal hit that I don’t particularly want to hear every time I play a note. I’ve already got a perfectly good click for that.

RG takes a few short sections of the BODY recording and runs an FFT on each one. It looks for peaks that stand out from the noise around them and leaves at least 25 Hz between picks. There’s room for twelve. If it finds seven good ones, the other five stay quiet.

Finding the frequencies only gets you so far. Say there’s a high ping that dies almost immediately and a lower note that hangs around for a couple of seconds. Give them both the same decay and you’ve changed the sound quite a bit.

So RG goes back to each frequency and measures its level at up to sixteen points in the recording. Where there’s a clear enough fall after the peak it estimates a decay time. If one’s hard to measure, it borrows the median of the ones it could measure. If none of them work, the fallback is three seconds.

The lowest peak we kept becomes the reference. Say the metal rings at 400 Hz and 940 Hz. That second frequency is 2.35 times the first. Keeping that spacing, if I play the bottom one at 200 Hz the other one lands at 470 Hz. That slightly awkward relationship is part of what I liked about the metal in the first place.

## Moving through a sample

I like being able to see the dips and the rough bits in the waveform. The vertical line shows where I am. I can move it with **C** and hear what happens when I hit the same resonators with a different bit of the recording.

I do much the same thing in [GRLAB](grlab.md). Give me a long enough sample and I can spend ages on POSITION.

Then I wanted to slow down what was hitting the resonators while I carried on playing them at the same pitch.

Hold **FUNC** and **C** becomes **TIME**. At **0.50x** the read head takes twice as long to get through the EXCITE sample. If I’ve loaded something pitched there, it drops an octave. The resonators still take their tuning from the note I’m playing.

I can also get the metal itself moving. With **Living BODY**, each resonance moves at a slightly different rate. As one drifts up in pitch it gets louder and dies away faster. On the way down it gets quieter and rings longer. The higher ones get to wander further.

## Can I have my trig keys back?

There was a slight problem with playing notes while adjusting TIME. Holding FUNC put the trig keys into mute mode.

The DEPTH and SPEED controls for Living BODY also needed FUNC. We were considering a separate page for them when I asked this.

> **Me**\
> What if you just press FUNC once and go back to note mode?

So we added **FUNC LATCH**. Tap FUNC, let go and I can play the notes while I adjust those controls. Tap it again to go back. Holding FUNC still works for shortcuts.

## Choosing a BODY sample

<a href="media/rg-metal-150-analysis.png"><img src="media/rg-metal-150-analysis.png" width="304" alt="METAL 150 on the BODY page. The first of twelve bars is tallest and the status reads READY."></a> &nbsp; <a href="media/rg-metal-150-body.png"><img src="media/rg-metal-150-body.png" width="304" alt="METAL 150 on the BODY page with a different resonance profile and the word READY."></a>

*METAL 150 on the BODY page. Two different settings, twelve resonances each.*

> **Me**\
> When you pick a sample you have to select it and then go somewhere else and do Analyse Sample. It’s confusing. I noticed it after I hadn’t used it for a while. That could free up knob H on the second page if we need it.

If a sample needs analysis, I stop the sequencer first. Then I select the BODY sample and press **YES** once. RG handles the analysis automatically. The previous BODY stays active until the new one is ready.

## Automatic gain

Some combinations of BODY and EXCITE sounded great but were extremely quiet.

When I choose a new pair, RG can run a short test internally. It starts at my chosen POSITION, runs the excitation through a model of the twelve resonators and checks the peak level. That gives it a gain setting for the pair without having to keep riding the volume as I play. If I turn the gain knob while RG is checking the level, it keeps my setting.

---

*These are emulator captures of experimental builds. The click and the metal are an example. The conversation excerpts are translated from Icelandic. Modified firmware derived from [digikit by Em D](https://github.com/ElekLabs/digikit).*

[Sample DNA](sample-dna.md) · What if I could send those resonances to the Syntakt?

[Back to the lab](README.md) · [GRLAB](grlab.md)
