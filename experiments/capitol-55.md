# Firmware engineering experiments

Technical results from eight bounded experiments on 15 November 2026.

| Area | Result and limit |
| --- | --- |
| Boot packing | A retained 26-feature Syntakt build changed from a −365-byte boot margin to 42,071 bytes by using less compression. |
| FX3 selection | WARM, HALO and ECHO could be included together, with one effect selected at a time. |
| ANCESTOR | Each note changes the internal switching state used by the next note. |
| ORIGAMI | Connections between two resonating strips can change while a note continues. |
| Song Mutations | The hardware candidate froze with an indefinitely looping hi-hat; STOP did not recover it. |
| SYMBIOSIS | Two MATTER voices exchange excitation audio through their resonators. |
| DSP verification | Investigation of hardware failure despite passing emulator checks exposed limits in software qualification. |
| Cross-device control | A basic MIDI connection controlled Syntakt filter settings from Digitakt II; deeper DSP exchange remained separate research. |

Packing clearance, emulator results and musical hardware behaviour are separate evidence. The failed Song Mutations candidate is not a finished release.

## Why the DSP checks changed

REANIMATOR had passed computer checks but froze the physical Digitakt II. Investigation found that restoring two processor registers in the wrong order could make the next voice write audio to address zero. The emulator had missed a side effect of one write.

<details>
<summary>CAPITOL55: exact-build qualification and missing evidence</summary>

For the recorded **Digitakt II OS 1.17** setup, the check binds a test report to its source snapshot and exact firmware file. It checks all **80 track/phase combinations** in the recorded matrix, then requires evidence for:

1. Normal sample playback and sample preview.
2. Memory and shared controls when switching machines.
3. The different processor-execution paths used by the emulator.
4. Main/audio-processor communication during browsing, loading and stopping.
5. Project and Sound recall after a real power cycle.
6. Audio, timing and browser behaviour on the physical instrument.

Missing, stale or wrong-build evidence returns **BLOCKED**. In the recorded Reed Organ example, file checks and an emulator trace through to the converter passed, but physical-device evidence was still missing. It remained an experiment rather than an approved integration.

These are historical results for those exact candidates, not new test runs.

</details>

[Projects](README.md) · [Profile](../README.md)

<a id="operation-capitol-55"></a>
<a id="what-came-out-of-the-mines"></a>
<a id="whatever-happened-to-the-workers"></a>
<a id="the-one-that-got-out-of-hand"></a>
<a id="a-small-misunderstanding"></a>
