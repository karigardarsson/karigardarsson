# MIDI Swiss Army Knife

I'd been looking at the Chordcat.

I liked the idea of having something that could help me explore chord progressions. I already had a Syntakt, a Zynthian, a MiniDexed, a number of other synthesisers and a growing collection of things I'd built myself.

I had plenty of ways to make a sound.

What I occasionally struggled with was deciding which note to play next.

I also had a fairly long list of little MIDI utilities I wanted to build and very little interest in having another fifteen boxes on my desk.

So I started putting them in the same one.

## The first version

A Raspberry Pi Pico, a small OLED, two rotary encoders, a couple of buttons and some MIDI circuitry on a breadboard.

I started with chords and a melodic note guide. I wanted to be able to explore a progression, hear different voicings and have a selection of notes available that made sense in the context of the chord I was playing.

The Syntakt presented an interesting problem. I could use its MIDI tracks to sequence four-note chords on an external synthesiser, or use its own machines to play individual notes. Some of my other instruments could handle considerably richer voicings.

I wanted to use the same musical ideas across all of them.

The chord exists independently of the instrument playing it. The firmware adapts the voicing to the destination, deciding which notes to retain when there aren't enough voices available.

I got it working.

I was thoroughly unimpressed.

Turn, press, turn, press, turn, press.

I added four physical buttons so I could put four musical choices directly under my fingers. Within a couple of hours I was happily playing around with chord progressions and had established that I also needed a dedicated SEND button.

I'd been sending things I was only trying to listen to.

Around this time I was also expecting delivery of a Digitakt II, in case that gave me any ideas.

<a href="media/knife-display-test.jpg"><img src="media/knife-display-test.jpg" width="285" alt="A 1.3-inch OLED on a breadboard during a display test. The letters are breaking up."></a>

*Testing the 1.3-inch OLED. September 2026.*

## The Digitakt II

It did.

I wanted to be able to build a drum pattern on the Knife and transfer it to the Digitakt. Sixteen steps, including the empty ones, with the appropriate velocities.

Getting the notes across was relatively straightforward.

Getting the Digitakt to do absolutely fucking nothing on step three proved considerably more interesting.

I spent some time experimenting with MIDI step recording, note lengths, velocity and different ways of advancing the sequencer. At one point I was looking at an entire wall of red trigs where there was supposed to be a fairly sparse drum pattern.

I eventually went considerably further into the Digitakt's pattern data than I'd anticipated.

The project moved to a Teensy 4.1 and grew into a system capable of reading a pattern from the Digitakt, decoding it, modifying a specific part, writing it back and reading it again to verify the result.

One of my test logs shows a pattern containing 111,616 bytes of decoded data.

I changed 54 of them.

Knowing what happened to the other 111,562 was rather important.

## The books

At some point I remembered that people had written entire books about drum programming.

At 3:20 in the morning I asked which ones would be worth looking into.

By 3:29 I'd supplied six of them.

I used Codex to help me research the material, initially drawing on *Pocket Operations*, *Drum Programming*, *260 Drum Machine Patterns*, *The Breakbeat Bible* and *Music Theory for Computer Musicians*.

I was interested in the reasoning behind the patterns. The relationship between a kick and a snare, the effect of moving an accent, ghost notes, syncopation, variations, fills and the things a drummer might do to make the second bar slightly different from the first.

And how much of that I could make useful on a 128 × 64 pixel display.

The drum library grew to 336 individual parts and 72 kits. A separate experiment produced another 90 rhythmic ideas organised into 23 families, with notes on their musical purpose and relationships to other parts.

One of the distinctions I particularly liked was the difference between leaving space and removing something the listener has come to expect.

On a step sequencer, both can look like an empty square.

I also wanted to be able to strip a pattern back to its bare rhythm, remove the accents and velocity differences and work on those myself. Or switch them back on and hear what I'd been missing.

I was building something I could learn from.

Naturally, I then started looking for books on bass playing.

The research eventually extended to bass playing, melody, counterpoint, jazz and electronic composition. By the time I was developing Musical Starting Surface I'd assembled sixteen books.

A considerable amount of the work I'd done for the Knife made its way into the Android application, including 426 rhythmic and melodic patterns and variations.

The research continued there.

