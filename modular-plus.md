[← Back to profile](README.md) · [Digitakt II](#digitakt-ii) · [Syntakt](#syntakt)

# Modular+

I wanted to play [GRLAB](experiments/grlab.md) and [Resonant Grafting](experiments/resonant-grafting.md) on the same Digitakt and still have my sample editor handy. Then I wanted my usual lights, the Song Mode mods and a few more synths.

Modular+ is how I put those builds together. I made two Windows apps, one for each box. I start with the original OS file, pick the mods and save the selection so I can come back to it. The builder writes a new firmware file. I install it separately.

## Digitakt II

*OS 1.17 · 18 selections*

<a href="media/modular-digitakt.png"><img src="media/modular-digitakt.png" width="580" alt="Digitakt II Modular+ with GRLAB selected, the sample editor and LUMEN enabled, and a DSP memory readout"></a>

The line I keep an eye on is at the bottom. This combination leaves **2,184 bytes** free in the memory I use for audio processing. The biggest gap is **1,724 bytes**. So if the next synth needs 2,000 bytes in one piece, I’m 276 bytes short even though the total looks fine.

Clicking a name brings up the controls on the right. Here I’ve selected GRLAB. The same panel warns me that the Scenes mod in this build changes the project format. I keep my original projects backed up so I can go back to the stock OS.

## Syntakt

*OS 1.42 · Song Morph, QoL and FROST*

<a href="media/modular-syntakt.png"><img src="media/modular-syntakt.png" width="580" alt="Syntakt Modular+ showing Song Morph checked and Scenes included automatically"></a>

I picked **Song Morph** because I wanted the blend between two scenes to follow the song. Look at the row just above it. **Scenes** has an arrow instead of a tick. Song Morph needs it, so the builder added it for me.

The same thing happens with [Syntakt QoL](syntakt-qol.md) and its controls for displaying parameter values in real units. The panel on the right shows what I chose and what came along with it. FROST is the [LUMEN](lumen.md) theme for this build.

Both screenshots show selections in my personal builders. I still need to play a new combination on the hardware to hear how it holds up.

## When two mods use the same shortcut

On the Digitakt I originally opened both Pattern LAB and Pattern Garden by pressing knob H. Now H opens LAB and FUNC + H opens Garden.

On the Syntakt, working out who got that button turned into a conversation about a rusty Syntakt in 2047.

[Modular+ and the H button · the conversation](experiments/mr-modular.md)

---

The Digitakt II builder uses [DigiKit by Em D](https://github.com/ElekLabs/digikit). The Syntakt work builds on [Synthack-OS](https://github.com/karigardarsson/Synthack-OS) and [Highway’s Syntakt work](https://github.com/laikrodiz/syntakt). Both builders include my own mods and work by other developers.
