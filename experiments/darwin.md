# Project DARWIN
*Experimental sound synthesis · Coevolution · Physical modelling*

What happens if you allow synthesis engines to evolve?

I decided to find out.

## Listen to the evolution

**[Start with A1 — PALIMPSEST](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/01-a1-palimpsest.flac)** · **[Jump to the A4 memory comparison](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/08-a4-history-pair.flac)**

The seven short recordings below follow **A1 → B1 → A2 → B2 → A3 → B3 → A4**, through the memory branch. Each is an existing offline DSP test recording. The web copies are lossless FLAC, with the original mono 48 kHz / 24-bit samples unchanged. No new synthesis was rendered.

Start at a low listening level: these are experimental signals, including noisy and unstable sounds. Playback is manual; nothing autoplays.

| Step | Open audio | Duration | Listen for | Location in that generation's original listening reel |
|---|---|---:|---|---|
| A1 | [▶ PALIMPSEST](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/01-a1-palimpsest.flac) · [file / download](../media/darwin/01-a1-palimpsest.flac) | 11.97 s | The original self-rewriting granular memory, before it becomes part of an oscillator network. | 1:51.15–2:03.12 |
| B1 | [▶ MNEMONIC](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/02-b1-mnemonic.flac) · [file / download](../media/darwin/02-b1-mnemonic.flac) | 7.36 s | The audible pickup is now the oscillator network. Memory drives it; oscillator phase writes back into memory. | 0:15.72–0:23.08 |
| A2 | [▶ ICONOCLAST](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/03-a2-iconoclast.flac) · [file / download](../media/darwin/03-a2-iconoclast.flac) | 7.90 s | Phase disagreement removes excitation rules; recorded transients restore them. | 0:17.75–0:25.65 |
| B2 | [▶ RESURRECTION](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/04-b2-resurrection.flac) · [file / download](../media/darwin/04-b2-resurrection.flac) | 5.35 s | A decaying main voice can return when recorded input replenishes its internal structure. | 0:15.70–0:21.05 |
| A3 | [▶ AFTERIMAGE](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/05-a3-afterimage.flac) · [file / download](../media/darwin/05-a3-afterimage.flac) | 5.35 s | A hidden witness retains phase history while the main voice becomes quiet. Only the main voice is in this clip. | 0:28.70–0:34.05 |
| B3 | [▶ RELAY](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/06-b3-relay.flac) · [file / download](../media/darwin/06-b3-relay.flac) | 5.35 s | History can move between hidden hosts. Their diagnostic pickups are not mixed into this main-voice recording. | 0:15.70–0:21.05 |
| A4 | [▶ PHASEARCHIVE](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/07-a4-phasearchive.flac) · [file / download](../media/darwin/07-a4-phasearchive.flac) | 5.35 s | Competing latent phase records influence how the main voice returns. Use the controlled pair below to isolate the history change. | 0:28.70–0:34.05 |

**Open audio** points directly to the media file. If GitHub shows a file or download view instead of a player, use that direct link or save the file and open it in a FLAC-capable player.

### Hear the controlled history comparison

**[▶ A4 — same input, different surviving history](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/08-a4-history-pair.flac)** · [file / download](../media/darwin/08-a4-history-pair.flac)

| File time | What is playing |
|---|---|
| 0:00.00–0:05.20 | First run |
| 0:05.20–0:05.45 | Gap |
| 0:05.45–0:10.65 | Same input and seed, alternative surviving phase record |

Compare **2.60 seconds into each run**: approximately **0:02.60** and **0:08.05** in this file. The first 124,878 output samples in the two runs match exactly. The first difference is at **2.601625 seconds** within each run. This isolates a change in retained history, rather than comparing two unrelated recordings. One fixed gain is shared by the pair.

## The experiment

I designed an experiment involving two independent development agents, each working from the other's previous generation of sound engines.

I called them **The Mutator** and **The Parasite**.

Their job was to investigate the actual mechanisms behind each other's instruments, inherit interesting behaviour, introduce new physical and mathematical relationships and produce something the previous generation couldn't do.

I wanted new ways of generating sound. Changing a few parameters and giving the result a new name wasn't going to cut it.

## Generation 1 — The original organisms

The experiment began with six sound engines.

