# Kári Garðarsson

**Instrument design · Audio DSP · Embedded systems · Firmware development**

I'm an instrument designer and musician from Iceland. I build electronic instruments, develop custom firmware and research the hardware and software behind the machines I use.

A considerable part of my work involves reverse engineering the Elektron Digitakt II and Syntakt, developing new synthesis engines and exploring what else these machines are capable of.

I also build the tools I need along the way.

![My studio with SLÁTRARINN, Syntakt, Digitakt II, a semi-modular synthesizer and other instruments](media/kari-studio.jpg)

**[Listening Room — play the recordings](https://karigardarsson.github.io/karigardarsson/)**

[LUMEN](#lumen) · [MOLI](#moli) · [Instruments](#instruments) · [Firmware](#firmware) · [Modwerk](#modwerk) · [Research](#research) · [Software & Hardware](#software) · [Experiments](#experiments)

## Connections between the projects

[LUMEN](lumen.md) connects instrument lighting with layers, physical models and programmable visual feedback.

Other projects followed different questions. [Musical Starting Surface](musical-starting-surface.md) grew from the MIDI controller into a way to explore ideas and enter the results manually on a sequencer. Its approach to learning through experimentation also informed [Discovery Lab](2600-lab.md). [MOLI](moli.md) and [GRLAB](experiments/grlab.md) share that interest in giving the player meaningful control, without sharing one implementation.

[STJÓRINN](stjorinn.md) connects instruments directly: **keyboard → SLÁTRARINN → recording on Digitakt II → playback from SLÁTRARINN**. That USB workflow has been played and tested on the hardware.

## LUMEN
*Programmable lighting system · Digitakt II & Syntakt*

I originally wanted to change the colour of a button.

I now have a programmable lighting engine with wave propagation, interference, physical modelling and MIDI modulation.

Changing the colour of a button still takes two clicks.

<details>
<summary>Lighting engine, LUMEN Studio and firmware integration</summary>

**Lighting engine**

- Event-driven illumination and visual feedback
- Independent layers, groups and movement paths
- Wave propagation, interference and physical modelling
- Parameter modulation and MIDI interaction

**LUMEN Studio**

- Direct editing on a visual representation of the instrument
- Real-time hardware previews
- Theme generation, mutation and breeding
- Visual layer management and priority inspection
- English and Icelandic interfaces

**Firmware integration**

Compatible themes can be embedded directly into the firmware and run independently of a computer. More advanced experimental models remain available within the desktop environment.

</details>

[Explore LUMEN](lumen.md)

<a href="lumen.md"><img src="media/lumen-pattern.gif" width="448" alt="LUMEN Windows preview: editing page 2 in red while page 3 plays in green"></a>

*Windows preview with simulated events. The dots mark notes; P marks a parameter lock.*

<details>
<summary>Studio interfaces and STRING in motion</summary>

<a href="lumen.md"><img src="media/lumen-notes.png" width="342" alt="Digitakt II Studio with amber notes and glowing empty steps"></a> <a href="lumen.md#syntakt"><img src="media/lumen-syntakt.png" width="296" alt="Syntakt Studio with separate light groups and layers"></a>

*Digitakt II and Syntakt editors. The Syntakt interface is in Icelandic; Lög means layers.*

<a href="lumen.md"><img src="media/lumen-string.gif" width="448" alt="Two simulated plucks excite a sixteen-node string and change the calculated MIDI filter value"></a>

*STRING model simulation, rather than a recording of the physical LEDs.*

</details>

## MOLI
*A synthesizer for my nephew · Custom M-VAVE FM-1 firmware*

This was, without a doubt, the hardest design project I've ever taken on.

I was making a synthesizer for my nephew.

<table>
<tr>
<td><a href="media/moli/lfo-alien.png"><img src="media/moli/lfo-alien.png" width="220" alt="MOLI LFO World with a green alien and Rate, Depth, Wave and destination controls"></a></td>
<td><a href="media/moli/beep-buddy.png"><img src="media/moli/beep-buddy.png" width="220" alt="MOLI Beep Buddy robot with Colour, Shape, Motion and Magic controls"></a></td>
<td><a href="media/moli/explorer.png"><img src="media/moli/explorer.png" width="220" alt="MOLI Explorer showing attack, decay, sustain and release controls"></a></td>
</tr>
</table>

*Software-rendered MOLI screens.*

Twelve worlds and 228 factory sounds sit behind four immediate controls: **Colour, Shape, Motion and Magic**.

[Read MOLI — A synthesizer for my nephew](moli.md)

## Instruments

### GRLAB
*Dual-engine granular synthesizer · Digitakt II*

I developed GRLAB to explore a different relationship between sampling and synthesis on the Digitakt II.

<a href="experiments/grlab.md"><img src="experiments/media/grlab-flux-orbit.png" width="304" alt="GRLAB FLUX on the guitar sample at 35% position with ORBIT"></a> <a href="experiments/grlab.md"><img src="experiments/media/grlab-cloud-orbit.png" width="304" alt="GRLAB CLOUD on the same guitar, position and ORBIT settings"></a>

*Same guitar, same spot, same settings. FLUX on the left, CLOUD on the right. Emulator captures.*

One of the most interesting things I discovered during development was how much musical potential there was in using unusually long grains at very low densities.

With a piano recording, grain sizes approaching a second and barely any overlap, small movements of the position control produce entirely different musical phrases. The piano retains its character, but the timing and relationship between notes begin to change.

I spent a considerable amount of time with a very short piano loop.

#### Two approaches to granular synthesis

| FLUX | CLOUD |
|---|---|
| *Rhythmic · Discontinuous · Textural* | *Continuous · Diffuse · Atmospheric* |
| Longer grains, distinct boundaries and irregular movement. Particularly interesting for melodic material, rhythmic reconstruction and lo-fi textures. | Smoother transitions, overlapping grains and sustained textures. Designed for evolving pads, drones and harmonic soundscapes. |

I spent a lot of time trying to make FLUX behave itself. When I finally succeeded, I realised I'd removed some of the things I liked about it.

So now there are two engines.

#### Smart Position

On some recordings, silence at the beginning and end of a sample made most of the position control unusable.

Smart Position analyses the sample and maps the full travel of the control to its audible region, preserving internal silence, transients and natural decay without modifying the original recording.

The analysis runs on the Digitakt II's ColdFire processor, allowing the SHARC DSP to continue handling synthesis.

[Explore GRLAB](experiments/grlab.md)

<details>
<summary>Try the long-grain idea</summary>

With jitter and size variation off, a **600 ms** grain at **DENSITY 1×** starts another grain every 600 ms. Below 1× there is a gap; above it grains overlap. The guitar and piano experiments used roughly **600–1000 ms** grains at **0.8–1.2×** density.

**FIELD** adds continuous pitch motion through DRIFT, ORBIT and FOLD. It advances when a grain starts, so changing density changes its rate in time too.

[Controls, FIELD examples, processor split and the pitch-table correction](experiments/grlab.md)

</details>

### Resonant Grafting
*Sample-driven resonant synthesis · Digitakt II*

What would it sound like to play a piece of metal with a human voice?

Resonant Grafting is an instrument I developed to explore the relationship between the sound that excites a physical object and the resonant properties of the object itself.

<a href="experiments/resonant-grafting.md"><img src="experiments/media/rg-metal-grit.png" width="304" alt="RG with METAL GRIT loaded and POSITION visible"></a> <a href="experiments/resonant-grafting.md"><img src="experiments/media/rg-metal-grit-func.png" width="304" alt="The same METAL GRIT sample with FUNC controls and TIME at 0.50x"></a>

*Emulator captures of experimental builds. The same sample is shown on both pages; TIME changes excitation speed independently of resonator tuning.*

One sample provides the excitation. The other defines the resonant character of the instrument. A bank of twelve resonators creates an instrument with characteristics borrowed from both recordings.

A rimshot can excite the resonances of a piece of metal. A vocal recording can introduce constantly changing energy into the same resonant structure.

The excitation can change speed independently while the resonators remain in tune.

Resonant Grafting grew out of two earlier synthesis experiments I had set aside. Revisiting the work behind both led to an instrument considerably different from either of them.

During development, three sounds caught my attention. A banjo-like pluck, a bell and a sustained pad. They came from different synthesis approaches, and I wanted to find out whether a single engine could produce all three using the same set of controls.

During one of my early hardware tests, I sat down to check a few changes and ended up playing it for 45 minutes. That's usually a good sign.

[Explore Resonant Grafting](experiments/resonant-grafting.md)

<details>
<summary>Analysis, performance controls and the resonant body</summary>

BODY analysis picks up to twelve spectral peaks and estimates their individual decay times. The frequency relationships are retained when the bank is transposed.

**FUNC LATCH** makes TIME and Living BODY DEPTH/SPEED accessible while leaving the trig keys available to play notes. **Living BODY** couples pitch movement to changes in level and decay.

<a href="experiments/resonant-grafting.md"><img src="experiments/media/rg-metal-150-analysis.png" width="304" alt="METAL 150 BODY analysis with twelve resonance bars and READY status"></a>

[Analysis details, automatic gain and controls](experiments/resonant-grafting.md)

</details>

### SLÁTRARINN
*The Butcher · Standalone multi-engine electronic instrument*

**In active development**

At some point I got tired of counting bytes.

I had a growing collection of synthesis ideas that wouldn't fit inside the Digitakt II or Syntakt. So I decided to build my own instrument.

SLÁTRARINN is an electronic instrument I'm developing around a Raspberry Pi, a touchscreen and external MIDI controllers.

The project brings together several of my earlier synthesis experiments, alongside new instruments designed specifically for this platform.

[Explore SLÁTRARINN — eight engines, controls and photographs](slatrarinn.md)

<details>
<summary>Sound engines, interaction design and hardware workflows</summary>

#### Sound engines

| Engine | Synthesis |
|---|---|
| **SVIFRYK** | Granular synthesis |
| **ÁGRÆÐSLA** | Sample-driven resonant synthesis |
| **MÓTUN** | Frequency modulation |

#### Interaction design

I particularly enjoy designing instruments that encourage experimentation. I want to be able to get somewhere interesting without necessarily knowing where I'm going.

Each engine has a set of immediately accessible controls. Parameters can be reassigned, allowing the same physical controls to serve different purposes across instruments and presets.

The interface is designed around a combination of touchscreen interaction, external controllers and hardware sequencing.

#### Working with other instruments

My Digitakt II remains at the centre of my sequencing setup. SLÁTRARINN was designed to work alongside it, with external parameter control, MIDI recording and integration into existing hardware workflows.

Development is ongoing, particularly around interaction between sound engines, modulation and audio processing.

</details>

*Private development project.*

<a id="firmware"></a>

## Firmware Development
*Elektron Digitakt II & Syntakt*

If I add a synthesis engine to an Elektron instrument, I expect it to behave like it belongs there. That includes parameter locks, sequencing, navigation and the way the encoders feel.

Getting it to make sound is only part of the job.

### Digitakt II

My work on the Digitakt II covers sample manipulation, synthesis, sequencing, visual feedback and firmware development tools.

**Sample editing**

- **SampleLAB** — editing recordings and existing samples directly on the instrument.
- **SmartSlice** — automatic slice placement with manual refinement.
- **Universal Zoom** — waveform navigation up to 64×.
- **CFADE** — crossfading loop boundaries.

<details>
<summary>Synthesis, sound design, sequencing and workflow</summary>

**Synthesis & sound design**

- GRLAB granular synthesis
- Resonant Grafting
- Musical WAVE
- Wavetable and sample-driven synthesis experiments
- Physical modelling and resonator networks

**Sequencing & workflow**

- Parameter lock visibility and editing
- Pattern and track navigation
- Euclidean sequencing extensions
- MIDI interaction and external control
- Configurable visual feedback

</details>

[Digitakt II Research](https://github.com/karigardarsson/digitakt-ii-research) · [Releases](https://github.com/karigardarsson/digitakt-ii-research/releases)

#### Sample Editing Pack

[SmartSlice](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/smartslice.md) found **11 slices** in this two-second drum fill. It adds **SMART** to CREATE SLICE GRID. The recording stays in one piece and the markers remain editable in the normal slice editor.

<a href="https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/smartslice.md"><img src="media/rockfill.png" width="256" alt="SmartSlice places 11 uneven slices in a two-second drum fill"></a> <a href="https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/samplelab.md"><img src="media/samplelab.gif" width="256" alt="SampleLAB SmartChop, region selection and trimming"></a>

*Emulator captures. SMART placed the markers; the computer supplied the waveform from the same drum recording for the Digitakt's editor to draw.*

[SampleLAB](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/samplelab.md) began as an editor for new recordings and also opens existing +Drive samples. Select a snare, trim it, then save it to the **+Drive** or add it directly to the project's **sample pool**. SAVE ALL and ALL POOL can export the whole set of hits.

[Universal Zoom](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/zoom.md) goes up to **64×**. [CFADE](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/cfade.md) smooths the join when a SLICE loop wraps.

[Windows package](https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing) · [macOS: Apple Silicon and Intel](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/macos/README.md) · [All controls and demonstrations](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/docs/HOW_TO.md)

<details>
<summary>SampleLAB controls, loop behaviour and build evidence</summary>

After recording, stop at TRIM and push **A**. For an existing sample, use **B:LOAD** from idle RECORD or stopped TRIM, or push **D** inside SampleLAB and choose LOAD FROM +DRIVE.

In CHOP, **A** selects a region and pushing it fits that region on screen. **E/F** edit START/END, with held-turn single-frame precision. **G** zooms or pans. **H** selects PLAY, SAVE, POOL, SAVE ALL or ALL POOL.

SmartChop checks level changes in 1 ms chunks against the preceding chunk and a slower average. On detecting an attack it backs up 2 ms to retain the start of the hit.

CFADE blends the wrap within a loop; it does not crossfade between different slices. On SLICE, C controls CFADE and G handles zoom. SampleLAB's separate C:FADE applies edge fades to exported copies.

The offline builders require the user's own official **OS 1.17** file and do not flash the instrument. The published Windows pack records checks for all **15 non-empty combinations**; the all-four-tools combination has user hardware evidence. That does not qualify every selection or Mac runtime.

[Build and test notes](https://github.com/karigardarsson/digitakt-ii-research/blob/main/sample-editing/docs/TECHNICAL_NOTES.md) · [Pack licensing and attribution](https://github.com/karigardarsson/digitakt-ii-research/tree/main/sample-editing#credits-and-licensing)

</details>

<details>
<summary>All-in-One synthesis beta</summary>

[Musical WAVE](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/musical-wave.md) tunes WAVE to a scale. The separate Windows beta also includes Déjà Vu, [Plaits and four DX7 banks](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/plaits.md).

[All-in-One v0.3.0](https://github.com/karigardarsson/digitakt-ii-research/blob/main/docs/ALL_IN_ONE_v0.3.0.md) · [Third-party notices](https://github.com/karigardarsson/digitakt-ii-research/blob/main/all-in-one/THIRD_PARTY_NOTICES.md)

</details>

### Syntakt

Syntakt MAX was my first public firmware project. It brought together community modifications, additional oscillator waveforms and a Windows application for building custom firmware.

The project continued through collaboration with other developers, while my own branch evolved into a platform for further synthesis research and experimentation.

<details>
<summary>Syntakt development areas</summary>

- Digital synthesis engines
- Oscillator and waveform expansion
- Percussive physical modelling
- FM and nonlinear synthesis
- Sequencer extensions
- Custom effects and modulation
- Interface and workflow improvements

</details>

[Syntakt MAX](syntakt.md) · [Syntakt QoL](syntakt-qol.md)

The original MAX wave bank adds **31 waves** to SY CHORD. Try WAVE **72 → 76 → 80** for FM Bright, FM Glass and FM Wood, with positions between them.

[Highway](https://github.com/laikrodiz/syntakt) added Scenes and the arpeggiator in later versions. My personal OS 1.42 setup includes further work such as Song Morph.

[MAX 1.0 for OS 1.41](syntakt.md#original-max-10) · [Personal OS 1.42 setup](syntakt.md#my-os-142-setup) · [Installation](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/tools/max/release_1_0/INSTALL.md) · [Recovery](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/RECOVERY.md)

<details>
<summary>Effects and performance in the original MAX release</summary>

- **FX3:** SND3 on each track, with chorus, flanger, phaser or crusher on the second FX REVERB page.
- **Beat Repeat:** loops steps across digital and analogue tracks; hold 13 or 14 on the FX track and release to return.
- **Déjà Vu:** repeating random LFO sequences; DV-T with SPH 64 restarts on each note.
- **Master compressor:** FX SYN controls and gain-reduction meter, plus separate mono-input levels and readable values.

The original public download is for **OS 1.41**. The separately documented personal setup uses **OS 1.42**. WAVE 0 stays unchanged; Sounds using replaced waves will sound different.

</details>

### Quality of Life
*Digitakt II & Syntakt · Individually selectable workflow modifications*

Some of these modifications exist because something annoyed me enough to spend several days figuring out how to change it.

In hindsight, some of them would have been considerably easier to live with.

The Digitakt II package offers **18 individually selectable options**. The Syntakt build documented here has **16 switches**, alongside separate colour controls.

| Digitakt II | Syntakt |
|---|---|
| Parameter lock visibility | Track colours |
| Saved and current value comparison | Pattern colours |
| Paste destination preview | Page activity |
| Editing and navigation improvements | Direct pattern switching |

I wanted these additions to feel like a natural part of the original operating system. Much of the work involved finding ways to communicate more information through the existing display, buttons and LEDs without adding unnecessary menus or interrupting the workflow.

[Digitakt II QoL](https://github.com/karigardarsson/digitakt-ii-research/tree/main/qol) · [Syntakt QoL](syntakt-qol.md)

<a href="https://github.com/karigardarsson/digitakt-ii-research/tree/main/qol"><img src="media/saved-now.png" width="256" alt="Digitakt II showing saved and current sample START values"></a> <a href="syntakt-qol.md"><img src="media/syntakt-qol.png" width="384" alt="Syntakt QoL Options and colour editors"></a>

*Emulator captures. The Syntakt page documents the 16 enabled switches in that build.*

<details>
<summary>Practical examples and controls</summary>

On Digitakt II, compare a saved STRT value with the current value, mark trigs with parameter locks and check both the source and destination of a paste before confirming it.

On Syntakt, hold **TRK** to see track colours; enter pattern selection to see the colours assigned to patterns. Direct Pattern Jump switches on the next step during normal internal-clock playback; Song Mode, chains and external clock retain their usual timing.

<a href="syntakt-qol.md"><img src="media/track.png" width="256" alt="Syntakt Set Track Color with track 1 selected"></a> <a href="syntakt-qol.md"><img src="media/pattern.png" width="256" alt="Syntakt Pattern Colors with A16 selected"></a>

[Digitakt II: all 18 options](https://github.com/karigardarsson/digitakt-ii-research/blob/main/qol/how-to.md) · [Digitakt II colour controls](https://github.com/karigardarsson/digitakt-ii-research/blob/main/qol/colors.md) · [Syntakt: all 16 switches and colour controls](syntakt-qol.md)

</details>

### Modular+

As the number of modifications grew, maintaining individual firmware builds became increasingly impractical.

I developed configurable firmware builders for both instruments, allowing me to combine modifications, manage dependencies and maintain different configurations for everyday use and experimental development.

[Explore Modular+](modular-plus.md)

<a href="modular-plus.md#digitakt-ii"><img src="media/modular-digitakt.png" width="286" alt="Digitakt II Modular+ with GRLAB and the sample editor selected"></a> <a href="modular-plus.md#syntakt"><img src="media/modular-syntakt.png" width="286" alt="Syntakt Modular+ with Song Morph selected and Scenes automatically included"></a>

*Personal-builder selections. The detail page explains the measured free-memory example, dependencies and combination-specific hardware checks.*

## Modwerk
*Open-source firmware development*

I'm a contributor to Modwerk, a collaborative project developing modular firmware extensions for Elektron instruments.

My contributions draw on the independent research, development tools and hardware testing I've accumulated through my own firmware projects.

<details>
<summary>Selected contributions</summary>

**Digitakt II LED infrastructure**

A shared interface for modules to propose colours at the end of the LED frame while preserving temporary system indications. The first valid proposal for each key wins. This is a shared hook, separate from the LUMEN editor and receiver.

[LED frame proposal and recorded tests · PR #3217](https://github.com/repeat98/modwerk/pull/3217)

**Euclidean Scale and Chord Arp**

Work on the shared note bridge keeps Euclidean Scale rerolling after Freeze Track, while preserving explicit locks and edited notes. A separate correction keeps USB Chord Arp receiving later trigs and empty steps after PLAY.

[Euclidean Scale correction · PR #3205](https://github.com/repeat98/modwerk/pull/3205) · [USB Chord Arp correction · PR #3116](https://github.com/repeat98/modwerk/pull/3116)

**Cross-device development**

Additional work covers Digitone II MIDI connection and upload-session ownership, and Octatrack effect restoration after project-driven slot changes.

[Digitone II · PR #3206](https://github.com/repeat98/modwerk/pull/3206) · [Octatrack · PR #3207](https://github.com/repeat98/modwerk/pull/3207)

The linked contributions record their own software and hardware evidence; no common hardware-validation level is implied.

</details>

[Modwerk](https://github.com/repeat98/modwerk) · [My contributions](https://github.com/repeat98/modwerk/pulls?q=is%3Apr+author%3Akarigardarsson)

<a id="research"></a>

## Research & Development
*Embedded systems · Reverse engineering · Audio DSP · Development infrastructure*

A substantial part of my work involves understanding existing hardware well enough to extend it.

Over the course of developing custom instruments and firmware, I've built up a collection of research, development tools, emulators and testing environments that I continue to use across projects.

### Syntakt CPU2
*Processor architecture · Memory ownership · Firmware loading*

At some point I wanted to know whether I'd actually run out of memory or whether I'd simply run out of memory I knew how to use.

There's a fairly important distinction.

While developing additional synthesis engines for the Syntakt, I investigated the boot process, memory layout and runtime behaviour of its second processor.

The investigation identified separate memory requirements for loading and executing custom synthesis engines.

- 54,720 bytes of temporary boot storage
- 128 KiB of private DDR for executable code and runtime state
- Independent validation of memory boundaries and initialization behaviour

The original 64 KiB limit turned out to be a restriction in my own development environment.

An experimental build containing multiple synthesis engines, including FIBER and ORIGAMI, reached 110,340 bytes of runtime allocation in emulation.

I contributed the research findings and verification methodology to Modwerk to support further development of CPU2 engine loading.

[Research and verification · Modwerk PR #2376](https://github.com/repeat98/modwerk/pull/2376)

### Native Sequencer Research
*Elektron Syntakt · OS 1.42 · Reverse engineering*

You'd think figuring out when a sequencer advances one step would be fairly straightforward.

I did.

While developing an arpeggiator, Beat Repeat, Song Morph and several other sequencing tools, I started mapping the internal behaviour of the Syntakt sequencer.

A track can be processed without advancing a step. A step can advance without its stored position changing. A requested note doesn't necessarily make it to the audio engine.

These distinctions become rather important when you're trying to build something that plays in time.

#### Mapping the sequencer

The research covered several interconnected systems:

- Native step progression and timing
- Event scheduling and trigger acceptance
- Parameter lock handling and lifetime
- Pattern switching and reloading
- Sequencer editing and data persistence
- Song Mode and arrangement management

I documented 47 firmware locations with corresponding verification data and recorded 1,105 bounded native emulator test cases.

#### Shared infrastructure

Several of my projects needed access to the same underlying sequencer behaviour. Independently hooking into those systems for every new modification was becoming increasingly difficult to maintain.

I contributed the findings to Modwerk to support the development of shared sequencing infrastructure for the Syntakt.

The research was merged upstream in November 2026.

[Native sequencer research · Modwerk PR #2372](https://github.com/repeat98/modwerk/pull/2372)

### DSP Memory Architecture
*Elektron Digitakt II · SHARC+ · ADSP-21569*

I had 228 bytes left.

I wanted another synthesizer.

While developing custom synthesis engines for the Digitakt II, I reached the end of the available L2 memory region in my firmware builder.

This led to a more detailed investigation of the DSP's memory architecture, including firmware loading, memory ownership, cache configuration, stack allocation and the lifetime of existing code and data.

#### Finding room for another instrument

The investigation identified 22,360 bytes of reusable memory previously occupied by a retired synthesis implementation.

Two separate experimental firmware builds made use of this region.

| Instrument | Memory used | Remaining |
|---|---:|---:|
| WT LAB | 18,016 bytes | 4,344 bytes |
| Harmonic Resonator | 19,364 bytes | 2,996 bytes |

Both builds retained the original 228 bytes at the end of the allocated region.

#### Apparently empty memory

I also investigated the possibility of expanding into the processor's L1 memory.

Several regions appeared unused. Establishing whether they were actually available required a closer look at cache reservations, memory aliases, native stacks and hardware behaviour.

The amount of additional L1 memory I could confidently justify allocating at the end of that investigation was **zero bytes**.

A useful result, although admittedly not the one I was hoping for.

### GRLAB — DSP Performance & Profiling
*Digitakt II · Granular synthesis · SHARC+*

Some of my favourite sounds in GRLAB come from a handful of unusually long grains with barely any overlap.

Naturally, I wanted to know what would happen with 32 of them running simultaneously.

#### Measuring the cost of granular synthesis

While investigating the feasibility of bringing GRLAB into the DigiKit modular environment, I measured the execution cost of both synthesis engines using the compiled DSP code in a SHARC emulator.

FLUX processes its stereo channels independently. CLOUD uses a shared stereo grain engine.

The difference becomes increasingly apparent as the number of active grains increases.

| Active grains | FLUX | CLOUD |
|---:|---:|---:|
| 8 | 77,084 | 65,560 |
| 16 | 136,476 | 95,674 |
| 24 | 195,868 | 125,816 |
| 32 | 255,262 | 156,301 |

*Steady-state instruction counts per stereo block of 32 samples at 48 kHz. GRLAB Direct 05. Controlled stress tests in emulation.*

At 32 active grains, CLOUD required approximately 39% fewer instructions than FLUX.

The investigation also covered grain creation, startup costs, normal playback, peak workloads and the processing budget available for polyphonic instruments.

#### How many grains do I actually want?

FLUX was designed around discontinuity, irregular movement and distinct grain boundaries. CLOUD was designed to accommodate dense, overlapping textures.

Giving both engines identical processing limits makes very little musical sense to me.

I'd rather spend the available processing power on what makes each instrument interesting to play.

[Explore GRLAB](experiments/grlab.md)

### Project DARWIN
*Experimental sound synthesis · Coevolution · Physical modelling*

What happens if you allow synthesis engines to evolve?

I decided to find out.

Two independent development agents — **The Mutator** and **The Parasite** — inherited each other's actual engines, recordings and experimental history. The result spans four generations of new synthesis mechanisms, including instruments whose internal phase history changes how a quiet voice returns.

**[Read and listen through A1 → B1 → A2 → B2 → A3 → B3 → A4](experiments/darwin.md)** · [Start with PALIMPSEST](https://karigardarsson.github.io/karigardarsson/#darwin-a1-palimpsest)

<details>
<summary>Firmware architecture and DSP research</summary>

### Firmware architecture

My research into the Digitakt II and Syntakt covers several areas of their internal architecture.

- Processor responsibilities and communication
- Firmware structure and memory allocation
- Native audio processing and DSP integration
- Parameter handling and control dispatch
- Sequencer behaviour and data structures
- Display rendering and LED control
- Project, pattern and sound persistence

I maintain internal documentation mapping these systems, their relationships and the behaviour I've been able to verify.

### DSP research

Working within the processing and memory constraints of embedded instruments has led to some interesting design decisions.

In GRLAB, for example, sample analysis runs on the ColdFire processor while granular synthesis runs on the SHARC DSP. This allows the instrument to identify the useful region of a recording without placing the entire workload on the audio processor.

Other areas of investigation include:

- Granular synthesis and sample reconstruction
- Resonator networks and physical modelling
- Spectral analysis and resynthesis
- Nonlinear oscillators and feedback systems
- Cross-engine modulation
- Real-time processing under constrained resources

</details>

<details>
<summary>Emulation, hardware validation and development infrastructure</summary>

### Emulation & hardware validation

I use emulation to investigate firmware behaviour, reproduce faults and test changes before returning to the physical instrument.

Depending on the project, this includes executing compiled machine code, simulating control input, inspecting memory state and testing interactions between modifications.

Some of the most useful findings have come from investigating differences between successful software tests and unexpected behaviour on hardware.

I keep these stages of validation separate.

| Validation | Purpose |
|---|---|
| Source analysis | Understand implementation and dependencies |
| Machine-code execution | Verify compiled behaviour |
| Emulation | Reproduce interactions and investigate faults |
| Hardware testing | Confirm behaviour on the physical instrument |
| Musical evaluation | Determine whether the result is actually worth playing |

### Development infrastructure

As the projects grew, I found myself spending more time developing tools that could support the next experiment.

These include firmware builders, compatibility checks, hardware communication tools, sample editors, automated tests and development environments for investigating new synthesis concepts.

Research findings are carried forward across projects, including experiments that never became finished instruments.

</details>

### Selected research

| Project | Investigation |
|---|---|
| **DT2 Ecosystem Map** | Internal architecture, dependencies and verified firmware behaviour |
| [GRLAB](experiments/grlab.md) | Distribution of sample analysis and synthesis across processors |
| [Resonant Grafting](experiments/resonant-grafting.md) | Transferring resonant characteristics between recorded sounds |
| [LUMEN](lumen.md) | Programmable visual feedback and physical models |
| [Sample DNA](experiments/sample-dna.md) | Translating acoustic characteristics into synthesis parameters |
| [Modular+](modular-plus.md) | Combining firmware modifications within shared resource constraints |

<a id="software"></a>

## Software & Hardware
*Electronic instruments · Music software · Physical interfaces*

My interest in instrument design extends beyond firmware development. I build standalone hardware, interactive software and tools that explore different ways of creating and interacting with sound.

### Musical Starting Surface
*Android · Composition tools · In development*

I built an offline space for exploring rhythmic and melodic ideas while keeping every creative decision with the musician. Six tracks, 16–128-step phrases and independent song sections can be inspected and recreated manually on hardware.

<table>
<tr>
<td><a href="media/mss-current-idea-in-use.jpg"><img src="media/mss-current-idea-in-use.jpg" width="220" alt="Current Idea with kick, snare, hat and bass ideas"></a></td>
<td><a href="media/mss-kick-pattern.jpg"><img src="media/mss-kick-pattern.jpg" width="220" alt="Kick Pattern preview with hits and accents across 16 steps"></a></td>
<td><a href="media/mss-related-versions.jpg"><img src="media/mss-related-versions.jpg" width="220" alt="Related Versions with an alternate kick pattern for comparison"></a></td>
</tr>
<tr>
<td><a href="media/mss-phrase-map.jpg"><img src="media/mss-phrase-map.jpg" width="220" alt="Phrase Map showing six lanes across a 64-step phrase"></a></td>
<td><a href="media/mss-focused-region.jpg"><img src="media/mss-focused-region.jpg" width="220" alt="Focused Region with kick hits and editing controls for steps 1–16"></a></td>
<td><a href="media/mss-song-sketch-arrange.jpg"><img src="media/mss-song-sketch-arrange.jpg" width="220" alt="Song Sketch arranging ideas into a saved Intro section"></a></td>
</tr>
</table>

*Android development captures. This showcase does not distribute the commercial application or its pattern library.*

[Explore Musical Starting Surface](musical-starting-surface.md)

### STJÓRINN
*Custom SMK-37 PRO MIDI controller*

A keyboard controller built around selecting an instrument, recording a performance into Digitakt II and returning to the Elektron sequencing workflow. The **STJÓRINN → SLÁTRARINN → Digitakt II → SLÁTRARINN** USB route has hardware evidence for recording, playback, velocity, note length and Project reload.

```mermaid
flowchart LR
  K[STJÓRINN] --> B[SLÁTRARINN bridge]
  B --> D[Digitakt II recording]
  D --> S[SLÁTRARINN playback]
```

[See the tested route, controls and foundations](stjorinn.md)



### Lunar Apparatus
*Daisy Seed · Touchscreen · Embedded DSP*

A hardware instrument built around live sampling, sound manipulation and resynthesis.

The project explores how a touchscreen and physical controls can work together in an instrument designed for experimentation and live performance.

[View project](https://github.com/karigardarsson/lunar-apparatus)

### MIDI Swiss Army Knife
*Teensy · MIDI sequencing and performance*

A dedicated hardware controller developed around my Digitakt II workflow.

The project combines MIDI communication, pattern generation, rhythm exploration and performance controls. In MIX LAB, I can start with a single kick drum, explore rhythmic variations and send the result directly to a track.

[View project](https://github.com/karigardarsson/midi-swiss-army-knife)

### Synthesis DNA
*Audio analysis · Resynthesis · Browser*

Can a recording tell you how to patch a synthesizer?

Synthesis DNA analyses a section of recorded audio and generates five playable synthesizer patches based on its acoustic characteristics.

Once the patches have been generated, the original recording is no longer needed.

[Launch application](https://karigardarsson.github.io/synthesis-dna/) · [Source](https://github.com/karigardarsson/synthesis-dna)

### 2600 Discovery Lab
*Interactive education · Semi-modular synthesis*

I developed Discovery Lab around the way I like to learn synthesis. Make a connection, move a control, listen to what changes and gradually develop an understanding of why.

The application guides users through experiments on a physical Behringer 2600, showing where to connect cables, which controls to adjust and what to listen for.

Available in English and Icelandic.

[English](https://karigardarsson.github.io/discovery-2600/?discovery) · [Íslenska](https://karigardarsson.github.io/discovery-2600/?discovery&lang=is)

Discovery Lab belongs to a wider [2600 research and tools project](2600-lab.md): Patch Compiler, inverse audio-to-patch experiments, forty modulation exercises and a Daisy-based Generative Brain. Physical Copper Tongue measurements informed the Lab's gain guidance.

<a href="2600-lab.md"><img src="media/lumen-2600.jpg" width="480" alt="My Behringer 2600 instrument panel"></a> <a href="2600-lab.md"><img src="media/2600-brain-sim.png" width="320" alt="Generative Brain CV screen labelled SIM ONLY"></a>

*Instrument photograph and a separate software simulation. Physical CV integration remains unverified.*

[Explore the 2600 project](2600-lab.md)

### +Drive Browser
*Windows · Device communication*

A desktop application for managing samples on the Digitakt II, including browsing the device, transferring recordings and verifying uploaded audio through readback.

[View project](drive-browser.md)

<a href="drive-browser.md"><img src="media/drive-browser.png" width="560" alt="Windows +Drive Browser showing Digitakt II folders, samples and transfer controls"></a>

[Transfer and readback test](experiments/bang.md)

## Experiments

### Amiga MOD

The Digitakt II already has a perfectly good sequencer.

So I put another one on track 8.

<a href="experiments/amiga-mod.md"><img src="media/wire-riot-comparison.png" width="900" alt="WIRE RIOT's actual four-channel tracker pattern beside A01 track 8 with a single trig at step 1"></a>

**[▶ WIRE RIOT — emulator audio](https://karigardarsson.github.io/karigardarsson/#wire-riot)** · [A tracker inside a sampler](experiments/amiga-mod.md)

*Data visualization, not a device screenshot. The audio is the retained DAC capture; physical WIRE RIOT playback remains unverified.*


A collection of synthesis models, unusual interactions and ongoing investigations.

[Counterbody](experiments/counterbody.md) · [Future Echo](experiments/future-echo.md) · [Sample DNA](experiments/sample-dna.md) · [Drum Mutants](experiments/drum-mutants.md) · [Engine 49](experiments/engine-49.md)

[Browse the experiments](experiments/README.md) · [Synths, effects and patches](experiments/gear.md)

## Credits

My work draws on open-source projects, community research and independent experimentation. Much of my Digitakt II development builds on [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit).

Syntakt MAX brings together work from Angelo-politek and the SyntHack contributors, Bezronczek, and later [Highway's Syntakt work](https://github.com/laikrodiz/syntakt), alongside my own development. [MAX credits and licences](https://github.com/karigardarsson/Synthack-OS/blob/syntakt-max-release/tools/max/release_1_0/ATTRIBUTION.md).

Individual projects include their respective credits, dependencies and licences.

<a id="hey-im-kári"></a>
<a id="sample-editing-pack"></a>
<a id="digitakt-ii-qol"></a>
<a id="all-in-one"></a>
<a id="syntakt-max"></a>
<a id="syntakt-qol"></a>
<a id="more-projects"></a>
