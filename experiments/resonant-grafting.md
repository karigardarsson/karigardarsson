# Resonant Grafting

*Sample-driven resonant synthesis on the Elektron Digitakt II.*

[▶ Hear RG and DUM on one of my tracks](https://karigardarsson.github.io/karigardarsson/#rg-dum)

That slow, throaty growl is Resonant Grafting. DUM plays the bass. I recorded both straight off the Digitakt II over USB.

**Listen to Resonant Grafting**

[Original organ](https://karigardarsson.github.io/karigardarsson/#rg-organ-original) · [Bell](https://karigardarsson.github.io/karigardarsson/#rg-organ-bell) · [Bell Growl](https://karigardarsson.github.io/karigardarsson/#rg-bell-growl) · [Ringing](https://karigardarsson.github.io/karigardarsson/#rg-organ-ringing) · [Glass](https://karigardarsson.github.io/karigardarsson/#rg-organ-glass)

<details>
<summary>How it works and what changed between builds</summary>

## BODY analysis

FFT analysis of several short BODY sections selects peaks above the surrounding noise, separated by at least 25 Hz. Unused modes remain silent when fewer than twelve suitable peaks are found.

Each selected frequency is measured at up to sixteen points to estimate its decay. Uncertain estimates use the median of successful estimates, or three seconds if none succeed. The lowest retained peak sets the reference frequency.

### A worked tuning example

If BODY retains peaks at **400 Hz** and **940 Hz**, their ratio is **2.35**. Playing the reference at **200 Hz** places the second mode at **470 Hz**. Each mode keeps its own estimated decay, so a short high ping and a longer low ring do not acquire an identical envelope.

Only the resonant description is transferred from BODY. EXCITE supplies the energy used to play it. Either sample role can accept different material.

## Excitation and timing

A waveform and position marker show the EXCITE region selected with **C**. With **FUNC**, C controls **TIME**. At 0.50× the read head takes twice as long. Pitched excitation drops an octave while resonator tuning remains controlled by the played note.

## FUNC LATCH

Tap and release FUNC to keep the secondary encoder controls available while the trig keys play notes. Tap again to leave the layer. Holding FUNC retains its shortcut behaviour.

In the Living BODY experiment, DEPTH and SPEED moved the resonances at different rates. As a resonance rose in pitch it got louder and decayed faster. The higher modes moved further. I went back to the version with TIME and kept FUNC LATCH.

## Native interface

The screenshots below show experimental builds in the emulator. The sample selection and gain experiments described here still need separate hardware checks.

## Choosing a BODY sample

Stop the sequencer when fresh analysis is required. Select BODY and confirm once with **YES**. Analysis runs automatically and the previous BODY remains active until the new one is ready. Matching prepared bodies can be reused.

## Automatic gain

After a deliberate sample change, a bounded internal estimate can model the current POSITION and twelve resonators to seed the existing gain control. It is not continuous gain riding. A manual gain edit during the check takes precedence.

</details>

*Modified firmware derived from [DigiKit by Em D](https://github.com/ElekLabs/digikit).*

---

<a id="two-samples"></a>
<a id="what-rg-keeps-from-the-metal"></a>
<a id="moving-through-a-sample"></a>
<a id="can-i-have-my-trig-keys-back"></a>
<a id="the-story"></a>

## WT LAB

One of the biggest, fullest and most complex sounds I've ever managed to get out of the Digitakt came from a very short, barely audible recording of rain.

I'd been trying to build a wavetable synthesizer.

WT LAB had multiple wavetable sources, morphing, harmonic manipulation, phase modulation and eventually the ability to derive wavetables from my own recordings.

I'd put quite a bit of work into it and I was getting very little out of it musically.

With GRLAB, I'd start out fiddling with something and somewhere along the way I'd find myself making music. I could quite happily lose an evening doing that.

I wanted to get to that point with WT LAB.

A lot of the listening examples I was getting back sounded like a shit trumpet.

I was ready to either do something fairly drastic with it or put it aside.

## Two instruments I'd already given up on

During a discussion about what else I could do with WT LAB, the idea came up of taking some of the spectral characteristics of one recording and grafting them onto another.

I'd already done quite a bit of work on two earlier instruments called TWIN and Fusion, exploring different ways of combining sounds.

I'd abandoned both of them.

There was quite a lot of useful work sitting in those projects.

One of the early experiments involved taking the attack of a plucked sound and using it to excite resonances measured from a recording of glass.

That one got my attention.

There were three sounds in particular that I kept coming back to. A rather convincing banjo-like pluck, a bell and a sustained pad.

I wanted to be able to get from one to the other using the same instrument, the same source material and the same set of controls.

That's what I set out to build.

## Twelve slightly wonky resonators

Say I've got a recording of someone hitting a piece of metal.

I like the way the metal rings. I have absolutely no use for the rhythm this person is playing.

Can I keep the metal?

I load the recording into **BODY**.

The Digitakt looks for peaks in the frequency spectrum, selects up to twelve of them and estimates how long each one takes to die away.

If two of those peaks happen to be at 400 Hz and 940 Hz, I want to keep that relationship. Play the first one at 200 Hz and the other one rings at 470 Hz.

I have no particular interest in persuading the piece of metal to be in tune.

<a href="media/rg-metal-150-analysis.png"><img src="media/rg-metal-150-analysis.png" width="304" alt="METAL 150 on the BODY page. The first of twelve bars is tallest and the status reads READY."></a> &nbsp; <a href="media/rg-metal-150-body.png"><img src="media/rg-metal-150-body.png" width="304" alt="METAL 150 on the BODY page with a different resonance profile and the word READY."></a>

*BODY analysis. Each bar represents one of the resonances. Emulator captures.*

I can now play that structure across the keyboard.

But I still need something to hit it with.

That's **EXCITE**.

A rimshot works quite nicely. A recording of someone talking is considerably more interesting.

Early versions had a selection of predefined bodies and excitation sources. I wanted access to my own sample library on both sides.

First came the ability to analyse my own BODY samples. Then the excitation side was developed further so the actual audio from a recording could drive the resonators, both as an initial strike and as a continuous source of energy.

I could leave the resonant body alone and spend the afternoon finding increasingly inappropriate things to hit it with.

Or keep the excitation and change what the instrument was made of.

I had about 15,000 samples at the time.

## A and B

The two sample slots were originally called A and B.

I went back through my development notes recently.

*November 7th, 15:34*

> What was supposed to go in A and what in B?

*22:24*

> How did this work again? A resonates sample B?

*November 8th, 01:37*

> Oh for fuck's sake, what was it again? I keep forgetting. We need to call these something other than A and B.

## The Foley folder

At 06:25 that morning I reported that I'd lost 45 minutes playing the thing when I was supposed to be testing it.

I've found this to be a reasonably reliable measure of progress.

At 06:53 I was beginning to think it was getting a little repetitive.

I'd been doing a lot of comparative testing with synthesizer arpeggios and it occurred to me that I'd ended up with a fairly homogeneous selection of samples in the project.

I remembered I had a Foley folder.

I don't think I'd ever used it.

That's where I found the rain.

I loaded it into EXCITE.

The recording itself was almost inaudible. What came out of the resonators was fucking enormous.

Full, dense, complex. I hadn't come close to anything like it with the synth recordings I'd been using.

I started going through my sample library with a slightly different idea of what constituted a useful sample.

## Moving through a sound

I wanted to see the excitation recording properly.

The little peaks, the quieter sections, the changes in texture. I wanted a vertical line I could move through the waveform and listen to what happened as I passed through different parts of the recording.

<a href="media/rg-metal-grit.png"><img src="media/rg-metal-grit.png" width="304" alt="METAL GRIT on EXCITE. A vertical line marks the position in the waveform."></a> &nbsp; <a href="media/rg-metal-grit-func.png"><img src="media/rg-metal-grit-func.png" width="304" alt="The same METAL GRIT waveform with the FUNC controls visible and TIME at 0.50x."></a>

*The same excitation sample. Encoder C controls POSITION on the main page and TIME in the FUNC layer. Emulator captures.*

A few milliseconds can make a considerable difference to what excites a resonator.

I also found myself changing samples far more frequently on the EXCITE page. Once I'd found a resonant body I liked, I might leave it alone for quite some time.

So why was I going back to the BODY page to adjust the sound every time I tried a different excitation?

I wanted the controls I was actually using on the page I was spending most of my time on. Resonance, decay, damping, movement, tuning. I also wanted their positions on the display to correspond to the physical encoders, as they do on the rest of the Digitakt.

Some combinations were ridiculously quiet. Others were considerably louder than I'd anticipated.

There was also the question of time. With a particularly interesting excitation I sometimes wanted to hear what would happen if I could get through the recording much more slowly, or considerably faster.

At 0.50×, a pitched excitation drops an octave and takes twice as long to play. The resonant body still rings at the note I'm holding.

I can slow down the thing I'm hitting the metal with, independently of the metal itself.

## I forgot how to use my own synth

Selecting a new BODY sample used to involve choosing the recording, going somewhere else and telling the instrument to analyse it.

I'd been doing this throughout development. It was perfectly obvious to me what I needed to do.

Then I went away for a few days.

I wanted to select a sample and press YES.

That also freed up an encoder.

## Living BODY

I'd reached a point with RG where I thought there was very little I could add to it without running the risk of making it worse.

Naturally, I added something.

I was curious about what would happen if the resonant structure itself could move. Each of the twelve resonances could change at a different rate. As a resonance moved up in pitch it would get louder and decay faster. As it moved down, the opposite would happen.

The higher modes had more freedom to move.

I had two additional controls for this, DEPTH and SPEED, accessible by holding FUNC.

There was a small problem.

Holding FUNC on the Digitakt puts the trig keys into mute mode.

Try playing a tune on the mute buttons.

This had actually been bothering me for quite some time. I wanted to be able to adjust the secondary parameters while listening to what I was playing.

I asked for a FUNC latch.

Tap FUNC and release it. The encoders stay on their secondary functions and the trig keys go back to playing notes. Tap again to return. Holding FUNC still works for the usual shortcuts.

Much better.

Nine days later I asked for my old synthesizer back.

Without Living BODY.

Could I keep the latch, though?

---

[Sample DNA](sample-dna.md) · [Projects](README.md) · [Profile](../README.md) · [GRLAB](grlab.md)
