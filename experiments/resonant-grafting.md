# Resonant Grafting

*Digitakt II · Experimental sample-based synthesis*

Resonant Grafting uses **BODY** to derive up to twelve resonances and **EXCITE** to play them. For example, a metal recording can supply the resonant body while a click supplies the excitation. Either role accepts other sample material.

<a href="media/rg-metal-grit.png"><img src="media/rg-metal-grit.png" width="304" alt="METAL GRIT on EXCITE. A vertical line marks the position in the waveform."></a> &nbsp; <a href="media/rg-metal-grit-func.png"><img src="media/rg-metal-grit-func.png" width="304" alt="The same METAL GRIT waveform with the FUNC controls visible and TIME at 0.50x."></a>

**[▶ One organ sample. Four different instruments.](https://karigardarsson.github.io/karigardarsson/#rg-organ-original)**

*Original — Organ → Bell → Bell Growl → Ringing → Glass.*

**[▶ RG — Bell Growl](https://karigardarsson.github.io/karigardarsson/#rg-bell-growl)**

*Full 23.128-second RG recording, including the decay.*

**[▶ Play RG with DUM — Listening Room](https://karigardarsson.github.io/karigardarsson/#rg-dum)**

That slow, throaty growl is RG. DUM is playing the bass.

*48.3 seconds from my own track, recorded directly over USB from the Digitakt II. The same recording appears in both the [RG](resonant-grafting.md) and [DUM](digitakt-sounds.md#dum) showcases.*

## BODY analysis

FFT analysis of several short BODY sections selects peaks above the surrounding noise, separated by at least 25 Hz. Unused modes remain silent when fewer than twelve suitable peaks are found.

Each selected frequency is measured at up to sixteen points to estimate its decay. Uncertain estimates use the median of successful estimates, or three seconds if none succeed. The lowest retained peak is the frequency reference: peaks at 400 and 940 Hz retain their 2.35 ratio when transposed to 200 and 470 Hz.

### A worked tuning example

If BODY retains peaks at **400 Hz** and **940 Hz**, their ratio is **2.35**. Playing the reference at **200 Hz** places the second mode at **470 Hz**. Each mode keeps its own estimated decay, so a short high ping and a longer low ring do not acquire an identical envelope.

Only the resonant description is transferred from BODY; EXCITE supplies the energy used to play it. Either sample role can accept different material.

## Excitation and timing

A waveform and position marker show the EXCITE region selected with **C**. With **FUNC**, C controls **TIME**. At 0.50× the read head takes twice as long; pitched excitation drops an octave while resonator tuning remains controlled by the played note.

**Living BODY** varies each resonance at a different rate. Rising pitch is coupled to greater level and shorter decay; falling pitch to lower level and longer decay. Higher modes have wider movement.

## FUNC LATCH

Tap and release FUNC to access TIME and Living BODY DEPTH/SPEED while the trig keys remain available for notes. Tap again to leave the layer. Holding FUNC retains its shortcut behaviour.

## Choosing a BODY sample

Stop the sequencer when fresh analysis is required. Select BODY and confirm once with **YES**. Analysis runs automatically and the previous BODY remains active until the new one is ready. Matching prepared bodies can be reused.

## Automatic gain

After a deliberate sample change, a bounded internal estimate can model the current POSITION and twelve resonators to seed the existing gain control. It is not continuous gain riding. A manual gain edit during the check takes precedence.

## Native interface

The first pair uses the same METAL GRIT excitation. C changes from POSITION to TIME in the FUNC layer; TIME 0.50× doubles excitation duration without halving the resonator note. The second pair shows two METAL 150 BODY profiles, each with READY status.

<a href="media/rg-metal-150-analysis.png"><img src="media/rg-metal-150-analysis.png" width="304" alt="METAL 150 on the BODY page. The first of twelve bars is tallest and the status reads READY."></a> &nbsp; <a href="media/rg-metal-150-body.png"><img src="media/rg-metal-150-body.png" width="304" alt="METAL 150 on the BODY page with a different resonance profile and the word READY."></a>

*Emulator captures of experimental builds. The click and metal are examples. Later workflow changes retain a separate hardware-acceptance status.*

Modified firmware derived from [DigiKit by Em D](https://github.com/ElekLabs/digikit).

[Sample DNA](sample-dna.md) · [Projects](README.md) · [Profile](../README.md) · [GRLAB](grlab.md)

<a id="two-samples"></a>
<a id="what-rg-keeps-from-the-metal"></a>
<a id="moving-through-a-sample"></a>
<a id="can-i-have-my-trig-keys-back"></a>
