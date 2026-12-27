# Synthesis implementation comparison

Three independently generated Syntakt implementations used the same melodic-synthesis brief: twelve partials with stretched harmonics; three phase-modulated resonances; and a fundamental with three evolving harmonic groups. A second three-implementation Digitakt II comparison reconstructed sampled harmonic evolution with oscillators. One Digitakt implementation froze on hardware despite computer tests. These six runs are a limited comparison, not a general evaluation of synthesis methods or development tools. Codex was used to generate the implementations.

## Syntakt · PHOSPHOR

| Implementation | Synthesis approach |
|---|---|
| A | Twelve partials: a warm body and stretched glass-like harmonics |
| B | Three resonances driven by phase modulation |
| C | A fundamental with three evolving harmonic groups |

The implementations differed, yet listening found overlapping timbres across the banks. The shared brief already requested warm-to-crystalline sounds, so this was not an unrestricted comparison.

## Digitakt II · REANIMATOR

The second brief required transforming a recording into a keyboard instrument, excluding ordinary sample transposition, conventional granular playback and a generic resonator. All three implementations tracked evolving harmonics to drive oscillators.

One candidate froze the Digitakt despite passing software checks. Its investigation is documented in [the DSP qualification findings](capitol-55.md#why-the-dsp-checks-changed).

[Engineering findings](capitol-55.md) · [Iterative synthesis research](darwin.md) · [Projects](README.md) · [Profile](../README.md)

<a id="the-blind-trial"></a>
<a id="syntakt--phosphor"></a>
<a id="digitakt-ii--reanimator"></a>
<a id="what-i-changed-next"></a>
