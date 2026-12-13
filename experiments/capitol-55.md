# Operation Capitol 55

*15 November 2026 · Iceland*

I was having trouble using up my weekly Codex allowance.

By Sunday morning I’d already run [a blind trial](blind-trial.md) with six coding agents. I gave each group of three the same brief to see if they’d invent the same synth. I’d also started an experiment called [Project Darwin](darwin.md) where two more agents were supposed to feed off each other’s work.

At some point I told ChatGPT I felt like a Hunger Games director who had it far too good up in the Capitol.

**09:54**

> **Me**\
> Seriously, we need to use up some tokens. There’s still 55% left. Send Codex off in all directions to do something.

ChatGPT came up with eight jobs, one for each “district”, and called the whole thing Operation Capitol 55.

> **Me**\
> SEND EIGHT CODEX AGENTS INTO THE MINES!!

So I did.

**10:39**

> **Me**\
> 54% left

## What came out of the mines

| District | Job | What happened |
| --- | --- | --- |
| 01 | Boot Heist | A 26-feature Syntakt build went from 365 bytes short to 42,071 bytes spare at boot. The trick was to compress it *less*. |
| 02 | FX3 Prison Break | I could include WARM, HALO and ECHO in the same Syntakt build and select one effect at a time. |
| 03 | Ancestor | Playing a note changes the instrument the next note gets to play. |
| 04 | Origami | You can reconnect two resonating strips while a note is still ringing. |
| 05 | Song Mutations | The hi-hat got stuck in a loop and my Syntakt froze. STOP didn’t work. |
| 06 | Symbiosis | Two MATTER voices feed audio into each other’s resonators. |
| 07 | SHARC Truth Machine | Find out why a synth that passed in the emulator froze my Digitakt II. |
| 08 | Elektron Crossbreed | One MIDI cable let the Digitakt II control the filter on the Syntakt. |

I’d asked number eight for the smallest useful thing the two boxes could do together. It had followed my instructions beautifully.

I went straight back to number eight and asked it to think much bigger.

> **Me**\
> Think much bigger. DSP level if possible.

That became **[Sample DNA / Song Body](sample-dna.md)**. We ran the same pattern five times using a glass, a kalimba, a ride bell, an acoustic guitar and a human voice. That worked on the computer. I still had to get the two boxes talking to each other.

## Whatever happened to the workers?

I went back through the original conversations about a month later.

The agent I’d hired to pull off a bank heist was now helping me recover and archive months of engineering work.

The one that froze my Syntakt went on to help me research how the Syntakt loads and saves projects.

And I’d very carefully labelled the chats for Ancestor, Origami and Symbiosis.

**SKOÐA SEINNA**

*Icelandic for “Look at this later.”*

I hadn’t.

## The one that got out of hand

District 07 was looking into REANIMATOR, a synth from the blind trial that turns a recording into a playable instrument.

We found that restoring two processor registers in the wrong order could make the next voice write audio to address zero. The emulator had missed a side effect of one of those writes.

I wanted a test that would catch that next time. Then I asked for a rule. If the tests didn’t cover something important, the agent had to say so before calling a build ready.

That became **CAPITOL55**. I now have to run it before I can sign off on a new audio build for my Digitakt II.

Does ordinary sample playback still work? Can I browse and preview a sample while the new synth is playing? What happens when I change machines? If I save a project, turn the Digitakt off and come back tomorrow, do I get the same sound back?

For some of this I have to get the actual Digitakt out.

The check returns **BLOCKED** if the evidence is missing, out of date or belongs to a different firmware build.

This is an actual line from my development rules.

> CAPITOL55 is mandatory for future DT2 DSP integration GO, validated-candidate claims and hardware-test recommendations.

I sent eight agents into the mines to waste some tokens.

One of them came back with regulatory authority.

<details>
<summary>What does the check actually do?</summary>

For my Digitakt II OS 1.17 setup, the check matches a test report to the source snapshot and the exact firmware file. It checks all 80 track and phase combinations in the test matrix, then looks for evidence covering six areas.

1. Normal sample playback and preview on that build.
2. Memory and shared controls when switching machines.
3. The different ways the emulator runs the processor code.
4. Communication between the main processor and the audio processor while browsing, loading and stopping sounds.
5. Saving and recalling Projects and Sounds after a real power cycle.
6. Audio, timing and browser behavior on the physical instrument.

Reed Organ passed the file checks. In the emulator I could replay the panel input and follow the audio all the way to the converter. CAPITOL55 still said **BLOCKED**. One of the things missing was a test on the Digitakt itself.

I could carry on experimenting. I couldn’t count it as an approved integration.

</details>

## A small misunderstanding

A few weeks later I came across CAPITOL55 in another technical report and couldn’t remember what it was.

> **Me**\
> What’s CAPITOL55?

> **ChatGPT**\
> CAPITOL55 is a multipurpose cultural and events venue in Rho, just outside Milan, Italy. It has facilities for exhibitions, music events, workshops, meetings and catering.

---

[Back to the lab](README.md) · [Later that same day](drum-mutants.md)
