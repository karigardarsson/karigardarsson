# Digitakt II · Sounds

[All experiments](README.md) · [Patterns and songs](patterns-and-songs.md) · [Syntakt and the workbench](workbench.md)

## DUM

I wanted a soft bottom end with a dry bite. I left the synthesis method open. The bass note holds steady while a handful of harmonics die away separately. BITE sets how hard they hit and LIFE sets how long they hang around.

**On my Digitakt** it was surprisingly versatile straight away. I liked the waveform display too. And the name’s staying.

## Tine Keys

I wanted the metal at the front of an electric piano note and a warm sound I could keep playing once the attack had died away.

**On my Digitakt** the controls worked. What I heard was mostly a bell. The part I’d like to work on is what happens *after* the ding.

## Móða

A lead with a little break in the opening of the note. One big moving line on the screen shows how it settles into the held sound.

**On my Digitakt** I could see the contour moving, but the demo told me very little about how I’d use the lead. I wanted to hear it in a beat with DUM and Tine.

## Eitt ding

I asked for all three sounds to stay exactly as they were. ChatGPT suggested a slow, slightly crooked beat with Móða coming in late. It did occur to me that the bell might actually be the best one.

**In the emulator** Codex got all three playing together at 78 BPM. Móða cracks on step 52. In the entire 64-step pattern Tine gets one note, on step 35.

## Amiga MOD

I asked if we could actually get ProTracker going on the Digitakt. Codex used the audio path from DUM to get a little four-channel MOD player onto track 8. One trig plays a whole 64-row pattern.

**On my Digitakt** the first tune sounded like the amp had packed up before the show started. It sounded the same in the comparison test. We left the player alone and changed the tune to *Wire Riot*. That worked on the box. The player only handles a small subset of tracker commands.

## Motion Tape

Take a rattle, pick out the hits and follow the way its energy and brightness change. Use those movements to play the twelve resonators from [RG](resonant-grafting.md). Leave the recording itself out of the mix.

**Test build.** Pitch and speed are independent. The movement can take 16, 32, 64 or 128 steps. I have software tests for this one and no listening notes from the box.

## TIME FOLD

Instead of slowing the whole note down, squeeze one part of each cycle and give the time back somewhere else in the same cycle. The next cycle remembers some of that bend.

**Software tests passed**, including sixteen tracks starting together in the emulator. How much room that leaves on a busy Digitakt is still open.

## Future Echo

Hold a note. Just before the next chord lands, the upper harmonics of the held note start leaning towards it.

**Computer test.** Same performance twice, two different chords coming up. There was already a difference before either chord played. With anticipation at zero the difference disappeared. The firmware build was still experimental.

## Spectral Canvas

Draw a sound with the trig keys. Sixteen keys, two banks, 32 partials. Give the attack its own shape and decide what stays behind as the sound decays.

**In the emulator** the editor worked and four tracks played in a short mixer test. The emulator still had to fake part of the wait for a sound to load. I wouldn’t call the browser ready on that evidence.

## AMBIENT

One twelve-second loop of D, A and E, left to run for four minutes. BREATHE opens the filter as the level rises. DRIFT lets two movements wander separately. With BLOOM the reverb send peaks a little after the sound opens up.

**Computer demos only.** The movement came from the code. The filter and space were simulated. The compiler wouldn’t start, so that particular experiment ended before I had anything to put on the Digitakt.

---

Digitakt II OS 1.17 · Includes work built on [digikit by Em D](https://github.com/ElekLabs/digikit).

[Patterns and songs →](patterns-and-songs.md) · [Back to the lab](README.md)
