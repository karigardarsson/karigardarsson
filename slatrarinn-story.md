# How I ended up building SLÁTRARINN

## The box

A while ago I built a Zynthian from scratch.

My dad is a carpenter and we made the enclosure together.

I remember making that box with him considerably better than I remember switching the instrument on for the first time.

He wanted to do it properly. Routed edges, everything fitting together beautifully.

Inside was absolute fucking chaos.

That part was mine.

## December 23rd

I hadn't been using the Zynthian much.

I had, however, been spending a fairly unreasonable amount of time developing synthesizers and sampling tools for the Elektron Digitakt II and Syntakt.

I'd also accumulated quite a few experiments that didn't have an obvious home on either machine.

Counterbody. Spectral Canvas. Future Echo. Lunar. A number of things I wanted to try with external audio and my 2600.

I started wondering what I could turn the Zynthian into.

A dedicated granular instrument was one possibility. A physical modelling synth was another.

Then I wondered why I was choosing.

I already had the computer, the touchscreen, four encoders, audio and MIDI. I'd built the bloody thing myself.

All I needed was another SD card.

## Project Zynthian Butcher

That was the working title.

The first version had six engines.

I wanted each one to have an interface designed around what I was actually doing with the sound. If I was changing the relationship between three oscillators, I wanted to see that relationship. If I was drawing a spectrum, I wanted to draw directly on it.

I'd spent a lot of time figuring out what I could reasonably fit on a 128 × 64 pixel display.

I now had 800 × 480 and fingers.

## Four knobs

I'd got quite used to having eight encoders on the Digitakt.

I had four.

I also had fairly strong opinions about where the controls should appear on the screen in relation to the physical encoders.

The arrangement I settled on was to give each encoder a pair of parameters. A/B at the top left, C/D at the top right, E/F and G/H underneath.

Press an encoder to switch between the two. Hold it for fine adjustment.

Then I wanted to be able to decide what belonged on each encoder. In EDIT I can hold one down, scroll through the available parameters and press it to assign one.

I wanted each preset to remember its own arrangement.

There are sounds where I want immediate access to the attack and release. On another sound in the same engine, I might be considerably more interested in the position of a sample and the probability of playing grains backwards.

I also didn't want eight enormous pictures of knobs taking up my new touchscreen.

## The first boot

The touchscreen worked.

All four encoders worked.

There was absolutely no sound.

I'd already decided that taking the SD card out of the instrument every time I wanted to change something was going to get old very quickly, so a USB update system was one of the first things I asked for.

At 1:32 on Christmas Eve I had sound.

I'd also dug an old Akai MPK mini out of my grandfather's garage and plugged it into the Raspberry Pi.

Nothing happened.

## The names

Somewhere along the way I decided I preferred the Icelandic translation of The Butcher.

SLÁTRARINN.

Counterbody became ÓMBÚKUR. Lunar became TUNGL. Resonant Grafting became ÁGRÆÐSLA.

I wanted the instrument to be Icelandic.

For a brief period we translated considerably more of the interface than I'd intended.

I didn't know what half the fucking words meant.

The instruments have Icelandic names. The controls are in English.

## Getting my instruments back

One of the first things I noticed about the initial granular engine was that I could barely justify calling it GRLAB.

I'd spent weeks developing that instrument on the Digitakt. There were very specific things about how it behaved that I wanted to preserve.

I wanted FLUX and CLOUD. I wanted FIELD. I wanted to be able to explore the same recording in both engines and find completely different things in it.

And I wanted to take those ideas further.

The same applied to Resonant Grafting. I'd spent a lot of time deciding what belonged in the Digitakt version, including taking things out of it.

Living BODY was one of those things.

I put it back.

Some of the other instruments took considerably different routes.

I'd been experimenting with the relationship between strings and resonating bodies in Counterbody. At one point I was measuring whether playing C–E–G produced a different final G than playing C–C–G.

I wanted the instrument to have a physical memory of what I'd played.

That idea found its way into ÓMBÚKUR.

Lunar MONSTA had given me a taste for combining different synthesis methods within the same voice. With TUNGL I could explore the relationship between them by moving a finger around a triangle.

Spectral Canvas had been through several iterations on the Digitakt. I'd spent a considerable amount of time figuring out how to draw a sound with sixteen buttons.

I could finally just draw the bloody thing.

And Future Echo was an idea I'd been wanting to spend more time with ever since I started looking into how the Digitakt sequencer handled upcoming events.

I'd accumulated rather a lot of unfinished business.

## What happens when they meet?

I was also interested in what would happen if the engines had access to each other's sounds.

Could I take the sound of the strings in ÓMBÚKUR and feed it into SVIFRYK?

Could I record something I'd played in TUNGL and use its resonant characteristics to build a new body in ÁGRÆÐSLA?

Could the envelope of a sound coming out of ÁGRÆÐSLA control the feedback of a delay?

That last question led to experiments with separate audio and modulation buses.

There's quite a lot I still want to do there.

## I already have a sequencer

The Digitakt II is at the centre of the way I make music. I use Song Mode and I want to be able to carry on working in the same project when I sit down the following evening.

I wanted to play SLÁTRARINN from a keyboard, record what I was playing directly into the Digitakt and let the Digitakt take over.

I also happened to have an M-VAVE SMK-37 PRO.

That became another firmware project, STJÓRINN.

The USB route I tested on Christmas Day was:

**STJÓRINN → SLÁTRARINN → Digitakt II → SLÁTRARINN**

I recorded the notes into a MIDI track, took my hands off the keyboard and played the sequence back.

Then I checked the velocity and note lengths, changed patterns, ran A01 → A02 → A01 in Song Mode, saved the project and loaded it again.

It played back.

## December 30th

I'm currently working on making the keyboard, the Digitakt and SLÁTRARINN behave more like parts of the same instrument.

The controller can exchange parameter names and values with SLÁTRARINN. I'm developing separate modes for playing it directly, recording through the Digitakt and controlling my other hardware.

I also want to use the Digitakt's parameter locks to reach into the individual synthesis engines.

The latest software test plays the same note twice in LITRÓF, with a different spectral morph position on each step.

That's working in simulation. I still need to try it on the hardware.

There are eight engines in the box now.

It's still the same box.