I became interested in things like the relationship between the length of a bass note and the kick drum underneath it. Whether a melody could retain its identity if I changed its rhythm. How much I could remove from a phrase before it stopped sounding like the same idea.

There's a specific check in the software that imports the Knife library into the app.

Two of the hi-hat patterns have precisely the same notes in precisely the same places. The difference is where you put the emphasis.

If the import loses that distinction, it fails.

## MIX LAB

I spent a considerable amount of time researching drum programming, rhythmic relationships and the individual parts that make up a groove.

I wanted a large library to play with. I also wanted to be able to take it apart.

If I'm given a complete drum pattern that sounds good, I've got a drum pattern that sounds good. I'm still not entirely sure why it sounds good.

What happens if I keep the kick and change the snare?

What happens if I take the hi-hats from something completely unrelated?

How much of what I like about this rhythm is actually the sound I've chosen?

MIX LAB lets me start with a single part, browse families of rhythms, explore their variations and build up a mix one instrument at a time.

In BUILD mode, the Knife looks at what I've already chosen and highlights related rhythmic families. At one point during development I started wondering whether it was already making too many decisions for me.

The entire library remains available.

The suggestion is an asterisk.

FREE mode removes the suggestions altogether.

## Remembering where I put the kick

If I send a kick to track one, a snare to track two and a hi-hat to track three, I'd quite like to be able to go back and change the kick.

Without having to tell the bloody thing where I put it.

Each part remembers its destination. New parts can advance to an available track, and existing parts can be replaced or reassigned independently.

This got surprisingly involved.

The pattern I'm currently looking at, the one I've asked the Knife to send and the one that's actually on the Digitakt can all be different at the same time.

The firmware takes a snapshot of the selection and its destination when I press SEND. It only updates the local mix once the result has been verified.

I can then carry on browsing without losing track of what I've already written.

I deliberately left most of the detailed editing to the Digitakt.

I'm quicker at it on the Digitakt.

## Taking it with me

By October I'd been thinking about taking my Digitakt over to my parents' house, sitting down somewhere away from my studio and spending some time actually making music.

There's a considerable amount of equipment in my studio. It's very easy to spend an evening building a synthesiser, testing a synthesiser, rearranging MIDI connections or exploring an effects processor and feel like I've made considerable progress.

I usually have.

On something else.

I wanted to take just the Digitakt.

I did quite like having the Knife around, though.

I wondered how much of the musical side of it I could fit into an Android application. I could have the rhythmic ideas, notes, velocities and variations on my phone and enter the parts I liked manually on the sequencer.

I'd have my phone with me anyway.

That became [Musical Starting Surface](https://github.com/karigardarsson/karigardarsson/blob/main/musical-starting-surface.md).

<a href="../media/mss-current-idea-in-use.jpg"><img src="../media/mss-current-idea-in-use.jpg" width="210" alt="Musical Starting Surface on Android. A drum pattern and bassline."></a> <a href="../media/mss-related-versions.jpg"><img src="../media/mss-related-versions.jpg" width="210" alt="Related Versions on the phone."></a>

## Back to the Digitakt

Some of the ideas developed for the Knife eventually found their way into the Digitakt II itself.

I adapted the harmonic and melodic decision-making from the Knife's Note Guide for a firmware modification called PATTERN LAB.

It generates basslines and lead melodies directly on the instrument. I can keep the rhythm and explore different notes, keep the notes and change the rhythm, or have a bassline take some of its rhythmic cues from another track.

I can audition the result, keep it and continue editing it with the normal Elektron sequencer.

<a href="media/pattern-lab-bass.png"><img src="media/pattern-lab-bass.png" width="304" alt="PATTERN LAB 02. BASS in C minor, with F for PLAY."></a> <a href="media/pattern-lab-grid.png"><img src="media/pattern-lab-grid.png" width="304" alt="The same BASS pattern on the sixteen-step grid with separate pitch and rhythm controls."></a>

*PATTERN LAB 02 in the emulator. Built on [DigiKit by Em D and contributors](https://github.com/ElekLabs/digikit).*

On the Digitakt II, I selected BASS on a MIDI track, pressed F and heard the bassline coming out of my M-VAVE FM-1.

Somewhere along the way I'd managed to eliminate the need for the MIDI Swiss Army Knife.

I still have it.
