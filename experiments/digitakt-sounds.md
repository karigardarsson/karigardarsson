# Digitakt II · Sounds

[All experiments](README.md) · [Patterns and songs](patterns-and-songs.md) · [Syntakt and the workbench](workbench.md)

## DUM

I wanted a soft low end and a dry bite. Codex chose the synthesis method. The bass note holds steady while the harmonics fade at different rates. BITE sets how hard they hit and LIFE sets how long they last.

I was surprised how much I could get out of DUM on the Digitakt. I liked the waveform display too.

## Tine Keys

I was after an electric piano. A metallic attack with a warm note underneath it.

The controls worked fine on my Digitakt. What I got was mostly a bell.

DING. And then what?

## Móða

A lead that cracks a bit at the start of the note. One big line across the screen shows the shape of the note as I play it.

I could see it moving on the Digitakt. I couldn’t tell much from the demo though. I wanted to hear it in a beat with DUM and Tine.

## DUM, Tine and Móða together

I wanted to hear the three sounds together in a 64-step pattern before changing any of them. ChatGPT suggested a slow, slightly wonky beat with Móða coming in late.

Codex ran the pattern in the emulator at 78 BPM. Tine gets one note, on step 35. Móða comes in with a crack on step 52.

## Amiga MOD

I wanted to play ProTracker files on the Digitakt. Codex used DUM’s audio path for a four-channel MOD player on track 8. One trig plays a whole 64-row pattern.

The first tune sounded like the amp had packed up before the show started. It sounded exactly the same in the comparison test. So we left the player alone and changed the tune to *Wire Riot*. That worked on my Digitakt. It only supports a handful of tracker commands so far.

## Motion Tape

Motion Tape takes the hits, volume changes and brightness of a rattle recording and uses them to play the twelve resonators in [Resonant Grafting](resonant-grafting.md). The rattle itself stays out of the mix.

In the test build I can stretch that out over 16, 32, 64 or 128 steps without changing the pitch. I’ve got software tests for this one and no listening notes from the Digitakt.

## TIME FOLD

I wanted to slow down part of a waveform and speed up the rest so the pitch stays the same. Some of that bend carries over into the next cycle.

The software tests passed. I got all sixteen tracks to start together in the emulator. I still don’t know how much CPU that leaves on the Digitakt.

## Future Echo

Hold a note and the upper harmonics start moving towards the next chord just before it plays.

We ran the same part twice on the computer and changed the chord coming up. The audio was already different before we got to the chord. Set anticipation to zero and the difference disappeared. I got as far as an experimental firmware build.

## Spectral Canvas

I used the sixteen trig keys to draw a sound. Two banks give me 32 partials. I can set up one shape for the attack and another for the tail.

The editor worked in the emulator and four tracks played together in a short mixer test. We still had to fake part of the loading time, so I don’t know how well the browser works on the box.

## AMBIENT

I left a twelve-second loop of D, A and E running for four minutes. BREATHE opens the filter as the level goes up. DRIFT lets two modulations run independently. With BLOOM the reverb send peaks a bit later.

That was on the computer with a simulated filter and reverb. The modulation came from the actual code. I couldn’t get the compiler to start, so that’s as far as I got.

---

Digitakt II OS 1.17 · Includes work built on [digikit by Em D](https://github.com/ElekLabs/digikit).

[Patterns and songs →](patterns-and-songs.md) · [Back to the lab](README.md)
