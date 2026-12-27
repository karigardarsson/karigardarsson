# Future Echo

An experimental Digitakt II synth uses an upcoming sequencer chord to change the timbre of a currently held note. The tested patch looks ahead by 850 ms. Fundamental and octave oscillators retain the played pitch while four upper oscillators move towards nearby octaves of the future chord. Chord velocity affects their level; the previous chord influences decay.

A controlled comparison used the same held A and prior notes, changing only the upcoming G–C♯–E versus D–A–G♯ chord. Output already differed before the chord. With anticipation disabled, the outputs matched up to the cut. An uncertain trig and an absent chord also produced identical audio. Separate emulator tests covered timing and DSP output, including an eight-bar arrangement. The experimental firmware has not been musically tested on the device.

[Counterbody](counterbody.md) · [Projects](README.md) · [Profile](../README.md)

<a id="same-held-note-two-futures"></a>
<a id="what-moves"></a>
<a id="what-if-the-trig-doesnt-play"></a>