| Engine | Mechanism |
|---|---|
| SLIPWIRE | Nonlinear friction in a vibrating string |
| QUORUM | Three mutually coupled self-oscillating systems |
| COLLIDER | Particle collisions and momentum transfer |
| FPUT | Eight masses connected by nonlinear springs |
| RIFT | A driven system with two stable states |
| PALIMPSEST | Overlapping grains in self-rewriting audio memory |

The next generation began introducing relationships between these systems.

Particle collisions could alter string friction. The string could influence particle movement in return. Recorded audio could influence an oscillator network, which could subsequently rewrite the memory it was reading from.

Things got considerably more interesting from there.

## Inheritance

Each generation inherited the actual source code, audio recordings, internal state measurements and experimental history of its predecessor.

Every branch retained its own ancestry. Earlier generations remained available for reproduction and comparison, including unsuccessful experiments.

The listening route above follows this sequence.

**PALIMPSEST + QUORUM**  
↓  
**MNEMONIC** — Oscillators rewrite recorded memory.  
↓  
**ICONOCLAST** — Phase disagreement erases excitation rules; recorded transients restore them.  
↓  
**RESURRECTION** — Recorded transients can revive a decaying oscillator system.  
↓  
**AFTERIMAGE** — Internal phase history influences how a silent voice returns.  
↓  
**RELAY** — Phase history transfers between inaudible internal systems.  
↓  
**PHASEARCHIVE** — Competing phase memories influence the reactivation of a voice.

**A branch detail that matters:** PALINODE belongs to the parallel A2 checkpoint, not the A2 parent used by this B2 → A3 → B3 → A4 line. There are also two distinct A3 and B3 branches. They remain preserved; the recordings here do not silently swap between them.

<details>
<summary>Exact checkpoint ancestry for these recordings</summary>

| Step | Checkpoint |
|---|---|
| A1 | DARWIN-A-G001-074010c357a00117 |
| B1 | DARWIN-B-G001-a3461518e0979a98 |
| A2 | DARWIN-A-G002-8f50d7238a3d0730 |
| B2 | DARWIN-B-G002-4b156095e3461edf |
| A3 | DARWIN-A-G003-32188a041de82bd4 |
| B3 | DARWIN-B-G003-d3cccb69d0e96334 |
| A4 | DARWIN-A-G004-2f4eda07a28c9d2d |

Each row is the recorded parent of the next. The parallel A2 9f15ced6f7d317f3, A3 796a92dbf2df08ae and B3 19b18796cb490110 are not substituted into this tour.

</details>

## Can a synthesizer remember being silent?

One of the fourth-generation experiments investigated whether two otherwise identical instruments could produce different sounds as a consequence of their internal history.

In a controlled test, both versions received the same recording and random seed. Their audio output was identical until an intervention at 2.6 seconds changed which internal phase record survived.

The subsequent behaviour and audio output diverged.

## Keeping the failures

Some engines lost their ability to follow pitch. Others gradually exhausted their available energy and fell silent.

I kept those too.

[▶ A retained A1 failed experiment — 2 seconds](https://raw.githubusercontent.com/karigardarsson/karigardarsson/main/media/darwin/09-a1-retained-failure.flac) · [file / download](../media/darwin/09-a1-retained-failure.flac)

Every generation included reproducible audio, source code, configuration, random seeds, validation results and a record of its ancestry.

Technical validation and musical evaluation were deliberately kept separate.

An oscillator can pass every single test and still sound like shit.

That's why I have ears.

*DARWIN is an offline DSP research project. Experimental engines are evaluated independently before consideration for instrument or firmware integration.*

The published audio is original DARWIN test output, including recorded input inherited from its own earlier engines. No external recording, engine source, firmware or private work archive is distributed here. Publication checks cover source hashes, lossless decoding and signal levels; they are not a new musical approval.

[Counterbody](counterbody.md) later drew on the TWINSHUTTLE string and COUNTERCLAIM body from another branch of this work.

[Projects](README.md) · [Profile](../README.md)

<a id="iterative-synthesis-research"></a>
<a id="project-darwin"></a>
<a id="two-versions-of-generation-three"></a>
<a id="what-was-actually-evolving"></a>
<a id="what-i-kept"></a>
