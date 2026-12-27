# Musical Starting Surface
*Android · Composition tools · Musical exploration*

I developed Musical Starting Surface for musicians who enjoy working with hardware sequencers, drum machines and synthesizers but occasionally find themselves staring at an empty pattern.

The project grew out of my work on a [Teensy-based MIDI controller](https://github.com/karigardarsson/midi-swiss-army-knife) and eventually became a standalone Android application.

One of my earliest design requirements was that the musician should remain responsible for every creative decision.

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

<a href="media/mss-start-phrase.png"><img src="media/mss-start-phrase.png" width="300" alt="Start a Phrase: choose which lanes to retain and a length of 16, 32, 64 or 128 steps"></a>

*Existing Android development captures. Current Idea separates the six parts; starting a phrase makes the choice of lanes and length explicit.*

## Exploring musical ideas

The application contains a library of rhythmic and melodic patterns, tools for exploring variations and a six-track workspace for developing ideas.

Rather than committing to a complete arrangement, you can explore individual musical relationships, retain the parts you like and experiment with the rest.

- Rhythmic and melodic pattern exploration
- Musical phrases from 16 to 128 steps
- Six independent tracks
- Guided and unrestricted exploration
- Variation, comparison and development of existing ideas
- Song sketches with independently editable sections

## From a pattern to a song

I wanted to be able to keep a kick drum exactly as it was, change the relationship between the bass and percussion, explore a different melodic phrase and return to the original idea whenever I wanted.

A section can be saved, developed into a variation and arranged alongside other sections without losing the original.

The resulting patterns can be inspected step by step and recreated on a hardware sequencer or in a DAW.

The application runs offline. It remains a private commercial project in development. This is an interface showcase, with no APK, source or pattern-library download.

## Related work

The MIDI controller led to this composition surface. The approach to discovery also informed [2600 Discovery Lab](2600-lab.md): provide a useful starting point, let the player experiment, and leave the decisions with them.

[MOLI](moli.md) and [GRLAB](experiments/grlab.md) explore a similar interaction idea through playable instruments. This is a relationship between design approaches, rather than an automatic technical connection between the applications.

[Profile](README.md) · [2600 Lab](2600-lab.md) · [MOLI](moli.md)
