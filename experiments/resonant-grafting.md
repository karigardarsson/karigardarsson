# Resonant Grafting

*Digitakt II · November 2026*

Resonant Grafting (RG) is a synth I built for the Digitakt II. It uses one sample to set up twelve resonators and another to play them.

> **Me**\
> I’ve basically crammed twelve slightly wonky resonators into a box with a load of samples.

## Two samples

I’ve got a recording of someone hitting a piece of metal. I like the sound. I have absolutely no use for the rhythm this person is playing.

I put the metal sample on **BODY**. RG finds twelve resonances in it. Then I put a short click on **EXCITE** and use that to play them.

Now I can leave BODY alone and try hitting the same piece of metal with pretty much anything in the sample pool.

<a href="media/rg-metal-grit.png"><img src="media/rg-metal-grit.png" width="304" alt="METAL GRIT on EXCITE. A vertical line marks the position in the waveform."></a> &nbsp; <a href="media/rg-metal-grit-func.png"><img src="media/rg-metal-grit-func.png" width="304" alt="The same METAL GRIT waveform with the FUNC controls visible and TIME at 0.50x."></a>

*Same sample on both screens. C changes from POSITION to TIME when I hold FUNC.*

## Can I have my trig keys back?

Knob **C** normally sets the start position in the EXCITE sample. Holding **FUNC** turns it into a speed control. At half speed the click drops an octave. The metal still rings at the note I’m playing.

Except holding FUNC also put the trig keys into mute mode. Try playing a tune on the mute buttons.

**Living BODY** lets the twelve resonances move over time. Its DEPTH and SPEED controls also needed FUNC. We were considering a separate page for them when I asked this.

> **Me**\
> What if you just press FUNC once and go back to note mode?

So we added **FUNC LATCH**. Tap FUNC, let go and I can play the notes while I adjust those controls. Tap it again to go back. Holding FUNC still works for shortcuts.

## Choosing a BODY sample

<a href="media/rg-metal-150-analysis.png"><img src="media/rg-metal-150-analysis.png" width="304" alt="METAL 150 on the BODY page. The first of twelve bars is tallest and the status reads READY."></a> &nbsp; <a href="media/rg-metal-150-body.png"><img src="media/rg-metal-150-body.png" width="304" alt="METAL 150 on the BODY page with a different resonance profile and the word READY."></a>

*METAL 150 on the BODY page. Two different settings, twelve resonances each.*

> **Me**\
> When you pick a sample you have to select it and then go somewhere else and do Analyse Sample. It’s confusing. I noticed it after I hadn’t used it for a while. That could free up knob H on the second page if we need it.

If a sample needs analysis, I stop the sequencer first. Then I select the BODY sample and press **YES** once. RG handles the analysis automatically. The previous BODY stays active until the new one is ready.

The old **Analyse Sample** function took up knob **H** on page two. Now I can use that knob for something else.

## Automatic gain

Some combinations of BODY and EXCITE sounded great but were extremely quiet.

When I choose a new pair, RG can adjust the output level without changing how the resonators ring. If I turn the gain knob while RG is checking the level, it keeps my setting.

---

*These are emulator captures of experimental builds. The click and the metal are an example. The conversation excerpts are translated from Icelandic. Modified firmware derived from [digikit by Em D](https://github.com/ElekLabs/digikit).*

[Back to the lab](README.md) · [GRLAB](grlab.md)
