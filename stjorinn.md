# STJÓRINN
*Custom MIDI controller firmware for the M-VAVE SMK-37 PRO*

I like synthesizers. I like playing them, designing sounds on them and occasionally taking them apart.

When I'm actually writing music, however, I'd quite like to be left alone.

My setup is entirely DAWless. The Digitakt II is where I sequence, arrange and generally keep track of what the hell is going on. I have a number of other instruments connected to it, each with its own MIDI implementation, interface and ideas about how things should work.

I've spent a fair amount of time developing tools and firmware modifications for the Elektron machines to make working with external instruments more enjoyable.

Eventually I got around to the keyboard.

## Christmas

On Christmas Eve I dug an old Akai MPK mini out of my grandfather's garage and connected it to SLÁTRARINN.

The following day I replaced it with an M-VAVE SMK-37 PRO.

It's a surprisingly capable little piece of hardware. 37 velocity-sensitive keys, 16 pads, eight encoders, four faders, pitch and modulation wheels, a colour display, USB and TRS MIDI.

I already had alternative synthesizer firmware running on it.

I decided to turn it back into a MIDI controller.

## Getting the notes where I wanted them

```mermaid
flowchart LR
  K["STJÓRINN / SMK-37 PRO"] -->|"USB notes"| S["SLÁTRARINN / MIDI bridge"]
  S -->|"Record into active MIDI track"| D["Digitakt II"]
  D -->|"USB sequence playback"| V["SLÁTRARINN / sound engine"]
```

The first version was fairly straightforward. I wanted to select a MIDI track on the Digitakt, play whatever instrument was assigned to it and record the performance directly into the sequencer.

SLÁTRARINN was already running on a Raspberry Pi with USB host capabilities, so I developed a MIDI bridge for it alongside the controller firmware.

```mermaid
flowchart LR
    K[STJÓRINN] -->|USB MIDI| S[SLÁTRARINN]
    S -->|Performance| D[Digitakt II]
    D -->|Sequence| S
    D -->|MIDI OUT| H[External synthesizers]
```

I tested the complete recording and playback route between STJÓRINN, SLÁTRARINN and the Digitakt on Christmas Day.

Note lengths, velocity, pattern changes, Song Mode, stopping playback and reloading the saved project.

At one point I thought I had a stuck note.

It was a different synthesizer.

## I was going to change the graphics

A few days later I decided I didn't particularly like the interface I'd made for the controller.

While I was at it, I wanted to make better use of the eight encoders and four faders. I wanted a dedicated controller preset in SLÁTRARINN and more extensive MIDI Learn support.

Then I started thinking about what I could do if the two instruments actually knew what the other one was doing.

The communication now goes both ways.

When I select a sound engine in SLÁTRARINN, the controller can receive its parameter names, values and units. If I change a parameter on the touchscreen, the corresponding encoder continues from the new value.

The faders have pickup behaviour. I'd rather move a fader a few centimetres than have a perfectly good sound suddenly jump to wherever I happened to leave it yesterday.

One of my favourite additions is **RETURN**.

Hold a button, change a number of parameters, make an absolute mess of the sound and let go.

Everything you've changed returns to its previous values.

I can do that halfway through a performance.

## Playing the controller

The firmware has grown considerably since the first version.

- Chord memory with transposition
- Arpeggiator, scales, split and layer
- Hold, motion recording and playback
- Parameter morphing and MIDI LFOs
- 16 scenes
- MIDI Learn and instrument-specific control maps
- Context-sensitive help

There are actual buttons labelled CHORD and ARP on the keyboard. I had fairly strong opinions about where those functions should go.

Wherever it makes sense, a short press switches a function on or off. Holding the same button opens its settings.

I also wanted to be able to pick the thing up after a few weeks and remember how to use it.

This has occasionally been an issue with my own instruments.

## Three ways to use it

The latest firmware has three operating modes.

### SLÁTUR

A dedicated performance controller for [SLÁTRARINN](README.md#slátrarinn), with live parameter feedback and control mappings that follow the selected sound engine.

### DIGI

Play and record into the active MIDI track on the Digitakt II. The Digitakt handles sequencing and determines which instrument receives the notes.

I can leave the keyboard alone at this point and carry on working on the Digitakt.

### GEAR

Direct control of external synthesizers over TRS MIDI, independently of SLÁTRARINN and the Digitakt.

I've been building control maps for my UNO Synth Pro X and several different firmware configurations running on my FM-1s.

I have three of those now.

## A few less obvious decisions

What happens if I'm holding a chord and switch instruments?

What happens to a pitch wheel that hasn't returned to centre? A running modulation sequence? A parameter I temporarily changed using RETURN?

I want to be able to change my mind halfway through playing something without spending the next thirty seconds finding out which synthesizer is still making that noise.

The controller keeps track of where notes were sent, releases them on the original destination and requires a fresh key press on the new one. Modulation and temporary parameter changes are handled as part of the transition.

I spent quite a bit of time on this.

## Development

The original USB recording and playback workflow has been tested on the physical instruments, including Song Mode and project reload.

The latest controller firmware and SLÁTRARINN application have been tested together in simulation using the actual controller and application code. This includes all twelve continuous controls, parameter feedback, RETURN, switching between all three modes and losing a connection during a performance.

Hardware testing of the new functionality is still pending.

STJÓRINN builds on [Vector37](https://github.com/genkigenki/Vector37) by genkigenki, with platform foundations from SLOOP/Felucca by Leo Kuroshita and SMK/Vector37 by M. Geisler. The firmware retains the GPL-3.0-only licence and existing attribution.

This is a personal development project.

---

I recently spent an entire night sorting out the MIDI cables on my desk. Everything was connected, neatly arranged and bundled together.

Then I needed to know where one of the fucking MIDI cables went.
