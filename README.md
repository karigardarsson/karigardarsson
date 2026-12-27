# Kári Garðarsson

**Instrument design · Audio DSP · Embedded systems · Firmware development**

I'm a musician and instrument designer from Iceland. I build electronic instruments, develop custom firmware and research the hardware and software behind the machines I use.

A considerable part of my work involves reverse engineering the Elektron Digitakt II and Syntakt, developing new synthesis engines and exploring what else these machines are capable of.

I also build the tools I need along the way.

[Instruments](#instruments) · [Firmware](#firmware) · [Software](#software) · [Research](#research) · [Experiments](#experiments)

---

## Instruments

### GRLAB
*Granular synthesis · Digitakt II*

A dual-engine granular synthesizer built around the Digitakt II's sample library.

FLUX and CLOUD came from two different approaches to granular playback. I developed CLOUD to achieve a smoother, more continuous sound, then found myself missing the irregularities of the original engine. I kept both.

You can switch between them while playing the same sample.

**FLUX · CLOUD · Smart Position · Real-time sample manipulation**

[Explore GRLAB](https://github.com/karigardarsson/karigardarsson/blob/main/experiments/grlab.md)

<a href="experiments/grlab.md"><img src="experiments/media/grlab-flux-orbit.png" width="256" alt="GRLAB FLUX on guitar"></a> <a href="experiments/grlab.md"><img src="experiments/media/grlab-cloud-orbit.png" width="256" alt="GRLAB CLOUD on the same guitar"></a>

### Resonant Grafting
*Resonant synthesis · Digitakt II*

An instrument that separates the excitation of a sound from its resonant character.

Two samples, twelve resonators and independent control over how the two interact. A rimshot can excite the resonances of a piece of metal while its pitch and decay remain under your control.

[Explore Resonant Grafting](https://github.com/karigardarsson/karigardarsson/blob/main/experiments/resonant-grafting.md)

<a href="experiments/resonant-grafting.md"><img src="experiments/media/rg-metal-grit.png" width="256" alt="Resonant Grafting with METAL GRIT loaded"></a>

### SLÁTRARINN
*Standalone electronic instrument · In development*

A standalone, multi-engine instrument with a touchscreen interface, MIDI integration, sample management and a growing collection of synthesis and processing engines.

Several ideas I originally developed within the constraints of Elektron hardware have found their way into this instrument.

---

## Firmware

<a id="sample-editing-pack"></a>
<a id="digitakt-ii-qol"></a>
<a id="all-in-one"></a>

### Digitakt II

Custom synthesis engines, sample editing, sequencing tools and workflow improvements.

- SampleLAB and SmartSlice
- Granular and resonant synthesis
- Musical WAVE
- Sample editing and loop processing
- Sequencer extensions
- Visual feedback and LED behaviour
- Modular firmware configuration

[Digitakt II Research](https://github.com/karigardarsson/digitakt-ii-research) · [Releases](https://github.com/karigardarsson/digitakt-ii-research/releases)

<a href="https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing"><img src="media/rockfill.png" width="256" alt="SmartSlice result on a drum fill"></a> <a href="https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing"><img src="media/samplelab.gif" width="256" alt="SampleLAB SmartChop and trim"></a>

*Emulator captures; the drum recording supplies the waveform in the SmartSlice screen.*

<a id="syntakt-max"></a>
<a id="syntakt-qol"></a>

### Syntakt

Custom firmware, additional synthesis engines, oscillator banks and performance tools.

Syntakt MAX was my first public firmware project. It has since developed into a considerably larger collection of instruments, experiments and workflow modifications.

[Syntakt MAX](syntakt.md) · [Quality of Life](syntakt-qol.md)

<a href="syntakt-qol.md"><img src="media/syntakt-qol.png" width="384" alt="Syntakt QoL options and colour editors"></a>

### Modwerk

Contributions to the modular firmware ecosystem for Elektron instruments, including shared infrastructure, sequencer functionality and LED control.

[Modwerk](https://github.com/repeat98/modwerk)

---

## Software

### LUMEN
*Programmable lighting and visual feedback*

A Windows application for designing and controlling LED behaviour on the Digitakt II and Syntakt.

Individual lights, groups, independent layers, event-driven reactions, modulation and physical models. Compatible themes can be embedded directly into firmware and run without a computer.

[LUMEN Studio](lumen.md)

<a href="lumen.md"><img src="media/lumen-pattern.gif" width="448" alt="LUMEN Windows pattern preview with separate editing and playback indicators"></a>

### Modular+
*Firmware development tools*

Windows applications for configuring and building custom firmware. Select individual modifications, manage combinations and generate firmware for a particular setup.

[Modular+](modular-plus.md)

<a href="modular-plus.md#digitakt-ii"><img src="media/modular-digitakt.png" width="286" alt="Digitakt II Modular+"></a> <a href="modular-plus.md#syntakt"><img src="media/modular-syntakt.png" width="286" alt="Syntakt Modular+"></a>

### Synthesis DNA
*Sound analysis and synthesis*

An experiment in deriving playable synthesizer patches from recorded sound.

[Play in browser](https://karigardarsson.github.io/synthesis-dna/) · [Repository](https://github.com/karigardarsson/synthesis-dna)

### 2600 Discovery Lab
*Interactive synthesis education*

An interactive companion for the Behringer 2600. Explore signal flow, modulation and patching directly on the physical instrument.

[Open Discovery Lab](https://karigardarsson.github.io/discovery-2600/?discovery)

[Lunar Apparatus](https://github.com/karigardarsson/lunar-apparatus) · [MIDI Swiss Army Knife](https://github.com/karigardarsson/midi-swiss-army-knife) · [+Drive Browser](drive-browser.md) · [Synths, effects and patches](experiments/gear.md)

---

## Research

Much of my development work begins with understanding an existing instrument.

- Firmware architecture and native execution
- DSP resource allocation and signal flow
- MIDI and device communication
- Hardware behaviour and interface mapping
- Emulation, regression testing and hardware validation
- Modular integration and compatibility

I develop and test against physical hardware and use emulation to investigate behaviour and reproduce problems before returning to the instrument.

---

## Experiments

A collection of synthesis models, unusual interactions and ongoing investigations.

[Counterbody](experiments/counterbody.md) · [Future Echo](experiments/future-echo.md) · [Sample DNA](experiments/sample-dna.md) · [Drum Mutants](experiments/drum-mutants.md) · [Engine 49](experiments/engine-49.md)

[Browse the experiments](experiments/README.md)

---

## Credits

My work draws on open-source projects, community research and independent experimentation. Much of my Digitakt II development builds on DigiKit by Em D and contributors.

Individual projects include their respective credits, dependencies and licences.

<a id="hey-im-kári"></a>
<a id="more-projects"></a>
