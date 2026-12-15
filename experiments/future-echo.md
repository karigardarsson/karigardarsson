# Future Echo

*Digitakt II · Experimental synth*

Hold an A. Somewhere up ahead in the pattern there’s a chord. Go into the sequencer and change it.

I wanted that to change the A you’re still holding.

## Same held note, two futures

We ran the synth twice on the computer. Same A, same notes leading up to the change. At the two-second mark the sequencer had one of these lined up.

| First run | Second run |
| --- | --- |
| G, C♯, E | D, A, G♯ |

We cut both recordings off just before the chord.

That was the whole listening test.

The two versions of the A already differed before the cut. With anticipation turned all the way down they matched sample for sample right up to the cut.

## What moves

The A stays in tune. Two oscillators start on the fundamental and the octave. Another four start around harmonics three to six. Those are the ones that move.

For this patch the synth can see 850 ms ahead. It takes the notes of the next chord and finds nearby octaves for the four upper oscillators to move towards. As the chord gets closer, some of the level shifts from the octave into those voices. A harder hit in the sequencer makes them swell more.

The previous chord still has a say in how the note dies away. So the same A in the middle of two different progressions can be quite a different sound.

## What if the trig doesn’t play?

I quite like this test. We gave the synth a chord it couldn’t be sure would play. Then we took the chord out altogether.

Identical audio.

We also tried an eight-bar piece called *Turning Glass*, with the chords on one track and a bass part on another. The audio comparisons ran on the computer. I have an experimental firmware build. We checked the sequencer timing and DSP output in separate emulator tests. I haven’t played it on my Digitakt yet.

*The DSP test used [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit).*

[Counterbody](counterbody.md) · What the previous note does to the next one.

[Back to the lab](README.md)
